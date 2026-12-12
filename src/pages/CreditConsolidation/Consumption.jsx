import Faq from "../../components/sections/Faq";
import { consumptionFaq } from "../../data/faq";

export default function Consumption() {
  return (
    <>
      <title>Crédits à la consommation : réduire vos mensualités | Prevarlis</title>
      <h1>Crédits à la consommation</h1>
      <Faq items={consumptionFaq} />
    </>
  );
}