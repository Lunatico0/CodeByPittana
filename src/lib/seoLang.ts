import type { SeoLang } from "../data/seoConfig";

/** Idioma de la ruta como SeoLang; cualquier valor que no sea "en" cae al español. */
export function getSeoLang(locale: string): SeoLang {
  return locale === "en" ? "en" : "es";
}
