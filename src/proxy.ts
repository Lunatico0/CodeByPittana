import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Next 16: el middleware se llama proxy. Redirige "/" a /es o /en según la cookie NEXT_LOCALE o el
// Accept-Language del navegador (cualquier otro idioma cae a es) y prefija el resto de las rutas.
export default createMiddleware(routing);

export const config = {
  // Excluye api, internos de Next y cualquier archivo con extensión (favicon, imágenes, pdf, sitemap.xml, robots.txt).
  // La extensión se escribe con [.] y no con \. porque Turbopack en Windows deformaba la barra invertida
  // y el proxy dejaba de correr en todas las rutas salvo "/".
  matcher: "/((?!api|trpc|_next|_vercel|.*[.].*).*)",
};
