import { Container } from "react-bootstrap";
import ArrowLink from "../ui/ArrowLink";
import { CONSOLIDATION_BASE, consolidationLinks } from "../../config/navigation";
import consumptionImg from "../../assets/consolidation/consumption.jpg";
import newProjectImg from "../../assets/consolidation/new-project.jpg";
import "./ConsolidationServices.css";

// Contenu de chaque sous-page, indexé par le "path" défini dans navigation.jsx
const content = {
  "credits-a-la-consommation": {
    image: consumptionImg,
    alt: "Des mains comptent des billets avec une calculatrice pour étudier un budget",
    text: "Plusieurs crédits, plusieurs mensualités, plusieurs dates de prélèvement : la situation devient vite difficile à suivre. Nous regroupons vos crédits à la consommation en un seul prêt, avec une mensualité unique adaptée à votre budget. Nous étudions votre dossier pour vérifier que l'opération est réellement avantageuse pour vous.",
  },
  "nouveau-projet": {
    image: newProjectImg,
    alt: "Une main tient une clé avec un porte-clés en forme de maison",
    text: "Travaux, véhicule, projet personnel : vous avez un nouveau projet alors que vous remboursez déjà des crédits. Nous intégrons ce besoin dans le regroupement pour financer votre projet tout en conservant une seule mensualité, claire et maîtrisée.",
  },
};

export default function ConsolidationServices() {
  return (
    <section className="consolidation section-sides py-5">
      <Container>
        <div className="consolidation-intro mx-auto text-center">
          <h2 className="consolidation-title">Regrouper vos crédits</h2>
          <p className="consolidation-lead">
            Un seul crédit, une seule mensualité. Découvrez comment nous pouvons
            alléger et simplifier vos remboursements.
          </p>
        </div>

        <div className="consolidation-list">
          {consolidationLinks.map(({ path, label }) => {
            const item = content[path];
            if (!item) return null;
            return (
              <article className="consolidation-card" key={path}>
                <img
                  src={item.image}
                  alt={item.alt}
                  className="consolidation-img"
                  width="800"
                  height="500"
                  loading="lazy"
                />
                <div className="consolidation-body">
                  <h3 className="consolidation-card-title">{label}</h3>
                  <p className="consolidation-card-text">{item.text}</p>
                  <ArrowLink to={`${CONSOLIDATION_BASE}/${path}`}>
                    En savoir plus
                  </ArrowLink>
                </div>
              </article>
            );
          })}
        </div>

        <p className="consolidation-legal">
          Un crédit vous engage et doit être remboursé. Vérifiez vos capacités
          de remboursement avant de vous engager. Le regroupement de crédits
          peut allonger la durée de remboursement et augmenter le coût total du
          crédit.
        </p>
      </Container>
    </section>
  );
}