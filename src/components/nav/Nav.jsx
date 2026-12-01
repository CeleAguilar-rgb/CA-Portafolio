import { useLayoutEffect, useRef, useState } from "react";
import { useActiveScene } from "../../engine/hooks.js";
import { useT } from "../../i18n/text.js";
import IndexOverlay from "./IndexOverlay.jsx";
import LangToggle from "./LangToggle.jsx";
import "./Nav.css";

// La escena del colofón cuenta como "contacto" para el nav.
const navSceneId = (id) => (id === "colofon" ? "contacto" : id);

export default function Nav() {
  const t = useT().nav;
  const { id } = useActiveScene();
  const current = navSceneId(id);
  const [open, setOpen] = useState(false);
  const menuBtn = useRef(null);
  const linksRef = useRef(null);
  const indRef = useRef(null);

  const links = [
    ["sobre", t.about],
    ["herramientas", t.tools],
    ["proyectos", t.projects],
    ["extras", t.extras],
  ];

  // Píldora caramelo que se desliza bajo el enlace activo.
  useLayoutEffect(() => {
    const ind = indRef.current;
    const a = linksRef.current?.querySelector(`a[data-s="${current}"]`);
    if (!ind) return;
    if (a) {
      ind.style.left = `${a.offsetLeft}px`;
      ind.style.width = `${a.offsetWidth}px`;
      ind.style.opacity = "1";
    } else {
      ind.style.opacity = "0";
    }
  }, [current, t]);

  const close = () => {
    setOpen(false);
    menuBtn.current?.focus({ preventScroll: true });
  };

  return (
    <>
      <nav className="site-nav" aria-label={t.label}>
        <a className="site-nav__brand" href="#inicio">
          Cele<em>.</em>
        </a>
        <div className="site-nav__links" ref={linksRef}>
          <span className="site-nav__ind" ref={indRef} aria-hidden="true" />
          {links.map(([s, label]) => (
            <a
              key={s}
              href={`#${s}`}
              data-s={s}
              className={current === s ? "is-on" : undefined}
              aria-current={current === s ? "true" : undefined}
            >
              {label}
            </a>
          ))}
        </div>
        <LangToggle className="site-nav__lang" />
        <a className="site-nav__cta" href="#contacto">
          {t.cta}
        </a>
        <button
          ref={menuBtn}
          type="button"
          className="site-nav__menu"
          aria-expanded={open}
          aria-controls="index-overlay"
          onClick={() => setOpen(true)}
        >
          <i aria-hidden="true" />
          {t.menu}
        </button>
      </nav>
      <IndexOverlay open={open} current={current} onClose={close} />
    </>
  );
}
