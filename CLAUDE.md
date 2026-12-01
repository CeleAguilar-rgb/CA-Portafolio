# CA-Portafolio · v2

Portafolio de Celeste Aguilar. React 19 + Vite. Prototipo de referencia: https://claude.ai/artifact/MYRqaoqc4HALye2oLvjocC (léelo con la herramienta de artefactos, no con fetch).

## Concepto

- Revista vintage que se hojea con scroll. **No es una página larga**: cada sección es una escena fija a pantalla completa; la siguiente entra encima con su transición y la anterior se encoge (scale ~0.93) y oscurece (`--dim` hasta 0.6).
- Orden y transición de entrada: Portada (sin fx) → Sobre mí (`tear`, papel rasgado) → Herramientas (`blinds`, persianas) → Proyectos (`wave`, ola) → Extras (`bubbles`, burbujas) → Contacto (`shutter`, compuertas) → Colofón/footer (`iris`).
- Entre escenas hay una pausa de scroll a propósito ("aire"): entrada `T = 1.15 × vh`, pausa `0.85 × vh`, más el contenido que sobre de la escena (se desplaza dentro de ella).
- La página de cada proyecto es de lectura normal (sin escenas): portada del reportaje, cuerpo con capitular y cita del reto, "Lo que hace", galería con flechas, antes/después arrastrable (si hay `ba`), ficha técnica sticky, siguiente reportaje.
- En celular debe sentirse igual de "cine": portada que cabe en una pantalla, mesa de luz en 2 columnas, huellita al tocar, puntos de escena a la derecha.

### Descartado (no reintroducir)
Inclinación de elementos según velocidad del scroll · carrusel horizontal de proyectos (Proyectos es **mesa de luz**) · etiquetas de "Transición:" · grano animado · dorado amarillo.

## Diseño

- Paleta: tinta `#1C1917`, papel `#F3ECE0`, café `#6B4A35` y **un solo acento caramelo `#C98B5B`**. Neutros de apoyo del prototipo: `--char #2E2926`, `--sheet #FAF6EE`, `--bone #E2D6C3`, `--pillow #A68F76`.
- Tipografía: Fraunces (variable, ejes SOFT/WONK; `.wonk:hover` los activa) + Nunito.
- Cada escena tiene `data-tone="paper|ink"`; el nav y el cursor cambian de tono según la escena activa (`html[data-navtone]`).
- Grano estático sutil (PNG pequeño en mosaico, no SVG `feTurbulence` a pantalla completa).
- Respetar `prefers-reduced-motion`: progreso salta a 0/1, sin curtain, sin magnetismo ni letras voladoras.

## Arquitectura

### Estructura
```
src/
  main.jsx
  app/        App.jsx · routes.jsx · RootLayout.jsx
  engine/     SceneEngineProvider.jsx · Scene.jsx · transitions.js · hooks.js
  transition/ Curtain.jsx · useCurtainNavigation.js
  i18n/       LanguageProvider.jsx · es.js · en.js
  data/       projects.js · tools.js · experience.js · extras.js · toolIcons.js
  components/ nav/ (Nav, IndexOverlay, SceneDots, ProgressBar)
              cursor/ (PawCursor, PawPrints)
              ui/ (Button, Magnetic, ToolChip, BrowserFrame, SplitText)
  sections/   Cover/ (Terminal) · About · Tools · Projects/ (LightTable) · Extras · Contact · Colophon
  pages/      Magazine.jsx · ProjectPage/ (Gallery, BeforeAfter, TechSheet, NextProject) · NotFound.jsx
  styles/     tokens.css · base.css · fonts.css
  assets/img/
```
Estilos: CSS plano co-localizado (`Componente.css` junto al `.jsx`) + tokens globales. No CSS Modules (los selectores por tono `[data-tone=ink] …` cruzan componentes).

