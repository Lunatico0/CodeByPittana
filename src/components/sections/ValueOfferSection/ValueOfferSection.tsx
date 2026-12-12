"use client";

import { FadeInSlideUpItem, StaggerContainer } from "@lib/animationPresets";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import LanguageRoundedIcon from "@mui/icons-material/LanguageRounded";
import PhoneIphoneRoundedIcon from "@mui/icons-material/PhoneIphoneRounded";
import SmartToyRoundedIcon from "@mui/icons-material/SmartToyRounded";
import { QUE_HAGO_DATA } from "@data/queHago";
import type { QueHagoIconKey } from "@data/queHago";

const ICONS: Record<QueHagoIconKey, React.ElementType> = {
  web: LanguageRoundedIcon,
  mobile: PhoneIphoneRoundedIcon,
  ia: SmartToyRoundedIcon,
};

const ValueOfferSection = () => {
  const t = useTranslations("queHago");
  const { items } = QUE_HAGO_DATA;

  return (
    <motion.section
      id="value"
      variants={StaggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="w-full mx-auto py-12 md:py-24 scroll-mt-28"
    >
      <motion.h2
        variants={FadeInSlideUpItem}
        className="text-4xl font-bold text-center mb-4 text-text"
      >
        {t("title")}
      </motion.h2>
      <motion.p
        variants={FadeInSlideUpItem}
        className="text-center text-text/70 text-lg mb-12 md:mb-16 text-balance"
      >
        {t("subtitle")}
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {items.map((item) => {
          const Icon = ICONS[item.icon];
          return (
            <motion.article
              key={item.id}
              variants={FadeInSlideUpItem}
              className={`relative overflow-hidden rounded-xl border p-6 flex flex-col bg-secondary/50 transition-all hover:border-primary/80 hover:shadow-[0_0_15px_rgba(158,153,255,0.3)] ${item.featured ? "border-primary" : "border-secondary/70"}`}
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="p-3 rounded-full bg-primary/10 text-primary-light">
                  <Icon fontSize="medium" className="text-primary/80" />
                </div>
                <h3 className="text-lg md:text-xl font-semibold text-text text-balance">
                  {t(`items.${item.id}.title`)}
                </h3>
              </div>
              <p className="text-text/70 text-sm leading-relaxed mb-5">{t(`items.${item.id}.description`)}</p>
              <ul className="flex flex-wrap gap-2 mt-auto">
                {item.tags.map((tag) => {
                  const label = typeof tag === "string" ? tag : t(`items.${item.id}.tags.${tag.key}`);
                  return (
                  <li
                    key={label}
                    className="px-3 py-1 rounded-xl border border-primary/20 bg-primary/10 text-primary text-xs font-medium"
                  >
                    {label}
                  </li>
                  );
                })}
              </ul>
            </motion.article>
          );
        })}
      </div>
    </motion.section>
  );
};

export default ValueOfferSection;
