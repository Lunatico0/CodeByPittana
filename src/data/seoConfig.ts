const siteUrl = "https://codebypittana.vercel.app";

export type SeoLang = "es" | "en";

export interface SeoText {
  title: string;
  description: string;
}

const title = "Patricio Pittana | Full Stack Engineer · React, Next, NestJS, Flutter";

/** Título y descripción por idioma, para que el paso de i18n los lea con getSeoText(lang). */
export const seoTexts: Record<SeoLang, SeoText> = {
  es: {
    title,
    description:
      "Full Stack Engineer con TypeScript (React/Next.js, NestJS/Node.js) y apps mobile offline-first en Flutter. Disponible para roles remotos.",
  },
  en: {
    title,
    description:
      "Full Stack Engineer building end to end with TypeScript (React/Next.js, NestJS/Node.js) and offline-first mobile apps in Flutter. Available for remote roles.",
  },
};

/** Textos SEO del idioma pedido; cualquier otro cae al español. */
export function getSeoText(lang: string = "es"): SeoText {
  return lang === "en" ? seoTexts.en : seoTexts.es;
}

/** Etiqueta de Open Graph por idioma. */
export const ogLocales: Record<SeoLang, string> = {
  es: "es_AR",
  en: "en_US",
};

export const seoConfig = {
  siteName: "Code by Pittana",
  title: seoTexts.es.title,
  description: seoTexts.es.description,
  url: siteUrl,
  author: "Patricio Pittana",
  locale: "es_AR",
  themeColor: "#1C1C21",
  twitterHandle: "@CodeByPittana",
  // La imagen social la generan los archivos opengraph-image de src/app/[locale], una por idioma.
};
