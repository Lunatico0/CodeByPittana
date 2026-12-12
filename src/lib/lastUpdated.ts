// Fecha de "Última actualización" del pie. Lógica pura: sin Intl ni zona horaria.

const MESES: Record<"es" | "en", string[]> = {
  es: ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
};

const ISO_PREFIX = /^(\d{4})-(\d{2})-(\d{2})T/;

/** Devuelve [año, mes 1..12] tomados tal cual del string ISO, o null si no es válido. */
function parseYearMonth(iso: string): [number, number] | null {
  const match = ISO_PREFIX.exec(iso);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  if (month < 1 || month > 12) return null;
  return [year, month];
}

/** Usa el stdout de `git log -1 --format=%cI` si es un ISO válido; si no, el respaldo. */
export function resolveLastUpdated(gitOutput: string | null | undefined, fallbackIso: string): string {
  const trimmed = (gitOutput ?? "").trim();
  return parseYearMonth(trimmed) ? trimmed : fallbackIso;
}

/** "Dic 2026" (es) o "Dec 2026" (en) a partir del año y mes del ISO. Cadena vacía si no es válido; un idioma desconocido usa español. */
export function formatMonthYear(iso: string, locale: string = "es"): string {
  const parsed = parseYearMonth(iso);
  if (!parsed) return "";
  const months = locale === "en" ? MESES.en : MESES.es;
  return `${months[parsed[1] - 1]} ${parsed[0]}`;
}
