import { useActiveScene, useSceneIds } from "../../engine/hooks.js";
import "./SceneDots.css";

// Puntos de escena a la derecha (solo en pantallas angostas). El colofón cuenta como contacto.
export default function SceneDots({ max = 6 }) {
  const ids = useSceneIds();
  const { index } = useActiveScene();
  const count = Math.min(ids.length, max);
  const on = Math.min(index, count - 1);

  return (
    <div className="scene-dots" aria-hidden="true">
      {Array.from({ length: count }, (_, k) => (
        <i key={k} className={k === on ? "is-on" : undefined} />
      ))}
    </div>
  );
}