### Motor de escenas (hook propio, scroll nativo)
- **Sin GSAP ScrollTrigger y sin Lenis.** Todas las escenas son `position: fixed`; un spacer da el largo total; un loop rAF reparte el progreso. Portar la lógica de `layout()`/`tick()` del prototipo.
- `SceneEngineProvider` guarda refs (escenas, spacer) y en cada frame escribe **directo al DOM**: `--p`, `--dim`, `transform`, clip-path/máscara. Nunca `setState` por frame.
- A React solo llegan cambios discretos vía `useSyncExternalStore`: escena activa (nav, puntos, tono) y "revelada" por escena (una vez, cuando `p ≥ 0.35`).
- API: `<Scene id fx tone>`, `useGoToScene()`, `useActiveScene()`, `useSceneRevealed(id)`, `useSceneFrame(cb)` (suscriptores por frame, p. ej. letras de la portada que salen volando).
- Saltos de rueda: suavizar interpolando (lerp) el progreso dentro del motor. Si algún día no basta, Lenis entraría como fuente de scroll sin tocar el resto.
- `transitions.js`: las 6 fx como funciones puras `(el, p, w, h, quality)`. En táctil `quality` baja: polígonos cada 60px (no 30), 5 burbujas (no 9).
- Solo se escribe en las 2 escenas visibles; el resto `visibility:hidden` + `inert`.
- Relayout en resize (ignorar cambios de alto < 150px por la barra del navegador móvil), `document.fonts.ready` y `load`. Debe ser idempotente con StrictMode.
- El motor solo se monta en `/` (Magazine); al salir quita la clase `stage` del body.

### framer-motion → paquete `motion`
- Importar de `motion/react` con `LazyMotion` + `domAnimation` y el componente `m`.
- Úsalo para: índice superpuesto (AnimatePresence), cambio de pestaña en Herramientas, filtro de la mesa de luz, reveals, curtain (`useAnimate`).
- Los reveals se disparan con `useSceneRevealed`, **no** con `whileInView` (las escenas fijas siempre están "en vista"). Nada ligado al scroll pasa por motion: eso es del motor.

### Rutas (react-router v7, modo librería)
- `/` revista, con hash por escena (`/#proyectos`) → `goToScene`.
- `/proyectos/:slug` página del proyecto (lazy).
- `*` 404 con el mismo estilo.
- Curtain de barras en `RootLayout`, fuera de las rutas, con patrón `displayLocation`: cambia la URL → tapar → cambiar ruta mostrada → destapar. Así funciona igual con links, atrás/adelante y comandos de la terminal (`ver miauchat`).
- Al volver a `/` desde un proyecto, restaurar el scroll guardado (la mesa de luz).
- Hosting: **Vercel**. `vercel.json` con rewrite SPA de todas las rutas a `/index.html`.

### Idioma ES/EN
- `LanguageProvider`: localStorage → `navigator.language` → `es`. Actualiza `<html lang>`. Sin prefijo de idioma en la URL (opcional `?lang=en` para compartir).
- `useT()` para textos de interfaz (`i18n/es.js`, `i18n/en.js`). El contenido vive en `data/` con campos `{ es, en }`.

### Contenido
- Reales (`src/data/projects.js`): **MiauChat, EXPO LMAD, Pixplore, VinculaPSI, Kairo, Komorebi** y el caso de trabajo **Marketing AI** (sin capturas: usa el diagrama SVG `diag: 'arch'` de `components/ui/Diagram.jsx`). Capturas de VinculaPSI y Kairo tomadas con Playwright; las de Kairo son del modo demo. Ya no queda contenido de ejemplo (`demo: true` sigue soportado por si se agrega).
- Extras: fotos, stop motion, ilustración y animación reales (`src/assets/img/extras/`). Los videos van como fragmentos de ~6 s sin audio (`src/assets/video/`, ~60-250 KB cada uno) con `components/ui/ClipPlayer.jsx`: no cargan ni reproducen hasta que se toca el botón. No subir los videos completos.
- Portada: "En este número" sale de `coverOrder` en `projects.js` (Kairo, VinculaPSI, EXPO LMAD, MiauChat).
- Logo de la pestaña: `public/favicon.svg` (C en papel sobre tinta con punto caramelo) + `favicon-32.png` y `apple-touch-icon.png`.
- Proyecto: `slug, cat[], work, year, prod, role, focus, desc, challenge, features[], tech[], link, repo, imgs[], caps[], ba?{before,after}, diag?` (textos en `{es,en}`).

### Íconos
`react-icons/si` (Simple Icons) con mapa explícito en `data/toolIcons.js` (nombre de herramienta → componente) para empaquetar solo lo usado; si no hay ícono, monograma de 2 letras. Huella y flechas como SVG propios. Nada de íconos por CDN en runtime.

### Rendimiento móvil
- Imágenes: `vite-imagetools` → AVIF/WebP en varios tamaños con `<picture>`, `loading="lazy"` fuera de la portada.
- Fuentes self-hosted: `@fontsource-variable/fraunces` (con SOFT/WONK) y `@fontsource-variable/nunito`, con preload. Sin `@import` de Google Fonts.
- Cursor de huella solo con `pointer: fine`; en táctil solo huellita al tocar. Botones magnéticos solo `pointer: fine`.
- Alturas con `svh`/`lvh`. Probar en celular real.

