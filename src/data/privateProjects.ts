import type { PrivateProject } from "../types/project";

/**
 * Proyectos propios con repositorio privado: no vienen de la API de GitHub.
 * Vela1 no está acá: es experiencia laboral y vive solo en Experience (src/data/experience.ts).
 * Se muestran primero en Proyectos (home y /projects), en este orden, con el badge
 * "Repositorio privado" y sin link al código. `id` es el slug de /projects/[slug].
 *
 * Acá quedan solo los datos que no se traducen (slug, nombre, imagen, tecnologías).
 * Las descripciones corta y larga están en messages/{es,en}.projects.json, en projects.items[slug].
 *
 * Imagen: opcional. Para sumarla, dejá la captura en public/images/ y completá `image`
 * con su ruta (por ejemplo "/images/verok.png"). Sin `image`, se muestra solo texto.
 * Demo: `siteUrl` es opcional; solo se muestra el link si existe.
 */
export const privateProjects: PrivateProject[] = [
  {
    id: "verok",
    name: "Verōk",
    isPrivate: true,
    image: "/images/verok.png",
    // Capturas del prototipo móvil con datos de ejemplo (usuario ficticio), nunca datos reales.
    // El alt real sale de messages/{es,en}.cases.json, en projects.items.verok.gallery.
    gallery: [
      { src: "/images/verok/inicio.webp", alt: "" },
      { src: "/images/verok/grupo.webp", alt: "" },
      { src: "/images/verok/movs.webp", alt: "" },
      { src: "/images/verok/metas.webp", alt: "" },
    ],
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "MongoDB",
      "Tailwind CSS",
      "Capacitor",
      "Vitest",
    ],
  },
];
