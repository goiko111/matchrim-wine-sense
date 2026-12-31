// 210 (30-dic-2026). What a list has, over the list itself: how many wines are of one's style, at a good
// price, by the glass, red or white. Each figure is also the way to see only those. The filters were already there, closed at the end of the page.
export type SummaryLine210 = { score: number | null; type: string; glass: boolean; good: boolean; /** 215: kept by the person in «Por probar» */ wanted?: boolean };
export type Chip210 = { key: 'style' | 'wanted' | 'good' | 'glass' | 'type'; /** what the filter takes */ value: string; count: number; label: string };

/** The same cut as «Muy de tu estilo». */
export const STYLE210 = 80;
/** With a handful of wines one sees them all: a summary would be longer than the list. */
const LINES210 = 6;
const TYPES210: Record<string, [string, string]> = { tinto: ['tinto', 'tintos'], blanco: ['blanco', 'blancos'], rosado: ['rosado', 'rosados'], espumoso: ['espumoso', 'espumosos'], generoso: ['generoso', 'generosos'], dulce: ['dulce', 'dulces'] };

/** One figure for each thing that tells some wines from the others. What all of them are, or none, is not said. */
export const menuChips210 = (lines: readonly SummaryLine210[]): Chip210[] => {
  if (lines.length < LINES210) return [];
  const some = (key: Chip210['key'], value: string, count: number, label: string): Chip210[] => count > 0 && count < lines.length ? [{ key, value, count, label }] : [];
  const types = new Map<string, number>(); lines.forEach(({ type }) => { const kind = type.trim().toLowerCase(); types.set(kind, (types.get(kind) ?? 0) + 1); });
  return [...some('style', String(STYLE210), lines.filter(({ score }) => (score ?? -1) >= STYLE210).length, 'muy de tu estilo'), ...some('wanted', 'wanted', lines.filter(({ wanted }) => wanted).length, 'que querías probar'), ...some('good', 'good', lines.filter(({ good }) => good).length, 'a buen precio'),
    ...some('glass', 'copa', lines.filter(({ glass }) => glass).length, 'por copas'),
    ...[...types].sort((a, b) => b[1] - a[1]).flatMap(([type, count]) => { const words = TYPES210[type]; return words ? some('type', type, count, words[count === 1 ? 0 : 1]) : []; })];
};

const plain = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
export const COUNTRY210: Record<string, string> = { es: 'España', fr: 'Francia', it: 'Italia', pt: 'Portugal', de: 'Alemania', at: 'Austria', ar: 'Argentina', cl: 'Chile', us: 'Estados Unidos', za: 'Sudáfrica', nz: 'Nueva Zelanda', au: 'Australia', hu: 'Hungría', gr: 'Grecia' };
export type Facts210 = { label: string; value: string }[];
/** What the wine is, a word and its answer. Only what is known: a blank is worse than a line less. The winery is not repeated when the wine is called like it. */
export const wineFacts210 = (wine: { title: string; name?: string | null; winery?: string | null; region?: string | null; country?: string | null; grapes?: readonly unknown[] | null; vintage?: string | number | null; type?: string | null }): Facts210 => {
  const grapes = [...new Set((wine.grapes ?? []).flat(2).map(grape => (typeof grape === 'string' ? grape : String((grape as { name?: unknown } | null)?.name ?? '')).trim()).filter(Boolean))];
  const country = COUNTRY210[(wine.country ?? '').trim().toLowerCase()] ?? wine.country?.trim() ?? '', region = wine.region?.trim() ?? '', name = wine.name?.trim() ?? '', winery = wine.winery?.trim() ?? '', kind = TYPES210[(wine.type ?? '').trim().toLowerCase()]?.[0] ?? '';
  return [{ label: 'Vino', value: plain(name) === plain(wine.title) ? '' : name }, { label: 'Bodega', value: plain(winery) === plain(wine.title) ? '' : winery },
    { label: 'Tipo', value: kind ? kind[0].toUpperCase() + kind.slice(1) : '' }, { label: 'Zona', value: [region, plain(country) === plain(region) || (region && country === 'España') ? '' : country].filter(Boolean).join(', ') },
    { label: grapes.length > 1 ? 'Uvas' : 'Uva', value: grapes.slice(0, 4).join(', ') + (grapes.length > 4 ? ' y otras' : '') }, { label: 'Añada', value: wine.vintage ? String(wine.vintage) : '' }].filter(({ value }) => value);
};
