import { notFound } from 'next/navigation';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { getCvData, type CvTexts } from '@/src/lib/cvData';
import CvRenderer from '@components/cv/CvRenderer';
import { seoConfig } from '@data/seoConfig';
import { getSeoLang } from '@lib/seoLang';
import { Metadata } from 'next';

type CvPageProps = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: CvPageProps): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale = getSeoLang(rawLocale);
  const t = await getTranslations({ locale, namespace: 'meta.cvOnline' });
  const author = seoConfig.author;

  const parts = slug.split('-');
  if (parts.length !== 2) {
    return {
      title: t('fallbackTitle', { author }),
      description: t('fallbackDescription', { author }),
      robots: { index: false },
    };
  }

  const [langCode, layoutType] = parts;
  const language = langCode === 'es' ? t('languageEs') : langCode === 'en' ? t('languageEn') : t('unknownLanguage');
  const layout = layoutType === 'visual' ? 'Visual' : layoutType === 'harvard' ? 'Harvard' : t('unknownLayout');

  const pageTitle = t('title', { language, layout, author });
  const pageDescription = t('description', { layout, code: langCode.toUpperCase(), author });
  const canonicalUrl = `${seoConfig.url}/${locale}/cv-online/${slug}`;
  const ogImage = `${seoConfig.url}/${locale}/opengraph-image`;

  return {
    title: pageTitle,
    description: pageDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: canonicalUrl,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: t('previewAlt', { author }),
        },
      ],
    },
    twitter: {
      title: pageTitle,
      description: pageDescription,
      images: [ogImage],
    },
    robots: {
      index: false,
      follow: false,
      nocache: true,
      noarchive: true,
      nosnippet: true,
    }
  };
}

export default async function CvOnlinePage({ params }: CvPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const parts = slug.split('-');
  if (parts.length !== 2) {
    return notFound();
  }

  const [langCode, layoutType] = parts;
  const lang = langCode === 'es' ? 'es' : langCode === 'en' ? 'en' : null;
  const layout = layoutType === 'visual' ? 'visual' : layoutType === 'harvard' ? 'harvard' : null;

  if (!lang || !layout) {
    return notFound();
  }

  // El idioma del CV sale del slug (es-visual, en-visual), no de la ruta: se piden sus textos aparte.
  const messages = (await getMessages({ locale: lang })) as { cvOnline: CvTexts };
  const cvData = getCvData(lang, layout, messages.cvOnline);

  return (
    <main className="min-h-screen bg-bg text-text p-4 md:p-8">
      <CvRenderer data={cvData} />
    </main>
  );
}
