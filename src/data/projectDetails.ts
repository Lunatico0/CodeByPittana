import type { ExtraProjectDetails } from '@typings/projectDetails';

// Acá quedan solo los datos que no se traducen (nombre visible, imagen, capturas, tecnologías).
// Las descripciones corta y larga y los alts de las capturas están en messages/{es,en}.projects.json,
// en projects.items[repo]; `gallery` toma el alt de la posición que le corresponde (lib/projectI18n.ts).

export const extraProjectDetails: ExtraProjectDetails = {
  "controlCubiertas": {
    // El demo viene de GitHub (homepage del repo). La descripción corta, en messages (la de GitHub está en un solo idioma).
    name: "TireOps",
    image: "/images/tireops.png",
    // Capturas de escritorio y de la tablet con el tenant demo (Andes Cargo), nunca datos de clientes reales.
    gallery: [
      { src: "/images/tireops/resumen-horizontal.webp" },
      { src: "/images/tireops/reportes-horizontal.webp" },
      { src: "/images/tireops/comprobantes-horizontal.webp" },
      { src: "/images/tireops/resumen.webp" },
      { src: "/images/tireops/reportes.webp" },
      { src: "/images/tireops/comprobantes.webp" },
      { src: "/images/tireops/usuarios.webp" },
    ],
    technologies: [
      "React.js",
      "TypeScript",
      "Electron.js",
      "Node.js",
      "MongoDB",
      "Tailwind CSS"
    ],
  },
  "LunaticAssist": {
    // Repo público (Lunatico0/LunaticAssist), por eso la tarjeta lleva link al código.
    // Capturas con datos de ejemplo (proyecto "Acme"), sin mails ni nombres de clientes.
    // Las capturas con datos reales de trabajo quedaron afuera a propósito.
    name: "Lunatic Assist",
    image: "/images/lunatic.webp",
    gallery: [
      { src: "/images/lunatic/hoy.webp" },
      { src: "/images/lunatic/chat.webp" },
      { src: "/images/lunatic/sesiones.webp" },
      { src: "/images/lunatic/cambios.webp" },
      { src: "/images/lunatic/calendario.webp" },
      { src: "/images/lunatic/vista.webp" },
      { src: "/images/lunatic/modelos.webp" },
      { src: "/images/lunatic/uso.webp" },
    ],
    technologies: [
      "Node.js",
      "JavaScript",
      "Claude Code",
      "MCP",
      "SSE",
      "SQLite",
      "PowerShell"
    ],
  },
  "Canela-Cakes-menu": {
    image: "/images/Canela.png",
    technologies: [
      "Astro",
      "TypeScript",
      "Tailwind CSS",
      "UI/UX"
    ],
  },
  "QRStyle": {
    image: "/images/QRStyle.png",
    technologies: [
      "React.js",
      "TypeScript",
      "SVG Rendering",
      "Tailwind CSS",
      "Design Systems"
    ],
  },
  "Artemisa": {
    image: "/images/artemisa-dashboard.png",
    technologies: [
      "React.js",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind CSS",
      "JWT",
      "MercadoPago"
    ],
  },
  "DobleL": {
    image: "/images/dobleL-Hero.png",
    technologies: [
      "Astro",
      "TypeScript",
      "Tailwind CSS",
      "UI/UX",
      "Responsive Design"
    ],
  },
  "CodeByPittana": {
    image: "/images/CodeByPittana.png",
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "GitHub API"
    ],
  },
  "Artemisa-Landing": {
    image: "/images/artemisa.png",
    technologies: [
      "React.js",
      "JavaScript",
      "CSS",
      "HTML",
      "Responsive Design"
    ],
  },
  "discordBot-Musicologo": {
    image: "/images/discordBot.png",
    technologies: [
      "Node.js",
      "Discord.js",
      "JavaScript",
      "Asynchronous Logic",
      "API Integration"
    ],
  },
};
