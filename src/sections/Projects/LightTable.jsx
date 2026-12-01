import { useState } from "react";
import { Link } from "react-router";
import { useT } from "../../i18n/text.js";
import { useSceneRevealed } from "../../engine/hooks.js";
import { projectsByYear } from "../../data/projects.js";
import { site } from "../../data/site.js";
import SplitText from "../../components/ui/SplitText.jsx";
import Picture from "../../components/ui/Picture.jsx";
import Diagram from "../../components/ui/Diagram.jsx";
import "./LightTable.css";

const CATS = ["recientes", "fullstack", "frontend", "trabajo"];
const inCat = (p, c) => c === "recientes" || p.cats.includes(c);

/** Proyectos como diapositivas sobre una mesa de luz. Filtrar apaga las que no van. */
export default function LightTable() {
  const t = useT().projects;
  const revealed = useSceneRevealed();
  const [cat, setCat] = useState("recientes");

  return (
    <div className="lt">
      <div className="lt__head scene-fade">
        <div>
          <SplitText className="sh wonk">{t.title}</SplitText>
          <div className="lt__cats" role="group" aria-label={t.categories}>
            {CATS.map((c) => (
              <button key={c} type="button" className="lt__cat" aria-pressed={cat === c} onClick={() => setCat(c)}>
                {t.cats[c]}
                <sup>{projectsByYear.filter((p) => inCat(p, c)).length}</sup>
              </button>
            ))}
          </div>
        </div>
        <a className="lt__more" href={site.github} target="_blank" rel="noreferrer">
          {t.moreOnGithub}
        </a>
      </div>

      <div className={`lt__table${revealed ? " is-in" : ""}`}>
        {projectsByYear.map((p, k) => {
          const off = !inCat(p, cat);
          return (
            <Link
              key={p.slug}
              to={`/proyectos/${p.slug}`}
              className={`slide${off ? " is-off" : ""}`}
              style={{ "--i": k }}
              tabIndex={off ? -1 : undefined}
              aria-hidden={off || undefined}
            >
              <div className="slide__img">
                {p.diag ? (
                  <Diagram name={p.diag} />
                ) : (
                  <Picture src={p.imgs[0]} alt={t.shotOf(p.title)} sizes="(max-width: 640px) 45vw, 30vw" />
                )}
              </div>
              <div className="slide__cap">
                <b>{p.title}</b>
                <span>
                  {p.year} · {t.cats[p.cats[0]]}
                </span>
              </div>
              {p.work && <span className="slide__stamp">{t.workStamp}</span>}
              <span className="slide__go" aria-hidden="true">
                {t.open}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
