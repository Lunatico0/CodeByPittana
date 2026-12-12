import type { MetadataRoute } from "next";
import { seoConfig } from "@data/seoConfig";
import { privateProjects } from "@data/privateProjects";
import { GITHUB_WHITELIST } from "@data/githubProjects";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(process.env.NEXT_PUBLIC_LAST_UPDATED ?? Date.now());
  const pages = ["", "/about", "/projects", "/contact"];
  // El slug de un repo de GitHub es su nombre; el de un privado es su id.
  const slugs = [...privateProjects.map((p) => String(p.id)), ...GITHUB_WHITELIST];

  return [
    ...pages.map((path) => ({
      url: `${seoConfig.url}${path}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...slugs.map((slug) => ({
      url: `${seoConfig.url}/projects/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
