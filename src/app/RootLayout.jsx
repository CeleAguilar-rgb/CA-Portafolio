import { Outlet } from "react-router";
import ProgressBar from "../components/nav/ProgressBar.jsx";

// Aquí vivirán, fuera de las rutas: nav, curtain de barras, cursor de huella y modo CRT.
export default function RootLayout() {
  return (
    <>
      <ProgressBar />
      <Outlet />
    </>
  );
}
