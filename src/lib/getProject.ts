import { getMessages } from "next-intl/server";
import { extraProjectDetails } from "@data/projectDetails";
import { privateProjects } from "@data/privateProjects";
import { fetchGithubRepos } from "@lib/github";
import { findProjectBySlug, projectSlug } from "@lib/projectList";
import { localizeProject, type LocalizableProject, type ProjectItems } from "@lib/projectI18n";
import type { GithubRepo, ProjectCardData } from "@typings/project";

/**
 * Busca el proyecto del slug: primero entre los privados (sin llamar a GitHub)
 * y después entre los repos de GitHub, sumando sus detalles locales.
 * Si GitHub falla, los privados igual se encuentran.
 * Devuelve los textos en el idioma pedido (messages/{locale}.projects.json).
 * Lo usan la página del proyecto, su metadata y su imagen social.
 */
export async function getProject(slug: string, locale: string = "es"): Promise<ProjectCardData | undefined> {
  const project = await findProject(slug);
  if (!project) return undefined;

  const messages = (await getMessages({ locale })) as { projects?: { items?: ProjectItems } };
  return localizeProject(project, messages.projects?.items);
}

async function findProject(slug: string): Promise<LocalizableProject | undefined> {
  const privateProject = findProjectBySlug<LocalizableProject>(slug, privateProjects, []);
  if (privateProject) return privateProject;

  const username = process.env.GITHUB_USERNAME ?? "";
  let repos: GithubRepo[] = [];

  try {
    repos = await fetchGithubRepos(username);
  } catch (error) {
    console.error("Error fetching repos:", error);
  }

  const repo = findProjectBySlug(slug, [], repos);
  if (!repo) return undefined;

  const details =
    (extraProjectDetails as Record<string, Partial<LocalizableProject>>)[repo.name] ?? {};

  // El slug sale del nombre del repo, aunque los detalles pisen `name`.
  return { ...repo, ...details, id: projectSlug(repo) };
}
