// Contenido del CV online. Acá quedan los datos que no se traducen (contacto y stack);
// todos los textos están en messages/{es,en}.projects.json, namespace "cvOnline", y llegan como `texts`.

export interface CvSection {
  title: string;
  items: Array<{
    title?: string;
    subtitle?: string;
    meta?: string;
    description?: string;
    bullets?: string[];
  }>;
}

/** Forma de messages/{locale}.projects.json en "cvOnline". */
export interface CvTexts {
  ui: {
    contact: string;
    summary: string;
    download: string;
    headline: string;
    location: string;
  };
  sidebarTitles: { stack: string; education: string; languages: string };
  education: { title: string; subtitle: string }[];
  languages: string[];
  summary: string[];
  sections: CvSection[];
}

const CV_BASE_DATA = {
  contact: {
    email: "pittanapatricio@gmail.com",
    phone: "+54 9 3435 417146",
    portfolio: "codebypittana.vercel.app",
    github: "github.com/Lunatico0",
    linkedin: "www.linkedin.com/in/patricio-pittana",
  },
  stack: [
    "TypeScript, JavaScript, Dart",
    "React, Next.js, Vite, Tailwind CSS, MUI, Zustand",
    "Node.js, NestJS, Express",
    "MongoDB / Mongoose, REST, Zod, Swagger",
    "Flutter, Bloc, GoRouter, Drift (SQLite)",
    "Offline-first sync, FCM, Capacitor (Android)",
    "JWT, TOTP 2FA, Passkeys, RBAC, multi-tenant, rate limiting",
    "MercadoPago, card terminal payments",
    "TDD, SDD, Jest, Vitest, flutter_test",
    "GitHub Actions, Vercel, Sentry, Electron",
    "Claude Code (SDD, subagents)",
  ],
};

/** Arma los datos que dibuja CvRenderer, con los textos del idioma del CV. */
export function getCvData(lang: "es" | "en", layout: "visual" | "harvard", texts: CvTexts) {
  return {
    contact: { ...CV_BASE_DATA.contact, location: texts.ui.location },
    ui: texts.ui,
    summary: texts.summary,
    sections: texts.sections,
    lang,
    layout,
    sidebar: {
      titles: {
        stack: texts.sidebarTitles.stack,
        education: texts.sidebarTitles.education,
        methodologies: texts.sidebarTitles.languages,
      },
      stack: CV_BASE_DATA.stack,
      education: texts.education,
      methodologies: texts.languages,
    },
  };
}

export type CVData = ReturnType<typeof getCvData>;
