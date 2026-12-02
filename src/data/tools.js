// Áreas de "Lo que uso". tools: [nombre, para qué] ; where: [destino, proyecto, nota].
// Destino: "/proyectos/<slug>" o "#escena". Los íconos salen de toolIcons.js (o monograma).
export const toolGroups = [
  {
    key: "backend",
    tab: { es: "Backend", en: "Backend" },
    title: { es: "Backend y fullstack", en: "Backend & fullstack" },
    desc: {
      es: "Diseño APIs, bases de datos y la lógica que conecta todo: tiempo real, autenticación, pagos y paneles administrativos.",
      en: "I design APIs, databases and the logic that ties everything together: real time, authentication, payments and admin panels.",
    },
    tools: [
      ["Node.js", { es: "Servidores y APIs", en: "Servers and APIs" }],
      ["Express", { es: "APIs de MiauChat y Pixplore", en: "MiauChat and Pixplore APIs" }],
      ["NestJS", { es: "API modular de Kairo", en: "Kairo's modular API" }],
      ["Laravel", { es: "Dashboard y QR de EXPO LMAD", en: "EXPO LMAD dashboard and QR" }],
      ["Supabase", { es: "Datos y auth de VinculaPSI y Kairo", en: "VinculaPSI and Kairo data and auth" }],
      ["Firebase", { es: "Auth y datos de MiauChat y Komorebi", en: "MiauChat and Komorebi auth and data" }],
      ["Prisma", { es: "ORM de Pixplore", en: "Pixplore ORM" }],
      ["PostgreSQL", { es: "Bases relacionales", en: "Relational databases" }],
      ["MySQL", { es: "Bases relacionales", en: "Relational databases" }],
      ["SQLite", { es: "Base ligera de Pixplore", en: "Pixplore's lightweight database" }],
      ["Socket.io", { es: "Mensajes en tiempo real", en: "Real-time messages" }],
      ["WebRTC", { es: "Videollamadas 1:1", en: "1:1 video calls" }],
      ["Stripe", { es: "Pagos de VinculaPSI", en: "VinculaPSI payments" }],
    ],
    where: [
      ["/proyectos/vinculapsi", "VinculaPSI", { es: "Supabase y pagos", en: "Supabase and payments" }],
      ["/proyectos/kairo", "Kairo", { es: "API en NestJS", en: "NestJS API" }],
      ["/proyectos/miauchat", "MiauChat", { es: "tiempo real", en: "real time" }],
      ["/proyectos/pixplore", "Pixplore", { es: "API con Prisma", en: "API with Prisma" }],
    ],
  },
  {
    key: "frontend",
    tab: { es: "Frontend", en: "Frontend" },
    title: { es: "Frontend e interfaces", en: "Frontend & interfaces" },
    desc: {
      es: "Llevo el diseño a código: interfaces responsivas que se ven y se comportan como se diseñaron.",
      en: "I turn design into code: responsive interfaces that look and behave exactly as designed.",
    },
    tools: [
      ["React", { es: "Componentes e interfaces", en: "Components and interfaces" }],
      ["Next.js", { es: "Dashboard de Kairo", en: "Kairo's dashboard" }],
      ["TypeScript", { es: "Código tipado y mantenible", en: "Typed, maintainable code" }],
      ["JavaScript", { es: "Interacción y lógica", en: "Interaction and logic" }],
      ["TanStack Query", { es: "Datos del servidor en VinculaPSI", en: "Server data in VinculaPSI" }],
      ["Vite", { es: "Builds rápidos", en: "Fast builds" }],
      ["HTML", { es: "Estructura semántica", en: "Semantic structure" }],
      ["CSS", { es: "Maquetación fiel al diseño", en: "Design-faithful layouts" }],
      ["Figma", { es: "Diseño y prototipos", en: "Design and prototypes" }],
      ["Git", { es: "Control de versiones", en: "Version control" }],
      ["GitHub", { es: "Repos y colaboración", en: "Repos and collaboration" }],
    ],
    where: [
      ["/proyectos/kairo", "Kairo", { es: "Next.js y TypeScript", en: "Next.js and TypeScript" }],
      ["/proyectos/expo-lmad", "EXPO LMAD", { es: "de Figma a CSS", en: "from Figma to CSS" }],
      ["/proyectos/komorebi", "Komorebi", { es: "interfaz en React", en: "React interface" }],
    ],
  },
  {
    key: "automatizacion",
    tab: { es: "Flujos", en: "Flows" },
    title: { es: "Automatización e IA", en: "Automation & AI" },
    desc: {
      es: "Automatizo el trabajo repetitivo: flujos que conectan servicios entre sí y agentes de IA que generan, validan y publican contenido, con una persona aprobando al final.",
      en: "I automate repetitive work: flows that connect services and AI agents that generate, validate and publish content, with a person approving at the end.",
    },
    tools: [
      ["n8n", { es: "Flujos automatizados de VinculaPSI", en: "VinculaPSI automated flows" }],
      ["REST APIs", { es: "Integraciones entre servicios", en: "Service integrations" }],
      ["Google Sheets API", { es: "Tareas y calendario como fuente", en: "Tasks and calendar as the source" }],
      ["Telegram Bot API", { es: "Aprobación humana desde el chat", en: "Human approval from chat" }],
      ["Python", { es: "Agentes y orquestación", en: "Agents and orchestration" }],
      ["OpenClaw", { es: "Base del sistema multiagente", en: "Multi-agent system base" }],
      ["LLMs", { es: "Texto, imagen y carruseles", en: "Text, images and carousels" }],
    ],
    where: [
      ["/proyectos/vinculapsi", "VinculaPSI", { es: "flujos con n8n", en: "n8n flows" }],
      ["/proyectos/marketing-ai", "Marketing AI", { es: "agentes de IA", en: "AI agents" }],
    ],
  },
  {
    key: "arte",
    tab: { es: "Arte", en: "Art" },
    title: { es: "Arte, 3D y animación", en: "Art, 3D & animation" },
    desc: {
      es: "Del concept art al modelado, el rigging y la animación; también fotografía, stop motion e ilustración digital.",
      en: "From concept art to modeling, rigging and animation; also photography, stop motion and digital illustration.",
    },
    tools: [
      ["Blender", { es: "Modelado y escenas", en: "Modeling and scenes" }],
      ["Maya", { es: "Rigging y animación", en: "Rigging and animation" }],
      ["Unreal Engine", { es: "Animación y lógica (UE 5.6)", en: "Animation and logic (UE 5.6)" }],
      ["Photoshop", { es: "Fotografía y composición", en: "Photography and compositing" }],
    ],
    where: [["#extras", "Extras", { es: "fotos, stop motion y animación", en: "photos, stop motion and animation" }]],
  },
];
