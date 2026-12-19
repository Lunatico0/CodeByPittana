import { getTranslations } from "next-intl/server";

/**
 * Diagrama de cómo funciona Lunatic Assist: interfaz local, servidor, sesiones de Claude Code.
 * Cajas con CSS (no un SVG fijo) para que el texto se lea en celular: en pantallas chicas se apila.
 */
export default async function LunaticDiagram({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "projects.diagram.lunatic" });
  const list = (key: string) => t.raw(key) as string[];

  const box = "rounded-xl border border-primary/30 bg-secondary/60 p-4";
  const label = "text-xs uppercase tracking-wider text-accent font-semibold mb-3";
  const arrow = (dir: "h" | "v") => (
    <div
      aria-hidden="true"
      className={`${dir === "h" ? "hidden md:flex" : "flex md:hidden"} items-center justify-center text-primary text-2xl md:text-3xl`}
    >
      {dir === "h" ? "⇄" : "⇅"}
    </div>
  );

  return (
    <figure className="mt-6" aria-labelledby="lunatic-diagram-title">
      <h2 id="lunatic-diagram-title" className="text-xl md:text-2xl font-bold mb-3 text-primary">
        {t("title")}
      </h2>
      <div className="grid gap-2 md:grid-cols-[1fr_auto_1.3fr_auto_1fr] md:items-stretch">
        <div className={box}>
          <p className={label}>{t("ui.label")}</p>
          <ul className="space-y-2 text-text/80">
            {list("ui.items").map((item) => (
              <li key={item} className="rounded-lg bg-bgDark/60 px-3 py-2">{item}</li>
            ))}
          </ul>
        </div>

        {arrow("h")}
        {arrow("v")}

        <div className={`${box} border-accent/50`}>
          <p className={label}>{t("server.label")}</p>
          <ol className="space-y-2 text-text/80">
            {list("server.steps").map((step, i) => (
              <li key={step} className="flex gap-3 rounded-lg bg-bgDark/60 px-3 py-2">
                <span className="text-accent font-semibold">{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-sm text-text/60">{t("server.data")}</p>
        </div>

        {arrow("h")}
        {arrow("v")}

        <div className={box}>
          <p className={label}>{t("ai.label")}</p>
          <ul className="space-y-2 text-text/80">
            <li className="rounded-lg bg-bgDark/60 px-3 py-2">{t("ai.chat")}</li>
            <li className="rounded-lg bg-bgDark/60 px-3 py-2">
              {t("ai.sessions")}
              <span className="mt-1 flex gap-1" aria-hidden="true">
                {["A", "B", "C"].map((p) => (
                  <span key={p} className="rounded bg-primary/20 px-2 text-sm text-primary">{p}</span>
                ))}
              </span>
            </li>
            <li className="rounded-lg bg-bgDark/60 px-3 py-2">{t("ai.mcp")}</li>
          </ul>
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-text/70">
        <p>↩ {t("back")}</p>
        <p className="mt-1">{t("note")}</p>
      </figcaption>
    </figure>
  );
}
