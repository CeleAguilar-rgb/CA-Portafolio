import { Link, useParams } from "react-router";
import { projectsData } from "../../data/projects.js";
import NotFound from "../NotFound.jsx";

// Provisional: el reportaje completo llega en la fase 5.
export default function ProjectPage() {
  const { slug } = useParams();
  const project = projectsData.find((p) => p.slug === slug);
  if (!project) return <NotFound />;

  return (
    <main data-tone="ink" style={{ background: "var(--ink)", color: "var(--paper)", minHeight: "100svh", padding: "120px var(--gutter)" }}>
      <div className="wrap">
        <h1 className="wonk" style={{ fontSize: "clamp(70px, 14vw, 210px)", fontWeight: 500 }}>
          {project.title}
        </h1>
        <p>{project.description.es}</p>
        <Link to="/#proyectos">← Volver al número</Link>
      </div>
    </main>
  );
}
