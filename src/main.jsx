import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import frauncesUrl from "@fontsource-variable/fraunces/files/fraunces-latin-full-normal.woff2?url";

import "./styles/fonts.css";
import "./styles/tokens.css";
import "./styles/base.css";
import App from "./app/App.jsx";

// Precarga la Fraunces de la portada para que el titular no cambie de fuente al aparecer.
const preload = document.createElement("link");
preload.rel = "preload";
preload.as = "font";
preload.type = "font/woff2";
preload.href = frauncesUrl;
preload.crossOrigin = "anonymous";
document.head.appendChild(preload);

// El scroll lo manejan el motor de escenas y la cortina entre rutas.
if ("scrollRestoration" in history) history.scrollRestoration = "manual";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
