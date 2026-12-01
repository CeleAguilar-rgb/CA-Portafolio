import { Link, useParams } from "react-router";
import { projectBySlug } from "../../data/projects.js";
import NotFound from "../NotFound.jsx";
import SplitText from "../../components/ui/SplitText.jsx";

// Provisional: el reportaje completo llega en la fase 5.
export default function ProjectPage() {
  const { slug } = useParams();
  const project = projectBySlug(slug);
  if (!project) return <NotFound />;

  return (
    <main data-tone="ink" style={{ background: "var(--ink)", color: "var(--paper)", minHeight: "100svh", padding: "120px var(--gutter)" }}>
      <div className="wrap">
        <SplitText as="h1" className="wonk" style={{ fontSize: "clamp(70px, 14vw, 210px)", fontWeight: 500 }}>
          {project.title}
        </SplitText>
        <p>{project.desc.es}</p>
        <Link to="/#proyectos">← Volver al número</Link>
      </div>
    </main>
  );
}
