import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { deepMerge } from "./mergeMessages";
import { routing } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;

  // Los textos del sitio viven en messages/{locale}.json y los de proyectos y CV online en
  // messages/{locale}.projects.json (namespaces "projects" y "cvOnline"); el caso corto de cada proyecto y su galería
  // en messages/{locale}.cases.json (projects.items[slug].case): se mezclan en un solo árbol.
  const [base, projects, cases] = await Promise.all([
    import(`../../messages/${locale}.json`),
    import(`../../messages/${locale}.projects.json`),
    import(`../../messages/${locale}.cases.json`),
  ]);

  return {
    locale,
    messages: deepMerge(deepMerge(base.default, projects.default), cases.default),
  };
});
