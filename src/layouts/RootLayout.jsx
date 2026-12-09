import { Outlet } from "react-router-dom";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

export default function RootLayout() {
  return (
    <>
      <div className="d-flex flex-column min-vh-100">
        <NavBar />
        <main className="container my-3 flex-grow-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </>
  );
}