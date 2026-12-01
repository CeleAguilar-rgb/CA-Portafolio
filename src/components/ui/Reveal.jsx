import { useRef } from "react";
import { m } from "motion/react";
import { useRevealSignal } from "../../engine/useRevealSignal.js";

const EASE_OUT = [0.2, 0.7, 0.2, 1];

const variants = {
  hidden: { opacity: 0, y: 30 },
  shown: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE_OUT, delay: i * 0.11 },
  }),
};

/**
 * Sube y aparece cuando su escena se revela (o al entrar en pantalla fuera de escenas).
 * i: posición en la cascada (cada paso son 110 ms).
 */
export default function Reveal({ as = "div", i = 0, active, className, style, children, ...rest }) {
  const ref = useRef(null);
  const shown = useRevealSignal(ref, active);
  const Tag = m[as];

  return (
    <Tag
      ref={ref}
      className={className}
      style={style}
      custom={i}
      variants={variants}
      initial="hidden"
      animate={shown ? "shown" : "hidden"}
      {...rest}
    >
      {children}
    </Tag>
  );
}
