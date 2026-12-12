import Banner from "../components/sections/Banner";
import About from "../components/sections/About";
import ConsolidationServices from "../components/sections/ConsolidationServices";
import FinanceServices from "../components/sections/FinanceServices";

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
    </>
  );
}