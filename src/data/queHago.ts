export type QueHagoIconKey = "web" | "mobile" | "ia";

// Una etiqueta es texto fijo (nombre de tecnología) o una clave que se lee de messages (queHago.items.<id>.tags.<key>).
export type QueHagoTag = string | { key: string };

export interface QueHagoItem {
  id: string;
  icon: QueHagoIconKey;
  tags: QueHagoTag[];
  featured?: boolean;
}

export interface QueHagoData {
  items: QueHagoItem[];
}

// Títulos y descripciones viven en messages/{es,en}.json (namespace "queHago").
export const QUE_HAGO_DATA: QueHagoData = {
  items: [
    {
      id: "web",
      icon: "web",
      tags: ["React", "Next.js", "NestJS", "MongoDB"],
    },
    {
      id: "mobile",
      icon: "mobile",
      tags: ["Flutter", "Offline-first", "Sync"],
      featured: true,
    },
    {
      id: "ia",
      icon: "ia",
      tags: [{ key: "agents" }, "MCP", { key: "automation" }],
    },
  ],
};
