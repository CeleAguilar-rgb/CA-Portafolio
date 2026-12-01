import { useEffect, useRef } from "react";
import { useT } from "../../i18n/text.js";
import "./IndexOverlay.css";

/**
 * Índice a pantalla completa (celular y tablet). Se abre como un círculo desde el botón.
 * La animación es CSS (clip-path + escalonado), no motion: es un solo cambio de clase.
 */
export default function IndexOverlay({ open, current, onClose }) {
  const t = useT().nav;
  const closeRef = useRef(null);

  const items = [
    ["inicio", t.cover],
    ["sobre", t.about],
    ["herramientas", t.tools],
    ["proyectos", t.projects],
    ["extras", t.extras],
    ["contacto", t.contact],
  ];

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const focusTimer = setTimeout(() => closeRef.current?.focus(), 300);
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div
      id="index-overlay"
      className={`index-overlay${open ? " is-open" : ""}`}
      data-tone="ink"
      role="dialog"
      aria-modal="true"
      aria-label={t.indexTitle}
      inert={!open}
      onClick={(e) => {
        if (e.target.closest("a")) onClose();
      }}
    >
      <button ref={closeRef} type="button" className="index-overlay__close" onClick={onClose}>
        {t.close}
      </button>
      <p className="index-overlay__label">{t.indexTitle}</p>
      {items.map(([s, label], i) => (
        <a key={s} href={`#${s}`} className={current === s ? "is-on" : undefined} style={{ "--i": i }}>
          <b>{String(i).padStart(2, "0")}</b>
          <span>{label}</span>
        </a>
      ))}
    </div>
  );
}
