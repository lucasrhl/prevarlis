import { Container } from "react-bootstrap";
import { HouseDoor, Hourglass, ArrowLeftRight, FileEarmarkText } from "react-bootstrap-icons";
import { FINANCE_BASE, financeLinks } from "../../config/navigation";
import ArrowLink from "../ui/ArrowLink";
import "./FinanceServices.css";

// Contenu de chaque sous-page, indexé par le "path" défini dans navigation.jsx
const content = {
  "pret-hypothecaire": {
    Icon: HouseDoor,
    text: "Vous êtes propriétaire et vous avez un projet : travaux, achat, besoin de trésorerie. Le prêt hypothécaire vous permet d'emprunter en apportant votre bien en garantie. Nous comparons les offres pour vous proposer un financement adapté à votre situation.",
  },
  "pret-viager-hypothecaire": {
    Icon: Hourglass,
    text: "Vous êtes propriétaire senior et souhaitez disposer d'un capital sans vendre votre bien. Nous vous expliquons le fonctionnement du prêt viager hypothécaire, ses conditions et ses conséquences pour vous et vos proches, avant toute décision.",
  },
  "rachat-de-soulte": {
    Icon: ArrowLeftRight,
    text: "Divorce, séparation ou indivision : l'un de vous souhaite conserver le logement et doit racheter la part de l'autre. Nous montons le financement de la soulte et vous accompagnons avec les professionnels concernés.",
  },
  "financer-une-succession": {
    Icon: FileEarmarkText,
    text: "Droits de succession à régler, indivision à solder, part d'un héritier à racheter : nous vous aidons à financer ces besoins pour faciliter le règlement de la succession, dans un moment souvent délicat.",
  },
};

export default function FinanceServices() {
  return (
    <section className="finance section-sides py-5">
      <Container>
        <div className="finance-intro mx-auto text-center">
          <h2 className="finance-title">Financer votre projet</h2>
          <p className="finance-lead">
            Chaque situation est différente. Découvrez les solutions que nous
            étudions avec vous selon votre projet.
          </p>
        </div>

        <div className="row row-cols-1 row-cols-md-2 row-cols-xl-4 g-4 mt-2">
          {financeLinks.map(({ path, label }) => {
            const item = content[path];
            if (!item) return null;
            const { Icon } = item;
            return (
              <div className="col" key={path}>
                <article className="finance-card h-100">
                  <span className="finance-icon" aria-hidden="true">
                    <Icon size={28} />
                  </span>
                  <h3 className="finance-card-title">{label}</h3>
                  <p className="finance-card-text">{item.text}</p>
                  <ArrowLink
                    to={`${FINANCE_BASE}/${path}`}
                    className="mt-auto align-self-center"
                  >
                    En savoir plus
                  </ArrowLink>
                </article>
              </div>
            );
          })}
        </div>

        <p className="finance-legal">
          Un crédit vous engage et doit être remboursé. Vérifiez vos capacités
          de remboursement avant de vous engager. Un prêt garanti par une
          hypothèque peut conduire à la saisie de votre bien en cas de
          non-remboursement.
        </p>
      </Container>
    </section>
  );
}