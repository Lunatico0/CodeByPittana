import { existsSync, readFileSync } from "node:fs";
// Tests de la mezcla de proyectos privados (manuales) con los de GitHub.
// Correr con: node --test src/lib/projectList.test.mjs  (o npm test)
// Node 24 importa los .ts directo (type stripping), sin dependencias.
import { test } from "node:test";
import assert from "node:assert/strict";

import {
  buildGithubCards,
  cardDescription,
  findProjectBySlug,
  getProjectLinks,
  loadProjectCards,
  mergeProjects,
  projectSlug,
} from "./projectList.ts";
import { privateProjects } from "../data/privateProjects.ts";
import { GITHUB_ORDER, GITHUB_WHITELIST } from "../data/githubProjects.ts";
import { extraProjectDetails } from "../data/projectDetails.ts";
import { fetchFeaturedRepos } from "./github.ts";
import { localizeProject } from "./projectI18n.ts";
import nextConfig from "../../next.config.ts";

const readJson = (rel) => JSON.parse(readFileSync(new URL(rel, import.meta.url), "utf8"));
const MESSAGES = {
  es: readJson("../../messages/es.projects.json"),
  en: readJson("../../messages/en.projects.json"),
};
const itemsOf = (lang) => MESSAGES[lang].projects.items;

const PRIVATE_FIXTURE = [
  { id: "vela1", name: "Vela1", isPrivate: true, shortDescription: "a", longDescription: "a", technologies: [] },
  { id: "verok", name: "Verōk", isPrivate: true, shortDescription: "b", longDescription: "b", technologies: [] },
  { id: "tireops", name: "TireOps", isPrivate: true, shortDescription: "c", longDescription: "c", technologies: [] },
];

const repo = (id, name, extra = {}) => ({
  id,
  name,
  description: null,
  fork: false,
  gitUrl: `https://github.com/x/${name}`,
  html_url: `https://github.com/x/${name}`,
  homepage: "",
  siteUrl: "",
  topics: [],
  ...extra,
});

const names = (list) => list.map((p) => p.name);

test("privados primero, en su orden, y despues los de GitHub en el orden recibido", () => {
  const github = [repo(3, "C"), repo(1, "A"), repo(2, "B")];
  const result = mergeProjects(PRIVATE_FIXTURE, github);
  assert.deepEqual(names(result), ["Vela1", "Verōk", "TireOps", "C", "A", "B"]);
});

test("los privados se muestran aunque GitHub devuelva vacio", () => {
  const result = mergeProjects(PRIVATE_FIXTURE, []);
  assert.deepEqual(names(result), ["Vela1", "Verōk", "TireOps"]);
});

test("sin duplicados de slug: gana la primera aparicion", () => {
  const github = [repo(1, "A"), { ...repo(2, "A"), description: "repetido" }, { ...repo(9, "Choca"), id: "verok" }];
  const result = mergeProjects(PRIVATE_FIXTURE, github);
  assert.deepEqual(names(result), ["Vela1", "Verōk", "TireOps", "A"]);
  const slugs = result.map(projectSlug);
  assert.equal(new Set(slugs).size, slugs.length);
});

test("limit > 0 recorta el total; limit 0 devuelve todos", () => {
  const github = [repo(1, "A"), repo(2, "B")];
  assert.deepEqual(names(mergeProjects(PRIVATE_FIXTURE, github, 4)), ["Vela1", "Verōk", "TireOps", "A"]);
  assert.equal(mergeProjects(PRIVATE_FIXTURE, github, 0).length, 5);
});

test("si GitHub falla, loadProjectCards devuelve los privados y el error", async () => {
  const { projects, error } = await loadProjectCards(
    PRIVATE_FIXTURE,
    async () => {
      throw new Error("rate limit");
    },
  );
  assert.deepEqual(names(projects), ["Vela1", "Verōk", "TireOps"]);
  assert.match(error, /rate limit/);
});

test("si GitHub responde, loadProjectCards mezcla sin error", async () => {
  const { projects, error } = await loadProjectCards(PRIVATE_FIXTURE, async () => [repo(1, "A")], 0);
  assert.deepEqual(names(projects), ["Vela1", "Verōk", "TireOps", "A"]);
  assert.equal(error, null);
});

