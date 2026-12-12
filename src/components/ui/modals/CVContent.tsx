"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import ButtonPrimary from "@ui/ButtonPrimary";
import ButtonSecondary from "@ui/ButtonSecondary";

type Layout = "visual" | "harvard";

const LAYOUTS: { id: Layout; labelKey: "layoutVisual" | "layoutHarvard" }[] = [
  { id: "visual", labelKey: "layoutVisual" },
  { id: "harvard", labelKey: "layoutHarvard" },
];

// Git guarda los PDF con el idioma en mayúsculas, ES y EN. Vercel corre en Linux y distingue mayúsculas: respetarlas.
function pdfPath(locale: string, layout: Layout): string {
  const lang = locale === "en" ? "EN" : "ES";
  return `/downloads/cv/patricio_pittana_cv(${lang})-${layout}.pdf`;
}

export default function CVContent() {
  const t = useTranslations("cv");
  const locale = useLocale();
  const [selectedLayout, setSelectedLayout] = useState<Layout>("visual");

  const fileName = pdfPath(locale, selectedLayout);
  const onlineLink = `/${locale}/cv-online/${locale === "en" ? "en" : "es"}-${selectedLayout}`;

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = fileName;
    link.download = fileName.split("/").pop() || "cv.pdf";
    link.click();
  };

  const handleViewOnline = () => {
    window.open(onlineLink, "_blank");
  };

  return (
    <>
      {/* El idioma del CV es el del sitio: /es ofrece los CV en español y /en los CV en inglés. */}
      <p className="text-sm text-text/80 mb-6">{t("language")}</p>

      {/* Layout */}
      <div className="mb-8">
        <p className="text-sm text-text/80 mb-2">{t("selectFormat")}</p>
        <div className="flex flex-col gap-2">
          {LAYOUTS.map(({ id, labelKey }) => (
            <button
              key={id}
              onClick={() => setSelectedLayout(id)}
              aria-pressed={selectedLayout === id}
              className={`flex justify-start items-center gap-2 p-2 rounded-lg transition-colors text-sm focus-visible:ring-2 focus-visible:ring-primary ${selectedLayout === id ? "bg-accent/20 text-accent font-semibold" : "bg-secondary/50 text-text/80 hover:bg-secondary"
                }`}
            >
              <span className={`w-3 h-3 rounded-full border-2 ${selectedLayout === id ? "border-accent bg-accent" : "border-secondary"}`} />
              {t(labelKey)}
            </button>
          ))}
        </div>
      </div>

      {/* Acciones */}
      <div className="flex justify-between gap-4 text-nowrap">
        <ButtonPrimary onClick={handleDownload} className="flex-1 bg-accent hover:bg-accent/80">
          {t("download")}
        </ButtonPrimary>
        <ButtonSecondary onClick={handleViewOnline} className="flex-1 bg-secondary hover:bg-secondary border-none text-text">
          {t("viewOnline")}
        </ButtonSecondary>
      </div>
    </>
  );
}
