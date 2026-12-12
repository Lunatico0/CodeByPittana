'use client'

import React from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { FadeInSlideUpItem, StaggerContainer } from "@lib/animationPresets";
import CardWithIcon from '@ui/CardWithIcon';
import { HighlightsData } from '@data/highlights';

const Highlights = () => {
  const t = useTranslations('highlights');

  return (
    <section id='highlights' className="w-full mx-auto p-6 rounded-2xl bg-secondary/30 shadow-2xl scroll-mt-24 md:scroll-mt-28">

      <motion.div
        variants={StaggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="flex flex-col"
      >
        <motion.h2
          variants={FadeInSlideUpItem}
          className='text-center pb-4 font-semibold py-2 text-base md:text-2xl text-balance'
        >
          {t('title')}
        </motion.h2>

        <div className='grid grid-cols-1 gap-8 md:grid-cols-3'>
          {
            HighlightsData.map(({ id, Icon }, index) => {
              const counter = index + 1;
              return (
                <motion.div
                  key={id}
                  variants={FadeInSlideUpItem}
                >
                  <CardWithIcon
                    Icon={Icon}
                    title={t(`items.${id}.title`)}
                    paragraph={t(`items.${id}.paragraph`)}
                    index={counter}
                    className='h-full'
                  />
                </motion.div>
              )
            })
          }
        </div>

      </motion.div>
    </section>
  )
}

export default Highlights
