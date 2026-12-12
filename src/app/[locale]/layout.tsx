import "@styles/globals.css";
import { Josefin_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { seoConfig, getSeoText } from "@data/seoConfig";
import { pageMetadata } from "@lib/seo";
import { routing } from "@/src/i18n/routing";
import GlobalClientWrapper from "@/src/app/GlobalClientWrapper";
import type { Metadata, Viewport } from "next";
import JsonLdPerson from "@components/seo/JsonLdPerson";
import Script from "next/script";


const josefinSans = Josefin_Sans({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700"],
  variable: "--font-josefin-sans",
});

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Pick<LayoutProps, "params">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const seo = getSeoText(locale);

  return {
    metadataBase: new URL(seoConfig.url),
    ...pageMetadata({ title: seo.title, description: seo.description, path: "", locale }),
    authors: [{ name: seoConfig.author }],
    icons: {
      icon: "/favicon.svg",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1C1C21"
};

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  // Mantiene las páginas estáticas: fija el idioma antes de cualquier uso de next-intl en el render.
  setRequestLocale(locale);

  return (
    <html lang={locale} className={josefinSans.variable} data-scroll-behavior="smooth">
      <body
        className="relative mx-auto bg-bgDark overflow-x-hidden text-text font-josefin"
        suppressHydrationWarning
      >
        <NextIntlClientProvider>
          <GlobalClientWrapper>
            <JsonLdPerson locale={locale} />

            {/* GOOGLE ANALYTICS */}
            <Script
              async
              src="https://www.googletagmanager.com/gtag/js?id=G-LS9DY1E9MR"
              strategy="afterInteractive"
            />

            <Script id="google-analytics" strategy="afterInteractive">
              {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-LS9DY1E9MR');
            `}
            </Script>

            <main
              className="flex flex-col gap-6 min-h-[calc(100dvh-142px)] md:min-h-[calc(100dvh-166px)]
                   max-w-7xl mx-auto px-2 py-4 md:py-6
                   [&>*]:p-4 [&>*]:md:p-6 [&>*]:rounded-2xl [&>*]:bg-secondary/30 [&>*]:backdrop-blur-xs"
            >
              {children}
            </main>
          </GlobalClientWrapper>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
