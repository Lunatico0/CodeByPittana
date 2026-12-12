import { getTranslations } from "next-intl/server";
import { getProject } from "@lib/getProject";
import { homeOgImage, OG_CONTENT_TYPE, OG_SIZE, projectOgImage } from "@lib/ogImage";

export const alt = "Patricio Pittana, Full Stack Engineer";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: "og" });
  const texts = { available: t("available"), remote: t("remote"), project: t("project") };
  const project = await getProject(slug, locale);
  return project ? projectOgImage(project, texts, locale) : homeOgImage(texts);
}
