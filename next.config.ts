import type { NextConfig } from "next";
import { execSync } from "node:child_process";
import createNextIntlPlugin from "next-intl/plugin";
// La extension .ts hace falta para que projectList.test.mjs pueda importar esta config con node; tsc no la admite sin allowImportingTsExtensions.
// @ts-expect-error TS5097
import { resolveLastUpdated } from "./src/lib/lastUpdated.ts";

// Fecha del último commit, resuelta una vez al cargar la config. Sin git (o sin historial) usa la fecha del build.
function readLastUpdated(): string {
  let gitOutput = "";
  try {
    gitOutput = execSync("git log -1 --format=%cI", {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
      timeout: 3000,
    });
  } catch {
    gitOutput = "";
  }
  return resolveLastUpdated(gitOutput, new Date().toISOString());
}

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_LAST_UPDATED: readLastUpdated(),
  },
  images: {
    // 90 para las capturas de la tarjeta y la ficha (texto de UI); 75 queda para el resto.
    qualities: [75, 90],
  },
  experimental: {
    viewTransition: true,
  },
  // TireOps pasó de proyecto privado (/projects/tireops) a su repo público controlCubiertas.
  // Las redirecciones corren antes que el proxy de idioma: las rutas sin prefijo se resuelven acá y el proxy
  // agrega /es o /en después (sin loop, cada salto cambia de ruta); las prefijadas se cubren con :locale.
  async redirects() {
    return [
      {
        source: "/projects/tireops",
        destination: "/projects/controlCubiertas",
        permanent: true,
      },
      {
        source: "/:locale(es|en)/projects/tireops",
        destination: "/:locale/projects/controlCubiertas",
        permanent: true,
      },
      // Servicios y precios se reemplazaron por la sección "Qué hago" del home.
      // Sin prefijo el proxy elige el idioma (cookie o Accept-Language) y el navegador conserva el #value.
      {
        source: "/services",
        destination: "/#value",
        permanent: true,
      },
      {
        source: "/:locale(es|en)/services",
        destination: "/:locale#value",
        permanent: true,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
