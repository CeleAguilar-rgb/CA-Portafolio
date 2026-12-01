// Motor de escenas: todas las escenas son position:fixed; un spacer da el largo del scroll
// y un bucle rAF reparte el progreso. Escribe directo al DOM; a React solo le avisa de
// cambios discretos (escena activa, escenas reveladas) vía subscribe/getSnapshot.
import { FX, clearFx } from "./transitions.js";

const ENTER = 1.15; // largo de la entrada, en pantallas
const PAUSE = 0.85; // "aire" entre escenas, en pantallas
const REVEAL_AT = 0.35; // progreso al que se revela el contenido de una escena
const SMOOTH = 0.2; // fracción de la distancia que recorre el suavizado por frame a 60 fps
const RESIZE_IGNORE = 150; // cambios de alto menores (barra del navegador móvil) no recalculan

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const easeInOutQuad = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

export function createSceneEngine() {
  const scenes = [];
  const listeners = new Set();
  const frameSubs = new Set();
  const root = document.documentElement;

  let spacer = null;
  let mounted = false;
  let raf = 0;
  let layoutRaf = 0;
  let lastTime = 0;
  let y = 0;
  let snapNext = true;
  let size = { w: 0, h: 0 };
  let current = -1;
  let revealed = new Set();
  let near = new Set(); // escenas cercanas (actual ±1): pueden cargar imágenes; nunca se quitan
  let ro = null;
  let hasLayout = false;

  const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mqFine = window.matchMedia("(pointer: fine)");
  let reduced = mqReduced.matches;
  let fine = mqFine.matches;

  // ---------- suscripción para React ----------
  const emit = () => listeners.forEach((fn) => fn());
  const subscribe = (fn) => {
    listeners.add(fn);
    return () => listeners.delete(fn);
  };
  const getActiveIndex = () => Math.max(0, current);
  const getActiveId = () => scenes[Math.max(0, current)]?.id ?? null;
  const isRevealed = (id) => revealed.has(id);
  const isNear = (id) => near.has(id);
  const getSceneIds = () => sceneIds;
  let sceneIds = [];

  // ---------- registro de escenas ----------
  function register(el, inner, { id, fx, tone }) {
    const s = { el, inner, id, fx, tone, start: 0, inEnd: 0, end: 0, extra: 0, local: 0, p: -1, vis: null, fxOn: false, pushed: false };
    scenes.push(s);
    ro?.observe(inner);
    scheduleLayout();
    return () => {
      const i = scenes.indexOf(s);
      if (i >= 0) scenes.splice(i, 1);
      ro?.unobserve(inner);
      resetScene(s);
      scheduleLayout();
    };
  }

  function resetScene(s) {
    clearFx(s.el);
    s.el.style.transform = "";
    s.el.style.zIndex = "";
    s.el.style.removeProperty("--p");
    s.el.style.removeProperty("--dim");
    s.el.classList.remove("is-visible");
    s.el.inert = false;
    s.inner.style.transform = "";
  }

  // ---------- layout ----------
  function scheduleLayout() {
    if (!mounted || layoutRaf) return;
    layoutRaf = requestAnimationFrame(() => {
      layoutRaf = 0;
      layout();
    });
  }

  function layout() {
    if (!mounted) return;
    size = { w: window.innerWidth, h: window.innerHeight };
    const vh = size.h;
    scenes.sort((a, b) => (a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
    const ids = scenes.map((s) => s.id);
    if (ids.join() !== sceneIds.join()) {
      sceneIds = ids;
      emit();
    }

    // Ancla: en qué escena y qué fracción de su tramo estaba el scroll, para conservarla.
    const sy = window.scrollY;
    const anchor = hasLayout ? anchorFor(sy) : null;

    let at = 0;
    scenes.forEach((s, i) => {
      s.el.style.zIndex = i + 1;
      s.inner.style.transform = "";
      s.local = 0;
      s.start = at;
      s.inEnd = i === 0 ? 0 : at + vh * ENTER;
      s.extra = Math.max(0, s.inner.offsetHeight - vh);
      s.end = s.inEnd + s.extra + (i < scenes.length - 1 ? vh * PAUSE : 0);
      at = s.end;
      s.p = -1; // fuerza reescritura
    });
    if (spacer) spacer.style.height = `${at + vh}px`;
    hasLayout = scenes.length > 0;

    if (anchor) {
      const s = scenes.find((x) => x.id === anchor.id);
      if (s) {
        const top = Math.round(s.start + anchor.frac * (s.end - s.start));
        if (Math.abs(top - sy) > 1) window.scrollTo({ top, behavior: "auto" });
      }
    }
    snapNext = true;
    requestFrame();
  }

  function anchorFor(sy) {
    const s = scenes.find((x) => sy >= x.start && sy < x.end) ?? scenes[scenes.length - 1];
    if (!s || s.end <= s.start) return null;
    return { id: s.id, frac: clamp((sy - s.start) / (s.end - s.start), 0, 1) };
  }

  // ---------- bucle ----------
  function requestFrame() {
    if (!raf && mounted) raf = requestAnimationFrame(frame);
  }

  function frame(now) {
    raf = 0;
    const target = window.scrollY;
    if (snapNext || reduced || !fine) {
      y = target;
      snapNext = false;
    } else {
      const dt = lastTime ? Math.min(64, now - lastTime) : 16.7;
      const k = 1 - Math.pow(1 - SMOOTH, dt / 16.7);
      y += (target - y) * k;
      if (Math.abs(target - y) < 0.5) y = target;
    }
    render();
    if (y !== target) {
      lastTime = now;
      raf = requestAnimationFrame(frame);
    } else {
      lastTime = 0;
    }
  }

  function render() {
    if (!scenes.length) return;
    const w = window.innerWidth;
    const vh = window.innerHeight;
    const quality = fine ? "high" : "low";

    const max = root.scrollHeight - vh;
    root.style.setProperty("--scroll-progress", max > 0 ? clamp(y / max, 0, 1).toFixed(4) : "0");

    let active = 0;
    const ps = scenes.map((s, i) => {
      let p = i === 0 ? 1 : clamp((y - s.start) / (s.inEnd - s.start), 0, 1);
      if (reduced) p = p > 0.5 ? 1 : 0;
      if (p > 0) active = i;
      return p;
    });
    const pa = ps[active];
    const pe = easeInOutQuad(pa);
    let revealChanged = false;

    scenes.forEach((s, i) => {
      const el = s.el;
      const vis = i === active || (i === active - 1 && pa < 1);
      if (s.vis !== vis) {
        s.vis = vis;
        el.classList.toggle("is-visible", vis);
        el.inert = !vis;
      }

      if (s.p !== ps[i]) {
        s.p = ps[i];
        el.style.setProperty("--p", ps[i].toFixed(3));
      }

      // Transición de entrada de la escena que llega.
      if (i === active && pa < 1 && FX[s.fx]) {
        FX[s.fx](el, pe, w, vh, quality);
        s.fxOn = true;
      } else if (s.fxOn) {
        clearFx(el);
        s.fxOn = false;
      }

      // La escena de abajo se encoge y oscurece.
      if (i === active - 1 && pa < 1 && !reduced) {
        const e = easeOutCubic(pe);
        el.style.transform = `scale(${(1 - 0.07 * e).toFixed(4)})`;
        el.style.setProperty("--dim", (0.6 * e).toFixed(3));
        s.pushed = true;
      } else if (s.pushed) {
        el.style.transform = "";
        el.style.setProperty("--dim", "0");
        s.pushed = false;
      }

      // Contenido más alto que la pantalla: se desplaza dentro de la escena.
      const local = clamp(y - s.inEnd, 0, s.extra);
      if (local !== s.local) {
        s.local = local;
        s.inner.style.transform = local ? `translate3d(0,${-local.toFixed(1)}px,0)` : "";
      }

      if (!revealed.has(s.id) && ps[i] >= REVEAL_AT) {
        revealed = new Set(revealed).add(s.id);
        revealChanged = true;
      }
    });

    const cur = pa > 0.5 ? active : Math.max(0, active - 1);

    // Marca como cercanas la escena actual y sus vecinas (para cargar sus imágenes a tiempo).
    let nearChanged = false;
    for (let k = cur - 1; k <= active + 1; k++) {
      const id = scenes[k]?.id;
      if (id && !near.has(id)) {
        near = new Set(near).add(id);
        nearChanged = true;
      }
    }

    if (cur !== current) {
      current = cur;
      root.dataset.navtone = scenes[cur].tone;
      emit();
    } else if (revealChanged || nearChanged) {
      emit();
    }

    frameSubs.forEach((fn) => fn({ y, w, h: vh, scenes, reduced }));
  }

  // ---------- navegación ----------
  function goTo(id, { instant = false } = {}) {
    const s = scenes.find((x) => x.id === id);
    if (!s) return false;
    const top = s.inEnd + 1;
    if (instant || reduced) {
      window.scrollTo({ top, behavior: "auto" });
      snapNext = true;
      requestFrame();
    } else {
      window.scrollTo({ top, behavior: "smooth" });
    }
    return true;
  }

  function onFrame(fn) {
    frameSubs.add(fn);
    return () => frameSubs.delete(fn);
  }

  // ---------- eventos ----------
  const onScroll = () => requestFrame();

  const onResize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (w !== size.w || Math.abs(h - size.h) > RESIZE_IGNORE) layout();
    else {
      snapNext = true;
      requestFrame();
    }
  };

  const onMedia = () => {
    reduced = mqReduced.matches;
    fine = mqFine.matches;
    layout();
  };

  // Enlaces internos #escena: se resuelven con el motor en vez del salto nativo.
  const onClick = (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest?.('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href").slice(1);
    if (sceneIds.includes(id)) {
      e.preventDefault();
      goTo(id);
    }
  };

  function mount(spacerEl) {
    if (mounted) return;
    mounted = true;
    spacer = spacerEl;
    document.body.classList.add("stage");
    ro = new ResizeObserver(() => scheduleLayout());
    scenes.forEach((s) => ro.observe(s.inner));
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("load", layout);
    document.addEventListener("click", onClick);
    mqReduced.addEventListener("change", onMedia);
    mqFine.addEventListener("change", onMedia);
    document.fonts?.ready.then(() => mounted && layout());
    layout();
  }

  function unmount() {
    if (!mounted) return;
    mounted = false;
    cancelAnimationFrame(raf);
    cancelAnimationFrame(layoutRaf);
    raf = layoutRaf = 0;
    ro?.disconnect();
    ro = null;
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("load", layout);
    document.removeEventListener("click", onClick);
    mqReduced.removeEventListener("change", onMedia);
    mqFine.removeEventListener("change", onMedia);
    scenes.forEach(resetScene);
    document.body.classList.remove("stage");
    delete root.dataset.navtone;
    root.style.removeProperty("--scroll-progress");
    if (spacer) spacer.style.height = "";
    current = -1;
    snapNext = true;
    hasLayout = false;
  }

  return {
    mount,
    unmount,
    register,
    goTo,
    onFrame,
    layout,
    subscribe,
    getActiveIndex,
    getActiveId,
    getSceneIds,
    isRevealed,
    isNear,
  };
}
