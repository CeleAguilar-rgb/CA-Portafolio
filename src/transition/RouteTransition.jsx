import { useEffect, useRef } from "react";
import { useBlocker, useLocation } from "react-router";
import { useReducedMotion } from "motion/react";
import { useT } from "../i18n/text.js";
import { projectBySlug } from "../data/projects.js";
import Curtain from "./Curtain.jsx";

const labelFor = (pathname, home) => {
  const m = pathname.match(/^\/proyectos\/([^/]+)/);
  return (m && projectBySlug(m[1])?.title) || home;
};

/**
 * Transición de barras entre rutas (no entre escenas ni cambios de hash).
 * Retiene la navegación con useBlocker hasta que la cortina tapa la pantalla, la deja pasar,
 * y destapa cuando la ruta nueva ya está montada. Funciona igual con enlaces y con atrás/adelante.
 */
export default function RouteTransition() {
  const t = useT().project;
  const reduced = useReducedMotion();
  const location = useLocation();
  const curtain = useRef(null);
  const prevPath = useRef(location.pathname);

  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) => !reduced && currentLocation.pathname !== nextLocation.pathname,
  );

  // 1) Navegación retenida: bajar la cortina y luego dejarla pasar.
  useEffect(() => {
    if (blocker.state !== "blocked") return;
    let alive = true;
    curtain.current.cover(labelFor(blocker.location.pathname, t.curtainHome)).then(() => {
      if (alive && blocker.state === "blocked") blocker.proceed();
    });
    return () => {
      alive = false;
    };
  }, [blocker, t]);

  // 2) La ruta nueva ya se montó: subir al inicio (si no va a una escena) y destapar.
  useEffect(() => {
    if (prevPath.current === location.pathname) return;
    prevPath.current = location.pathname;
    if (!location.hash) window.scrollTo(0, 0);
    curtain.current.uncover();
  }, [location.pathname, location.hash]);

  return <Curtain ref={curtain} />;
}
