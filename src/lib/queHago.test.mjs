// Tests de la sección "Qué hago" y de la limpieza de precios y servicios. Correr con: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

import { QUE_HAGO_DATA } from "../data/queHago.ts";
import { links, mobileLinks } from "../data/navigation.ts";

const dataDir = fileURLToPath(new URL("../data/", import.meta.url));
const dataFiles = readdirSync(dataDir).filter((f) => f.endsWith(".ts"));

test("Qué hago tiene 3 tarjetas con título, texto y etiquetas", () => {
  assert.equal(QUE_HAGO_DATA.title, "Qué hago");
  assert.equal(QUE_HAGO_DATA.items.length, 3);
  for (const item of QUE_HAGO_DATA.items) {
    assert.ok(item.title && item.description);
    assert.ok(item.tags.length >= 3);
  }
});

test("solo la tarjeta de Flutter es la destacada", () => {
  const destacadas = QUE_HAGO_DATA.items.filter((i) => i.featured);
  assert.equal(destacadas.length, 1);
  assert.equal(destacadas[0].title, "Mobile con Flutter");
});

test("ningún texto de src/data tiene precios ni el copy viejo", () => {
  assert.ok(dataFiles.length > 0);
  for (const file of dataFiles) {
    const text = readFileSync(join(dataDir, file), "utf8");
    assert.ok(!/USD/.test(text), `${file} contiene USD`);
    assert.ok(!/Starter/.test(text), `${file} contiene Starter`);
    assert.ok(!/Convierte tu idea en código/.test(text), `${file} contiene el título viejo de contacto`);
    assert.ok(!/\$\s?\d/.test(text), `${file} contiene un precio`);
  }
});

test("la navbar no tiene link a la sección Qué hago", () => {
  for (const list of [links, mobileLinks]) {
    assert.ok(!list.some((l) => l.id === "value" || l.href.includes("#value")));
  }
});

test("no queda link a /services en la navegación", () => {
  const text = readFileSync(join(dataDir, "navigation.ts"), "utf8");
  assert.ok(!/services/i.test(text));
});
