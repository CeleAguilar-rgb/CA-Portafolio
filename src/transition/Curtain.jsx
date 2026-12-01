import { useImperativeHandle, useRef } from "react";
import "./Curtain.css";

const COLORS = ["#1C1917", "#6B4A35", "#2E2926", "#C98B5B", "#1C1917", "#A68F76", "#1C1917"];
const EASE = "cubic-bezier(.76,0,.24,1)";
const STEP = 55; // ms entre barras
const DOWN = 480;
const UP = 520;

const settle = (anims) => Promise.all(anims.map((a) => a.finished.catch(() => {})));

/**
 * Cortina de barras para cambiar de ruta. API imperativa vía `ref`:
 *   await ref.current.cover(label)  → las barras bajan en desorden y aparece el título
 *   await ref.current.uncover()     → las barras siguen bajando y se van
 * Usa la Web Animations API (sin estado de React).
 */
export default function Curtain({ ref }) {
  const rootRef = useRef(null);
  const state = useRef({ covered: false, order: [], covering: null });

  useImperativeHandle(ref, () => {
    async function coverNow(label) {
      const root = rootRef.current;
      const bars = [...root.querySelectorAll(".curtain__bar")];
      const span = root.querySelector(".curtain__label");
      span.textContent = label;
      if (state.current.covered) return;
      state.current.covered = true;
      state.current.order = bars.map((_, i) => i).sort(() => Math.random() - 0.5);
      span.animate(
        [
          { opacity: 0, transform: "scale(.6) rotate(-8deg)", letterSpacing: ".4em" },
          { opacity: 1, transform: "scale(1) rotate(-3deg)", letterSpacing: "0em", offset: 0.35 },
          { opacity: 1, transform: "scale(1.05) rotate(-3deg)", offset: 0.65 },
          { opacity: 0, transform: "scale(1.5) rotate(4deg)", letterSpacing: ".2em" },
        ],
        { duration: 1500, delay: 250, easing: "ease-out" },
      );
      await settle(
        bars.map((b, i) =>
          b.animate([{ transform: "translateY(-105%) rotate(-4deg)" }, { transform: "translateY(0) rotate(0)" }], {
            duration: DOWN,
            delay: state.current.order[i] * STEP,
            easing: EASE,
            fill: "forwards",
          }),
        ),
      );
    }

    return {
      // Si ya está bajando, devuelve la misma promesa (StrictMode ejecuta los efectos dos veces).
      cover(label) {
        if (!state.current.covering) {
          state.current.covering = coverNow(label).finally(() => {
            state.current.covering = null;
          });
        }
        return state.current.covering;
      },

      async uncover() {
        if (state.current.covering) await state.current.covering;
        if (!state.current.covered) return;
        state.current.covered = false;
        const bars = [...rootRef.current.querySelectorAll(".curtain__bar")];
        await settle(
          bars.map((b, i) =>
            b.animate([{ transform: "translateY(0) rotate(0)" }, { transform: "translateY(105%) rotate(4deg)" }], {
              duration: UP,
              delay: 350 + state.current.order[i] * STEP,
              easing: EASE,
              fill: "forwards",
            }),
          ),
        );
      },
    };
  }, []);

  return (
    <div ref={rootRef} className="curtain" aria-hidden="true">
      {COLORS.map((c, i) => (
        <div
          key={i}
          className="curtain__bar"
          style={{ left: `${(i * 100) / COLORS.length}%`, width: `${100 / COLORS.length + 0.4}%`, background: c }}
        />
      ))}
      <span className="curtain__label" />
    </div>
  );
}
