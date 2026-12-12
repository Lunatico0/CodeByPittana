import type { Metadata } from "next";
import React from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AboutData } from "@data/about";
import AboutSection from "@sections/About/About";
import { ogImageUrl, pageMetadata } from "@lib/seo";
import { seoConfig } from "@data/seoConfig";
import { getSeoLang } from "@lib/seoLang";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = getSeoLang((await params).locale);
  const t = await getTranslations({ locale, namespace: "meta.about" });
  return pageMetadata({
    title: t("title", { author: seoConfig.author }),
    description: t("description"),
    path: "/about",
    locale,
    image: ogImageUrl(locale),
  });
}

const Page = async ({ params }: PageProps) => {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div>
      <AboutSection {...AboutData} />
    </div>
  );
};

export default Page;
