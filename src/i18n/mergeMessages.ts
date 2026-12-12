// Mezcla profunda de archivos de mensajes. Sin imports para que el test la corra directo con node.
type MessageValue = string | MessageValue[] | { [key: string]: MessageValue };
export type MessageTree = { [key: string]: MessageValue };

const isTree = (value: unknown): value is MessageTree =>
  value !== null && typeof value === "object" && !Array.isArray(value);

/**
 * Mezcla `extra` sobre `base` por namespace: los objetos se combinan clave a clave y
 * cualquier otra cosa (texto, arreglo) de `extra` reemplaza a la de `base`. No muta las entradas.
 */
export function deepMerge(base: MessageTree, extra: MessageTree): MessageTree {
  const result: MessageTree = { ...base };
  for (const [key, value] of Object.entries(extra)) {
    const current = result[key];
    result[key] = isTree(current) && isTree(value) ? deepMerge(current, value) : value;
  }
  return result;
}
