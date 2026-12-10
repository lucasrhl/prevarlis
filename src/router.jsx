import { createBrowserRouter, Navigate } from "react-router-dom";
import RootLayout from "./layouts/RootLayout";
import Home from "./pages/Home";
import Consumption from "./pages/CreditConsolidation/Consumption";
import NewProject from "./pages/CreditConsolidation/NewProject";
import InheritanceFinancing from "./pages/FinanceNewNeed/InheritanceFinancing";
import LifetimeMortgageLoan from "./pages/FinanceNewNeed/LifetimeMortgageLoan";
import MortgageLoan from "./pages/FinanceNewNeed/MortgageLoan";
import RedemptionBalance from "./pages/FinanceNewNeed/RedemptionBalance";
import Contact from "./pages/Contact";
import ErrorPage from "./pages/ErrorPage";
import LegalNotice from "./pages/LegalNotice";
import PrivacyPolicy from "./pages/PrivacyPolicy";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      {
        path: "financer-un-projet",
        children: [
          // /financer-un-projet seul redirige vers la première page
          { index: true, element: <Navigate to="financer-une-succession" replace /> },
          { path: "pret-hypothecaire", element: <MortgageLoan /> },
          { path: "pret-viager-hypothecaire", element: <LifetimeMortgageLoan /> },
          { path: "rachat-de-soulte", element: <RedemptionBalance /> },
          { path: "financer-une-succession", element: <InheritanceFinancing /> },
        ],
      },
      {
        path: "regrouper-mes-credits",
        children: [
          { index: true, element: <Navigate to="credits-a-la-consommation" replace /> },
          { path: "credits-a-la-consommation", element: <Consumption /> },
          { path: "nouveau-projet", element: <NewProject /> },
        ],
      },
      { path: "contact", element: <Contact /> },
      { path: "mentions-legales", element: <LegalNotice /> },
      { path: "politique-de-confidentialite", element: <PrivacyPolicy /> },
    ],
  },
]);