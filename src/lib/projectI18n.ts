// Pone los textos de un proyecto en el idioma pedido. Función pura: el test la corre directo con node.
// @ts-expect-error TS5097
import { projectSlug } from "./projectList.ts";
import type { ProjectCardData, ProjectCase } from "../types/project";

/** Textos de un proyecto en messages/{locale}.projects.json, en projects.items[slug]. */
export interface ProjectTexts {
  shortDescription?: string;
  longDescription?: string;
  /** Un texto alternativo por captura de la galería, en el mismo orden que los datos. */
  gallery?: string[];
  /** Caso corto: problema, qué hice y resultado. */
  case?: ProjectCase;
}

export type ProjectItems = Record<string, ProjectTexts>;

/** Proyecto tal como viene de los datos: las capturas todavía no tienen alt. */
export type LocalizableProject = Omit<ProjectCardData, "gallery"> & {
  gallery?: { src: string; alt?: string }[];
};

/**
 * Devuelve el proyecto con sus textos traducidos (`items[slug]`) y los alts de la galería.
 * Con texto propio, la descripción de GitHub (que viene en un solo idioma) se descarta para
 * que la tarjeta no la sume a la traducción. Sin textos para ese slug, queda como estaba.
 */
export function localizeProject(project: LocalizableProject, items: ProjectItems | undefined): ProjectCardData {
  const texts = items?.[projectSlug(project)];
  const { gallery, ...rest } = project;
  const withAlts = (alts?: string[]) =>
    gallery ? { gallery: gallery.map((shot, i) => ({ src: shot.src, alt: alts?.[i] ?? shot.alt ?? "" })) } : {};

  if (!texts) return { ...rest, ...withAlts() };

  return {
    ...rest,
    ...(texts.shortDescription !== undefined ? { shortDescription: texts.shortDescription, description: "" } : {}),
    ...(texts.longDescription !== undefined ? { longDescription: texts.longDescription } : {}),
    ...(texts.case ? { case: texts.case } : {}),
    ...withAlts(texts.gallery),
  };
}
