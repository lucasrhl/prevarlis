import Faq from "../../components/sections/Faq";
import { newProjectFaq } from "../../data/faq";

export default function NewProject() {
  return (
    <>
      <title>Nouveau projet : trouver le bon financement | Prevarlis</title>
      <h1>Nouveau projet</h1>
      <Faq items={newProjectFaq} />
    </>
  );
}