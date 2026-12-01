import { Outlet } from "react-router";

// Aquí vivirán, fuera de las rutas: nav, curtain de barras, cursor de huella y modo CRT.
export default function RootLayout() {
  return <Outlet />;
}
