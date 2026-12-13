"use client";

import { FadeInSlideUpItem, StaggerContainer } from "@lib/animationPresets";
import { markdownComponents } from "@lib/markdownComponents";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useGlobalModal } from "@context/GlobalModalContext";
import ButtonPrimary from "@ui/ButtonPrimary";
import ButtonSecondary from "@ui/ButtonSecondary";
import CardWithIcon from "@ui/CardWithIcon";
import ParticlesBackground from "@ui/ParticlesBackground";
import ReactMarkdown from "react-markdown";
import { AboutData } from "@data/about";
import { techIcons } from "@icons/techIcons";

const numbered = (n: number) => Array.from({ length: n }, (_, i) => String(i + 1));

export default function AboutSection() {
  const t = useTranslations("about");
  const tCv = useTranslations("cv");
  const { paragraphCount, workStyleCount, pillars } = AboutData;
  const markdownContent = numbered(paragraphCount).map((n) => t(`paragraphs.${n}`)).join('\n\n');
  const { openModal } = useGlobalModal();
  const Icon = techIcons['diploma'];

  return (
    <>
      <motion.section
        id='about'
        className="flex flex-col md:flex-row gap-10 scroll-mt-24 md:scroll-mt-28"
        variants={StaggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <motion.div
          variants={FadeInSlideUpItem}
          className="flex flex-col gap-4 md:gap-6 justify-between items-start"
        >
          <motion.h2
            variants={FadeInSlideUpItem}
            className="text-2xl md:text-4xl font-bold bg-gradient-to-t from-accent to-primary text-transparent bg-clip-text leading-tight md:max-w-[20ch] mx-auto text-center"
          >
            {t("heading")}
          </motion.h2>

          <div className="flex flex-col gap-2 max-w-[80ch] text-text/85 text-pretty">
            <ReactMarkdown components={markdownComponents}>
              {markdownContent}
            </ReactMarkdown>
          </div>

          <div className="flex flex-col gap-4 w-full">
            {pillars.map((pill) => (
              <motion.div key={pill.id} variants={FadeInSlideUpItem}>
                <CardWithIcon
                  Icon={pill.Icon}
                  title={t(`pillars.${pill.id}.title`)}
                  paragraph={t(`pillars.${pill.id}.description`)}
                  variant="about"
                  className="w-full"
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.aside
          variants={FadeInSlideUpItem}
          className="flex flex-col gap-4 md:gap-6 justify-center items-start"
        >
          <ParticlesBackground className={'hidden md:block'} />
          <motion.div variants={FadeInSlideUpItem} className="px-4">
            <h3 className="text-lg font-semibold text-text mb-2">{t("workStyleTitle")}</h3>
            <ul className="text-text/80 list-disc list-inside space-y-2 pl-3">
              {numbered(workStyleCount).map((n) => (
                <li key={n} className="list-disc list-outside pl-1">
                  <ReactMarkdown components={markdownComponents}>{t(`workStyle.${n}`)}</ReactMarkdown>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={FadeInSlideUpItem} className="p-4">
            <h4 className="text-lg text-primary font-semibold mb-2">{t("cta.title")}</h4>
            <p className="text-text/80 mb-4">{t("cta.text")}</p>
            <div className="flex justify-end w-full gap-4">
              <ButtonSecondary
                as="button"
                onClick={() => openModal("cv")}
                className="text-nowrap gap-2 !px-4"
              >
                {Icon}
                {tCv("button")}
              </ButtonSecondary>
              <ButtonPrimary as="link" href="/contact">
                {t("cta.contact")}
              </ButtonPrimary>
            </div>
          </motion.div>
        </motion.aside>
      </motion.section>
    </>
  );
}
