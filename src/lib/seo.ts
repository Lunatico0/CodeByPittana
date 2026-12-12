// Metadatos SEO como funciones puras: el test las corre directo con `node --test`.
// La extension .ts hace falta para node; tsc no la admite sin allowImportingTsExtensions.
// @ts-expect-error TS5097
import { seoConfig } from "../data/seoConfig.ts";
// @ts-expect-error TS5097
import { projectSlug } from "./projectList.ts";
import type { Metadata } from "next";
import type { ProjectCardData } from "../types/project";

export interface PageMetadataOptions {
  title: string;
  description: string;
  /** Ruta con barra inicial, por ejemplo "/contact". */
  path: string;
  type?: "website" | "article";
}

/** Metadatos completos de una página: title, description, canonical, Open Graph y Twitter. La imagen viene de los archivos opengraph-image. */
export function pageMetadata({ title, description, path, type = "website" }: PageMetadataOptions): Metadata {
  const url = `${seoConfig.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: seoConfig.siteName,
      locale: seoConfig.locale,
    },
    twitter: {
      card: "summary_large_image",
      site: seoConfig.twitterHandle,
      creator: seoConfig.twitterHandle,
      title,
      description,
    },
  };
}

/** Metadatos de /projects/[slug]. Sin proyecto devuelve un título neutro y pide no indexar. */
export function projectMetadata(
  project: Pick<ProjectCardData, "id" | "name" | "shortDescription" | "description"> | undefined,
): Metadata {
  if (!project) {
    return {
      title: `Proyecto no encontrado | ${seoConfig.author}`,
      description: seoConfig.description,
      robots: { index: false, follow: true },
    };
  }

  return pageMetadata({
    title: `${project.name} | ${seoConfig.author}`,
    description: project.shortDescription || project.description || seoConfig.description,
    path: `/projects/${projectSlug(project)}`,
    type: "article",
  });
}

/** Recorta en el último espacio antes de `max` caracteres y agrega "…". */
export function truncateText(text: string, max: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > max * 0.5 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
}
