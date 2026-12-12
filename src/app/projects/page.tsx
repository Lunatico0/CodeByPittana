import { pageMetadata } from "@lib/seo";
import { seoConfig } from '@data/seoConfig';
import type { Metadata } from 'next';
import Projects from "@sections/Projects/Projects";

export const generateMetadata = (): Metadata =>
  pageMetadata({
    title: `Proyectos | ${seoConfig.author}`,
    description: "Proyectos de desarrollo Full Stack: web con React y Next.js, backends con NestJS y Node.js, y apps mobile offline-first en Flutter.",
    path: "/projects",
  });

// Sin GITHUB_USERNAME la API responde error y Projects igual muestra los proyectos privados.
export default async function ProjectsPage() {
  return (
    <section className="p-6">
      <Projects title="Todos los Proyectos" animate={true} limit={0} />
    </section>
  );
}
