export type QueHagoIconKey = "web" | "mobile" | "ia";

export interface QueHagoItem {
  id: string;
  icon: QueHagoIconKey;
  title: string;
  description: string;
  tags: string[];
  featured?: boolean;
}

export interface QueHagoData {
  title: string;
  subtitle: string;
  items: QueHagoItem[];
}

export const QUE_HAGO_DATA: QueHagoData = {
  title: "Qué hago",
  subtitle: "Producto de punta a punta, del diseño técnico al deploy.",
  items: [
    {
      id: "web",
      icon: "web",
      title: "Web full stack",
      description: "Frontends en React y Next.js, APIs en NestJS y Node.js, MongoDB y testing automatizado.",
      tags: ["React", "Next.js", "NestJS", "MongoDB"],
    },
    {
      id: "mobile",
      icon: "mobile",
      title: "Mobile con Flutter",
      description: "Apps offline-first con sincronización, pensadas para conexiones inestables y uso diario.",
      tags: ["Flutter", "Offline-first", "Sync"],
      featured: true,
    },
    {
      id: "ia",
      icon: "ia",
      title: "IA y automatización",
      description: "Agentes y flujos con Claude Code y MCP para acelerar el desarrollo y automatizar tareas repetitivas.",
      tags: ["Agentes", "MCP", "Automatización"],
    },
  ],
};
