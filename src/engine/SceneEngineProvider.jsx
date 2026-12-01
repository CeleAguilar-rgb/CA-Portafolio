import { useLayoutEffect, useRef, useState } from "react";
import { createSceneEngine } from "./sceneEngine.js";
import { SceneEngineContext } from "./context.js";
import "./scenes.css";

export default function SceneEngineProvider({ children }) {
  const [engine] = useState(createSceneEngine);
  const spacerRef = useRef(null);

  // Los <Scene> hijos se registran antes (sus layout effects corren primero).
  useLayoutEffect(() => {
    engine.mount(spacerRef.current);
    return () => engine.unmount();
  }, [engine]);

  return (
    <SceneEngineContext.Provider value={engine}>
      {children}
      <div ref={spacerRef} className="scene-spacer" aria-hidden="true" />
    </SceneEngineContext.Provider>
  );
}