test("buildGithubCards filtra por whitelist, ordena por ORDER y suma detalles locales", () => {
  const repos = [repo(1, "B"), repo(2, "Fuera"), repo(3, "A"), repo(4, "C")];
  const details = { A: { image: "/images/a.png", shortDescription: "detalle A" } };
  const cards = buildGithubCards(repos, details, ["A", "B", "C"], ["A", "C", "B"]);
  assert.deepEqual(names(cards), ["A", "C", "B"]);
  assert.equal(cards[0].image, "/images/a.png");
  assert.equal(cards[0].shortDescription, "detalle A");
});

test("findProjectBySlug encuentra privados por slug de texto y repos por nombre", () => {
  const github = [repo(42, "A")];
  assert.equal(findProjectBySlug("tireops", PRIVATE_FIXTURE, github)?.name, "TireOps");
  assert.equal(findProjectBySlug("A", PRIVATE_FIXTURE, github)?.name, "A");
  assert.equal(findProjectBySlug("nada", PRIVATE_FIXTURE, github), undefined);
});

test("findProjectBySlug sigue encontrando repos por su id numerico (URLs viejas)", () => {
  const github = [repo(961110534, "controlCubiertas")];
  assert.equal(findProjectBySlug("961110534", [], github)?.name, "controlCubiertas");
});

test("el slug de un repo de GitHub es su nombre, aunque los detalles pisen `name`", () => {
  const repos = [repo(961110534, "controlCubiertas")];
  const details = { controlCubiertas: { name: "TireOps", image: "/images/tireops.png" } };
  const [card] = buildGithubCards(repos, details, ["controlCubiertas"], ["controlCubiertas"]);
  assert.equal(card.name, "TireOps");
  assert.equal(projectSlug(card), "controlCubiertas");
  // ProjectCard arma el link solo con el id.
  assert.equal(projectSlug({ id: card.id }), "controlCubiertas");
  assert.equal(projectSlug(repos[0]), "controlCubiertas");
});

test("cardDescription: sin descripcion local usa la de GitHub, sin texto basura", () => {
  assert.equal(cardDescription({ description: "De GitHub" }), "De GitHub");
  assert.equal(cardDescription({ shortDescription: "Local" }), "Local");
  assert.equal(cardDescription({ shortDescription: "Local", description: " y GitHub" }), "Local y GitHub");
  assert.equal(cardDescription({ description: null }), "Descripción no disponible.");
  assert.equal(cardDescription({ description: null }, "Description not available."), "Description not available.");
  assert.equal(cardDescription({ shortDescription: "Local" }, "Description not available."), "Local");
});

test("getProjectLinks: privado muestra badge y nunca link a GitHub", () => {
  const links = getProjectLinks({ ...PRIVATE_FIXTURE[0], gitUrl: "https://github.com/x/secreto" });
  assert.equal(links.showPrivateBadge, true);
  assert.equal(links.repoUrl, null);
  assert.equal(links.site, null);
});

test("getProjectLinks: privado con demo muestra solo el link a la demo", () => {
  const links = getProjectLinks({ ...PRIVATE_FIXTURE[1], siteUrl: "https://demo.example" });
  assert.equal(links.repoUrl, null);
  assert.deepEqual(links.site, { href: "https://demo.example", kind: "site" });
});

test("getProjectLinks: una URL de demo (?demo=1) es de tipo demo", () => {
  const links = getProjectLinks({ ...PRIVATE_FIXTURE[2], siteUrl: "https://app.example/login?demo=1" });
  assert.deepEqual(links.site, { href: "https://app.example/login?demo=1", kind: "demo" });
});

test("datos reales: TireOps sale de controlCubiertas, con descripcion y demo de GitHub", () => {
  const details = extraProjectDetails.controlCubiertas;
  assert.equal(details.name, "TireOps");
  assert.equal(details.image, "/images/tireops.png");
  assert.equal(details.shortDescription, undefined, "los textos viven en messages/*.projects.json");
  assert.equal(details.siteUrl, undefined);
  for (const lang of ["es", "en"]) {
    const texts = itemsOf(lang).controlCubiertas;
    assert.ok(texts.shortDescription.length > 0, "la tarjeta no depende de la descripcion de GitHub");
    assert.doesNotMatch(texts.longDescription, /repositorio (es )?privado|private repository/i);
  }
});

test("next.config: /projects/tireops redirige de forma permanente a /projects/controlCubiertas", async () => {
  const redirects = await nextConfig.redirects();
  assert.ok(
    redirects.some(
      (r) =>
        r.source === "/projects/tireops" &&
        r.destination === "/projects/controlCubiertas" &&
        r.permanent === true,
    ),
  );
});

