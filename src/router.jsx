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

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      {
        path: "finance-new-need",
        children: [
          // /finance-new-need seul redirige vers la première page
          { index: true, element: <Navigate to="inheritance-financing" replace /> },
          { path: "inheritance-financing", element: <InheritanceFinancing /> },
          { path: "lifetime-mortgage-loan", element: <LifetimeMortgageLoan /> },
          { path: "mortgage-loan", element: <MortgageLoan /> },
          { path: "redemption-balance", element: <RedemptionBalance /> },
        ],
      },
      {
        path: "credit-consolidation",
        children: [
          { index: true, element: <Navigate to="consumption" replace /> },
          { path: "consumption", element: <Consumption /> },
          { path: "new-project", element: <NewProject /> },
        ],
      },
      { path: "contact", element: <Contact /> },
    ],
  },
]);