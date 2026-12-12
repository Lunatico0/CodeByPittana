import type { PrivateProject } from "../types/project";

/**
 * Proyectos con repositorio privado: no vienen de la API de GitHub.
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
    id: "vela1",
    name: "Vela1",
    isPrivate: true,
    technologies: [
      "Flutter",
      "Dart",
      "Drift",
      "NestJS",
      "MongoDB",
      "React.js",
      "Next.js",
      "TypeScript",
    ],
  },
  {
    id: "verok",
    name: "Verōk",
    isPrivate: true,
    image: "/images/verok.png",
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
