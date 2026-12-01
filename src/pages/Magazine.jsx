import { useEffect, useRef } from "react";
import { useLocation } from "react-router";
import SceneEngineProvider from "../engine/SceneEngineProvider.jsx";
import Scene from "../engine/Scene.jsx";
import { useGoToScene } from "../engine/hooks.js";
import { useT } from "../i18n/text.js";
import Nav from "../components/nav/Nav.jsx";
import SceneDots from "../components/nav/SceneDots.jsx";
import Cover from "../sections/Cover/Cover.jsx";
import About from "../sections/About/About.jsx";
import Tools from "../sections/Tools/Tools.jsx";
import LightTable from "../sections/Projects/LightTable.jsx";
import Extras from "../sections/Extras/Extras.jsx";
import Contact from "../sections/Contact/Contact.jsx";
import Colophon from "../sections/Colophon/Colophon.jsx";

// Sincroniza el hash de la URL (/#proyectos) con el motor.
function HashSync() {
  const { hash } = useLocation();
  const goTo = useGoToScene();
  // Al montar (o re-montar en StrictMode) se salta sin animación; un cambio de hash posterior se anima.
  const handled = useRef(null);
  useEffect(() => {
    const id = hash.slice(1);
    const instant = handled.current === null || handled.current === hash;
    handled.current = hash;
    if (id) goTo(id, { instant });
  }, [hash, goTo]);
  return null;
}

/** El número completo: cada sección es una escena con su transición de entrada. */
export default function Magazine() {
  const t = useT().nav;
  return (
    <SceneEngineProvider>
      <title>Celeste Aguilar · Portafolio</title>
      <HashSync />
      <Nav />
      <SceneDots />
      <main>
        <Scene id="inicio" tone="paper" label={t.cover}>
          <Cover />
        </Scene>
        <Scene id="sobre" tone="ink" fx="tear" label={t.about}>
          <About />
        </Scene>
        <Scene id="herramientas" tone="paper" fx="blinds" label={t.tools}>
          <Tools />
        </Scene>
        <Scene id="proyectos" tone="ink" fx="wave" label={t.projects}>
          <LightTable />
        </Scene>
        <Scene id="extras" tone="paper" fx="bubbles" label={t.extras}>
          <Extras />
        </Scene>
        <Scene id="contacto" tone="ink" fx="shutter" label={t.contact}>
          <Contact />
        </Scene>
        <Scene id="colofon" tone="ink" fx="iris">
          <Colophon />
        </Scene>
      </main>
    </SceneEngineProvider>
  );
}
