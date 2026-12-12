import { Container } from "react-bootstrap";
import CountUp from "../ui/CountUp";
import "./KeyFigures.css";

// Chiffres provisoires : à remplacer par les vrais chiffres du cabinet.
const figures = [
  { value: 20, suffix: " ans", label: "d'expérience en courtage" },
  { value: 1200, suffix: "+", label: "dossiers de financement accompagnés" },
  { value: 40, suffix: "+", label: "partenaires bancaires et financiers" },
  { value: 98, suffix: " %", label: "de clients satisfaits" },
];

export default function KeyFigures() {
  return (
    <section className="key-figures py-5">
      <Container>
        <h2 className="key-figures-title text-center">Prevarlis en chiffres</h2>

        <dl className="key-figures-grid mb-0">
          {figures.map((item) => (
            <div className="key-figures-item" key={item.label}>
              <dt className="key-figures-value">
                <CountUp to={item.value} />
                {item.suffix}
              </dt>
              <dd className="key-figures-label mb-0">{item.label}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}