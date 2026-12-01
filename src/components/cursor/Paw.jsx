import { useEffect, useRef } from "react";
import "./Paw.css";

const PAW_PATH =
  "M16 15.5c-4 0-8.2 4.6-8.2 8 0 2.5 2 3.6 4 3.6 1.6 0 2.7-.9 4.2-.9s2.6.9 4.2.9c2 0 4-1.1 4-3.6 0-3.4-4.2-8-8.2-8z";
const TOES = [
  [6.6, 13.6, 2.2, 2.9],
  [11.9, 8, 2.3, 3.1],
  [20.1, 8, 2.3, 3.1],
  [25.4, 13.6, 2.2, 2.9],
];

function PawSvg({ filled }) {
  return (
    <svg viewBox="0 0 32 32" {...(filled ? { fill: "currentColor" } : { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinejoin: "round" })}>
      <path d={PAW_PATH} />
      {TOES.map(([cx, cy, rx, ry]) => (
        <ellipse key={cx} cx={cx} cy={cy} rx={rx} ry={ry} />
      ))}
    </svg>
  );
}

// Superficies claras sobre escenas de tinta (y al revés) para elegir el color de la huella.
const LIGHT = ".ficha, .tool-chip, .polaroid, .pc, .does li, .slide, .back";
const DARK = ".term, .dtags span, .tool-chip:hover";
const HOVER = "a, button, .slide, .pc, .tool-chip, .polaroid, input";

/**
 * Cursor de huella (solo con mouse) y huellitas al tocar/hacer clic.
 * Escribe al DOM directo: nada de estado de React por movimiento.
 */
export default function Paw() {
  const pawRef = useRef(null);
  const printRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const paw = pawRef.current;
    const printSvg = printRef.current.innerHTML;

    const stamp = (x, y, big) => {
      const p = document.createElement("div");
      p.className = `paw-print${big ? " paw-print--big" : ""}`;
      p.innerHTML = printSvg;
      p.style.left = `${x}px`;
      p.style.top = `${y}px`;
      p.style.setProperty("--r", `${Math.round(Math.random() * 50 - 25)}deg`);
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 900);
    };

    const onDown = (e) => {
      stamp(e.clientX, e.clientY, e.pointerType !== "mouse");
      if (fine) paw.classList.add("is-down");
    };
    const onUp = () => paw.classList.remove("is-down");
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    if (!fine) {
      return () => {
        window.removeEventListener("pointerdown", onDown);
        window.removeEventListener("pointerup", onUp);
      };
    }

    document.body.classList.add("paw-on");
    let x = -100;
    let y = -100;
    let cx = x;
    let cy = y;
    let seen = false;
    let raf = 0;

    const loop = () => {
      const k = reduced ? 1 : 0.28;
      cx += (x - cx) * k;
      cy += (y - cy) * k;
      paw.style.transform = `translate3d(${cx}px,${cy}px,0)`;
      raf = Math.abs(x - cx) > 0.3 || Math.abs(y - cy) > 0.3 ? requestAnimationFrame(loop) : 0;
    };

    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      if (!seen) {
        cx = x;
        cy = y;
        seen = true;
        paw.style.opacity = "1";
      }
      const el = document.elementFromPoint(x, y);
      let ink = false;
      if (el) {
        if (el.closest(".site-nav")) ink = root.dataset.navtone === "ink";
        else if (el.closest(LIGHT)) ink = false;
        else ink = el.closest("[data-tone]")?.dataset.tone === "ink";
        if (el.closest(DARK)) ink = true;
      }
      paw.classList.toggle("is-ink", ink);
      paw.classList.toggle("is-hover", Boolean(el?.closest(HOVER)));
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onLeave = () => {
      paw.style.opacity = "0";
    };
    const onEnter = () => {
      if (seen) paw.style.opacity = "1";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);

    return () => {
      cancelAnimationFrame(raf);
      document.body.classList.remove("paw-on");
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
    };
  }, []);

  return (
    <>
      <div ref={pawRef} className="paw" aria-hidden="true">
        <PawSvg />
      </div>
      <div ref={printRef} hidden>
        <PawSvg filled />
      </div>
    </>
  );
}
