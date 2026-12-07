import type { Dictionary } from "./en";

const es: Dictionary = {
  nav: {
    home: "Inicio",
    language: "Idioma",
    switchTheme: (mode) => `Cambiar a modo ${mode === "dark" ? "oscuro" : "claro"}`,
  },
  home: {
    latestFromBlog: "Lo último del blog",
  },
  about: {
    scheduleCall: "Agenda una llamada",
  },
  blog: {
    earlierPosts: "Publicaciones anteriores",
    recentPosts: "Publicaciones recientes",
    onThisPage: "En esta página",
    thumbnailOf: "Miniatura de",
  },
  work: {
    projects: "Proyectos",
    relatedProjects: "Proyectos relacionados",
    readCaseStudy: "Leer caso de estudio",
    viewProject: "Ver proyecto",
  },
  playlist: {
    recentPlaylists: "Otras programaciones",
    draftNotice: "Borrador: este texto está pendiente de revisión.",
    businessType: "Para",
    mood: "Ambiente",
    viewProgram: "Ver programación",
    playerTitle: "Escucha esta programación en Bido",
    playerPlaceholder:
      "Aquí aparecerá el reproductor de Bido para esta programación. Mientras tanto, puedes abrirla directamente en Bido.",
    openInBido: "Abrir Bido",
  },
  newsletter: {
    donateNow: "Donar ahora",
    invalidEmail: "Por favor ingresa un correo electrónico válido.",
  },
  ads: {
    label: "Publicidad",
  },
  footer: {
    privacy: "Privacidad",
    lastUpdated: "Última actualización",
    playWith: "Reproduce la música con",
  },
  notFound: {
    title: "Página no encontrada",
    description: "La página que buscas no existe.",
  },
  routeGuard: {
    protected: "Esta página está protegida con contraseña",
    password: "Contraseña",
    submit: "Enviar",
    incorrect: "Contraseña incorrecta",
  },
  headingLink: {
    copy: "Copiar",
    copied: "Enlace copiado al portapapeles.",
    failed: "No se pudo copiar el enlace.",
  },
  date: {
    today: "Hoy",
    yearsAgo: (n) => `hace ${n} ${n === 1 ? "año" : "años"}`,
    monthsAgo: (n) => `hace ${n} ${n === 1 ? "mes" : "meses"}`,
    daysAgo: (n) => `hace ${n} ${n === 1 ? "día" : "días"}`,
  },
};

export default es;
