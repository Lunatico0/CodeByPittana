// Tests del contenido del home (Qué hago, hero, about, experiencia, etc.) y de la limpieza de precios y servicios. Correr con: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

import { QUE_HAGO_DATA } from "../data/queHago.ts";
import { links, mobileLinks } from "../data/navigation.ts";
import { HeroData } from "../data/hero.ts";
import { AboutData } from "../data/about.ts";
import { ExperienceData } from "../data/experience.ts";
import { HighlightsData } from "../data/highlights.ts";
import { techAndSoftSkills } from "../data/techAndSoftSkills.ts";
import { certificateData } from "../data/certificateData.ts";
import { ContactData } from "../data/contact.ts";

const dataDir = fileURLToPath(new URL("../data/", import.meta.url));
const dataFiles = readdirSync(dataDir).filter((f) => f.endsWith(".ts"));

const readJson = (rel) => JSON.parse(readFileSync(new URL(rel, import.meta.url), "utf8"));
const MESSAGES = { es: readJson("../../messages/es.json"), en: readJson("../../messages/en.json") };
const LOCALES = Object.keys(MESSAGES);

/** Texto no vacío en la ruta `a.b.c` de un objeto de mensajes. */
const text = (messages, path) => {
  const value = path.split(".").reduce((node, key) => (node == null ? undefined : node[key]), messages);
  assert.equal(typeof value, "string", `falta ${path}`);
  assert.ok(value.trim().length > 0, `${path} está vacío`);
  return value;
};
const keysOf = (messages, path) => Object.keys(path.split(".").reduce((node, key) => node?.[key] ?? {}, messages));
const numbered = (n) => Array.from({ length: n }, (_, i) => String(i + 1));

test("Qué hago tiene 3 tarjetas con título, texto y etiquetas en los dos idiomas", () => {
  assert.equal(QUE_HAGO_DATA.items.length, 3);
  assert.equal(text(MESSAGES.es, "queHago.title"), "Qué hago");
  for (const locale of LOCALES) {
    const m = MESSAGES[locale];
    text(m, "queHago.title");
    text(m, "queHago.subtitle");
    for (const item of QUE_HAGO_DATA.items) {
      text(m, `queHago.items.${item.id}.title`);
      text(m, `queHago.items.${item.id}.description`);
      assert.ok(item.tags.length >= 3);
      for (const tag of item.tags) {
        if (typeof tag !== "string") text(m, `queHago.items.${item.id}.tags.${tag.key}`);
      }
    }
  }
});

test("solo la tarjeta de Flutter es la destacada", () => {
  const destacadas = QUE_HAGO_DATA.items.filter((i) => i.featured);
  assert.equal(destacadas.length, 1);
  assert.equal(destacadas[0].id, "mobile");
  assert.equal(text(MESSAGES.es, "queHago.items.mobile.title"), "Mobile con Flutter");
});

test("hero: texto, botones y disponibilidad en los dos idiomas; el data solo trae destinos", () => {
  assert.equal(HeroData.ctaHREF, "/contact");
  assert.equal(HeroData.secondaryHREF, "/#projects");
  for (const locale of LOCALES) {
    for (const key of ["paragraph", "ctaLabel", "secondaryCta", "availability"]) text(MESSAGES[locale], `hero.${key}`);
  }
});

test("about: párrafos, pilares y forma de trabajar completos en los dos idiomas", () => {
  assert.equal(AboutData.pillars.length, 4);
  for (const locale of LOCALES) {
    const m = MESSAGES[locale];
    text(m, "about.heading");
    text(m, "about.workStyleTitle");
    assert.deepEqual(keysOf(m, "about.paragraphs"), numbered(AboutData.paragraphCount));
    assert.deepEqual(keysOf(m, "about.workStyle"), numbered(AboutData.workStyleCount));
    for (const key of numbered(AboutData.paragraphCount)) text(m, `about.paragraphs.${key}`);
    for (const key of numbered(AboutData.workStyleCount)) text(m, `about.workStyle.${key}`);
    for (const pillar of AboutData.pillars) {
      text(m, `about.pillars.${pillar.id}.title`);
      text(m, `about.pillars.${pillar.id}.description`);
    }
    for (const key of ["title", "text", "contact"]) text(m, `about.cta.${key}`);
  }
});

