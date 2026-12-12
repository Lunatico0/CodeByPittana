import { getTranslations, setRequestLocale } from "next-intl/server";
import { ogImageUrl, pageMetadata } from "@lib/seo";
import { seoConfig } from '@data/seoConfig';
import { getSeoLang } from "@lib/seoLang";
import type { Metadata } from 'next';
import Projects from "@sections/Projects/Projects";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = getSeoLang((await params).locale);
  const t = await getTranslations({ locale, namespace: "meta.projects" });
  return pageMetadata({
    title: t("title", { author: seoConfig.author }),
    description: t("description"),
    path: "/projects",
    locale,
    image: ogImageUrl(locale),
  });
}

// Sin GITHUB_USERNAME la API responde error y Projects igual muestra los proyectos privados.
export default async function ProjectsPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <section className="p-6">
      <Projects title="Todos los Proyectos" animate={true} limit={0} />
    </section>
  );
}
