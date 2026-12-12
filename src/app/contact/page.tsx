import type { Metadata } from "next";
import ContactSection from "@sections/Contact/ContactSection";
import { Suspense } from "react";
import Loading from "@ui/Loading";
import { pageMetadata } from "@lib/seo";
import { seoConfig } from "@data/seoConfig";

export const generateMetadata = (): Metadata =>
  pageMetadata({
    title: `Contacto | ${seoConfig.author}`,
    description: "Escribime para hablar de roles full stack remotos, colaboraciones o consultas profesionales.",
    path: "/contact",
  });

export default function ContactPage() {
  return (
    <main className="flex min-h-screen flex-col items-center p-24">
      <Suspense fallback={<Loading />}>
        <ContactSection />
      </Suspense>
    </main>
  );
}
