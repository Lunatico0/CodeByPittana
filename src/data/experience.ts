// Los textos viven en messages/{es,en}.json (namespace "experience"), bajo work.<id> y education.<id>.
// Acá van los ids y lo que es igual en los dos idiomas (cargos, instituciones, años); si un campo no está acá, se lee de messages.
// `bullets` es la cantidad de viñetas numeradas (description.1..N) de cada trabajo.
export type WorkEntry = {
  id: string;
  role?: string;
  company?: string;
  period?: string;
  bullets: number;
};

export type EducationEntry = {
  id: string;
  title?: string;
  institution?: string;
  period?: string;
};

export const ExperienceData: { work: WorkEntry[]; education: EducationEntry[] } = {
  work: [
    { id: "vela1", role: "Full Stack Engineer", bullets: 5 },
    { id: "tireops", role: "Full Stack Developer", bullets: 4 },
    { id: "artemisa", role: "Full Stack Developer", bullets: 2 },
  ],
  education: [
    { id: "fullstack", institution: "CoderHouse | Online" },
    { id: "engineering", period: "2018 - 2023" },
    { id: "bachelor", institution: "San Miguel (Hermanos Maristas)", period: "2004 - 2017" },
  ],
};
