import { useState } from "react";
import { Link } from "react-router-dom";
import { Alert, Button, Col, Form, Row, Spinner } from "react-bootstrap";
import {
  labels,
  financeLinks,
  consolidationLinks,
  legalLinks,
} from "../config/navigation";

const ENDPOINT = "/api/contact";
const MAX_MESSAGE = 1800;

const INITIAL = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
  consent: false,
  website: "", // champ piège anti-spam, doit rester vide
};

export default function Contact() {
  const [values, setValues] = useState(INITIAL);
  const [validated, setValidated] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setValues((v) => ({ ...v, [name]: type === "checkbox" ? checked : value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!e.currentTarget.checkValidity()) {
      setValidated(true);
      return;
    }
    // Un robot a rempli le champ caché : on fait semblant que tout va bien.
    if (values.website) {
      setStatus("success");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          prenom: values.firstName,
          nom: values.lastName,
          email: values.email,
          telephone: values.phone,
          sujet: values.subject,
          message: values.message,
          consent: values.consent,
          website: values.website,
        }),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      setValues(INITIAL);
      setValidated(false);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return <>
      <title>Contact : parlez-nous de votre projet | Prevarlis</title>
      <div className="mx-auto" style={{ maxWidth: 720 }}>
        <h1>Nous contacter</h1>
        <p className="text-secondary">
          Décrivez-nous votre projet, nous vous répondons dans les meilleurs délais.
        </p>

      {status === "success" && (
        <Alert variant="success">
          Merci, votre message a bien été envoyé. Nous revenons vers vous rapidement.
        </Alert>
      )}
      {status === "error" && (
        <Alert variant="danger">
          Une erreur est survenue, votre message n'a pas pu être envoyé. Réessayez
          dans quelques instants.
        </Alert>
      )}

      <Form noValidate validated={validated} onSubmit={handleSubmit}>
        <Row className="g-3">
          <Col md={6}>
            <Form.Group controlId="contact-firstName">
              <Form.Label>Prénom *</Form.Label>
              <Form.Control
                name="firstName"
                value={values.firstName}
                onChange={handleChange}
                autoComplete="given-name"
                required
              />
              <Form.Control.Feedback type="invalid">
                Veuillez indiquer votre prénom.
              </Form.Control.Feedback>
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group controlId="contact-lastName">
              <Form.Label>Nom *</Form.Label>
              <Form.Control
                name="lastName"
                value={values.lastName}
                onChange={handleChange}
                autoComplete="family-name"
                required
              />
              <Form.Control.Feedback type="invalid">
                Veuillez indiquer votre nom.
              </Form.Control.Feedback>
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group controlId="contact-email">
              <Form.Label>Adresse email *</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={values.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
              <Form.Control.Feedback type="invalid">
                Veuillez indiquer une adresse email valide.
              </Form.Control.Feedback>
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group controlId="contact-phone">
              <Form.Label>Téléphone</Form.Label>
              <Form.Control
                type="tel"
                name="phone"
                value={values.phone}
                onChange={handleChange}
                autoComplete="tel"
                pattern="^(?:\+33|0)[1-9](?:[ .\-]?\d{2}){4}$"
              />
              <Form.Control.Feedback type="invalid">
                Numéro français attendu, par exemple 06 12 34 56 78.
              </Form.Control.Feedback>
            </Form.Group>
          </Col>

          <Col xs={12}>
            <Form.Group controlId="contact-subject">
              <Form.Label>Votre projet</Form.Label>
              <Form.Select name="subject" value={values.subject} onChange={handleChange}>
                <option value="">Choisir…</option>
                <optgroup label={labels.financeNewNeed}>
                  {financeLinks.map(({ path, label }) => (
                    <option key={path} value={label}>{label}</option>
                  ))}
                </optgroup>
                <optgroup label={labels.creditConsolidation}>
                  {consolidationLinks.map(({ path, label }) => (
                    <option key={path} value={label}>{label}</option>
                  ))}
                </optgroup>
                <option value="Autre">Autre demande</option>
              </Form.Select>
            </Form.Group>
          </Col>

          <Col xs={12}>
            <Form.Group controlId="contact-message">
              <Form.Label>Message *</Form.Label>
              <Form.Control
                as="textarea"
                rows={6}
                name="message"
                value={values.message}
                onChange={handleChange}
                maxLength={MAX_MESSAGE}
                required
              />
              <div className="d-flex justify-content-between">
                <Form.Control.Feedback type="invalid">
                  Veuillez écrire votre message.
                </Form.Control.Feedback>
                <Form.Text className="ms-auto">
                  {values.message.length} / {MAX_MESSAGE}
                </Form.Text>
              </div>
            </Form.Group>
          </Col>

          {/* Champ piège : invisible pour les humains */}
          <div className="visually-hidden" aria-hidden="true">
            <label htmlFor="contact-website">Ne pas remplir</label>
            <input
              id="contact-website"
              name="website"
              value={values.website}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <Col xs={12}>
            <Form.Group controlId="contact-consent">
              <Form.Check
                type="checkbox"
                name="consent"
                checked={values.consent}
                onChange={handleChange}
                required
                feedback="Votre accord est nécessaire pour traiter votre demande."
                feedbackType="invalid"
                label={
                  <>
                    J'accepte que mes données soient utilisées pour répondre à ma
                    demande, conformément à la{" "}
                    <Link to={legalLinks[1].path}>politique de confidentialité</Link>.
                  </>
                }
              />
            </Form.Group>
          </Col>

          <Col xs={12}>
            <Button type="submit" className="btn-brand px-4" disabled={status === "sending"}>
              {status === "sending" ? (
                <>
                  <Spinner size="sm" className="me-2" />
                  Envoi…
                </>
              ) : (
                "Envoyer"
              )}
            </Button>
          </Col>
        </Row>
      </Form>
    </div>
  </>;
}