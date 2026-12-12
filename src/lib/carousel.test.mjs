// Tests de la lógica pura del carrusel. Correr con: npm test
import { test } from "node:test";
import assert from "node:assert/strict";

import { wrapIndex, swipeDelta } from "./carousel.ts";

test("wrapIndex da la vuelta en ambos extremos", () => {
  assert.equal(wrapIndex(0, 1, 5), 1);
  assert.equal(wrapIndex(4, 1, 5), 0);
  assert.equal(wrapIndex(0, -1, 5), 4);
});

test("wrapIndex con una sola imagen o vacío se queda en 0", () => {
  assert.equal(wrapIndex(0, 1, 1), 0);
  assert.equal(wrapIndex(0, -1, 0), 0);
});

test("swipeDelta: deslizar a la izquierda avanza, a la derecha retrocede", () => {
  assert.equal(swipeDelta(300, 200), 1);
  assert.equal(swipeDelta(200, 300), -1);
});

test("swipeDelta ignora gestos cortos", () => {
  assert.equal(swipeDelta(300, 270), 0);
  assert.equal(swipeDelta(300, 300), 0);
});
