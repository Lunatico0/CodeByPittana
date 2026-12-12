import { useTranslations } from "next-intl";
import { Link } from "@/src/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("errors");

  return (
    <section className="flex flex-col items-center gap-4 py-16 text-center">
      <h1 className="text-3xl md:text-5xl font-bold text-primary">{t("notFoundTitle")}</h1>
      <p className="text-text/80">{t("notFoundBody")}</p>
      <Link
        href="/"
        className="rounded-xl px-5 py-3 min-h-11 inline-flex items-center text-accent hover:text-primary transition-colors focus-visible:ring-2 focus-visible:ring-primary"
      >
        {t("backHome")}
      </Link>
    </section>
  );
}
