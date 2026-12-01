import { useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { useLang, useT, tx } from "../../i18n/text.js";
import BrowserFrame from "../../components/ui/BrowserFrame.jsx";
import Picture from "../../components/ui/Picture.jsx";

/** Galería deslizable (scroll-snap) con flechas, contador y teclado. */
export default function Gallery({ project }) {
  const t = useT().project;
  const lang = useLang();
  const reduced = useReducedMotion();
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);
  const n = project.imgs.length;
  const caps = tx(project.caps, lang) || [];

  const go = (k) => {
    const el = trackRef.current;
    const target = Math.max(0, Math.min(n - 1, k));
    el.scrollTo({ left: target * el.clientWidth, behavior: reduced ? "auto" : "smooth" });
  };

  const onKey = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(index + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(index - 1);
    }
  };

  return (
    <div className="gal">
      <div
        ref={trackRef}
        className="gal__track"
        tabIndex={0}
        aria-label={t.galleryOf(project.title)}
        onKeyDown={onKey}
        onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
      >
        {project.imgs.map((img, k) => (
          <figure key={k} className="gal__slide">
            <BrowserFrame>
              <Picture src={img} alt={t.shotAlt(project.title)} sizes="(max-width: 900px) 92vw, 760px" />
            </BrowserFrame>
            <figcaption>
              <b>{t.fig(k + 1)}</b> — {caps[k] || (k ? t.otherShot(project.title) : t.mainShot(project.title))}
            </figcaption>
          </figure>
        ))}
      </div>
      {n > 1 && (
        <div className="gal__ctl">
          <button type="button" className="gal__btn" aria-label={t.prevImg} onClick={() => go(index - 1)} disabled={index === 0}>
            ←
          </button>
          <span className="gal__count" aria-live="polite">
            {index + 1} / {n}
          </span>
          <button type="button" className="gal__btn" aria-label={t.nextImg} onClick={() => go(index + 1)} disabled={index === n - 1}>
            →
          </button>
        </div>
      )}
    </div>
  );
}
