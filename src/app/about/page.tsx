import type { Metadata } from "next";
import React from "react";
import { AboutData } from "@data/about";
import AboutSection from "@sections/About/About";
import { pageMetadata } from "@lib/seo";
import { seoConfig } from "@data/seoConfig";

export const generateMetadata = (): Metadata =>
  pageMetadata({
    title: `Sobre mí | ${seoConfig.author}`,
    description: "Conocé mi trayectoria, enfoque y las tecnologías con las que trabajo día a día.",
    path: "/about",
  });

const Page = () => {
  return (
    <div>
      <AboutSection {...AboutData} />
    </div>
  );
};

export default Page;
