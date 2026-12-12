// Metadatos SEO como funciones puras: el test las corre directo con `node --test`.
// La extension .ts hace falta para node; tsc no la admite sin allowImportingTsExtensions.
// @ts-expect-error TS5097
import { seoConfig, ogLocales, getSeoText } from "../data/seoConfig.ts";
import type { SeoLang } from "../data/seoConfig.ts";
// @ts-expect-error TS5097
import { projectSlug } from "./projectList.ts";
import type { Metadata } from "next";
import type { ProjectCardData } from "../types/project";

const SEO_LANGS: SeoLang[] = ["es", "en"];

/** URL absoluta de una ruta en un idioma. La home ("") queda como /es o /en. */
export function localizedUrl(locale: SeoLang, path: string): string {
  return `${seoConfig.url}/${locale}${path}`;
}

/** Mapa de hreflang (es, en y x-default hacia el español) de una ruta. */
export function languageAlternates(path: string): Record<string, string> {
  return {
    ...Object.fromEntries(SEO_LANGS.map((lang) => [lang, localizedUrl(lang, path)])),
    "x-default": localizedUrl("es", path),
  };
}

/** URL absoluta de la imagen social del idioma (src/app/[locale]/opengraph-image.tsx). */
export function ogImageUrl(locale: SeoLang): string {
  return `${seoConfig.url}/${locale}/opengraph-image`;
}

export interface PageMetadataOptions {
  title: string;
  description: string;
  /** Ruta con barra inicial, por ejemplo "/contact". */
  path: string;
  locale?: SeoLang;
  /** URL absoluta de la imagen social. Hace falta en las páginas sin opengraph-image propio: al definir openGraph pierden la del layout. */
  image?: string;
  type?: "website" | "article";
}

/** Metadatos completos de una página: title, description, canonical y hreflang por idioma, Open Graph y Twitter. La imagen viene de los archivos opengraph-image. */
export function pageMetadata({ title, description, path, locale = "es", image, type = "website" }: PageMetadataOptions): Metadata {
  const url = localizedUrl(locale, path);
  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: seoConfig.siteName,
      locale: ogLocales[locale],
      alternateLocale: SEO_LANGS.filter((lang) => lang !== locale).map((lang) => ogLocales[lang]),
      ...(image ? { images: [{ url: image, width: 1200, height: 630 }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      site: seoConfig.twitterHandle,
      creator: seoConfig.twitterHandle,
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

/** Metadatos de /projects/[slug]. Sin proyecto devuelve un título neutro (el texto lo pasa quien llama, ya traducido) y pide no indexar. */
export function projectMetadata(
  project: Pick<ProjectCardData, "id" | "name" | "shortDescription" | "description"> | undefined,
  locale: SeoLang = "es",
  notFoundTitle: string = `Proyecto no encontrado | ${seoConfig.author}`,
): Metadata {
  if (!project) {
    return {
      title: notFoundTitle,
      description: getSeoText(locale).description,
      robots: { index: false, follow: true },
    };
  }

  return pageMetadata({
    title: `${project.name} | ${seoConfig.author}`,
    description: project.shortDescription || project.description || getSeoText(locale).description,
    path: `/projects/${projectSlug(project)}`,
    locale,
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
