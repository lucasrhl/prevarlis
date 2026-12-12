import { Container } from "react-bootstrap";
import "./About.css";

const strengths = [
  {
    title: "Une écoute attentive",
    text: "Nous prenons le temps de comprendre votre projet, votre situation et vos contraintes avant de proposer quoi que ce soit.",
  },
  {
    title: "Des solutions sur mesure",
    text: "Nous sollicitons nos partenaires financiers pour trouver le montage le mieux adapté à votre profil et à votre bien.",
  },
  {
    title: "Un suivi jusqu'au bout",
    text: "De la constitution du dossier jusqu'au déblocage des fonds, vous avez un interlocuteur unique qui répond à vos questions.",
  },
];

export default function About() {
  return (
    <section className="about py-5">
      <Container>
        <div className="about-intro mx-auto text-center">
          <h2 className="about-title">Un courtier proche de vous, dans le Var</h2>
          <p className="about-lead">
            Prevarlis est un cabinet de courtage en crédits installé à Toulon.
            Nous accompagnons les particuliers et les propriétaires de la région
            dans leurs projets de financement : prêt hypothécaire, rachat de
            soulte, regroupement de crédits ou financement d'une succession.
          </p>
        </div>

        <div className="row g-4 mt-2">
          {strengths.map((item) => (
            <div className="col-lg-4" key={item.title}>
              <div className="about-card h-100">
                <h3 className="about-card-title">{item.title}</h3>
                <p className="about-card-text mb-0">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}