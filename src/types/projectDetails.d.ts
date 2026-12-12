interface ProjectDetail {
  /** Nombre visible; si falta, se usa el del repo. No cambia el slug. */
  name?: string;
  image?: string;
  /** Capturas extra de la galería. El alt de cada una sale de messages (projects.items[repo].gallery). */
  gallery?: { src: string; alt?: string }[];
  technologies: string[];
}

export type ExtraProjectDetails = Record<string, ProjectDetail>;
