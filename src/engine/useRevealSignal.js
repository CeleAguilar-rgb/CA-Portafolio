import { useContext, useSyncExternalStore } from "react";
import { useInView } from "motion/react";
import { SceneEngineContext, SceneIdContext } from "./context.js";

const noopSubscribe = () => () => {};

/**
 * ¿Debe mostrarse ya este elemento?
 * - `active` explícito manda.
 * - Dentro de una <Scene>: cuando la escena se revela (el motor la marca al entrar).
 * - Fuera de escenas (página de proyecto): cuando entra en pantalla.
 */
export function useRevealSignal(ref, active, { amount = 0.3 } = {}) {
  const engine = useContext(SceneEngineContext);
  const sceneId = useContext(SceneIdContext);
  const inScene = Boolean(engine && sceneId);

  const sceneRevealed = useSyncExternalStore(
    inScene ? engine.subscribe : noopSubscribe,
    () => (inScene ? engine.isRevealed(sceneId) : false),
  );
  const inView = useInView(ref, { once: true, amount });

  if (active !== undefined) return active;
  return inScene ? sceneRevealed : inView;
}

/**
 * ¿Ya puede cargar recursos pesados (imágenes)? Dentro de una <Scene>: cuando la escena está
 * cerca de la actual (las escenas son fijas, así que `loading="lazy"` no sirve). Fuera: siempre.
 */
export function useSceneNear() {
  const engine = useContext(SceneEngineContext);
  const sceneId = useContext(SceneIdContext);
  const inScene = Boolean(engine && sceneId);
  return useSyncExternalStore(
    inScene ? engine.subscribe : noopSubscribe,
    () => (inScene ? engine.isNear(sceneId) : true),
  );
}
