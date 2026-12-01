import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import fullNormal from "@fontsource-variable/fraunces/files/fraunces-latin-full-normal.woff2?url";
import fullItalic from "@fontsource-variable/fraunces/files/fraunces-latin-full-italic.woff2?url";
import stdNormal from "@fontsource-variable/fraunces/files/fraunces-latin-standard-normal.woff2?url";
import stdItalic from "@fontsource-variable/fraunces/files/fraunces-latin-standard-italic.woff2?url";

import "./styles/fonts.css";
import "./styles/tokens.css";
import "./styles/base.css";
import App from "./app/App.jsx";

/*
 * Fraunces según el dispositivo:
 * - Con mouse: versión "full" (ejes SOFT y WONK para el efecto al pasar el cursor por los titulares).
 * - Táctil: versión "standard" (peso + tamaño óptico), unos 120 KB menos; el hover no existe ahí.
 * Se precargan la normal y la itálica latinas, que la portada usa de inmediato.
 */
function loadFraunces() {
  const hover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const urls = hover ? [fullNormal, fullItalic] : [stdNormal, stdItalic];
  for (const href of urls) {
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "font";
    link.type = "font/woff2";
    link.href = href;
    link.crossOrigin = "anonymous";
    document.head.appendChild(link);
  }
  if (hover) {
    import("@fontsource-variable/fraunces/full.css");
    import("@fontsource-variable/fraunces/full-italic.css");
  } else {
    import("@fontsource-variable/fraunces/standard.css");
    import("@fontsource-variable/fraunces/standard-italic.css");
  }
}
loadFraunces();

// El scroll lo manejan el motor de escenas y la cortina entre rutas.
if ("scrollRestoration" in history) history.scrollRestoration = "manual";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
