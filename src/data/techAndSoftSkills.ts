// Una pastilla es el nombre de una tecnología (igual en todos los idiomas) o un objeto con la clave de messages
// (skills.pills.<key>) y, si tiene, la clave de su ícono en techIcons.
export type SkillPillData = string | { key: string; icon?: string };

// El título es fijo si no cambia de idioma; si falta, se lee de messages (skills.categories.<id>).
export interface SkillStackData {
  id: string;
  title?: string;
  pills: SkillPillData[];
}

export const techAndSoftSkills: SkillStackData[] = [
  {
    id: "frontend",
    title: "Frontend",
    pills: ["React.js", "Next.js", "TypeScript", "JavaScript", "TailwindCSS", "Vite", "Zustand", "Material UI", "Astro", "Bootstrap", "Motion"],
  },
  {
    id: "backend",
    title: "Backend",
    pills: ["Nest.js", "Node.js", "Express", "TypeScript", "MongoDB", "Mongoose", "REST APIs", "Zod", "Swagger", "Handlebars", "NodeMailer"],
  },
  {
    id: "mobile",
    pills: ["Flutter", "Dart", "Bloc", "GoRouter", "Drift (SQLite)", "Offline-first", "FCM", "Capacitor (Android)", "Electron.js"],
  },
  {
    id: "security",
    pills: [
      "JWT",
      "TOTP 2FA",
      "Passkeys",
      "RBAC",
      "Multi-tenant",
      "Rate limiting",
      "MercadoPago",
      { key: "terminalPayments" },
      "TDD",
      "SDD (spec-driven development)",
      "Jest",
      "Vitest",
      "flutter_test",
      "GitHub Actions",
      "Sentry",
      "Claude Code",
    ],
  },
  {
    id: "soft",
    pills: [
      { key: "problemSolving", icon: "resolucióndeproblemas" },
      { key: "communication", icon: "comunicaciónefectiva" },
      { key: "teamwork", icon: "trabajoenequipo" },
      { key: "autonomy", icon: "autonomía" },
      { key: "detail", icon: "atenciónaldetalle" },
    ],
  },
];
