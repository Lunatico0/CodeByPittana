// Paridad de los textos es/en y configuracion de rutas de idioma. Correr con: npm test
import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

const read = (rel) => readFileSync(new URL(rel, import.meta.url), "utf8");
const es = JSON.parse(read("../../messages/es.json"));
const en = JSON.parse(read("../../messages/en.json"));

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

const DASHES = new RegExp("[" + String.fromCharCode(0x2013, 0x2014) + "]");

test("es.json y en.json tienen exactamente las mismas claves", () => {
  const esKeys = leaves(es).map(([k]) => k).sort();
  const enKeys = leaves(en).map(([k]) => k).sort();
  assert.deepEqual(enKeys, esKeys);
  assert.ok(esKeys.length > 20, "hay claves cargadas");
});

test("ningun valor esta vacio y todos son texto", () => {
  for (const [name, file] of [["es", es], ["en", en]]) {
    for (const [key, value] of leaves(file)) {
      assert.equal(typeof value, "string", `${name}:${key} no es texto`);
      assert.ok(value.trim().length > 0, `${name}:${key} esta vacio`);
    }
  }
});

test("ningun valor lleva em dash ni en dash", () => {
  for (const [name, file] of [["es", es], ["en", en]]) {
    for (const [key, value] of leaves(file)) {
      assert.equal(DASHES.test(value), false, `${name}:${key} tiene un guion largo`);
    }
  }
});

test("en.json no repite el valor de es.json salvo la lista de excepciones", () => {
  const esMap = new Map(leaves(es));
  for (const [key, value] of leaves(en)) {
    if (SAME_ALLOWED.has(key)) continue;
    assert.notEqual(value, esMap.get(key), `en:${key} es igual al español`);
  }
});

test("routing declara es y en con defaultLocale es y prefijo siempre", () => {
  const routing = read("../i18n/routing.ts");
  assert.match(routing, /locales:\s*\[\s*"es"\s*,\s*"en"\s*\]/);
  assert.match(routing, /defaultLocale:\s*"es"/);
  assert.match(routing, /localePrefix:\s*"always"/);
});
