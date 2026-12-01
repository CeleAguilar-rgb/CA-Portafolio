// Áreas de "Lo que uso". tools: [nombre, para qué] ; where: [destino, proyecto, nota].
// Destino: "/proyectos/<slug>" o "#escena".
export const toolGroups = [
  {
    key: "backend",
    tab: { es: "Backend", en: "Backend" },
    title: { es: "Backend y fullstack", en: "Backend & fullstack" },
    desc: {
      es: "Diseño APIs, bases de datos y la lógica que conecta todo: tiempo real, autenticación y paneles administrativos.",
      en: "I design APIs, databases and the logic that ties everything together: real time, authentication and admin panels.",
    },
    tools: [
      ["Laravel", { es: "Dashboards y QR de EXPO LMAD", en: "EXPO LMAD dashboards and QR" }],
      ["Node.js", { es: "Servidores y APIs", en: "Servers and APIs" }],
      ["Express", { es: "Rutas de MiauChat", en: "MiauChat routes" }],
      ["Prisma", { es: "ORM de Pixplore", en: "Pixplore ORM" }],
      ["Firebase", { es: "Auth y datos de MiauChat", en: "MiauChat auth and data" }],
      ["Socket.io", { es: "Mensajes en tiempo real", en: "Real-time messages" }],
      ["WebRTC", { es: "Videollamadas 1:1", en: "1:1 video calls" }],
      ["MySQL", { es: "Bases relacionales", en: "Relational databases" }],
      ["PostgreSQL", { es: "Bases relacionales", en: "Relational databases" }],
    ],
    where: [
      ["/proyectos/miauchat", "MiauChat", { es: "tiempo real", en: "real time" }],
      ["/proyectos/pixplore", "Pixplore", { es: "API con Prisma", en: "API with Prisma" }],
      ["/proyectos/expo-lmad", "EXPO LMAD", { es: "Laravel", en: "Laravel" }],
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
      ["Vite", { es: "Builds rápidos", en: "Fast builds" }],
      ["JavaScript", { es: "Interacción y lógica", en: "Interaction and logic" }],
      ["HTML", { es: "Estructura semántica", en: "Semantic structure" }],
      ["CSS", { es: "Maquetación fiel a Figma", en: "Pixel-faithful layouts" }],
      ["Figma", { es: "Diseño y prototipos", en: "Design and prototypes" }],
      ["Git", { es: "Trabajo en equipo", en: "Teamwork" }],
      ["GitHub", { es: "Repos y colaboración", en: "Repos and collaboration" }],
    ],
    where: [
      ["/proyectos/expo-lmad", "EXPO LMAD", { es: "de Figma a CSS", en: "from Figma to CSS" }],
      ["/proyectos/miauchat", "MiauChat", { es: "interfaz en React", en: "React interface" }],
    ],
  },
  {
    key: "3d",
    tab: { es: "3D", en: "3D" },
    title: { es: "3D y personajes", en: "3D & characters" },
    desc: {
      es: "Diseño personajes desde el concept art hasta el modelado, el rigging y la animación.",
      en: "I design characters from concept art to modeling, rigging and animation.",
    },
    tools: [
      ["Blender", { es: "Modelado y rigging", en: "Modeling and rigging" }],
      ["Unreal Engine", { es: "Animación y lógica (UE 5.6)", en: "Animation and logic (UE 5.6)" }],
    ],
    where: [["#extras", "Extras", { es: "personajes y renders", en: "characters and renders" }]],
  },
];

// Todas las herramientas sin repetir (para la cinta que corre).
export const allTools = [...new Set(toolGroups.flatMap((g) => g.tools.map(([name]) => name)))];
