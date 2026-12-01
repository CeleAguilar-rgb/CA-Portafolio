import { useContext } from "react";
import { Link } from "react-router";
import { SceneEngineContext } from "../../engine/context.js";

/**
 * Enlace a una escena de la revista. Dentro de la revista es un ancla (#id) que resuelve el motor;
 * fuera (página de proyecto) navega a /#id con el router.
 */
export default function SceneLink({ to, children, ...rest }) {
  const engine = useContext(SceneEngineContext);
  if (engine) {
    return (
      <a href={`#${to}`} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link to={`/#${to}`} {...rest}>
      {children}
    </Link>
  );
}
