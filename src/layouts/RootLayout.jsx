import { Outlet } from "react-router-dom";
import NavBar from "../components/NavBar";

export default function RootLayout() {
  return (
    <>
      <NavBar />
      <div className="container my-3">
        <Outlet />
      </div>
    </>
  );
}