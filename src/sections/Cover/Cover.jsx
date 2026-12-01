import { Link } from "react-router";
import { useLang, useT, tx } from "../../i18n/text.js";
import { coverProjects } from "../../data/projects.js";
import Button from "../../components/ui/Button.jsx";
import Masthead from "./Masthead.jsx";
import Terminal from "./Terminal.jsx";
import "./Cover.css";

export default function Cover() {
  const t = useT().cover;
  const lang = useLang();

  return (
    <div className="cover">
      <div className="wrap">
        <div className="cover__top">
          <span>{t.vol}</span>
          <span>{t.topic}</span>
          <span>{t.edition}</span>
        </div>
        <Masthead>
          Celeste <em>Aguilar</em>
        </Masthead>
        <p className="cover__tag">{t.tagline}</p>

        <div className="cover__grid">
          <div className="cover__lines">
            <h3>{t.inThisIssue}</h3>
            {coverProjects.map((p, i) => (
              <Link key={p.slug} to={`/proyectos/${p.slug}`}>
                <b>{String(i + 1).padStart(2, "0")}</b>
                <strong>{p.title}</strong>
                <span>{tx(p.cover, lang)}</span>
              </Link>
            ))}
            <a href="#extras">
              <b>+</b>
              <strong>{t.extrasTitle}</strong>
              <span>{t.extrasDesc}</span>
            </a>
          </div>

          <div className="cover__term">
            <Terminal />
          </div>

          <div className="cover__side">
            <p className="cover__lead">{t.lead}</p>
            <div className="btn-row">
              <Button href="#proyectos" solid magnetic>
                {t.seeProjects}
              </Button>
              <Button href="#contacto" magnetic>
                {t.contact}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
