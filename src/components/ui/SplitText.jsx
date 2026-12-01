import { useMemo, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { useRevealSignal } from "../../engine/useRevealSignal.js";
import { plainText, splitChildren } from "./splitChildren.jsx";
import "./SplitText.css";

/**
 * Titular cuyas letras entran girando y rebotando, una tras otra.
 * Se dispara con la escena (o al entrar en pantalla fuera de escenas). Acepta <em> dentro.
 * Con movimiento reducido se muestra el texto tal cual.
 */
export default function SplitText({ as: Tag = "h2", className = "", active, children, ...rest }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const shown = useRevealSignal(ref, active);
  const label = useMemo(() => plainText(children), [children]);
  const split = useMemo(() => splitChildren(children, "ch"), [children]);

  if (reduced) {
    return (
      <Tag ref={ref} className={className} {...rest}>
        {children}
      </Tag>
    );
  }

  return (
    <Tag ref={ref} className={`split ${shown ? "is-in" : ""} ${className}`.trim()} aria-label={label} {...rest}>
      <span aria-hidden="true">{split}</span>
    </Tag>
  );
}
