import { Link } from "react-router";
import { useT } from "../../i18n/text.js";
import { coverProjects } from "../../data/projects.js";
import { site } from "../../data/site.js";
import { useCrt } from "../../components/cursor/crt.js";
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
              <a href="#sobre">{t.nav.about}</a>
              <a href="#herramientas">{t.nav.tools}</a>
              <a href="#proyectos">{t.nav.projects}</a>
              <a href="#extras">{t.nav.extras}</a>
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
            <a className="btn" href="#inicio">
              {c.top}
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
