import type { NextConfig } from "next";
import { execSync } from "node:child_process";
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
  async redirects() {
    return [
      {
        source: "/projects/tireops",
        destination: "/projects/controlCubiertas",
        permanent: true,
      },
      // Servicios y precios se reemplazaron por la sección "Qué hago" del home.
      {
        source: "/services",
        destination: "/#value",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
