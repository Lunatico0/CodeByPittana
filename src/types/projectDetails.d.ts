interface ProjectDetail {
  /** Nombre visible; si falta, se usa el del repo. No cambia el slug. */
  name?: string;
  image?: string;
  /** Si falta, la tarjeta usa la descripción del repo en GitHub. */
  shortDescription?: string;
  /** Pisa la descripción de GitHub; con "" la tarjeta muestra solo shortDescription, sin sumarle la del repo. */
  description?: string;
  /** Capturas extra que se muestran como galería en la página del proyecto. */
  gallery?: { src: string; alt: string }[];
  longDescription?: string;
  technologies: string[];
}

export type ExtraProjectDetails = Record<string, ProjectDetail>;
