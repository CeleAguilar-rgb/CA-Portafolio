import { useLang } from "../../i18n/text.js";

// Diagramas para casos de trabajo (sustituyen capturas internas). Colores = paleta del sitio.
const C = { char: "#2E2926", ink: "#1C1917", paper: "#F3ECE0", bone: "#E2D6C3", pillow: "#A68F76", caramel: "#C98B5B", leather: "#6B4A35", blush: "#E6B3A3" };

function Arrow({ x, y, len = 40 }) {
  return (
    <g>
      <path d={`M${x} ${y} H ${x + len - 14}`} stroke={C.caramel} strokeWidth="3.5" />
      <path d={`M${x + len - 16} ${y - 10} L ${x + len} ${y} L ${x + len - 16} ${y + 10} Z`} fill={C.caramel} />
    </g>
  );
}

function Arch({ L }) {
  return (
    <svg viewBox="0 0 800 450" role="img" aria-label={L.archAria}>
      <rect width="800" height="450" fill={C.char} />
      <g fontFamily="Nunito Variable, sans-serif" fontWeight="800" textAnchor="middle">
        {/* Entrada → orquestador → agentes */}
        <rect x="30" y="70" width="170" height="72" rx="12" fill={C.ink} stroke={C.bone} />
        <text x="115" y="100" fill={C.paper} fontSize="15">Google Sheets</text>
        <text x="115" y="122" fill={C.pillow} fontSize="12">{L.tasks}</text>
        <Arrow x={204} y={106} len={58} />

        <rect x="268" y="56" width="190" height="100" rx="16" fill={C.caramel} />
        <text x="363" y="104" fill={C.ink} fontSize="19">{L.orch}</text>
        <text x="363" y="127" fill={C.ink} fontSize="12">{L.orchSub}</text>

        <path d="M458 106 H 478 M478 80 V 172 M478 80 H 500 M478 126 H 500 M478 172 H 500" fill="none" stroke={C.pillow} strokeWidth="2.5" />
        <g fill={C.ink} stroke={C.bone}>
          <rect x="500" y="62" width="140" height="36" rx="9" />
          <rect x="500" y="108" width="140" height="36" rx="9" />
          <rect x="500" y="154" width="140" height="36" rx="9" />
        </g>
        <g fill={C.paper} fontSize="14">
          <text x="570" y="85">{L.agText}</text>
          <text x="570" y="131">{L.agImage}</text>
          <text x="570" y="177">{L.agCarousel}</text>
        </g>

        <rect x="672" y="70" width="100" height="72" rx="12" fill="none" stroke={C.caramel} strokeDasharray="5 5" />
        <text x="722" y="101" fill={C.caramel} fontSize="14">{L.errors}</text>
        <text x="722" y="121" fill={C.pillow} fontSize="11">{L.errorsSub}</text>

        {/* Del contenido generado a la publicación */}
        <path d="M570 192 V 246 H 130 V 284" fill="none" stroke={C.bone} strokeWidth="2" strokeDasharray="4 5" />
        <path d="M122 280 L 130 292 L 138 280 Z" fill={C.bone} />
        <text x="350" y="238" fill={C.bone} fontSize="12">{L.generated}</text>

        <rect x="30" y="292" width="200" height="84" rx="12" fill={C.ink} stroke={C.bone} />
        <text x="130" y="326" fill={C.paper} fontSize="16">{L.validate}</text>
        <text x="130" y="348" fill={C.pillow} fontSize="12">{L.validateSub}</text>
        <Arrow x={236} y={334} len={60} />

        <rect x="300" y="284" width="230" height="100" rx="16" fill={C.paper} />
        <text x="415" y="330" fill={C.ink} fontSize="18">{L.approval}</text>
        <text x="415" y="353" fill={C.leather} fontSize="13">{L.approvalSub}</text>
        <Arrow x={536} y={334} len={60} />

        <rect x="602" y="292" width="170" height="84" rx="12" fill={C.ink} stroke={C.caramel} strokeWidth="2" />
        <text x="687" y="326" fill={C.paper} fontSize="16">{L.publish}</text>
        <text x="687" y="348" fill={C.pillow} fontSize="12">Metricool</text>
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
        flowAria: "Diagrama: fuentes de datos pasan por una automatización y llegan a un panel",
    archAria: "Diagrama: Google Sheets alimenta a un orquestador que coordina agentes de texto, imagen y carrusel; el contenido pasa por validación, aprobación humana en Telegram y publicación",
    tasks: "tareas y calendario", orch: "Orquestador", orchSub: "agentes especializados",
    agText: "Texto", agImage: "Imagen", agCarousel: "Carrusel", errors: "Errores", errorsSub: "y recuperación",
    generated: "contenido generado", validate: "Validación", validateSub: "fuentes y calidad",
    approval: "Aprobación humana", approvalSub: "por Telegram", publish: "Publicación",
    sheets: "Hojas de cálculo", db: "Base de datos", other: "Otra fuente", automation: "Automatización",
    daily: "corre sola cada día", panel: "Panel",
  },
  en: {
        flowAria: "Diagram: data sources go through an automation and reach a dashboard",
    archAria: "Diagram: Google Sheets feeds an orchestrator that coordinates text, image and carousel agents; content goes through validation, human approval on Telegram and publishing",
    tasks: "tasks & schedule", orch: "Orchestrator", orchSub: "specialized agents",
    agText: "Text", agImage: "Image", agCarousel: "Carousel", errors: "Errors", errorsSub: "and recovery",
    generated: "generated content", validate: "Validation", validateSub: "sources & quality",
    approval: "Human approval", approvalSub: "via Telegram", publish: "Publishing",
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