test("experiencia y educación: cada ítem tiene todos sus campos y tantas viñetas como declara el data", () => {
  assert.equal(ExperienceData.work.length, 3);
  assert.equal(ExperienceData.education.length, 3);
  for (const locale of LOCALES) {
    const m = MESSAGES[locale];
    for (const key of ["work", "education", "certificatesLink"]) text(m, `experience.titles.${key}`);
    for (const job of ExperienceData.work) {
      for (const field of ["role", "company", "period"]) {
        if (job[field] === undefined) text(m, `experience.work.${job.id}.${field}`);
      }
      assert.deepEqual(keysOf(m, `experience.work.${job.id}.description`), numbered(job.bullets), `${locale}:${job.id}`);
      for (const key of numbered(job.bullets)) text(m, `experience.work.${job.id}.description.${key}`);
    }
    for (const edu of ExperienceData.education) {
      for (const field of ["title", "institution", "period"]) {
        if (edu[field] === undefined) text(m, `experience.education.${edu.id}.${field}`);
      }
      text(m, `experience.education.${edu.id}.description`);
    }
  }
});

test("highlights, habilidades, certificados y contacto: textos completos en los dos idiomas", () => {
  assert.equal(HighlightsData.length, 3);
  assert.equal(certificateData.length, 8);
  for (const locale of LOCALES) {
    const m = MESSAGES[locale];
    text(m, "highlights.title");
    for (const item of HighlightsData) {
      text(m, `highlights.items.${item.id}.title`);
      text(m, `highlights.items.${item.id}.paragraph`);
    }
    text(m, "skills.title");
    for (const stack of techAndSoftSkills) {
      if (stack.title === undefined) text(m, `skills.categories.${stack.id}`);
      for (const pill of stack.pills) {
        if (typeof pill !== "string") text(m, `skills.pills.${pill.key}`);
      }
    }
    for (const key of ["modalTitle", "viewCertificate"]) text(m, `certificates.${key}`);
    for (const cert of certificateData) {
      text(m, `certificates.items.${cert.id}.description`);
      if (cert.title === undefined) text(m, `certificates.items.${cert.id}.title`);
    }
    for (const key of ["heading", "subheading", "paragraph", "ctaLabel", "emailHeading", "plan.title", "plan.hint",
      "form.name", "form.email", "form.subject", "form.message", "form.planSubject", "form.sending",
      "toast.success", "toast.error", "toast.network"]) text(m, `contact.${key}`);
  }
  assert.deepEqual(ContactData.socialLinks.map((l) => l.name), ["GitHub", "LinkedIn", "Email"]);
});

test("los textos en inglés del contenido no traen letras ni signos del español", () => {
  const spanish = /[áéíóúñ¿¡]/i;
  const walk = (node, path) => {
    assert.ok(node !== undefined, `falta ${path}`);
    if (typeof node === "string") assert.doesNotMatch(node, spanish, `en:${path} parece español`);
    else for (const [key, value] of Object.entries(node)) walk(value, `${path}.${key}`);
  };
  for (const ns of ["hero", "about", "experience", "queHago", "highlights", "skills", "certificates", "contact"]) {
    walk(MESSAGES.en[ns], ns);
  }
});

test("los .ts del contenido ya no guardan texto en español (viven en messages)", () => {
  for (const file of ["hero", "about", "experience", "queHago", "highlights", "techAndSoftSkills", "certificateData", "contact"]) {
    // Sin comentarios ni las claves de íconos (techIcons usa nombres con tilde, como resolucióndeproblemas).
    const code = readFileSync(join(dataDir, `${file}.ts`), "utf8")
      .split("\n")
      .filter((line) => !/^\s*(\/\/|\/\*|\*)/.test(line) && !/icon:/.test(line))
      .join("\n");
    assert.doesNotMatch(code, /[áéíóúñ¿¡]/i, `${file}.ts tiene texto en español`);
  }
});

test("ningún texto de src/data ni de messages tiene precios ni el copy viejo", () => {
  assert.ok(dataFiles.length > 0);
  const sources = dataFiles.map((file) => [file, readFileSync(join(dataDir, file), "utf8")]);
  const NAMESPACES = ["hero", "about", "experience", "queHago", "highlights", "skills", "certificates", "contact"];
  for (const locale of LOCALES) sources.push([`messages/${locale}.json`, JSON.stringify(NAMESPACES.map((ns) => MESSAGES[locale][ns]))]);
  for (const [file, source] of sources) {
    assert.ok(!/USD/.test(source), `${file} contiene USD`);
    assert.ok(!/Starter/.test(source), `${file} contiene Starter`);
    assert.ok(!/Convierte tu idea en código/.test(source), `${file} contiene el título viejo de contacto`);
    assert.ok(!/\$\s?\d/.test(source), `${file} contiene un precio`);
  }
});

test("la navbar no tiene link a la sección Qué hago", () => {
  for (const list of [links, mobileLinks]) {
    assert.ok(!list.some((l) => l.id === "value" || l.href.includes("#value")));
  }
});

test("no queda link a /services en la navegación", () => {
  const source = readFileSync(join(dataDir, "navigation.ts"), "utf8");
  assert.ok(!/services/i.test(source));
});
