import { useLayoutEffect, useMemo, useRef } from "react";
import { useSceneFrame } from "../../engine/hooks.js";
import { plainText, seeded, splitChildren } from "../../components/ui/splitChildren.jsx";
import "./Masthead.css";

/**
 * Cabecera de la portada. Las palabras entran al cargar; cuando la siguiente escena
 * empieza a entrar, cada letra sale volando hacia abajo con su propio giro.
 */
export default function Masthead({ children, className = "" }) {
  const ref = useRef(null);
  const chars = useRef([]);
  const label = useMemo(() => plainText(children), [children]);
  const split = useMemo(() => splitChildren(children, "mc"), [children]);

  // Dirección de vuelo de cada letra (estable entre renders).
  useLayoutEffect(() => {
    chars.current = [...ref.current.querySelectorAll(".mc")].map((el) => {
      const c = Number(el.dataset.c);
      return {
        el,
        x: seeded(c + 101) * 0.6 - 0.3,
        y: 0.15 + seeded(c + 202) * 0.9,
        r: seeded(c + 303) * 0.3 - 0.15,
        moved: false,
      };
    });
  }, [split]);

  useSceneFrame(({ y, h, scenes, reduced }) => {
    const next = scenes[1];
    if (!next) return;
    const my = reduced ? 0 : Math.max(0, y - next.start);
    if (my > h * 1.3) return; // ya no se ve: no tocar el DOM
    chars.current.forEach((c) => {
      if (my > 2) {
        c.el.style.transform = `translate(${(my * c.x).toFixed(1)}px,${(my * c.y).toFixed(1)}px) rotate(${(my * c.r).toFixed(1)}deg)`;
        c.moved = true;
      } else if (c.moved) {
        c.el.style.transform = "";
        c.moved = false;
      }
    });
  });

  return (
    <h1 ref={ref} className={`masthead wonk ${className}`.trim()} aria-label={label}>
      <span aria-hidden="true">{split}</span>
    </h1>
  );
}
