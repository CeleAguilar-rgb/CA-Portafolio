import { Link } from "react-router";
import { useT } from "../../i18n/text.js";
import { coverProjects } from "../../data/projects.js";
import { site } from "../../data/site.js";
import { useCrt } from "../../components/cursor/crt.js";
import SceneLink from "../../components/nav/SceneLink.jsx";
import "./Colophon.css";

export default function Colophon() {
  const t = useT();
  const c = t.colophon;
  const toggleCrt = useCrt();

  return (
    <footer className="colophon">
      <div className="wrap">
        <div className="colophon__top">
          <div>
            <p className="colophon__big wonk">
              Cele<em>.</em>
            </p>
            <p className="colophon__line">{c.thanks}</p>
          </div>
          <nav className="colophon__cols" aria-label={c.sections}>
            <div>
              <h4>{c.sections}</h4>
              <SceneLink to="sobre">{t.nav.about}</SceneLink>
              <SceneLink to="herramientas">{t.nav.tools}</SceneLink>
              <SceneLink to="proyectos">{t.nav.projects}</SceneLink>
              <SceneLink to="extras">{t.nav.extras}</SceneLink>
            </div>
            <div>
              <h4>{c.projects}</h4>
              {coverProjects.map((p) => (
                <Link key={p.slug} to={`/proyectos/${p.slug}`}>
                  {p.title}
                </Link>
              ))}
            </div>
            <div>
              <h4>{c.online}</h4>
              <a href={site.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={site.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href={`mailto:${site.email}`}>{c.email}</a>
            </div>
          </nav>
        </div>
        <div className="colophon__bottom">
          <span>{c.rights}</span>
          <span className="colophon__actions">
            <button type="button" className="colophon__crt" onClick={toggleCrt}>
              {c.crt}
            </button>
            <SceneLink className="btn" to="inicio">
              {c.top}
            </SceneLink>
          </span>
        </div>
      </div>
    </footer>
  );
}