test("home: los destacados públicos salen solo de la lista del home, con controlCubiertas antes que QRStyle", async () => {
  const featured = ["Artemisa", "Canela-Cakes-menu", "controlCubiertas", "discordBot-Musicologo", "DobleL", "QRStyle", "LunaticAssist"]
    .map((name, i) => ({ ...repo(i + 1, name), html_url: `https://github.com/x/${name}`, topics: ["portfolio-featured"] }));
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => ({ ok: true, statusText: "OK", json: async () => featured });
  try {
    const result = await fetchFeaturedRepos("x", 4);
    assert.deepEqual(result.map((r) => r.name), ["LunaticAssist", "controlCubiertas", "QRStyle"]);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("getProjectLinks: repo publico conserva GitHub y el texto de Discord", () => {
  const links = getProjectLinks(repo(1, "Bot", { siteUrl: "https://discord.com/oauth2/authorize?client_id=1" }));
  assert.equal(links.showPrivateBadge, false);
  assert.equal(links.repoUrl, "https://github.com/x/Bot");
  assert.equal(links.site?.kind, "discord");
});

test("datos reales: Verōk es el único privado, sin repo, y Vela1 no es un proyecto", () => {
  assert.deepEqual(privateProjects.map(projectSlug), ["verok"]);
  for (const p of privateProjects) {
    assert.equal(p.isPrivate, true);
    assert.equal(p.gitUrl, undefined);
    assert.equal(p.shortDescription, undefined, "los textos viven en messages/*.projects.json");
    for (const lang of ["es", "en"]) {
      const localized = localizeProject(p, itemsOf(lang));
      assert.ok(localized.shortDescription.length > 0, `${lang}: ${p.id} sin descripcion corta`);
      assert.ok(localized.longDescription.length > 0, `${lang}: ${p.id} sin descripcion larga`);
    }
  }
  for (const lang of ["es", "en"]) assert.equal(itemsOf(lang).vela1, undefined, `${lang}: Vela1 no tiene card de proyecto`);
});

test("datos reales: los textos de Vela1 no traen estado de productos ni datos internos", () => {
  // hero, about y experience viven en messages (es y en); el resto, en su .ts.
  const files = ["../data/hero.ts", "../data/about.ts", "../data/experience.ts", "../data/privateProjects.ts", "./cvData.ts"];
  const messageTexts = ["es", "en"].map((locale) => {
    const messages = JSON.parse(readFileSync(new URL(`../../messages/${locale}.json`, import.meta.url), "utf8"));
    return [`messages/${locale}.json (hero, about, experience)`, JSON.stringify([messages.hero, messages.about, messages.experience])];
  });
  const banned = [
    /en producci[oó]n con comercios/i,
    /comercios reales/i,
    /real merchants/i,
    /dos tercios/i,
    /casi en solitario/i,
    /two thirds/i,
    /permiso de la empresa/i,
    /aprobad[ao]s? (formalmente )?por el equipo/i,
    /approved (formally )?by the team/i,
    /camino a (su )?lanzamiento/i,
    /on its way to launch/i,
    /punto de venta (mobile )?en producci[oó]n/i,
    /point of sale in production/i,
    /almost (solo|alone|single-handedly)/i,
  ];
  const sources = [...files.map((file) => [file, readFileSync(new URL(file, import.meta.url), "utf8")]), ...messageTexts];
  for (const [name, text] of sources) {
    for (const re of banned) {
      assert.doesNotMatch(text, re, `${name} contiene ${re}`);
    }
  }
});

test("datos reales: controlCubiertas se muestra, primero entre los de GitHub", () => {
  assert.equal(GITHUB_WHITELIST.includes("controlCubiertas"), true);
  assert.equal(GITHUB_ORDER[0], "controlCubiertas");
});

test("datos reales: LunaticAssist (Lunatic Assist) se muestra desde su repo publico, segundo entre los de GitHub", () => {
  assert.equal(GITHUB_WHITELIST.includes("LunaticAssist"), true);
  assert.equal(GITHUB_ORDER[1], "LunaticAssist");
  const details = extraProjectDetails.LunaticAssist;
  assert.equal(details.name, "Lunatic Assist");
  assert.equal(details.shortDescription, undefined, "los textos viven en messages/*.projects.json");
  for (const lang of ["es", "en"]) {
    const texts = itemsOf(lang).LunaticAssist;
    assert.ok(texts.shortDescription.length > 0);
    assert.match(texts.longDescription, /Claude Code/);
    assert.match(texts.longDescription, /MCP/);
    assert.equal(texts.gallery.length, details.gallery.length, "un alt por captura");
    for (const alt of texts.gallery) assert.ok(alt.length > 0);
  }
  assert.equal(details.image, "/images/lunatic.webp");
  assert.ok(details.gallery.length >= 4 && details.gallery.length <= 8, "galeria de 4 a 8 capturas");
  for (const shot of [{ src: details.image }, ...details.gallery]) {
    assert.equal(existsSync(new URL(`../../public${shot.src}`, import.meta.url)), true, `falta ${shot.src}`);
  }
  for (const lang of ["es", "en"]) {
    const [raw] = buildGithubCards([repo(7, "LunaticAssist", { description: "De GitHub" })], extraProjectDetails, GITHUB_WHITELIST, GITHUB_ORDER);
    const card = localizeProject(raw, itemsOf(lang));
    assert.equal(card.name, "Lunatic Assist");
    assert.equal(projectSlug(card), "LunaticAssist");
    assert.equal(cardDescription(card), itemsOf(lang).LunaticAssist.shortDescription, "la tarjeta no repite la descripcion de GitHub");
    assert.equal(card.gallery.length, details.gallery.length);
    assert.equal(card.gallery[0].alt, itemsOf(lang).LunaticAssist.gallery[0]);
    assert.equal(card.gallery[0].src, details.gallery[0].src);
  }
});

test("datos reales: Lunatic se describe como asistente personal, sin datos de Vela1", () => {
  assert.doesNotMatch(JSON.stringify(extraProjectDetails.LunaticAssist), /vela/i);
  for (const lang of ["es", "en"]) {
    assert.doesNotMatch(JSON.stringify(itemsOf(lang).LunaticAssist), /vela/i);
  }
});

test("datos reales: sin em dash ni en dash en los textos", () => {
  const text = JSON.stringify([privateProjects, extraProjectDetails, MESSAGES]);
  const dashes = new RegExp("[" + String.fromCharCode(0x2013, 0x2014) + "]");
  assert.equal(dashes.test(text), false);
});

test("next.config: las redirecciones con prefijo de idioma conservan el idioma y /services no hace loop", async () => {
  const redirects = await nextConfig.redirects();
  const bySource = Object.fromEntries(redirects.map((r) => [r.source, r.destination]));
  assert.equal(bySource["/:locale(es|en)/projects/tireops"], "/:locale/projects/controlCubiertas");
  assert.equal(bySource["/services"], "/#value");
  assert.equal(bySource["/:locale(es|en)/services"], "/:locale#value");
  // Ningun destino coincide con su propio origen.
  for (const r of redirects) assert.notEqual(r.source, r.destination);
});

// ---- Textos de proyectos y del CV online (messages/*.projects.json), en español e ingles ----

test("localizeProject pone los textos del idioma, pisa la descripcion de GitHub y completa los alts", () => {
  const items = {
    A: { shortDescription: "corta", longDescription: "larga", gallery: ["uno", "dos"] },
  };
  const card = {
    ...repo(5, "A", { description: "De GitHub" }),
    id: "A",
    name: "Visible",
    gallery: [{ src: "/a.webp" }, { src: "/b.webp" }],
  };
  const out = localizeProject(card, items);
  assert.equal(out.shortDescription, "corta");
  assert.equal(out.longDescription, "larga");
  assert.equal(out.description, "", "la descripcion de GitHub no se mezcla con el texto traducido");
  assert.deepEqual(out.gallery, [{ src: "/a.webp", alt: "uno" }, { src: "/b.webp", alt: "dos" }]);
  assert.equal(out.name, "Visible");
  assert.equal(card.description, "De GitHub", "no muta el original");
});

test("localizeProject deja igual un proyecto sin textos y usa el id como slug", () => {
  const card = { ...repo(1, "Otro"), id: "Otro" };
  assert.deepEqual(localizeProject(card, { A: { shortDescription: "x" } }), card);
  assert.deepEqual(localizeProject(card, undefined), card);
  const priv = { id: "vela1", name: "Vela1", isPrivate: true, technologies: [] };
  assert.equal(localizeProject(priv, { vela1: { shortDescription: "s", longDescription: "l" } }).longDescription, "l");
});

test("datos reales: cada proyecto de la home y de /projects tiene textos, en los dos idiomas", () => {
  const slugs = [...privateProjects.map(projectSlug), ...GITHUB_WHITELIST];
  for (const lang of ["es", "en"]) {
    for (const slug of slugs) {
      const texts = itemsOf(lang)[slug];
      assert.ok(texts?.shortDescription, `${lang}: ${slug} sin descripcion corta`);
      assert.ok(texts?.longDescription, `${lang}: ${slug} sin descripcion larga`);
    }
    assert.deepEqual(Object.keys(itemsOf(lang)).sort(), [...slugs].sort(), `${lang}: textos de proyectos que no existen`);
  }
  for (const slug of slugs) {
    assert.notEqual(itemsOf("en")[slug].shortDescription, itemsOf("es")[slug].shortDescription);
    assert.notEqual(itemsOf("en")[slug].longDescription, itemsOf("es")[slug].longDescription);
  }
});

test("datos reales: los textos de proyectos y del CV, en es y en, no traen frases prohibidas", () => {
  const banned = [
    /en producci[oó]n con comercios/i,
    /comercios reales/i,
    /real merchants/i,
    /dos tercios/i,
    /two thirds/i,
    /casi en solitario/i,
    /almost single[- ]handed/i,
    /nearly single[- ]handed/i,
    /single[- ]handedly/i,
    /permiso de la empresa/i,
    /company('s)? permission/i,
    /aprobad[ao]s? (formalmente )?por el equipo/i,
    /approved (formally )?by the team/i,
    /camino a (su )?lanzamiento/i,
    /on its way to launch/i,
    /punto de venta (mobile )?en producci[oó]n/i,
    /(mobile )?point of sale in production/i,
  ];
  for (const file of ["../../messages/es.projects.json", "../../messages/en.projects.json"]) {
    const text = readFileSync(new URL(file, import.meta.url), "utf8");
    for (const re of banned) assert.doesNotMatch(text, re, `${file} contiene ${re}`);
  }
});

test("datos reales: Vela1 en el CV es una plataforma SaaS para comercios, sin porcentajes", () => {
  const expected = { es: /plataforma SaaS para comercios/, en: /SaaS platform for merchants/ };
  for (const lang of ["es", "en"]) {
    const cvVela = MESSAGES[lang].cvOnline.sections[0].items.slice(0, 4);
    assert.match(cvVela[0].description, expected[lang]);
    assert.doesNotMatch(JSON.stringify(cvVela), /\d\s?%/);
  }
});

test("datos reales: el CV online trae los mismos bloques en es y en", () => {
  const es = MESSAGES.es.cvOnline;
  const en = MESSAGES.en.cvOnline;
  assert.equal(en.summary.length, es.summary.length);
  assert.equal(en.sections.length, es.sections.length);
  assert.equal(en.education.length, es.education.length);
  assert.equal(en.languages.length, es.languages.length);
  es.sections.forEach((section, i) => {
    assert.equal(en.sections[i].items.length, section.items.length);
    section.items.forEach((item, j) => {
      assert.equal(en.sections[i].items[j].bullets?.length, item.bullets?.length);
    });
  });
});

test("orden de Proyectos: Verōk, TireOps y Lunatic Assist arriba, en ese orden", async () => {
  const { GITHUB_ORDER } = await import("../data/githubProjects.ts");
  assert.deepEqual(privateProjects.map(projectSlug).concat(GITHUB_ORDER).slice(0, 3), ["verok", "controlCubiertas", "LunaticAssist"]);
});

test("home: con order mezcla públicos y privados en un orden único y deja afuera lo que no está", () => {
  const order = ["LunaticAssist", "verok", "controlCubiertas", "QRStyle"];
  const github = [repo(1, "QRStyle"), repo(2, "Artemisa"), repo(3, "controlCubiertas"), repo(4, "LunaticAssist")];
  const privates = [
    { id: "verok", name: "Verōk", isPrivate: true },
    { id: "interno", name: "Interno", isPrivate: true },
  ];
  const result = mergeProjects(privates, github, 8, order);
  assert.deepEqual(result.map(projectSlug), order);
  assert.equal(result[1].isPrivate, true);
});

test("home: si GitHub falla, loadProjectCards con order igual muestra Verōk", async () => {
  const { projects } = await loadProjectCards(
    [{ id: "verok", name: "Verōk", isPrivate: true }],
    async () => {
      throw new Error("x");
    },
    8,
    ["LunaticAssist", "verok"],
  );
  assert.deepEqual(projects.map(projectSlug), ["verok"]);
});
