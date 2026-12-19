import { getTranslations } from "next-intl/server";
import type { ProjectCase as ProjectCaseData } from "@typings/project";

/** Caso corto de un proyecto: problema, qué hice y resultado. */
export default async function ProjectCase({ data, locale }: { data: ProjectCaseData; locale: string }) {
  const t = await getTranslations({ locale, namespace: "projects.ui.case" });
  const parts = [
    { key: "problem", title: t("problem"), text: data.problem },
    { key: "did", title: t("did"), text: data.did },
    { key: "result", title: t("result"), text: data.result },
  ];

  return (
    <section className="mt-6" aria-labelledby="project-case-title">
      <h2 id="project-case-title" className="text-xl md:text-2xl font-bold mb-3 text-primary">
        {t("title")}
      </h2>
      <div className="grid gap-3 md:grid-cols-3">
        {parts.map((part) => (
          <div key={part.key} className="rounded-xl border border-primary/30 bg-secondary/60 p-4">
            <h3 className="text-xs uppercase tracking-wider text-accent font-semibold mb-2">{part.title}</h3>
            <p className="leading-relaxed text-text/80">{part.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
