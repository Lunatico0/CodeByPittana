// Tests de los textos SEO y de los metadatos por página. Correr con: npm test
import { test } from "node:test";
import assert from "node:assert/strict";

import { seoConfig, getSeoText } from "../data/seoConfig.ts";
import { projectMetadata, pageMetadata, truncateText, localizedUrl, languageAlternates, ogImageUrl } from "./seo.ts";

const PROHIBIDAS = [/producci[oó]n/i, /USD/, /freelance/i, /og-banner/i];

for (const lang of ["es", "en"]) {
  test(`texto SEO en ${lang}: título con Full Stack Engineer y Flutter`, () => {
    const { title } = getSeoText(lang);
    assert.ok(title.includes("Full Stack Engineer"));
    assert.ok(title.includes("Flutter"));
  });

  test(`texto SEO en ${lang}: descripción sin palabras prohibidas`, () => {
    const { description } = getSeoText(lang);
    assert.ok(description.length > 40);
    for (const re of PROHIBIDAS) assert.doesNotMatch(description, re);
  });
}

test("el título en inglés y el español coinciden con lo pedido", () => {
  assert.equal(getSeoText("en").title, "Patricio Pittana | Full Stack Engineer · React, Next, NestJS, Flutter");
  assert.equal(getSeoText("es").title, getSeoText("en").title);
  assert.ok(getSeoText("en").description.startsWith("Full Stack Engineer building end to end"));
  assert.match(getSeoText("es").description, /remot/i);
});

test("idioma desconocido cae al español", () => {
  assert.deepEqual(getSeoText("fr"), getSeoText("es"));
});

test("seoConfig no referencia og-banner.png", () => {
  assert.doesNotMatch(JSON.stringify(seoConfig), /og-banner/);
});

test("projectMetadata de un proyecto conocido", () => {
  const meta = projectMetadata({
    id: 123,
    name: "LunaticAssist",
    shortDescription: "Asistente personal con IA.",
  });
  assert.equal(meta.title, "LunaticAssist | Patricio Pittana");
  assert.equal(meta.description, "Asistente personal con IA.");
  assert.equal(meta.alternates.canonical, "https://codebypittana.vercel.app/es/projects/LunaticAssist");
  assert.equal(meta.openGraph.url, "https://codebypittana.vercel.app/es/projects/LunaticAssist");
  assert.equal(meta.openGraph.type, "article");
  assert.equal(meta.twitter.card, "summary_large_image");
  assert.equal(meta.openGraph.images, undefined);
  assert.equal(meta.twitter.images, undefined);
});

test("projectMetadata usa el slug de texto de los privados y cae a description", () => {
  const meta = projectMetadata({ id: "vela1", name: "Vela1", description: "Plataforma para comercios." });
  assert.equal(meta.alternates.canonical, "https://codebypittana.vercel.app/es/projects/vela1");
  assert.equal(meta.description, "Plataforma para comercios.");
});

test("projectMetadata sin proyecto no rompe y no indexa", () => {
  const meta = projectMetadata(undefined);
  assert.match(meta.title, /no encontrado/i);
  assert.ok(meta.description.length > 0);
  assert.equal(meta.robots.index, false);
});

test("pageMetadata arma title, canonical y openGraph completos", () => {
  const meta = pageMetadata({ title: "Contacto | Patricio Pittana", description: "Hola.", path: "/contact" });
  assert.equal(meta.alternates.canonical, "https://codebypittana.vercel.app/es/contact");
  assert.equal(meta.openGraph.url, "https://codebypittana.vercel.app/es/contact");
  assert.equal(meta.openGraph.siteName, seoConfig.siteName);
  assert.equal(meta.twitter.creator, seoConfig.twitterHandle);
});

test("localizedUrl prefija el idioma y la home queda sin barra final", () => {
  assert.equal(localizedUrl("es", ""), "https://codebypittana.vercel.app/es");
  assert.equal(localizedUrl("en", "/about"), "https://codebypittana.vercel.app/en/about");
});

test("languageAlternates da es, en y x-default apuntando al español", () => {
  assert.deepEqual(languageAlternates("/projects"), {
    es: "https://codebypittana.vercel.app/es/projects",
    en: "https://codebypittana.vercel.app/en/projects",
    "x-default": "https://codebypittana.vercel.app/es/projects",
  });
});

test("pageMetadata en inglés: canonical propio, hreflang y openGraph en_US con es_AR alterno", () => {
  const meta = pageMetadata({ title: "About", description: "Hi.", path: "/about", locale: "en" });
  assert.equal(meta.alternates.canonical, "https://codebypittana.vercel.app/en/about");
  assert.equal(meta.alternates.languages.es, "https://codebypittana.vercel.app/es/about");
  assert.equal(meta.alternates.languages.en, "https://codebypittana.vercel.app/en/about");
  assert.equal(meta.alternates.languages["x-default"], "https://codebypittana.vercel.app/es/about");
  assert.equal(meta.openGraph.locale, "en_US");
  assert.deepEqual(meta.openGraph.alternateLocale, ["es_AR"]);
});

test("pageMetadata en español: openGraph es_AR con en_US alterno", () => {
  const meta = pageMetadata({ title: "Inicio", description: "Hola.", path: "", locale: "es" });
  assert.equal(meta.alternates.canonical, "https://codebypittana.vercel.app/es");
  assert.equal(meta.openGraph.locale, "es_AR");
  assert.deepEqual(meta.openGraph.alternateLocale, ["en_US"]);
});

test("projectMetadata en inglés usa el título de no encontrado recibido", () => {
  const meta = projectMetadata(undefined, "en", "Project not found | Patricio Pittana");
  assert.equal(meta.title, "Project not found | Patricio Pittana");
  const ok = projectMetadata({ id: "vela1", name: "Vela1", description: "x" }, "en");
  assert.equal(ok.alternates.canonical, "https://codebypittana.vercel.app/en/projects/vela1");
});

test("truncateText corta en palabra y agrega puntos suspensivos", () => {
  assert.equal(truncateText("corto", 20), "corto");
  const out = truncateText("uno dos tres cuatro cinco seis", 14);
  assert.ok(out.endsWith("…"));
  assert.ok(out.length <= 14);
  assert.equal(truncateText("", 10), "");
});

test("pageMetadata con image la pone en openGraph y twitter; sin image no toca las imágenes", () => {
  const img = "https://codebypittana.vercel.app/en/opengraph-image";
  const meta = pageMetadata({ title: "t", description: "d", path: "/about", locale: "en", image: img });
  assert.deepEqual(meta.openGraph.images, [{ url: img, width: 1200, height: 630 }]);
  assert.deepEqual(meta.twitter.images, [img]);
  const bare = pageMetadata({ title: "t", description: "d", path: "/about", locale: "en" });
  assert.equal(bare.openGraph.images, undefined);
  assert.equal(bare.twitter.images, undefined);
});

test("ogImageUrl arma la URL de la imagen social por idioma", () => {
  assert.equal(ogImageUrl("en"), "https://codebypittana.vercel.app/en/opengraph-image");
  assert.equal(ogImageUrl("es"), "https://codebypittana.vercel.app/es/opengraph-image");
});
