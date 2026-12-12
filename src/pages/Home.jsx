import Banner from "../components/sections/Banner";
import About from "../components/sections/About";
import ConsolidationServices from "../components/sections/ConsolidationServices";
import FinanceServices from "../components/sections/FinanceServices";
import KeyFigures from "../components/sections/KeyFigures";
import Faq from "../components/sections/Faq";
import { homeFaq } from "../data/faq";

export default function Home() {
  return (
    <>
      <title>Prevarlis | Courtier en crédits et financements</title>
      <Banner />
      <About />
      <div className="sides-backdrop">
        <div className="sides-panel">
          <ConsolidationServices />
          <FinanceServices />
        </div>
      </div>
      <KeyFigures />
      <Faq items={homeFaq} />
    </>
  );
}