## Limpieza v1 → v2
Hecha en la fase 1 (AOS, plantilla de Vite, componentes y CSS de v1, ruido e íconos PNG; `Diseño base/` movido a `D:\Proyectos personales\CA-Portafolio-diseno-base\`).
En la fase 4: `translations.js` reemplazado por `i18n/`; las imágenes viven en `src/assets/img/` (las reales vienen del repo; las de `demo/` del prototipo). Komorebi sigue comentado al final de `projects.js` (no listo; su imagen ya está en `assets/img/projects/`).

## Convenciones
- Tokens en `src/styles/tokens.css`. El acento se llama `--caramel` (en el prototipo era `--gold`).
- Fuentes: familias `"Fraunces Variable"` y `"Nunito Variable"` (fontsource). La Fraunces latina normal se precarga desde `main.jsx`.
- Dev server para el navegador integrado: `.claude/launch.json` (`vite-dev`, puerto 5173).

### Motor (implementado en la fase 2)
- `engine/sceneEngine.js` es JS puro (sin React); `SceneEngineProvider` lo monta y `Scene` registra cada escena. Hooks en `engine/hooks.js`.
- El suavizado (lerp) solo aplica con `pointer: fine`; en táctil el scroll es directo para que siga al dedo.
- Al recalcular (resize, fuentes, cambio de alto del contenido) el motor conserva la escena y la fracción de su tramo; no hace falta re-posicionar a mano.
- Escribe en `<html>`: `data-navtone` (tono de la escena actual) y `--scroll-progress` (lo usa `ProgressBar`).
- Los enlaces `<a href="#escena">` los intercepta el motor. Los de ruta (`/#proyectos`) los resuelve `HashSync` en `Magazine.jsx`: salto instantáneo al montar, animado si cambia el hash después. Ojo con StrictMode: no usar refs tipo "primera vez" en efectos.
- Para probarlo en el navegador integrado, el panel debe estar visible (oculto, rAF se pausa y `innerHeight` vale 0).

### Movimiento (implementado en la fase 3)
- `<SplitText as="h2">Sobre <em>mí</em></SplitText>`: letras que entran girando (`.ch`, giro estable por índice). Acepta `<em>`; pone `aria-label` con el texto plano; con movimiento reducido muestra el texto normal.
- `<Reveal i={n}>`: sube y aparece con `motion` (cascada de 110 ms por paso). `as="p"` etc.
- Ambos usan `useRevealSignal`: dentro de una `<Scene>` se disparan cuando la escena se revela; fuera de escenas (página de proyecto), al entrar en pantalla.
- `sections/Cover/Masthead.jsx`: cabecera de la portada; palabras entran al cargar y las letras salen volando con `useSceneFrame` cuando empieza la siguiente escena.
- `.scene-fade` en el contenedor de una escena: el contenido aparece con `--p` mientras entra (no en la portada).
- El iris dibuja un borde caramelo (`--iris-r`) para que el colofón, tinta sobre tinta, se note al entrar.
- motion: `LazyMotion strict` + `MotionConfig reducedMotion="user"` en `RootLayout`; las funciones (`domAnimation`) se cargan aparte desde `app/motionFeatures.js`. Usar siempre `m.*`.

### Contenido y secciones (implementado en la fase 4)
- Datos en `src/data/`: `projects.js` (con `projectBySlug`, `projectsByYear`, `coverProjects`), `tools.js`, `experience.js`, `extras.js`, `site.js` (correo, GitHub, LinkedIn, `cv` vacío hasta tener el PDF), `toolIcons.js`, `images.js`.
- Imágenes: importar en `data/images.js` con `?shot` (capturas) o `?portrait` y pintarlas con `<Picture>`; los presets están en `vite.config.js`.
- Textos de interfaz en `i18n/es.jsx` y `i18n/en.jsx` (mismas claves; pueden llevar JSX para `<em>`); se leen con `useT()`. Campos de contenido `{ es, en }` se leen con `tx(campo, lang)` (si falta `en`, cae a `es`).
- Secciones en `src/sections/*`; `pages/Magazine.jsx` las monta, cada una dentro de su `<Scene>`.
- Diagramas de casos de trabajo: `components/ui/Diagram.jsx` (`arch`, `flow`).
- `Button` (`components/ui/Button.jsx`): `href` con `/` usa el router, `#` lo resuelve el motor, `http` abre fuera; `magnetic` solo con mouse.
- Cursor de huella, huellitas y modo CRT (botón del colofón o código Konami) viven en `RootLayout`.
- Decisiones de implementación distintas a lo planeado: el índice superpuesto y el cambio de pestaña en Herramientas usan CSS (clip-path y keyframes escalonados), no motion; la mesa de luz usa la animación CSS de "caer" del prototipo. El sello giratorio del CSS del prototipo no se usa (no estaba en su HTML).

### Página de proyecto y cortina (implementado en la fase 5)
- `pages/ProjectPage/`: apertura (kick, título, enfoque, captura inclinada), artículo con capitular y cita del reto, "Lo que hace", antes/después (`BeforeAfter`, range invisible), galería (`Gallery`, scroll-snap + flechas + teclado) o diagrama, ficha técnica sticky (`TechSheet`), siguiente reportaje y colofón.
- Fuera del motor, la página alimenta `--scroll-progress` con su propio listener. Cada página pone su `<title>` (React 19 lo sube al `<head>`).
- `SceneLink` (`components/nav/`): ancla `#id` dentro de la revista, `Link` a `/#id` fuera. Úsalo en todo lo que pueda aparecer en ambos lados (el colofón).
- Cortina entre rutas: `transition/RouteTransition.jsx` usa `useBlocker` para retener la navegación (links y atrás/adelante) hasta que `Curtain` tapa la pantalla, deja pasar y destapa al montarse la ruta nueva. Solo cambia de ruta, no de hash. Con movimiento reducido no hay cortina. `Curtain` usa Web Animations API (no motion).
- `history.scrollRestoration = "manual"` (en `main.jsx`): el scroll lo manejan el motor y la cortina.

### Idioma (implementado en la fase 6)
- `i18n/LanguageProvider.jsx` (en `RootLayout`): `?lang=` → localStorage (`lang`) → idioma del navegador (español si empieza con `es`, si no inglés). Actualiza `<html lang>`. Al cambiar a mano se borra `?lang=` de la URL.
- Hooks en `i18n/text.js`: `useLang()`, `useSetLang()`, `useT()`, `tx()`.
- `LangToggle` (`components/nav/`): en el nav de la revista y flotante arriba a la derecha en la página de proyecto. Muestra el idioma al que cambia.
- Terminal: comandos en ambos idiomas (`sobre`/`about`, `ver`/`see`…) y `lang [es|en]`.
- Los diagramas (`Diagram.jsx`) traen sus etiquetas en ambos idiomas.
- Al agregar texto nuevo: clave en `es.jsx` y `en.jsx`, o campo `{ es, en }` en `data/`.

### Rendimiento (fase 7)
- Imágenes dentro de escenas: `Picture` solo pide el archivo cuando la escena está cerca (actual ±1, vía `useSceneNear`); antes pinta el hueco con el mismo tamaño. Motivo: las escenas son fijas y `loading="lazy"` las considera en pantalla. Al cargar la portada solo baja el retrato.
- Fraunces por dispositivo (`main.jsx`): con mouse la versión `full` (SOFT/WONK para el hover); táctil la `standard` (~120 KB menos). Se precargan normal e itálica latinas.
- `will-change` solo en escenas visibles; letras del masthead sin `will-change`; en táctil el nav usa menos `backdrop-filter`.
- Grano de papel: `src/assets/grain.png` (96 px, ~9 KB) en `body::after` con opacidad 0.05.
- Medir siempre sobre el build (`npm run preview`, o `preview:lan` para el celular; `vite-preview` en `.claude/launch.json`); en dev las imágenes no se optimizan.
- Pendiente de verificar en un celular real: fluidez de las transiciones (sobre todo ola, papel rasgado y burbujas), barra del navegador al hacer scroll y huellitas al tocar.

## Orden de implementación
1. ~~Limpieza + tokens + fuentes + esqueleto de rutas.~~ (hecha)
2. ~~Motor con escenas vacías.~~ (hecha; incluye el port de las 6 transiciones con calidad baja en táctil)
3. ~~Afinar transiciones y movimiento de escena (letras voladoras de la portada, reveals con motion, revisar el iris tinta sobre tinta del colofón).~~ (hecha)
4. ~~Secciones con contenido.~~ (hecha)
5. ~~Página de proyecto + curtain.~~ (hecha)
6. ~~Inglés.~~ (hecha)
7. ~~Pase de rendimiento en celular real.~~ (hecho lo medible en el navegador; falta la prueba en un celular real)
