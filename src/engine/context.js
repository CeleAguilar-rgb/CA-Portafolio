import { createContext } from "react";

export const SceneEngineContext = createContext(null);

// Id de la escena que contiene al componente (null fuera de una <Scene>).
export const SceneIdContext = createContext(null);
