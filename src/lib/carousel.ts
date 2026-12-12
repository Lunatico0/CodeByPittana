/** Índice siguiente (delta 1) o anterior (delta -1) con vuelta en los extremos. */
export function wrapIndex(current: number, delta: number, length: number): number {
  if (length <= 1) return 0;
  return (((current + delta) % length) + length) % length;
}

/** Distancia mínima en px para que un deslizamiento cuente como swipe. */
export const SWIPE_THRESHOLD = 50;

/** 1 si el dedo fue hacia la izquierda (siguiente), -1 hacia la derecha (anterior), 0 si fue corto. */
export function swipeDelta(startX: number, endX: number, threshold = SWIPE_THRESHOLD): number {
  const dx = endX - startX;
  if (Math.abs(dx) < threshold) return 0;
  return dx < 0 ? 1 : -1;
}
