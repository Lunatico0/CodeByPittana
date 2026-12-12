// Tests de la fecha de última actualización del pie. Correr con: npm test
import { test } from "node:test";
import assert from "node:assert/strict";

import { resolveLastUpdated, formatMonthYear } from "./lastUpdated.ts";

const FALLBACK = "2026-01-15T10:00:00.000Z";

test("ISO de git válido se usa y se formatea", () => {
  const iso = resolveLastUpdated("2026-12-12T15:10:00-03:00\n", FALLBACK);
  assert.equal(iso, "2026-12-12T15:10:00-03:00");
  assert.equal(formatMonthYear(iso), "Dic 2026");
});

test("salida vacía, nula o con espacios cae al respaldo", () => {
  assert.equal(resolveLastUpdated("", FALLBACK), FALLBACK);
  assert.equal(resolveLastUpdated("  \n", FALLBACK), FALLBACK);
  assert.equal(resolveLastUpdated(undefined, FALLBACK), FALLBACK);
  assert.equal(resolveLastUpdated(null, FALLBACK), FALLBACK);
});

test("basura cae al respaldo", () => {
  assert.equal(resolveLastUpdated("fatal: not a git repository", FALLBACK), FALLBACK);
  assert.equal(resolveLastUpdated("2026-13-01T00:00:00Z", FALLBACK), FALLBACK);
  assert.equal(resolveLastUpdated("hola", FALLBACK), FALLBACK);
});

test("formatMonthYear da el mes abreviado de cada mes sin depender de la zona", () => {
  const meses = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
  meses.forEach((mes, i) => {
    const mm = String(i + 1).padStart(2, "0");
    assert.equal(formatMonthYear(`2027-${mm}-01T00:00:00-03:00`), `${mes} 2027`);
    assert.equal(formatMonthYear(`2027-${mm}-28T23:59:59+12:00`), `${mes} 2027`);
  });
});

test("formatMonthYear con basura devuelve cadena vacía", () => {
  assert.equal(formatMonthYear("nada"), "");
});
