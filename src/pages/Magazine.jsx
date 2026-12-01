import { Link } from "react-router";
import { projectsData } from "../data/projects.js";

// Provisional: aquí se montará el motor de escenas (fase 2).
export default function Magazine() {
  return (
    <main data-tone="paper" style={{ padding: "120px var(--gutter)" }}>
      <div className="wrap">
        <h1 className="wonk" style={{ fontSize: "clamp(54px, 10vw, 150px)", fontWeight: 500 }}>
          Celeste <em>Aguilar</em>
        </h1>
        <p>Portafolio v2 en construcción.</p>
        <ul>
          {projectsData.map((p) => (
            <li key={p.slug}>
              <Link to={`/proyectos/${p.slug}`}>{p.title}</Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
