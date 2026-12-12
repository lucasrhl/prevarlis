import Faq from "../../components/sections/Faq";
import { inheritanceFinancingFaq } from "../../data/faq";

export default function InheritanceFinancing() {
  return (
    <>
      <title>Financer une succession : droits, soulte, rachat | Prevarlis</title>
      <h1>Financement d'une succession</h1>
      <Faq items={inheritanceFinancingFaq} />
    </>
  );
}