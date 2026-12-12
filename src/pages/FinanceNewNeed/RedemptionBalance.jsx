import Faq from "../../components/sections/Faq";
import { redemptionBalanceFaq } from "../../data/faq";

export default function RedemptionBalance() {
  return (
    <>
      <title>Rachat de soulte : divorce, succession, indivision | Prevarlis</title>
      <h1>Rachat de soulte</h1>
      <Faq items={redemptionBalanceFaq} />
    </>
  );
}