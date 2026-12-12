import Faq from "../../components/sections/Faq";
import { lifetimeMortgageLoanFaq } from "../../data/faq";

export default function LifetimeMortgageLoan() {
  return (
    <>
      <title>Prêt viager hypothécaire : comment ça marche ? | Prevarlis</title>
      <h1>Prêt viager hypothécaire</h1>
      <Faq items={lifetimeMortgageLoanFaq} />
    </>
  );
}