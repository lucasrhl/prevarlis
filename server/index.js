import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import nodemailer from "nodemailer";

const {
    PORT = 3001,
    SMTP_HOST,
    SMTP_PORT = 587,
    SMTP_USER,
    SMTP_PASS,
    MAIL_FROM, // ex. "Prevarlis <no-reply@votredomaine.fr>"
    MAIL_TO,   // ex. lucas.rhl@outlook.fr, puis votre adresse pro en production
} = process.env;

const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465, // 465 = TLS direct, 587 = STARTTLS
    auth: { user: SMTP_USER, pass: SMTP_PASS },
});

const app = express();
app.set("trust proxy", 1); // derrière nginx : récupère la vraie IP du visiteur
app.use(helmet());
app.use(express.json({ limit: "20kb" }));

// 5 envois maximum par IP toutes les 15 minutes
app.use(
    "/api/contact",
    rateLimit({ windowMs: 15 * 60 * 1000, limit: 5, standardHeaders: true, legacyHeaders: false })
);

// Une seule ligne, sans saut de ligne (empêche l'injection d'en-têtes d'email)
const oneLine = (v, max) => String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

app.post("/api/contact", async (req, res) => {
    const b = req.body ?? {};

    // Champ piège : un robot l'a rempli, on répond OK sans rien envoyer
    if (b.website) return res.json({ ok: true });

    const data = {
        prenom: oneLine(b.prenom, 80),
        nom: oneLine(b.nom, 80),
        email: oneLine(b.email, 120),
        telephone: oneLine(b.telephone, 30),
        sujet: oneLine(b.sujet, 120) || "Demande générale",
        message: String(b.message ?? "").trim().slice(0, 1800),
    };

    if (!data.prenom || !data.nom || !EMAIL_RE.test(data.email) || !data.message || b.consent !== true) {
        return res.status(400).json({ ok: false, error: "Données invalides" });
    }

    try {
        await transporter.sendMail({
            from: MAIL_FROM,          // toujours une adresse de VOTRE domaine
            to: MAIL_TO,
            replyTo: `${data.prenom} ${data.nom} <${data.email}>`, // "Répondre" écrit au visiteur
            subject: `Contact Prevarlis : ${data.sujet}`,
            text: [
                `Nom : ${data.prenom} ${data.nom}`,
                `Email : ${data.email}`,
                `Téléphone : ${data.telephone || "non renseigné"}`,
                `Projet : ${data.sujet}`,
                "",
                data.message,
            ].join("\n"),
        });
        res.json({ ok: true });
    } catch (err) {
        console.error("Échec d'envoi :", err);
        res.status(500).json({ ok: false, error: "Envoi impossible" });
    }
});

app.listen(PORT, () => console.log(`API contact sur le port ${PORT}`));