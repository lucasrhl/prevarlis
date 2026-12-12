import Faq from "../../components/sections/Faq";
import { mortgageLoanFaq } from "../../data/faq";

export default function MortgageLoan() {
  return (
    <>
      <title>Prêt hypothécaire : financer un projet avec votre bien | Prevarlis</title>
      <h1>Prêt hypothécaire</h1>
      <Faq items={mortgageLoanFaq} />
    </>
  );
}