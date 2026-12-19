"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/src/i18n/navigation";
import { routing } from "@/src/i18n/routing";

interface LanguageSwitcherProps {
  className?: string;
  /** Área táctil de 44 px (menú mobile). */
  touch?: boolean;
  onSwitch?: () => void;
}

/** Selector compacto ES / EN (la píldora marca el activo): cambia el idioma conservando la ruta, la query y el hash. */
export default function LanguageSwitcher({ className = "", touch = false, onSwitch }: LanguageSwitcherProps) {
  const t = useTranslations("common");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const labels: Record<(typeof routing.locales)[number], { text: string; aria: string }> = {
    es: { text: t("languageEs"), aria: t("switchToEs") },
    en: { text: t("languageEn"), aria: t("switchToEn") },
  };

  const change = (next: (typeof routing.locales)[number]) => {
    if (next === locale) return;
    onSwitch?.();
    router.replace(`${pathname}${window.location.search}${window.location.hash}`, { locale: next, scroll: false });
  };

  // Mismo ancho y alto para ES y EN, texto centrado con flex. `pt-[3px]` compensa la línea base
  // de Josefin Sans, que deja las mayúsculas un poco altas dentro de la caja.
  const sizing = touch ? "h-11 w-14" : "h-8 w-11";

  return (
    <div
      role="group"
      aria-label={t("language")}
      className={`inline-flex items-center rounded-full border border-accent/40 p-0.5 text-sm font-medium ${className}`}
    >
      {routing.locales.map((code) => {
        const isActive = code === locale;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-label={labels[code].aria}
            aria-current={isActive ? "true" : undefined}
            onClick={() => change(code)}
            className={`${sizing} inline-flex items-center justify-center rounded-full leading-none transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${isActive
              ? "bg-primary/30 text-text"
              : "text-text/40 hover:text-text"
              }`}
          >
            <span className="pt-[3px]">{labels[code].text}</span>
          </button>
        );
      })}
    </div>
  );
}
