import { defineRouting } from "next-intl/routing";

// Idiomas del sitio. El prefijo siempre va en la URL (/es, /en); la detección por Accept-Language
// y la cookie NEXT_LOCALE las resuelve el proxy (src/proxy.ts) al entrar a "/".
export const routing = defineRouting({
  locales: ["es", "en"],
  defaultLocale: "es",
  localePrefix: "always",
  // Los hreflang ya salen en el <head> desde generateMetadata (con x-default al español); sin el header Link duplicado.
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];
