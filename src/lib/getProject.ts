import { extraProjectDetails } from "@data/projectDetails";
import { privateProjects } from "@data/privateProjects";
import { fetchGithubRepos } from "@lib/github";
import { findProjectBySlug, projectSlug } from "@lib/projectList";
import type { GithubRepo, ProjectCardData } from "@typings/project";

/**
 * Busca el proyecto del slug: primero entre los privados (sin llamar a GitHub)
 * y después entre los repos de GitHub, sumando sus detalles locales.
 * Si GitHub falla, los privados igual se encuentran.
 * Lo usan la página del proyecto, su metadata y su imagen social.
 */
export async function getProject(slug: string): Promise<ProjectCardData | undefined> {
  const privateProject = findProjectBySlug<ProjectCardData>(slug, privateProjects, []);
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
    (extraProjectDetails as Record<string, Partial<ProjectCardData>>)[repo.name] ?? {};

  // El slug sale del nombre del repo, aunque los detalles pisen `name`.
  return { ...repo, ...details, id: projectSlug(repo) };
}
