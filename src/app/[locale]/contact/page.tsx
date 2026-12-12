import type { Metadata } from "next";
import ContactSection from "@sections/Contact/ContactSection";
import { Suspense } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Loading from "@ui/Loading";
import { ogImageUrl, pageMetadata } from "@lib/seo";
import { seoConfig } from "@data/seoConfig";
import { getSeoLang } from "@lib/seoLang";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = getSeoLang((await params).locale);
  const t = await getTranslations({ locale, namespace: "meta.contact" });
  return pageMetadata({
    title: t("title", { author: seoConfig.author }),
    description: t("description"),
    path: "/contact",
    locale,
    image: ogImageUrl(locale),
  });
}

export default async function ContactPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="flex min-h-screen flex-col items-center p-24">
      <Suspense fallback={<Loading />}>
        <ContactSection />
      </Suspense>
    </main>
  );
}
