import { Outlet } from "react-router";
import { LazyMotion, MotionConfig } from "motion/react";
import ProgressBar from "../components/nav/ProgressBar.jsx";
import Paw from "../components/cursor/Paw.jsx";
import CrtMode from "../components/cursor/CrtMode.jsx";
import RouteTransition from "../transition/RouteTransition.jsx";

const loadMotionFeatures = () => import("./motionFeatures.js").then((m) => m.default);

// Fuera de las rutas: barra de progreso, cortina de barras, cursor de huella y modo CRT.
// LazyMotion strict: usar siempre `m.*` (no `motion.*`); las funciones se cargan aparte.
export default function RootLayout() {
  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <ProgressBar />
        <Outlet />
        <RouteTransition />
        <Paw />
        <CrtMode />
      </MotionConfig>
    </LazyMotion>
  );
}
