// Transiciones de entrada de escena. Funciones puras: (el, p, w, h, quality) escriben
// clip-path o máscara en el elemento. p va de 0 a 1 (ya con easing). quality: "high" | "low".

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const clamp01 = (v) => Math.min(1, Math.max(0, v));

function setMask(el, image, size, position) {
  const s = el.style;
  s.maskImage = s.webkitMaskImage = image;
  s.maskSize = s.webkitMaskSize = size;
  s.maskPosition = s.webkitMaskPosition = position;
  s.maskRepeat = s.webkitMaskRepeat = image ? "no-repeat" : "";
}

export function clearFx(el) {
  el.style.clipPath = "";
  el.style.removeProperty("--iris-r");
  setMask(el, "", "", "");
}

// Centros de burbuja: [x, y, retraso] relativos a la pantalla.
const SPOTS = [
  [0.12, 0.2, 0],
  [0.5, 0.55, 0.16],
  [0.9, 0.7, 0.12],
  [0.25, 0.8, 0.22],
  [0.75, 0.95, 0.45],
  [0.8, 0.15, 0.08],
  [0.6, 0.1, 0.3],
  [0.05, 0.55, 0.35],
  [0.4, 0.3, 0.4],
];

export const FX = {
  // Papel rasgado: diagonal desde la esquina superior izquierda con borde irregular.
  tear(el, p, w, h, quality) {
    const d = p * (w + h) * 1.12;
    const step = quality === "low" ? 76 : 38;
    const n = Math.max(2, Math.ceil(d / step));
    const pts = ["0px 0px", `${d}px 0px`];
    for (let k = 1; k < n; k++) {
      const t = k / n;
      const o = (((k * 37) % 13) - 6) * 5;
      pts.push(`${d * (1 - t) + o}px ${d * t + o}px`);
    }
    pts.push(`0px ${d}px`);
    el.style.clipPath = `polygon(${pts.join(",")})`;
  },

  // Persianas: tiras verticales que crecen alternando arriba y abajo.
  blinds(el, p) {
    const n = 9;
    const img = [];
    const size = [];
    const pos = [];
    for (let i = 0; i < n; i++) {
      const q = clamp01(p * 1.7 - (i % 2 ? 8 - i : i) * 0.08);
      img.push("linear-gradient(#000,#000)");
      size.push(`${(100 / n + 0.5).toFixed(2)}% ${(q * 100).toFixed(2)}%`);
      pos.push(`${((i / (n - 1)) * 100).toFixed(2)}% ${i % 2 ? "100%" : "0%"}`);
    }
    setMask(el, img.join(","), size.join(","), pos.join(","));
  },

  // Ola: sube desde abajo con un borde ondulado que se aplana al llegar.
  wave(el, p, w, h, quality) {
    const base = h * 1.2 * (1 - p);
    const amp = 90 * (1 - p) + 4;
    const step = quality === "low" ? 60 : 30;
    const pts = [];
    for (let x = 0; x <= w + step; x += step) {
      const y =
        base +
        Math.sin((x / w) * Math.PI * 3 + p * 9) * amp +
        Math.sin((x / w) * Math.PI * 7 - p * 5) * amp * 0.35;
      pts.push(`${x}px ${y}px`);
    }
    pts.push(`${w + step}px ${h * 2}px`, `0px ${h * 2}px`);
    el.style.clipPath = `polygon(${pts.join(",")})`;
  },

  // Burbujas: círculos que crecen desde varios puntos hasta cubrir la pantalla.
  bubbles(el, p, w, h, quality) {
    const max = Math.hypot(w, h);
    const spots = quality === "low" ? SPOTS.slice(0, 5) : SPOTS;
    const img = spots.map(([x, y, delay]) => {
      const q = clamp01((p * 1.6 - delay) * 1.2);
      const r = q * q * max;
      return `radial-gradient(circle at ${x * w}px ${y * h}px,#000 ${r}px,transparent ${r + 1}px)`;
    });
    setMask(
      el,
      img.join(","),
      img.map(() => "100% 100%").join(","),
      img.map(() => "0 0").join(","),
    );
  },

  // Compuertas: dos hojas que se cierran desde los lados hacia el centro.
  shutter(el, p) {
    const e = easeOutCubic(Math.min(1, p * 1.1));
    const half = `${(e * 50.5).toFixed(2)}% 100%`;
    setMask(el, "linear-gradient(#000,#000),linear-gradient(#000,#000)", `${half},${half}`, "0% 0%,100% 0%");
  },

  // Iris: círculo que se abre desde el centro. Publica --iris-r para dibujar su borde
  // (el colofón entra tinta sobre tinta y sin borde no se notaría).
  iris(el, p, w, h) {
    // 76% en circle() se mide sobre hypot(w,h)/√2.
    const r = easeOutCubic(p) * 0.76 * (Math.hypot(w, h) / Math.SQRT2);
    el.style.clipPath = `circle(${r.toFixed(1)}px at 50% 50%)`;
    el.style.setProperty("--iris-r", `${r.toFixed(1)}px`);
  },
};
