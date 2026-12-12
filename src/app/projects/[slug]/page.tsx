import ReactMarkdown from "react-markdown";
import { getProjectLinks } from "@lib/projectList";
import { getProject } from "@lib/getProject";
import { projectMetadata } from "@lib/seo";
import Image from "next/image";
import TechPill from "@ui/TechPill";
import Carousel from "@ui/Carousel";
import PrivateRepoBadge from "@sections/Projects/PrivateRepoBadge";
import type { ProjectCardData } from "@typings/project";
import { markdownComponents } from "@lib/markdownComponents";
import { ProjectPageProps } from '@typings/projectPage';
import { Metadata } from 'next';

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  return projectMetadata(await getProject(slug));
}

export default async function ProjectDetail(props: ProjectPageProps) {
  const { slug } = await props.params;
  const project = await getProject(slug);

  if (!project) {
    return <div className="p-8 text-center text-red-400">Proyecto no encontrado</div>;
  }

  const fullProject: ProjectCardData = {
    ...project,
    // Los repos públicos sin captura usan el logo; los privados sin imagen van solo con texto.
    image: project.image ?? (project.isPrivate ? undefined : "/favicon.svg"),
    shortDescription: project.shortDescription || project.description || "Sin descripción",
    longDescription: project.longDescription || project.description || "Sin descripción",
    technologies: project.technologies ?? [],
  };

  const { repoUrl, showPrivateBadge, site } = getProjectLinks(fullProject);

  return (
    <section className="relative flex flex-col justify-center w-full mx-auto gap-4 text-sm md:text-base">
      {/* Imagen */}
      {fullProject.image && (
        <div className={`${fullProject.image === '/favicon.svg' ? 'aspect-square max-w-md w-full mx-auto' : 'aspect-[3/2] w-full '} relative rounded-xl overflow-hidden`}
        >
          <Image
            src={fullProject.image}
            alt={fullProject.name}
            fill
            sizes="(min-width: 1280px) 1264px, 100vw"
            quality={90}
            className="object-cover object-center rounded-xl"
            data-view-transition-name={`project-image-${slug}`}
            priority
          />
        </div>
      )}

      {/* Informacion */}
      <div className="flex flex-col">
        <h1 className="text-2xl md:text-4xl font-bold text-primary">{fullProject.name}</h1>
        <p className="text-text/80">{fullProject.description || fullProject.shortDescription}</p>
      </div>

      {/* Tech Pills */}
      <div className="flex flex-wrap gap-2 mt-2">
        {Object.entries(fullProject.languages ?? {}).map(([tech, value], _, arr) => {
          const total = arr.reduce((acc, [, v]) => acc + v, 0);
          const percentage = ((value / total) * 100).toFixed(1);
          return <TechPill key={tech} name={tech} value={percentage} />;
        })}
        {fullProject.technologies?.map((tech) => (
          <TechPill key={tech} name={tech} />
        ))}
      </div>

      {fullProject.longDescription && (
        <div className="mt-4 prose prose-sm sm:prose-base dark:prose-invert max-w-none">
          <ReactMarkdown components={markdownComponents}>
            {fullProject.longDescription}
          </ReactMarkdown>
        </div>
      )}

      {/* Galería */}
      {fullProject.gallery && fullProject.gallery.length > 0 && (
        <Carousel images={fullProject.gallery} label={`Capturas de ${fullProject.name}`} />
      )}

      {/* Links */}
      <div className="flex gap-4 items-center">
        {showPrivateBadge && <PrivateRepoBadge />}
        {repoUrl && (
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:text-primary transition-colors"
          >
            Ver en GitHub →
          </a>
        )}
        {site && (
          <a
            href={site.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:text-primary transition-colors"
          >
            {site.label}
          </a>
        )}
      </div>
    </section>
  );
}
