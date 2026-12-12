import { getProject } from "@lib/getProject";
import { homeOgImage, OG_CONTENT_TYPE, OG_SIZE, projectOgImage } from "@lib/ogImage";

export const alt = "Proyecto de Patricio Pittana, Full Stack Engineer";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProject(slug);
  return project ? projectOgImage(project) : homeOgImage();
}
