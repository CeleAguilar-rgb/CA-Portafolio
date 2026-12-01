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
      es: "Ecosistema de comunicación social y productividad con identidad visual felina que integra mensajería instantánea, videollamadas y herramientas de colaboración grupal.",
      en: "Social communication and productivity ecosystem with a feline visual identity that integrates instant messaging, video calls and group collaboration tools.",
    },
    challenge: {
      es: "Liderar la arquitectura de punta a punta de forma autónoma, sincronizando flujos de datos complejos entre mensajería instantánea, señalización P2P para videollamadas y gestión de tareas.",
      en: "Leading the end-to-end architecture autonomously, synchronizing complex data flows between instant messaging, P2P signaling for video calls and task management.",
    },
    features: {
      es: [
        "Mensajería en tiempo real individual y grupal.",
        "Videollamadas 1:1 con WebRTC.",
        "Sistema “Patiracha”: gamificación para desbloquear emojis.",
        "Gestión de tareas y envío de correos integrados.",
      ],
      en: [
        "Individual and group real-time messaging.",
        "1:1 video calls with WebRTC.",
        "“Patiracha” system: gamification to unlock emojis.",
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
    year: 2026,
    title: "EXPO LMAD",
    product: { es: "Plataforma institucional de eventos", en: "Institutional event platform" },
    role: { es: "Desarrolladora frontend", en: "Frontend developer" },
    focus: {
      es: "Maquetación responsive, interfaces administrativas y navegación",
      en: "Responsive layout, admin interfaces and navigation",
    },
    desc: {
      es: "Plataforma desarrollada para la Facultad de Ciencias Físico Matemáticas de la UANL para administrar, visualizar y gestionar los proyectos estudiantiles, la asistencia y el staff de EXPO LMAD.",
      en: "Platform built for the Faculty of Physics and Mathematics at UANL to manage and showcase student projects, attendance and staff during EXPO LMAD.",
    },
    challenge: {
      es: "Replicar con alta precisión diseños complejos de Figma solo con CSS, garantizar una experiencia responsive en todos los dispositivos y coordinar el trabajo con Git en un equipo multidisciplinario.",
      en: "Replicating complex Figma designs precisely with plain CSS, ensuring a fully responsive experience on every device and coordinating work through Git in a multidisciplinary team.",
    },
    features: {
      es: [
        "Sistema de roles: maestros, estudiantes, admin, super admin y staff.",
        "Dashboards dinámicos para gestionar, editar y aprobar proyectos.",
        "Sidebar reutilizable y navegación optimizada para paneles.",
        "Registro de asistencia con códigos QR para conferencias y empresas.",
      ],
      en: [
        "Role system: teachers, students, admin, super admin and staff.",
        "Dynamic dashboards to manage, edit and approve projects.",
        "Reusable sidebar and navigation optimized for admin panels.",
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
      es: "Plataforma de descubrimiento visual tipo Pinterest. Mi rol principal fue desarrollar la API y la lógica de integración, con Prisma como ORM para conectar la base de datos con la interfaz en React.",
      en: "Pinterest-style visual discovery platform. My main role was building the API and integration logic, using Prisma as the ORM to connect the database with the React interface.",
    },
    challenge: {
      es: "Construir una API robusta que comunicara la base de datos con el frontend existente, gestionando de forma eficiente estados como likes, comentarios y colecciones de cada usuario.",
      en: "Building a robust API between the database and the existing frontend, efficiently handling state such as likes, comments and each user's collections.",
    },
    features: {
      es: [
        "Endpoints REST para la interacción de datos.",
        "Consultas optimizadas a la base de datos con Prisma.",
        "Autenticación y perfiles de usuario.",
        "Likes, comentarios y guardados gestionados desde el servidor.",
      ],
      en: [
        "REST endpoints for data interaction.",
        "Optimized database queries with Prisma.",
        "Authentication and user profiles.",
        "Likes, comments and saves handled on the server.",
      ],
    },
    tech: ["React", "Node.js", "Prisma", "MySQL", "PostgreSQL"],
    link: "",
    repo: "https://github.com/WikkArt/PIA_PW2",
    imgs: [images.pixplore1],
    cover: { es: "Una API para descubrir imágenes", en: "An API for discovering images" },
  },

  // ---------- Contenido de ejemplo (demo) ----------
  {
    slug: "bot-marketing",
    demo: true,
    work: true,
    diag: "arch",
    cats: ["trabajo"],
    year: 2026,
    title: "Bot de marketing",
    product: { es: "Bot de IA para marketing", en: "AI marketing bot" },
    role: { es: "Desarrolladora · arquitectura", en: "Developer · architecture" },
    focus: { es: "Arquitectura modular, reutilización y escalabilidad", en: "Modular architecture, reuse and scalability" },
    desc: {
      es: "Reestructuración de un bot de marketing para convertir su arquitectura en una base reutilizable para los siguientes bots de la empresa.",
      en: "Restructuring a marketing bot so its architecture becomes a reusable base for the company's next bots.",
    },
    challenge: {
      es: "Generalizar la arquitectura sin rehacer el bot desde cero y sin romper lo que ya funcionaba en producción.",
      en: "Generalizing the architecture without rebuilding the bot from scratch or breaking what already worked in production.",
    },
    features: {
      es: [
        "Núcleo compartido separado de la lógica de cada bot.",
        "Configuración por bot en lugar de código duplicado.",
        "Integraciones desacopladas para sumar nuevos canales.",
        "Guía para que el equipo cree bots nuevos sobre la misma base.",
      ],
      en: [
        "Shared core separated from each bot's logic.",
        "Per-bot configuration instead of duplicated code.",
        "Decoupled integrations to add new channels.",
        "A guide so the team can build new bots on the same base.",
      ],
    },
    tech: ["Node.js", "Express", "Git", "GitHub"],
    link: "",
    repo: "",
    imgs: [],
  },
  {
    slug: "reportes",
    demo: true,
    work: true,
    diag: "flow",
    cats: ["trabajo"],
    year: 2025,
    title: "Panel de reportes",
    product: { es: "Herramienta interna", en: "Internal tool" },
    role: { es: "Desarrolladora fullstack", en: "Fullstack developer" },
    focus: { es: "Automatización de datos y visualización", en: "Data automation and visualization" },
    desc: {
      es: "Herramienta interna que junta datos de varias fuentes y los muestra en un panel para el equipo, sin armar reportes a mano.",
      en: "Internal tool that gathers data from several sources and shows it on a dashboard for the team, with no hand-built reports.",
    },
    challenge: {
      es: "Unificar datos que vivían en lugares distintos y dejar un flujo que corra solo, sin depender de que alguien arme el reporte cada semana.",
      en: "Unifying data that lived in different places and leaving a flow that runs on its own, without someone building the report every week.",
    },
    features: {
      es: [
        "Conexión con varias fuentes de datos.",
        "Actualización automática programada.",
        "Panel con filtros por periodo y área.",
        "Exportación para compartir con otros equipos.",
      ],
      en: [
        "Connects to several data sources.",
        "Scheduled automatic updates.",
        "Dashboard with filters by period and area.",
        "Export to share with other teams.",
      ],
    },
    tech: ["Laravel", "MySQL", "JavaScript"],
    link: "",
    repo: "",
    imgs: [],
  },
  {
    slug: "portal-escolar",
    demo: true,
    cats: ["frontend"],
    year: 2025,
    title: "Portal escolar",
    product: { es: "Rediseño de sitio institucional", en: "Institutional site redesign" },
    role: { es: "Diseño UI y frontend", en: "UI design and frontend" },
    focus: { es: "Arquitectura de información, accesibilidad y diseño responsive", en: "Information architecture, accessibility and responsive design" },
    desc: {
      es: "Rediseño de un portal escolar saturado de avisos y enlaces, para que alumnos y docentes encuentren trámites y horarios en pocos clics.",
      en: "Redesign of a school portal overloaded with notices and links, so students and teachers find procedures and schedules in a few clicks.",
    },
    challenge: {
      es: "Ordenar años de contenido acumulado sin perder información, y lograr que el sitio funcione bien en celular, donde entra la mayoría.",
      en: "Organizing years of accumulated content without losing information, and making the site work well on phones, where most people visit.",
    },
    features: {
      es: [
        "Menú reducido de 11 a 4 secciones.",
        "Buscador de trámites con pasos claros.",
        "Diseño responsive pensado primero para celular.",
        "Contraste y tamaños revisados para accesibilidad.",
      ],
      en: [
        "Menu cut from 11 to 4 sections.",
        "Procedure finder with clear steps.",
        "Mobile-first responsive design.",
        "Contrast and sizes reviewed for accessibility.",
      ],
    },
    tech: ["Figma", "HTML", "CSS", "JavaScript"],
    link: "",
    repo: "",
    imgs: [images.rediseno1, images.rediseno2],
    caps: {
      es: ["Inicio con accesos directos a lo más buscado", "Lista de trámites con acciones claras"],
      en: ["Home with shortcuts to the most searched items", "Procedure list with clear actions"],
    },
    ba: { before: images.redisenoAntes, after: images.rediseno1 },
  },
  {
    slug: "recetario",
    demo: true,
    cats: ["fullstack"],
    year: 2025,
    title: "Recetario",
    product: { es: "App web de recetas", en: "Recipe web app" },
    role: { es: "Desarrolladora fullstack", en: "Fullstack developer" },
    focus: { es: "CRUD, búsqueda y diseño de tarjetas", en: "CRUD, search and card design" },
    desc: {
      es: "App para guardar y buscar recetas propias, con porciones, tiempos y pasos ordenados.",
      en: "App to save and search your own recipes, with servings, times and ordered steps.",
    },
    challenge: {
      es: "Hacer que capturar una receta fuera tan rápido como anotarla en papel, y que buscar por ingrediente diera resultados útiles.",
      en: "Making entering a recipe as fast as jotting it on paper, and making ingredient search return useful results.",
    },
    features: {
      es: [
        "Alta y edición de recetas con fotos.",
        "Búsqueda por nombre o ingrediente.",
        "Ajuste automático de porciones.",
        "Colecciones para organizar favoritas.",
      ],
      en: [
        "Add and edit recipes with photos.",
        "Search by name or ingredient.",
        "Automatic serving adjustment.",
        "Collections to organize favorites.",
      ],
    },
    tech: ["React", "Node.js", "Express", "MySQL"],
    link: "",
    repo: "",
    imgs: [images.recetario1, images.recetario2],
    caps: { es: ["Listado de recetas en tarjetas", "Detalle con ingredientes y pasos"], en: ["Recipe list as cards", "Detail with ingredients and steps"] },
  },
  {
    slug: "cafe-nube",
    demo: true,
    cats: ["frontend"],
    year: 2024,
    title: "Café Nube",
    product: { es: "Landing para cafetería", en: "Coffee shop landing page" },
    role: { es: "Diseño y maquetación", en: "Design and layout" },
    focus: { es: "Identidad visual, landing y menú responsive", en: "Visual identity, landing page and responsive menu" },
    desc: {
      es: "Landing para una cafetería de especialidad: portada, menú con precios y cómo llegar.",
      en: "Landing page for a specialty coffee shop: hero, priced menu and directions.",
    },
    challenge: {
      es: "Transmitir el ambiente del lugar con pocos elementos y que el menú se leyera cómodo en celular.",
      en: "Conveying the place's atmosphere with few elements and keeping the menu comfortable to read on a phone.",
    },
    features: {
      es: [
        "Portada con la propuesta del café.",
        "Menú en dos columnas que se apila en celular.",
        "Sección de ubicación y horarios.",
        "Carga rápida sin librerías pesadas.",
      ],
      en: [
        "Hero with the coffee shop's pitch.",
        "Two-column menu that stacks on phones.",
        "Location and opening hours section.",
        "Fast loading with no heavy libraries.",
      ],
    },
    tech: ["HTML", "CSS", "JavaScript", "Figma"],
    link: "",
    repo: "",
    imgs: [images.cafeteria1, images.cafeteria2],
    caps: { es: ["Portada", "Menú con precios"], en: ["Hero", "Priced menu"] },
  },
  {
    slug: "inventario",
    demo: true,
    work: true,
    cats: ["fullstack", "trabajo"],
    year: 2024,
    title: "Inventario",
    product: { es: "Sistema de inventario", en: "Inventory system" },
    role: { es: "Desarrolladora fullstack", en: "Fullstack developer" },
    focus: { es: "Dashboard, roles y reportes", en: "Dashboard, roles and reports" },
    desc: {
      es: "Sistema web para reemplazar una hoja de cálculo de inventario por un panel con entradas, salidas y alertas de stock.",
      en: "Web system replacing an inventory spreadsheet with a dashboard for stock in, stock out and low-stock alerts.",
    },
    challenge: {
      es: "Migrar datos de una hoja de cálculo desordenada sin perder historial, y que el equipo adoptara el sistema sin capacitación larga.",
      en: "Migrating data from a messy spreadsheet without losing history, and getting the team to adopt the system without long training.",
    },
    features: {
      es: [
        "Resumen con indicadores del día.",
        "Registro de entradas y salidas.",
        "Alertas de stock bajo.",
        "Exportación de reportes mensuales.",
      ],
      en: [
        "Daily indicators at a glance.",
        "Stock in and stock out records.",
        "Low-stock alerts.",
        "Monthly report export.",
      ],
    },
    tech: ["Laravel", "MySQL", "JavaScript"],
    link: "",
    repo: "",
    imgs: [images.inventario1],
    caps: { es: ["Panel de resumen"], en: ["Summary dashboard"] },
    ba: { before: images.inventarioAntes, after: images.inventario1 },
  },
  // Komorebi: aún no listo. Imagen en assets/img/projects/komorebi-1.png (agregarla a images.js al activarlo).
  // {
  //   slug: "komorebi",
  //   cats: ["fullstack"],
  //   year: 2026,
  //   title: "Komorebi",
  //   product: { es: "Álbum digital privado", en: "Private digital album" },
  //   role: { es: "Desarrolladora fullstack", en: "Fullstack developer" },
  //   focus: {
  //     es: "Álbum digital privado, gestión de contenido multimedia, autenticación segura",
  //     en: "Private digital album, multimedia content management, secure authentication",
  //   },
  //   desc: {
  //     es: "Espacio digital privado diseñado como un álbum de recuerdos compartido, que permite la visualización de imágenes, la creación de cartas personalizadas y la reproducción de música, manteniendo la privacidad mediante un sistema de autenticación restringido.",
  //     en: "Private digital space designed as a shared memory album, allowing for image viewing, personalized letter creation, and music playback, maintaining privacy through a restricted authentication system.",
  //   },
  //   challenge: {
  //     es: "Implementar un sistema de autenticación privada para restringir el acceso exclusivo a los administradores del álbum, gestionando simultáneamente la carga y visualización segura de archivos multimedia en tiempo real.",
  //     en: "Implementing a private authentication system to restrict exclusive access to the album administrators, while managing the secure upload and real-time visualization of multimedia files.",
  //   },
  //   features: {
  //     es: ["Sistema de autenticación privada exclusivo para usuarios autorizados.", "Álbum de imágenes interactivo.", "Módulo de creación y almacenamiento de cartas digitales.", "Reproductor de música integrado para una experiencia inmersiva."],
  //     en: ["Private authentication system exclusive to authorized users.", "Interactive image album.", "Digital letter creation and storage module.", "Integrated music player for an immersive experience."],
  //   },
  //   tech: ["React", "Firebase", "CSS"],
  //   link: "",
  //   repo: "https://github.com/CeleAguilar-rgb/Komorebi",
  //   imgs: [images.komorebi1],
  // },
];

export const projectBySlug = (slug) => projects.find((p) => p.slug === slug);

// La mesa de luz y el índice van del más reciente al más antiguo (orden estable).
export const projectsByYear = [...projects].sort((a, b) => b.year - a.year);

// Los que aparecen en "En este número" de la portada.
export const coverProjects = projects.filter((p) => p.cover);
