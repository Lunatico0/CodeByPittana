import type { MetadataRoute } from "next";
import { privateProjects } from "@data/privateProjects";
import { GITHUB_WHITELIST } from "@data/githubProjects";
import { languageAlternates, localizedUrl } from "@lib/seo";
import { routing } from "@/src/i18n/routing";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(process.env.NEXT_PUBLIC_LAST_UPDATED ?? Date.now());
  const pages = ["", "/about", "/projects", "/contact"];
  // El slug de un repo de GitHub es su nombre; el de un privado es su id.
  const slugs = [...privateProjects.map((p) => String(p.id)), ...GITHUB_WHITELIST];

  // Una entrada por idioma y ruta, cada una con los hreflang de todas las versiones.
  const entry = (path: string, priority: number) =>
    routing.locales.map((locale) => ({
      url: localizedUrl(locale, path),
      lastModified,
      changeFrequency: "monthly" as const,
      priority,
      alternates: { languages: languageAlternates(path) },
    }));

  return [
    ...pages.flatMap((path) => entry(path, path === "" ? 1 : 0.8)),
    ...slugs.flatMap((slug) => entry(`/projects/${slug}`, 0.6)),
  ];
}
