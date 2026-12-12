import { FadeInSlideUpItem } from "@lib/animationPresets";
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import ButtonPrimary from '@ui/ButtonPrimary';
import ButtonSecondary from '@ui/ButtonSecondary';
import DownloadCvButton from '@ui/DownloadCvButton';
import { HeroData } from "@data/hero";
import ReactMarkdown from "react-markdown";
import { markdownComponents } from "@lib/markdownComponents";
const Intro = () => {
  const t = useTranslations('hero');
  const { title, subtitle, ctaHREF, secondaryHREF } = HeroData;

  return (
    <motion.div
      variants={FadeInSlideUpItem}
      className="md:w-3/5 text-center md:text-left"
    >

      <p className="flex w-fit mx-auto md:mx-0 items-center gap-2 mb-4 px-3.5 py-1.5 rounded-full border border-accent/40 bg-accent/7 text-accent text-[13px] font-semibold">
        <span aria-hidden="true" className="w-2 h-2 rounded-full bg-accent" />
        {t('availability')}
      </p>

      <h1 className="text-4xl md:text-6xl font-bold leading-tight bg-gradient-to-t from-accent to-primary text-transparent bg-clip-text inline-block">
        {title}
      </h1>

      <div className="text-2xl md:text-3xl font-bold leading-tight mb-4 -mt-4">
        <ReactMarkdown components={markdownComponents}>{subtitle}</ReactMarkdown>
      </div>

      <div className="text-lg text-text/70 mb-8">
        <ReactMarkdown components={markdownComponents}>{t('paragraph')}</ReactMarkdown>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
        <DownloadCvButton />
        <ButtonSecondary as="link" href={secondaryHREF}>
          {t('secondaryCta')}
        </ButtonSecondary>
        <ButtonPrimary as="link" href={ctaHREF}>
          {t('ctaLabel')}
        </ButtonPrimary>
      </div>
    </motion.div>
  )
}

export default Intro
