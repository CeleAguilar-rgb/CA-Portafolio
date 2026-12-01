import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router";
import SceneEngineProvider from "../engine/SceneEngineProvider.jsx";
import Scene from "../engine/Scene.jsx";
import { useGoToScene, useSceneRevealed } from "../engine/hooks.js";
import SceneDots from "../components/nav/SceneDots.jsx";
import { projectsData } from "../data/projects.js";
import "./Magazine.css";

// Provisional (fase 2): escenas de relleno para probar el motor. Las secciones reales llegan en la fase 4.
const SCENES = [
  { id: "inicio", tone: "paper", n: "00", title: "Portada" },
  { id: "sobre", tone: "ink", fx: "tear", n: "01", title: "Sobre mí" },
  { id: "herramientas", tone: "paper", fx: "blinds", n: "02", title: "Herramientas" },
  { id: "proyectos", tone: "ink", fx: "wave", n: "03", title: "Proyectos" },
  { id: "extras", tone: "paper", fx: "bubbles", n: "04", title: "Extras", tall: true },
  { id: "contacto", tone: "ink", fx: "shutter", n: "05", title: "Contacto" },
  { id: "colofon", tone: "ink", fx: "iris", n: "06", title: "Colofón" },
];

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

function PlaceholderScene({ id, n, title, fx, tall }) {
  const revealed = useSceneRevealed(id);
  return (
    <div className={`ph-scene${revealed ? " is-in" : ""}`}>
      <div className="wrap">
        <p className="ph-scene__kick">
          {n} · {fx ? `entra con ${fx}` : "sin transición"}
        </p>
        <h2 className="ph-scene__title wonk">{title}</h2>
        {id === "inicio" && (
          <nav className="ph-scene__links" aria-label="Escenas">
            {SCENES.slice(1).map((s) => (
              <a key={s.id} href={`#${s.id}`}>
                {s.title}
              </a>
            ))}
          </nav>
        )}
        {id === "proyectos" && (
          <ul className="ph-scene__links">
            {projectsData.map((p) => (
              <li key={p.slug}>
                <Link to={`/proyectos/${p.slug}`}>{p.title}</Link>
              </li>
            ))}
          </ul>
        )}
        {tall && (
          <div className="ph-scene__tall">
            {Array.from({ length: 8 }, (_, k) => (
              <p key={k}>Bloque {k + 1}: contenido más alto que la pantalla; se desplaza dentro de la escena antes de la siguiente.</p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Magazine() {
  return (
    <SceneEngineProvider>
      <HashSync />
      <SceneDots />
      <main>
        {SCENES.map((s) => (
          <Scene key={s.id} id={s.id} fx={s.fx} tone={s.tone} label={s.title}>
            <PlaceholderScene {...s} />
          </Scene>
        ))}
      </main>
    </SceneEngineProvider>
  );
}
