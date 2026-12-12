import React from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { SPALinks, pagesLinks } from "@data/navigation";
import type { NavItem } from "@data/navigation";
import { ContactData } from '@data/contact';
import Navigation from '@components/Footer/Navigation';
import InfoCard from '@ui/InfoCard';
import { formatMonthYear, resolveLastUpdated } from '@lib/lastUpdated';

export default function Footer() {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav.links');
  const locale = useLocale();
  const currentYear = new Date().getFullYear();
  const lastUpdated = formatMonthYear(
    resolveLastUpdated(process.env.NEXT_PUBLIC_LAST_UPDATED, new Date().toISOString()),
    locale,
  );
  const withLabels = (items: NavItem[]) => items.map(({ href, id }) => ({ href, label: tNav(id) }));

  return (
    <footer
      className="flex items-center justify-between px-6 py-2 backdrop-blur-md sticky top-0 z-50 border-b w-full mx-auto border-t border-accent/40 bg-secondary/30 pt-10 pb-6"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-accent/30 text-center md:text-start">

          {/* --- Columna 1: Identidad y Atribución --- */}
          <div className="space-y-3 md:col-span-1">
            <h3 className="text-lg font-bold text-text">Patricio Pittana</h3>

            <p className="text-sm text-text/60">
              {t('role')}
            </p>

            {/* Aviso de Copyright y Atribución */}
            <p className="text-xs text-text/40 pt-2">
              {t('copyright', { year: currentYear })}
            </p>
          </div>

          {/* --- Columna 2: Navegación --- */}
          <div className="space-y-2">
            <h3 className="text-lg font-bold text-text">{t('navigation')}</h3>
            <div className='flex flex-row space-x-20 justify-evenly md:justify-start text-start'>
              <Navigation links={withLabels(SPALinks)} ulClassName="space-y-2" />
              <Navigation links={withLabels(pagesLinks)} ulClassName="space-y-2" />
            </div>

          </div>

          {/* --- Columna 3: Contacto y Tech Stack --- */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-text">{t('connect')}</h3>

            {/* Íconos de Redes Sociales */}
            <div className="flex space-x-4 justify-center md:justify-start">
              <InfoCard data={ContactData.socialLinks} />
            </div>

            {/* Crédito Tecnológico */}
            <div className="text-xs text-text/50 pt-2">
              {t('builtWith')}
            </div>
          </div>
        </div>

        {/* --- Fila Inferior (Base) --- */}
        <div className='flex justify-between'>
          <p className="mt-4 text-center text-xs text-text/50">
            {t('madeIn')}
          </p>
          <p className="mt-4 text-center text-xs text-text/50">
            {t('lastUpdated', { date: lastUpdated })}
          </p>
        </div>
      </div>
    </footer>
  );
}
