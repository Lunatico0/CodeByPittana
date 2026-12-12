// Paridad de los textos es/en y configuracion de rutas de idioma. Correr con: npm test
import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

import { deepMerge } from "../i18n/mergeMessages.ts";

const read = (rel) => readFileSync(new URL(rel, import.meta.url), "utf8");
const es = JSON.parse(read("../../messages/es.json"));
const en = JSON.parse(read("../../messages/en.json"));
const esProjects = JSON.parse(read("../../messages/es.projects.json"));
const enProjects = JSON.parse(read("../../messages/en.projects.json"));

/** Lista plana de [ruta, valor] de todas las hojas. */
function leaves(obj, prefix = "") {
  return Object.entries(obj).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    return value !== null && typeof value === "object" ? leaves(value, path) : [[path, value]];
  });
}

// Valores que pueden ser iguales en ambos idiomas: nombres propios y siglas.
const SAME_ALLOWED = new Set([
  "common.languageEs",
  "common.languageEn",
  "footer.role",
  "cv.layoutVisual",
  "cv.layoutHarvard",
]);

// Idem para messages/*.projects.json: cargos y titulos que son iguales en los dos idiomas.
const SAME_ALLOWED_PROJECTS = new Set([
  "cvOnline.education.0.title",
  "cvOnline.sections.0.items.0.title",
  "cvOnline.sections.0.items.4.title",
  "cvOnline.sections.0.items.5.title",
]);

// Nombres propios con acento que pueden aparecer en un texto en ingles.
const SPANISH_PROPER_NAMES = ["Paraná", "Entre Ríos"];
const SPANISH_CHARS = /[áéíóúñ¿¡ÁÉÍÓÚÑ]/;

const DASHES = new RegExp("[" + String.fromCharCode(0x2013, 0x2014) + "]");

const FILES = [
  ["es", es],
  ["en", en],
  ["es.projects", esProjects],
  ["en.projects", enProjects],
];

test("es.json y en.json tienen exactamente las mismas claves", () => {
  const esKeys = leaves(es).map(([k]) => k).sort();
  const enKeys = leaves(en).map(([k]) => k).sort();
  assert.deepEqual(enKeys, esKeys);
  assert.ok(esKeys.length > 20, "hay claves cargadas");
});

test("es.projects.json y en.projects.json tienen exactamente las mismas claves", () => {
  const esKeys = leaves(esProjects).map(([k]) => k).sort();
  const enKeys = leaves(enProjects).map(([k]) => k).sort();
  assert.deepEqual(enKeys, esKeys);
  assert.ok(esKeys.length >= 100, "hay claves cargadas");
  assert.deepEqual(Object.keys(esProjects).sort(), ["cvOnline", "projects"]);
});

test("ningun valor esta vacio y todos son texto", () => {
  for (const [name, file] of FILES) {
    for (const [key, value] of leaves(file)) {
      assert.equal(typeof value, "string", `${name}:${key} no es texto`);
      assert.ok(value.trim().length > 0, `${name}:${key} esta vacio`);
    }
  }
});

test("ningun valor lleva em dash ni en dash", () => {
  for (const [name, file] of FILES) {
    for (const [key, value] of leaves(file)) {
      assert.equal(DASHES.test(value), false, `${name}:${key} tiene un guion largo`);
    }
  }
});

test("en.json y en.projects.json no repiten el valor del español salvo la lista de excepciones", () => {
  const esMap = new Map(leaves(es));
  for (const [key, value] of leaves(en)) {
    if (SAME_ALLOWED.has(key)) continue;
    assert.notEqual(value, esMap.get(key), `en:${key} es igual al español`);
  }
  const esProjectsMap = new Map(leaves(esProjects));
  for (const [key, value] of leaves(enProjects)) {
    if (SAME_ALLOWED_PROJECTS.has(key)) continue;
    assert.notEqual(value, esProjectsMap.get(key), `en.projects:${key} es igual al español`);
  }
});

test("ningun valor en ingles lleva caracteres del español (salvo nombres propios)", () => {
  for (const [name, file] of [["en", en], ["en.projects", enProjects]]) {
    for (const [key, value] of leaves(file)) {
      if (typeof value !== "string") continue;
      let text = value;
      for (const proper of SPANISH_PROPER_NAMES) text = text.split(proper).join("");
      // El emoji de bandera y similares no cuentan: solo letras acentuadas y signos de apertura.
      assert.equal(SPANISH_CHARS.test(text), false, `${name}:${key} tiene caracteres del español`);
    }
  }
});

test("los textos de proyectos cubren cada proyecto y cada galeria, en los dos idiomas", async () => {
  const { privateProjects } = await import("../data/privateProjects.ts");
  const { GITHUB_WHITELIST } = await import("../data/githubProjects.ts");
  const { extraProjectDetails } = await import("../data/projectDetails.ts");
  const slugs = [...privateProjects.map((p) => p.id), ...GITHUB_WHITELIST];
  for (const [name, file] of [["es.projects", esProjects], ["en.projects", enProjects]]) {
    for (const slug of slugs) {
      const item = file.projects.items[slug];
      assert.ok(item, `${name}: falta projects.items.${slug}`);
      assert.ok(item.shortDescription, `${name}: ${slug} sin shortDescription`);
      assert.ok(item.longDescription, `${name}: ${slug} sin longDescription`);
    }
    for (const [repo, details] of Object.entries(extraProjectDetails)) {
      if (!details.gallery) continue;
      assert.equal(
        file.projects.items[repo].gallery.length,
        details.gallery.length,
        `${name}: ${repo} necesita un alt por cada captura`,
      );
    }
  }
});

test("deepMerge mezcla por namespace sin perder claves de ninguno de los dos lados", () => {
  const merged = deepMerge(
    { nav: { a: "1", b: "2" }, solo: "x" },
    { nav: { b: "pisado", c: "3" }, projects: { items: { vela1: "ok" } } },
  );
  assert.deepEqual(merged, {
    nav: { a: "1", b: "pisado", c: "3" },
    solo: "x",
    projects: { items: { vela1: "ok" } },
  });
  // Los arreglos se reemplazan enteros, no se mezclan por posicion.
  assert.deepEqual(deepMerge({ l: ["a", "b"] }, { l: ["c"] }), { l: ["c"] });
  // No muta las entradas.
  const base = { a: { b: 1 } };
  deepMerge(base, { a: { c: 2 } });
  assert.deepEqual(base, { a: { b: 1 } });
});

test("las claves de es.json y es.projects.json no chocan entre si", () => {
  const shared = Object.keys(es).filter((key) => key in esProjects);
  assert.deepEqual(shared, []);
});

test("request.ts carga y mezcla el archivo de proyectos del idioma", () => {
  const request = read("../i18n/request.ts");
  assert.match(request, /\.projects\.json/);
  assert.match(request, /deepMerge/);
});

test("routing declara es y en con defaultLocale es y prefijo siempre", () => {
  const routing = read("../i18n/routing.ts");
  assert.match(routing, /locales:\s*\[\s*"es"\s*,\s*"en"\s*\]/);
  assert.match(routing, /defaultLocale:\s*"es"/);
  assert.match(routing, /localePrefix:\s*"always"/);
});
