import { images } from "./images.js";

/*
 * Proyectos. Los textos van en { es, en }; si falta `en` se usa `es` (ver i18n/text.js).
 * demo: true → contenido de ejemplo; se puede quitar sin tocar nada más.
 * work: true → caso de trabajo (sin enlace público; usa diagramas en vez de capturas).
 * cats: recientes (todos) | fullstack | frontend | trabajo.
 * ba: { before, after } → bloque "antes y después" en la página del proyecto.
 * diag: "arch" | "flow" → diagrama SVG en lugar de captura.
 */
export const projects = [
  {
    slug: "miauchat",
    cats: ["fullstack"],
    year: 2025,
    title: "MiauChat",
    product: { es: "Chat social y de productividad", en: "Social and productivity chat" },
    role: { es: "Fullstack architect y lead developer", en: "Fullstack architect & lead developer" },
    focus: {
      es: "Arquitectura E2E, sincronización de datos y videollamadas P2P",
      en: "E2E architecture, data synchronization and P2P video calls",
    },
    desc: {
      es: "Plataforma de comunicación y productividad con identidad visual felina: mensajería en tiempo real, videollamadas y herramientas de colaboración en grupo.",
      en: "Communication and productivity platform with a feline visual identity: real-time messaging, video calls and group collaboration tools.",
    },
    challenge: {
      es: "Liderar de forma autónoma la arquitectura de punta a punta, sincronizando tres flujos de datos distintos: mensajería en tiempo real, señalización P2P para videollamadas y gestión de tareas.",
      en: "Independently leading the end-to-end architecture, synchronizing three distinct data flows: real-time messaging, P2P signaling for video calls and task management.",
    },
    features: {
      es: [
        "Mensajería en tiempo real, individual y grupal.",
        "Videollamadas 1:1 con WebRTC.",
        "“Patiracha”: sistema de gamificación que desbloquea emojis.",
        "Gestión de tareas y envío de correos integrados.",
      ],
      en: [
        "Real-time messaging, one-to-one and in groups.",
        "1:1 video calls with WebRTC.",
        "“Patiracha”: a gamification system that unlocks emojis.",
        "Integrated task management and email.",
      ],
    },
    tech: ["React", "Socket.io", "WebRTC", "Node.js", "Express", "Firebase"],
    link: "https://miauchat2-0.vercel.app",
    repo: "https://github.com/MadMax2808/miauchat2.0",
    imgs: [images.miauchat1, images.miauchat2],
    cover: { es: "Chat en tiempo real con videollamadas", en: "Real-time chat with video calls" },
  },
  {
    slug: "expo-lmad",
    cats: ["frontend"],
    year: 2025,
    title: "EXPO LMAD",
    product: { es: "Plataforma institucional de eventos", en: "Institutional event platform" },
    role: { es: "Desarrolladora frontend", en: "Frontend developer" },
    focus: {
      es: "Maquetación responsive, interfaces administrativas y navegación",
      en: "Responsive layout, admin interfaces and navigation",
    },
    desc: {
      es: "Plataforma de la Facultad de Ciencias Físico Matemáticas de la UANL que centraliza la administración y visualización de los proyectos estudiantiles, la asistencia y el staff de EXPO LMAD.",
      en: "Platform for the Faculty of Physics and Mathematics at UANL that centralizes the administration and display of student projects, attendance and staff for EXPO LMAD.",
    },
    challenge: {
      es: "Traducir diseños complejos de Figma a CSS puro con alta fidelidad, garantizar un comportamiento responsive en todos los dispositivos y coordinar el trabajo con Git en un equipo multidisciplinario.",
      en: "Translating complex Figma designs into plain CSS with high fidelity, ensuring responsive behavior on every device and coordinating work through Git in a multidisciplinary team.",
    },
    features: {
      es: [
        "Sistema de roles: maestros, estudiantes, administradores, super administradores y staff.",
        "Dashboards dinámicos para gestionar, editar y aprobar proyectos.",
        "Barra lateral reutilizable y navegación pensada para paneles administrativos.",
        "Registro de asistencia con códigos QR para conferencias y empresas.",
      ],
      en: [
        "Role system: teachers, students, admin, super admin and staff.",
        "Dynamic dashboards to manage, edit and approve projects.",
        "Reusable sidebar and navigation designed for admin panels.",
        "QR attendance tracking for talks and companies.",
      ],
    },
    tech: ["HTML", "CSS", "JavaScript", "Laravel", "GitHub", "Figma"],
    link: "https://lmad.fcfm.uanl.mx/expo",
    repo: "",
    imgs: [images.expo1],
    cover: { es: "La plataforma del evento de la FCFM", en: "The FCFM event platform" },
  },
  {
    slug: "pixplore",
    cats: ["fullstack"],
    year: 2025,
    title: "Pixplore",
    product: { es: "Red social de descubrimiento visual", en: "Visual discovery social network" },
    role: { es: "Desarrolladora fullstack (API y backend)", en: "Fullstack developer (API & backend)" },
    focus: {
      es: "Diseño de API, integración de Prisma y lógica de servidor",
      en: "API design, Prisma integration and server logic",
    },
    desc: {
      es: "Plataforma de descubrimiento visual tipo Pinterest. Desarrollé la API y la lógica de integración, con Prisma como ORM para conectar la base de datos con la interfaz en React.",
      en: "Pinterest-style visual discovery platform. I built the API and integration logic, using Prisma as the ORM to connect the database with the React interface.",
    },
    challenge: {
      es: "Construir una API sólida entre la base de datos y el frontend existente, gestionando con eficiencia el estado de likes, comentarios y colecciones de cada usuario.",
      en: "Building a solid API between the database and the existing frontend, efficiently handling the state of each user's likes, comments and collections.",
    },
    features: {
      es: [
        "Endpoints REST para publicaciones, categorías, comentarios, favoritos, listas y puntuaciones.",
        "Autenticación con contraseñas cifradas (bcrypt) y perfiles de usuario.",
        "Subida de imágenes y panel de administración.",
        "Historial de búsqueda y colecciones guardadas por usuario.",
      ],
      en: [
        "REST endpoints for posts, categories, comments, favorites, lists and ratings.",
        "Authentication with hashed passwords (bcrypt) and user profiles.",
        "Image uploads and an admin panel.",
        "Search history and per-user saved collections.",
      ],
    },
    tech: ["React", "Node.js", "Express", "Prisma", "SQLite"],
    link: "",
    repo: "https://github.com/WikkArt/PIA_PW2",
    imgs: [images.pixplore1],
    cover: { es: "Una API para descubrir imágenes", en: "An API for discovering images" },
  },

  {
    slug: "vinculapsi",
    cats: ["fullstack", "trabajo"],
    year: 2026,
    title: "VinculaPSI",
    product: { es: "Plataforma para encontrar psicólogo", en: "Platform for finding a psychologist" },
    role: { es: "Desarrolladora web (mantenimiento y mejoras)", en: "Web developer (maintenance and improvements)" },
    focus: {
      es: "Mantenimiento y evolución de una plataforma en producción",
      en: "Maintaining and evolving a platform in production",
    },
    desc: {
      es: "Plataforma que conecta a pacientes con psicólogos con cédula verificada en México: una encuesta breve, perfiles que se exploran deslizando, comparación de favoritos y agenda con disponibilidad real.",
      en: "Platform that connects patients with psychologists with verified credentials in Mexico: a short survey, profiles you browse by swiping, side-by-side favorites and booking with real availability.",
    },
    challenge: {
      es: "Mantener una plataforma en producción, con pacientes y psicólogos reales, y sumarle mejoras sin romper lo que ya funciona.",
      en: "Maintaining a production platform with real patients and psychologists, and adding improvements without breaking what already works.",
    },
    features: {
      es: [
        "Encuesta de preferencias de 6 preguntas para orientar la búsqueda.",
        "Perfiles que se exploran deslizando y comparación de hasta 3 favoritos.",
        "Precio, duración y modalidad visibles antes de agendar.",
        "Verificación manual de identidad, título y cédula de cada psicólogo.",
      ],
      en: [
        "A 6-question preferences survey to guide the search.",
        "Profiles you browse by swiping, and side-by-side comparison of up to 3 favorites.",
        "Price, duration and format shown before booking.",
        "Manual verification of each psychologist's identity, degree and license.",
      ],
    },
    tech: ["React", "Vite", "Supabase", "TanStack Query", "Stripe", "n8n"],
    link: "https://www.vinculapsi.com",
    repo: "",
    imgs: [images.vinculapsi1, images.vinculapsi2],
    cover: { es: "Plataforma para encontrar psicólogo", en: "A platform for finding a psychologist" },
  },
  {
    slug: "kairo",
    cats: ["fullstack"],
    year: 2026,
    title: "Kairo",
    product: { es: "Dashboard personal", en: "Personal dashboard" },
    role: { es: "Creadora y desarrolladora fullstack", en: "Creator & fullstack developer" },
    focus: {
      es: "Arquitectura de monorepo, seguridad de datos personales y módulos activables",
      en: "Monorepo architecture, personal data security and switchable modules",
    },
    desc: {
      es: "Dashboard personal para organizar la vida en un solo lugar: tareas, agenda, recordatorios, rutina diaria, finanzas, escuela, proyectos con Scrum, escritos y enfoque. Cada persona elige qué módulos activar.",
      en: "Personal dashboard to organize life in one place: tasks, calendar, reminders, daily routine, finances, school, Scrum projects, writing and focus. Each person chooses which modules to turn on.",
    },
    challenge: {
      es: "Construir un producto con información privada y sensible (finanzas, diario, escritos) en el que la seguridad no es opcional: solo la API toca la base de datos y cada consulta se filtra por el usuario verificado.",
      en: "Building a product with private, sensitive information (finances, journal, writing) where security is not optional: only the API touches the database and every query is filtered by the verified user.",
    },
    features: {
      es: [
        "Módulos activables por usuario: tareas, proyectos con Scrum, agenda, finanzas, escritos y enfoque.",
        "Búsqueda global (Ctrl+K), captura rápida, papelera y avisos programados.",
        "Doce temas de color y modo oscuro.",
        "Frontend y API separados, con esquemas compartidos para validar cada entrada.",
        "Versión de teléfono con la colaboración de Miguel Ángel Flores en el UI/UX responsivo.",
      ],
      en: [
        "Per-user switchable modules: tasks, Scrum projects, calendar, finances, writing and focus.",
        "Global search (Ctrl+K), quick capture, trash and scheduled reminders.",
        "Twelve color themes and dark mode.",
        "Separate frontend and API, with shared schemas to validate every input.",
        "Phone version built with Miguel Ángel Flores's help on the responsive UI/UX.",
      ],
    },
    tech: ["Next.js", "TypeScript", "NestJS", "Supabase"],
    link: "",
    repo: "",
    imgs: [images.kairo1, images.kairo2],
    cover: { es: "Dashboard personal con módulos", en: "A personal dashboard with modules" },
  },
  {
    slug: "komorebi",
    cats: ["fullstack"],
    year: 2026,
    title: "Komorebi",
    product: { es: "Álbum digital privado", en: "Private digital album" },
    role: { es: "Desarrolladora fullstack", en: "Fullstack developer" },
    focus: {
      es: "Álbum digital privado, contenido multimedia y autenticación restringida",
      en: "Private digital album, multimedia content and restricted authentication",
    },
    desc: {
      es: "Espacio digital privado pensado como un álbum de recuerdos compartido: permite ver imágenes, escribir cartas personalizadas y reproducir música, con acceso restringido por autenticación.",
      en: "Private digital space designed as a shared memory album: it lets you view images, write personalized letters and play music, with access restricted through authentication.",
    },
    challenge: {
      es: "Restringir el acceso a las personas autorizadas y, a la vez, cargar y mostrar de forma segura el contenido multimedia del álbum.",
      en: "Restricting access to authorized people while securely loading and displaying the album's multimedia content.",
    },
    features: {
      es: [
        "Acceso privado exclusivo para usuarios autorizados.",
        "Álbum de imágenes y línea del tiempo de recuerdos.",
        "Cartas digitales que se crean y se guardan.",
        "Reproductor de música integrado.",
      ],
      en: [
        "Private access exclusive to authorized users.",
        "Image album and memory timeline.",
        "Digital letters you can write and save.",
        "Integrated music player.",
      ],
    },
    tech: ["React", "Firebase", "CSS"],
    link: "",
    repo: "https://github.com/CeleAguilar-rgb/Komorebi",
    imgs: [images.komorebi1],
  },

  // ---------- Casos de trabajo ----------
  {
    slug: "marketing-ai",
    work: true,
    diag: "arch",
    cats: ["trabajo"],
    year: 2026,
    title: "Marketing AI",
    product: { es: "Sistema multiagente de automatización", en: "Multi-agent automation system" },
    role: { es: "Desarrolladora (optimización y reestructuración)", en: "Developer (optimization & restructuring)" },
    focus: {
      es: "Optimización, mantenimiento e integración de herramientas de IA",
      en: "Optimization, maintenance and integration of AI tools",
    },
    desc: {
      es: "Sistema multiagente que automatiza la creación, gestión y publicación de contenido para redes sociales: genera textos, imágenes y carruseles con IA, con controles de calidad, validación de fuentes y aprobación humana antes de publicar.",
      en: "Multi-agent system that automates the creation, management and publishing of social media content: it generates texts, images and carousels with AI, with quality controls, source validation and human approval before publishing.",
    },
    challenge: {
      es: "Optimizar y reestructurar un sistema multiagente existente, resolviendo errores y mejorando los procesos de generación y validación de contenido.",
      en: "Optimizing and restructuring an existing multi-agent system, fixing errors and improving the content generation and validation processes.",
    },
    features: {
      es: [
        "Orquestación de agentes especializados.",
        "Generación automatizada de contenido publicitario: textos, imágenes y carruseles.",
        "Gestión de tareas y programación de publicaciones.",
        "Validación de fuentes y control de calidad.",
        "Aprobación humana mediante Telegram antes de publicar.",
        "Gestión de errores y recuperación de procesos.",
        "Integración con plataformas externas mediante APIs.",
      ],
      en: [
        "Orchestration of specialized agents.",
        "Automated generation of advertising content: texts, images and carousels.",
        "Task management and post scheduling.",
        "Source validation and quality control.",
        "Human approval through Telegram before publishing.",
        "Error handling and process recovery.",
        "Integration with external platforms through APIs.",
      ],
    },
    tech: ["Python", "OpenClaw", "LLMs", "REST APIs", "Google Sheets API", "Telegram Bot API", "Metricool", "ImageKit", "Cron"],
    link: "",
    repo: "",
    imgs: [],
  },
];

export const projectBySlug = (slug) => projects.find((p) => p.slug === slug);

// La mesa de luz y el índice van del más reciente al más antiguo (orden estable).
export const projectsByYear = [...projects].sort((a, b) => b.year - a.year);

// Los que aparecen en "En este número" de la portada, en este orden (necesitan el campo `cover`).
const coverOrder = ["kairo", "vinculapsi", "expo-lmad", "miauchat"];
export const coverProjects = coverOrder.map(projectBySlug).filter((p) => p?.cover);
