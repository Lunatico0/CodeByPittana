import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
    ];
  },
};

export default nextConfig;
