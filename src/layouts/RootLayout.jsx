import { Outlet, useMatch } from "react-router-dom";
import NavBar from "../components/layout/NavBar";
import Footer from "../components/layout/Footer";

export default function RootLayout() {
  // L'accueil gère lui-même sa largeur (bannière pleine largeur)
  const isHome = useMatch("/") !== null;

  return (
    <>
      <div className="d-flex flex-column min-vh-100">
        <NavBar />
        <main className={isHome ? "flex-grow-1" : "container my-3 flex-grow-1"}>
          <Outlet />
        </main>
        <Footer />
      </div>
    </>
  );
}
