import { seoConfig, getSeoText } from "@data/seoConfig";

const socialLinks = {
  linkedin: "https://www.linkedin.com/in/patricio-pittana",
  github: "https://github.com/CodeByPittana",
  twitter: "https://twitter.com/CodeByPittana",
  instagram: "https://www.instagram.com/codebypittana",
};

export default function JsonLdPerson({ locale = "es" }: { locale?: string }) {
  const description = getSeoText(locale).description;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${seoConfig.url}#patricio-angel-pittana`,
    "name": "Patricio Ángel Pittana",
    "url": `${seoConfig.url}/${locale === "en" ? "en" : "es"}`,
    "inLanguage": locale === "en" ? "en" : "es",
    "image": `${seoConfig.url}/favicon.svg`,
    "jobTitle": "Full Stack Engineer",
    "description": description,
    "email": "mailto:contacto@codebypittana.com",
    "nationality": "Argentina",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "AR"
    },
    "sameAs": Object.values(socialLinks),
    "alumniOf": [
      { "@type": "EducationalOrganization", "name": "CoderHouse" },
      { "@type": "EducationalOrganization", "name": "Universidad Tecnológica Nacional (UTN)" }
    ],
    "knowsLanguage": [
      { "@type": "Language", "name": "Spanish", "alternateName": "es" },
      { "@type": "Language", "name": "English", "alternateName": "en" }
    ],
    "occupation": {
      "@type": "Occupation",
      "name": "Full Stack Engineer",
      "description": description
    },
    "hasOccupation": {
      "@type": "Occupation",
      "name": "Full Stack Engineer"
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
