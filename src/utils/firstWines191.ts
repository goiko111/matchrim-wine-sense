// 191 (goal of 22-dec-2026, for somebody who is starting): six styles to try, one bottle each, in plain words: what it
// is like, how to ask for it, and one search. The first one offered is the closest to the person's own test.
export type FirstWine191 = { id: string; title: string; like: string; ask: string; query: string; taste: [number, number, number, number] };
/** `taste`: usual body, freshness, tannin and fruit of the style (0–5), only to choose where to start. */
export const FIRST_WINES191: readonly FirstWine191[] = [
  { id: 'blanco-fresco', title: 'Un blanco fresco', like: 'Ligero y con chispa, como morder una manzana verde. Va con marisco, ensaladas y aperitivos.', ask: 'Un verdejo de Rueda o un albariño, joven.', query: 'verdejo', taste: [2, 4, 0, 4] },
  { id: 'tinto-joven', title: 'Un tinto joven', like: 'Fruta roja y poca madera. Se bebe fácil, también con pizza o embutido.', ask: 'Un tinto joven de Rioja, o una mencía del Bierzo.', query: 'mencia', taste: [3, 3, 2, 5] },
  { id: 'tinto-crianza', title: 'Un tinto con crianza', like: 'Más hecho: ha pasado meses en barrica y huele a vainilla y tostado. Para carnes y guisos.', ask: 'Un crianza de Rioja o de Ribera del Duero.', query: 'crianza', taste: [4, 3, 4, 3] },
  { id: 'rosado', title: 'Un rosado', like: 'Entre el blanco y el tinto: fresco y con sabor a fresa. Va con casi todo.', ask: 'Un rosado de Navarra o de Cigales, bien frío.', query: 'rosado', taste: [2, 4, 1, 4] },
  { id: 'espumoso', title: 'Un espumoso', like: 'Con burbujas y muy fresco. No es solo para brindar: limpia la boca entre bocados.', ask: 'Un cava brut nature, si lo quieres seco.', query: 'cava brut nature', taste: [2, 5, 0, 3] },
  { id: 'blanco-cuerpo', title: 'Un blanco con cuerpo', like: 'Más cremoso y con más peso. Aguanta un pescado al horno o un pollo asado.', ask: 'Un godello con lías o un chardonnay con barrica.', query: 'godello', taste: [4, 3, 0, 3] },
];
const KEY = (ownerId: string | null) => `matchrim.first_wines191.${ownerId ?? 'guest'}`;
export const readFirst191 = (ownerId: string | null): string[] => { try { const list = JSON.parse(globalThis.localStorage?.getItem(KEY(ownerId)) || '[]');
  return Array.isArray(list) ? FIRST_WINES191.map(item => item.id).filter(id => list.includes(id)) : []; } catch { return []; } };
export const toggleFirst191 = (ownerId: string | null, id: string): string[] => { const now = readFirst191(ownerId), next = now.includes(id) ? now.filter(item => item !== id) : [...now, id];
  try { globalThis.localStorage?.setItem(KEY(ownerId), JSON.stringify(next)); } catch { /* only for this visit */ } return FIRST_WINES191.map(item => item.id).filter(item => next.includes(item)); };
type Taste = { potente?: number | null; acidez?: number | null; tanico?: number | null; afrutado?: number | null } | null | undefined;
/** The style to start with: the closest to the test among those not tried yet; without a test, the first of the list. */
export const nextFirst191 = (done: readonly string[], profile: Taste): FirstWine191 | null => {
  const left = FIRST_WINES191.filter(item => !done.includes(item.id)); if (!left.length) return null;
  const mine = [profile?.potente, profile?.acidez, profile?.tanico, profile?.afrutado]; if (!mine.some(value => typeof value === 'number')) return left[0];
  // A white or a sparkling wine has no tannin: it only counts against it for somebody who does like tannin.
  const gap = (item: FirstWine191) => { const parts = item.taste.flatMap((value, index) => { const own = mine[index]; return typeof own !== 'number' ? [] : [index === 2 && value === 0 ? Math.max(0, own - 2.5) : Math.abs(value - own)]; });
    return parts.reduce((sum, value) => sum + value, 0) / Math.max(1, parts.length); };
  return [...left].sort((a, b) => gap(a) - gap(b))[0];
};
