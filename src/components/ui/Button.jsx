import { useRef } from "react";
import { Link } from "react-router";
import "./Button.css";

const canMagnet = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Botón-píldora. href que empieza con "/" usa el router; "#escena" lo resuelve el motor;
 * "http…" abre fuera. magnetic: se deja atraer por el cursor (solo con mouse).
 */
export default function Button({ href, solid = false, magnetic = false, className = "", children, onClick, ...rest }) {
  const ref = useRef(null);
  const cls = `btn${solid ? " btn--solid" : ""} ${className}`.trim();

  const magnetProps = magnetic
    ? {
        onPointerMove: (e) => {
          if (!canMagnet()) return;
          const el = ref.current;
          const r = el.getBoundingClientRect();
          el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.3}px,${(e.clientY - r.top - r.height / 2) * 0.45}px)`;
        },
        onPointerLeave: () => {
          if (ref.current) ref.current.style.transform = "";
        },
      }
    : {};

  if (!href) {
    return (
      <button ref={ref} type="button" className={cls} onClick={onClick} {...magnetProps} {...rest}>
        {children}
      </button>
    );
  }
  if (href.startsWith("/")) {
    return (
      <Link ref={ref} to={href} className={cls} onClick={onClick} {...magnetProps} {...rest}>
        {children}
      </Link>
    );
  }
  const external = /^https?:/.test(href);
  return (
    <a
      ref={ref}
      href={href}
      className={cls}
      onClick={onClick}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      {...magnetProps}
      {...rest}
    >
      {children}
    </a>
  );
}
