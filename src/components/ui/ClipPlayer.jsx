import { useEffect, useRef, useState } from "react";
import { useSceneNear } from "../../engine/useRevealSignal.js";
import { useT } from "../../i18n/text.js";
import "./ClipPlayer.css";

/**
 * Fragmento corto de video, mudo y en bucle. No carga nada hasta que se toca (preload="none" + poster)
 * y se pausa solo cuando la escena queda lejos. Nunca arranca por su cuenta.
 */
export default function ClipPlayer({ src, poster, label }) {
  const t = useT().extras;
  const near = useSceneNear();
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const active = playing && near;

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (active) {
      v.play().catch(() => setPlaying(false));
    } else {
      v.pause();
    }
  }, [active]);

  return (
    <div className={`clip${active ? " is-playing" : ""}`}>
      <video
        ref={ref}
        src={near ? src : undefined}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
      />
      <button
        type="button"
        className="clip__btn"
        aria-pressed={active}
        aria-label={`${active ? t.pause : t.play}: ${label}`}
        onClick={() => setPlaying((p) => !p)}
      >
        <span className="clip__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
            {active ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5.5v13l11-6.5z" />}
          </svg>
        </span>
      </button>
    </div>
  );
}
