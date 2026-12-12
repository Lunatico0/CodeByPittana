"use client";

import { FadeInSlideUpItem, StaggerContainer } from "@lib/animationPresets";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import TimeLineCard from "@ui/TimeLineCard";
import WorkRoundedIcon from '@mui/icons-material/WorkRounded';
import { ExperienceData } from "@data/experience";
import { useGlobalModal } from "@context/GlobalModalContext";

export default function ExperienceSection() {
  const t = useTranslations("experience");
  const { openModal } = useGlobalModal();
  const handleFullStackClick = () => openModal("certificates");

  // Lo que el data no fija (igual en los dos idiomas) se lee de messages.
  const work = ExperienceData.work.map((job) => ({
    id: job.id,
    role: job.role ?? t(`work.${job.id}.role`),
    company: job.company ?? t(`work.${job.id}.company`),
    period: job.period ?? t(`work.${job.id}.period`),
    description: Array.from({ length: job.bullets }, (_, i) => t(`work.${job.id}.description.${i + 1}`)),
  }));
  const education = ExperienceData.education.map((edu) => ({
    id: edu.id,
    title: edu.title ?? t(`education.${edu.id}.title`),
    institution: edu.institution ?? t(`education.${edu.id}.institution`),
    period: edu.period ?? t(`education.${edu.id}.period`),
    description: t(`education.${edu.id}.description`),
  }));

  return (
    <>
      <motion.section
        id="experience"
        variants={StaggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="w-full flex flex-col pt-24 gap-12 md:flex-row md:gap-16 scroll-mt-24 md:scroll-mt-28"
      >

        <motion.div variants={FadeInSlideUpItem} className="flex-1">

          <div className="flex items-center gap-2 mb-6 pt-6">
            <WorkRoundedIcon className="text-primary w-5 h-5" />
            <h2 className="text-2xl md:text-3xl font-bold text-text">{t("titles.work")}</h2>
          </div>

          <div className="relative pl-6 space-y-8">
            {work.map((job, i) => (
              <TimeLineCard key={job.id} data={job} index={i} />
            ))}
          </div>
        </motion.div>

        <motion.div variants={FadeInSlideUpItem} className="flex-1">

          <div className="flex items-center gap-2 mb-6 md:pt-6">
            <SchoolRoundedIcon className="text-primary w-5 h-5" />
            <h2 className="text-2xl md:text-3xl font-bold text-text">{t("titles.education")}</h2>
          </div>

          <div className="relative pl-6 space-y-8">
            {education.map((edu, i) => (
              <TimeLineCard key={edu.id} data={edu} index={i} onFullStackClick={handleFullStackClick} />
            ))}
          </div>
        </motion.div>

      </motion.section>
    </>
  );
}
