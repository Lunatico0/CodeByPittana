"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useMessages, useTranslations } from "next-intl";
import { FadeInSlideUpItem, StaggerContainer } from "@lib/animationPresets";
import { extraProjectDetails } from "@data/projectDetails";
import { privateProjects } from "@data/privateProjects";
import { GITHUB_ORDER, GITHUB_WHITELIST } from "@data/githubProjects";
import { buildGithubCards, loadProjectCards, projectSlug } from "@lib/projectList";
import { FEATURED_ORDER } from "@lib/github";
import ButtonSecondary from "@ui/ButtonSecondary";
import { localizeProject, type ProjectItems } from "@lib/projectI18n";
import ProjectCard from "./ProjectCard";
import type { GithubRepo, ProjectCardData } from "@typings/project";

interface ProjectsProps {
  /** Obsoleto: el título sale de messages (projects.ui) según `limit`. */
  title?: string;
  moreProjects?: boolean;
  animate?: boolean;
  limit?: number;
}

export default function Projects({
  moreProjects = false,
  animate = false,
  limit = 8,
}: ProjectsProps) {
  const t = useTranslations("projects.ui");
  const messages = useMessages() as { projects?: { items?: ProjectItems } };
  const items = messages.projects?.items;
  const [rawProjects, setRawProjects] = useState<ProjectCardData[]>([]);
  const [failed, setFailed] = useState(false);
  const title = limit === 0 ? t("allTitle") : t("featuredTitle");
  const projects = useMemo(() => rawProjects.map((p) => localizeProject(p, items)), [rawProjects, items]);
  const error = failed ? t("loadError") : null;

  useEffect(() => {
    async function loadGithubProjects(): Promise<ProjectCardData[]> {
      const endpoint = limit === 0 ? "/api/projects" : "/api/featured-projects";
      const res = await fetch(endpoint);

      if (!res.ok) {
        throw new Error(`GitHub projects request failed: ${res.status}`);
      }

      const data: GithubRepo[] = await res.json();
      return buildGithubCards(
        data,
        extraProjectDetails as Record<string, Partial<ProjectCardData>>,
        GITHUB_WHITELIST,
        GITHUB_ORDER,
      );
    }

    async function loadProjects(): Promise<void> {
      // Los privados se muestran siempre, aunque falle la API de GitHub.
      const result = await loadProjectCards(
        privateProjects,
        loadGithubProjects,
        limit,
        limit > 0 ? FEATURED_ORDER : undefined,
      );
      setRawProjects(result.projects);
      setFailed(Boolean(result.error));
    }

    void loadProjects();
  }, [limit]);

  const hasProjects = projects.length > 0;

  const containerAnimationProps =
    hasProjects && animate
      ? { animate: "visible" as const }
      : hasProjects
        ? { whileInView: "visible" as const, viewport: { once: true, amount: 0.1 } }
        : {};

  return (
    <section id="projects" className={`flex flex-col gap-3 scroll-mt-24 md:scroll-mt-28`}>
      <motion.div
        key={hasProjects ? "loaded" : "loading"}
        variants={StaggerContainer}
        initial="hidden"
        className="flex flex-col"
        {...containerAnimationProps}
      >
        <motion.h2 variants={FadeInSlideUpItem} className="text-4xl font-bold text-center my-5">
          {title}
        </motion.h2>

        <div className={`grid ${limit !== 0 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3'}  gap-4 md:gap-8 w-full mx-auto`}>
          {projects.map((project) => (
            <motion.div key={projectSlug(project)} variants={FadeInSlideUpItem}>
              <ProjectCard {...project} className="h-full" />
            </motion.div>
          ))}
        </div>

        {error && (
          <p className="mt-4 text-center text-sm text-red-400">{error}</p>
        )}

        {moreProjects && limit > 0 && (
          <motion.div variants={FadeInSlideUpItem} className="my-3 md:mt-8 w-fit mx-auto">
            <ButtonSecondary as="link" href="/projects">
              {t("viewAll")}
            </ButtonSecondary>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
