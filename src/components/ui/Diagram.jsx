import { useLang } from "../../i18n/text.js";

// Diagramas para casos de trabajo (sustituyen capturas internas). Colores = paleta del sitio.
const C = { char: "#2E2926", ink: "#1C1917", paper: "#F3ECE0", bone: "#E2D6C3", pillow: "#A68F76", caramel: "#C98B5B", leather: "#6B4A35", blush: "#E6B3A3" };

function Arch({ L }) {
  return (
    <svg viewBox="0 0 800 450" role="img" aria-label={L.archAria}>
      <rect width="800" height="450" fill={C.char} />
      <g fontFamily="Nunito Variable, sans-serif" fontWeight="800">
        <text x="40" y="52" fill={C.pillow} fontSize="15">{L.before}</text>
        <rect x="40" y="70" width="270" height="330" rx="14" fill="none" stroke={C.pillow} strokeDasharray="6 6" />
        <text x="175" y="104" fill={C.bone} fontSize="15" textAnchor="middle">{L.oneBot}</text>
        <rect x="70" y="130" width="150" height="56" rx="10" fill={C.ink} stroke={C.bone} />
        <text x="145" y="164" fill={C.paper} fontSize="14" textAnchor="middle">{L.logic}</text>
        <rect x="130" y="220" width="150" height="56" rx="10" fill={C.ink} stroke={C.bone} />
        <text x="205" y="254" fill={C.paper} fontSize="14" textAnchor="middle">{L.config}</text>
        <rect x="70" y="310" width="150" height="56" rx="10" fill={C.ink} stroke={C.bone} />
        <text x="145" y="344" fill={C.paper} fontSize="14" textAnchor="middle">{L.integrations}</text>
        <path d="M200 186 C 260 200, 90 210, 160 220 M110 276 C 60 290, 250 300, 170 310 M250 276 C 300 330, 110 140, 215 160" fill="none" stroke={C.blush} strokeWidth="2" opacity=".8" />
        <path d="M340 235 H 410" stroke={C.caramel} strokeWidth="4" />
        <path d="M410 222 L 430 235 L 410 248 Z" fill={C.caramel} />
        <text x="455" y="52" fill={C.pillow} fontSize="15">{L.after}</text>
        <rect x="455" y="300" width="305" height="80" rx="14" fill={C.caramel} />
        <text x="607" y="347" fill={C.ink} fontSize="18" textAnchor="middle">{L.core}</text>
        <g fill={C.ink} stroke={C.bone}>
          <rect x="455" y="100" width="92" height="74" rx="10" />
          <rect x="561" y="100" width="92" height="74" rx="10" />
          <rect x="667" y="100" width="92" height="74" rx="10" strokeDasharray="5 5" />
        </g>
        <g fontSize="13" textAnchor="middle">
          <text x="501" y="134" fill={C.paper}>Marketing</text>
          <text x="501" y="154" fill={C.pillow} fontSize="11">config</text>
          <text x="607" y="134" fill={C.paper}>Bot 2</text>
          <text x="607" y="154" fill={C.pillow} fontSize="11">config</text>
          <text x="713" y="134" fill={C.caramel}>{L.newBot}</text>
          <text x="713" y="154" fill={C.pillow} fontSize="11">config</text>
        </g>
        <path d="M501 174 V 300 M607 174 V 300 M713 174 V 300" stroke={C.bone} strokeWidth="2" strokeDasharray="4 5" />
        <text x="607" y="232" fill={C.bone} fontSize="12" textAnchor="middle">{L.modules}</text>
      </g>
    </svg>
  );
}

function Flow({ L }) {
  return (
    <svg viewBox="0 0 800 450" role="img" aria-label={L.flowAria}>
      <rect width="800" height="450" fill={C.char} />
      <g fontFamily="Nunito Variable, sans-serif" fontWeight="800" textAnchor="middle">
        <g fill={C.ink} stroke={C.bone}>
          <rect x="40" y="90" width="170" height="60" rx="10" />
          <rect x="40" y="195" width="170" height="60" rx="10" />
          <rect x="40" y="300" width="170" height="60" rx="10" />
        </g>
        <text x="125" y="126" fill={C.paper} fontSize="14">{L.sheets}</text>
        <text x="125" y="231" fill={C.paper} fontSize="14">{L.db}</text>
        <text x="125" y="336" fill={C.paper} fontSize="14">{L.other}</text>
        <path d="M210 120 C 270 120, 260 225, 310 225 M210 225 H 310 M210 330 C 270 330, 260 225, 310 225" fill="none" stroke={C.pillow} strokeWidth="2.5" />
        <rect x="315" y="170" width="180" height="110" rx="16" fill={C.caramel} />
        <text x="405" y="220" fill={C.ink} fontSize="17">{L.automation}</text>
        <text x="405" y="244" fill={C.ink} fontSize="12">{L.daily}</text>
        <path d="M495 225 H 560" stroke={C.caramel} strokeWidth="4" />
        <path d="M560 212 L 580 225 L 560 238 Z" fill={C.caramel} />
        <rect x="590" y="110" width="170" height="230" rx="14" fill={C.paper} />
        <text x="675" y="142" fill={C.ink} fontSize="14">{L.panel}</text>
        <g fill={C.leather}>
          <rect x="612" y="250" width="22" height="66" />
          <rect x="644" y="220" width="22" height="96" />
          <rect x="676" y="270" width="22" height="46" />
          <rect x="708" y="190" width="22" height="126" />
        </g>
        <rect x="612" y="160" width="118" height="10" rx="5" fill={C.pillow} />
      </g>
    </svg>
  );
}

const LABELS = {
  es: {
    archAria: "Diagrama: antes un bot con todo mezclado, después un núcleo compartido con varios bots encima",
    flowAria: "Diagrama: fuentes de datos pasan por una automatización y llegan a un panel",
    before: "Antes", after: "Después", oneBot: "Un solo bot", logic: "Lógica", config: "Configuración",
    integrations: "Integraciones", core: "Núcleo compartido", newBot: "Bot nuevo", modules: "Integraciones como módulos",
    sheets: "Hojas de cálculo", db: "Base de datos", other: "Otra fuente", automation: "Automatización",
    daily: "corre sola cada día", panel: "Panel",
  },
  en: {
    archAria: "Diagram: before, one bot with everything mixed; after, a shared core with several bots on top",
    flowAria: "Diagram: data sources go through an automation and reach a dashboard",
    before: "Before", after: "After", oneBot: "A single bot", logic: "Logic", config: "Configuration",
    integrations: "Integrations", core: "Shared core", newBot: "New bot", modules: "Integrations as modules",
    sheets: "Spreadsheets", db: "Database", other: "Other source", automation: "Automation",
    daily: "runs on its own daily", panel: "Dashboard",
  },
};

const DIAGRAMS = { arch: Arch, flow: Flow };

export default function Diagram({ name, className = "" }) {
  const lang = useLang();
  const D = DIAGRAMS[name];
  return D ? (
    <div className={`diagram ${className}`.trim()}>
      <D L={LABELS[lang] ?? LABELS.es} />
    </div>
  ) : null;
}
