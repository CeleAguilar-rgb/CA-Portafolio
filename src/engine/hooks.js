import { useCallback, useContext, useEffect, useRef, useSyncExternalStore } from "react";
import { SceneEngineContext, SceneIdContext } from "./context.js";

function useEngine() {
  const engine = useContext(SceneEngineContext);
  if (!engine) throw new Error("Los hooks de escena necesitan <SceneEngineProvider>.");
  return engine;
}

/** Devuelve goTo(id, { instant }) para ir a una escena. */
export function useGoToScene() {
  const engine = useEngine();
  return useCallback((id, opts) => engine.goTo(id, opts), [engine]);
}

/** Escena actual (la que domina la pantalla): { index, id }. */
export function useActiveScene() {
  const engine = useEngine();
  const index = useSyncExternalStore(engine.subscribe, engine.getActiveIndex);
  const id = useSyncExternalStore(engine.subscribe, engine.getActiveId);
  return { index, id };
}

/** Ids de las escenas en orden. */
export function useSceneIds() {
  const engine = useEngine();
  return useSyncExternalStore(engine.subscribe, engine.getSceneIds);
}

/**
 * true desde que la escena entra lo suficiente (una sola vez). Úsalo para disparar reveals.
 * Sin id, usa la escena que contiene al componente.
 */
export function useSceneRevealed(id) {
  const engine = useEngine();
  const ownId = useContext(SceneIdContext);
  const target = id ?? ownId;
  return useSyncExternalStore(engine.subscribe, () => engine.isRevealed(target));
}

/**
 * Callback por frame ({ y, w, h, scenes, reduced }) para efectos atados al scroll.
 * `scenes` va en orden y cada una trae { id, start, inEnd, end }.
 * Debe escribir al DOM directamente; nunca llamar setState aquí.
 */
export function useSceneFrame(callback) {
  const engine = useEngine();
  const ref = useRef(callback);
  useEffect(() => {
    ref.current = callback;
  });
  useEffect(() => engine.onFrame((f) => ref.current(f)), [engine]);
}
