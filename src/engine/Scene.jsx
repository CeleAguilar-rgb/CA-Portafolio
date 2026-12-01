import { useContext, useLayoutEffect, useRef } from "react";
import { SceneEngineContext, SceneIdContext } from "./context.js";

/**
 * Escena a pantalla completa dentro de <SceneEngineProvider>.
 * fx: tear | blinds | wave | bubbles | shutter | iris (sin fx para la primera).
 * tone: paper | ink (fondo y color de la escena; también tiñe el nav).
 */
export default function Scene({ id, fx, tone = "paper", className = "", label, children }) {
  const engine = useContext(SceneEngineContext);
  const elRef = useRef(null);
  const innerRef = useRef(null);

  useLayoutEffect(() => {
    if (!engine) return;
    return engine.register(elRef.current, innerRef.current, { id, fx, tone });
  }, [engine, id, fx, tone]);

  return (
    <section
      ref={elRef}
      id={id}
      className={`scene ${className}`.trim()}
      data-tone={tone}
      data-fx={fx}
      aria-label={label}
    >
      <div ref={innerRef} className="scene__inner">
        <SceneIdContext.Provider value={id}>{children}</SceneIdContext.Provider>
      </div>
    </section>
  );
}
