"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { StaggerContainer, FadeInSlideUpItem } from "@lib/animationPresets";
import { techAndSoftSkills } from '@data/techAndSoftSkills';
import SkillCategoryCard from './SkillCategoryCard';

export default function MainTechs() {
  const t = useTranslations("skills");

  return (
    <section id='tech' className="w-full mx-auto scroll-mt-24 md:scroll-mt-28">
      <motion.div
        variants={StaggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}

        className="flex flex-col"
      >
        <motion.h3
          variants={FadeInSlideUpItem}
          className="text-center pb-8 font-bold text-3xl"
        >
          {t("title")}
        </motion.h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {techAndSoftSkills.map((stack) => {
            const isSoftSkill = stack.id === "soft";
            return (
              <motion.div
                key={stack.id}
                variants={FadeInSlideUpItem}
                className={isSoftSkill ? "md:col-span-2" : "md:col-span-1"}
              >
                <SkillCategoryCard
                  title={stack.title ?? t(`categories.${stack.id}`)}
                  pills={stack.pills.map((pill) =>
                    typeof pill === "string" ? { label: pill } : { label: t(`pills.${pill.key}`), icon: pill.icon }
                  )}
                  isSoftSkill={isSoftSkill}
                />
              </motion.div>
            );
          })}
        </div>

      </motion.div>
    </section>
  );
}
