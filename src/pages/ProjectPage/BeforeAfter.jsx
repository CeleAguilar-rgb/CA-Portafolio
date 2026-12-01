import { useState } from "react";
import { useT } from "../../i18n/text.js";
import Picture from "../../components/ui/Picture.jsx";

/** Comparador antes/después: un range invisible encima mueve la línea (teclado incluido). */
export default function BeforeAfter({ project }) {
  const t = useT().project;
  const [x, setX] = useState(50);

  return (
    <>
      <div className="ba" style={{ "--x": `${x}%` }}>
        <Picture src={project.ba.after} alt={`${t.after}: ${project.title}`} sizes="(max-width: 900px) 92vw, 760px" />
        <div className="ba__before">
          <Picture src={project.ba.before} alt={`${t.before}: ${project.title}`} sizes="(max-width: 900px) 92vw, 760px" />
        </div>
        <span className="ba__tag ba__tag--l">{t.before}</span>
        <span className="ba__tag ba__tag--r">{t.after}</span>
        <div className="ba__line" aria-hidden="true">
          <i />
        </div>
        <input type="range" min="0" max="100" value={x} aria-label={t.compare} onChange={(e) => setX(Number(e.target.value))} />
      </div>
      <p className="ba__cap">{t.compareHint}</p>
    </>
  );
}
