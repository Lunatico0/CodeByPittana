import { getTranslations } from "next-intl/server";
import { homeOgImage, OG_CONTENT_TYPE, OG_SIZE } from "@lib/ogImage";

// El alt es el mismo en los dos idiomas (nombre, rol y stack), por eso no depende del locale.
export const alt = "Patricio Pittana, Full Stack Engineer: React, Next, NestJS, Flutter";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "og" });
  return homeOgImage({ available: t("available"), remote: t("remote"), project: t("project") });
}
