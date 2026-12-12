import { Accordion } from "react-bootstrap";
import "./Faq.css";

export default function Faq({ items, title = "Questions fréquentes" }) {
  // Données structurées : permettent à Google d'afficher les questions
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <section className="faq py-5 px-3">
      <div className="faq-inner mx-auto">
        <h2 className="faq-title text-center">{title}</h2>

        <Accordion className="faq-list">
          {items.map(({ question, answer }, index) => (
            <Accordion.Item eventKey={String(index)} key={question}>
              <Accordion.Header as="h3">{question}</Accordion.Header>
              <Accordion.Body>{answer}</Accordion.Body>
            </Accordion.Item>
          ))}
        </Accordion>
      </div>

      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </section>
  );
}