// 168 (owner's iPhone, 30-nov-2026): the profile said the style «que más» was a sparkling one while «Uvas que suelen
// gustarte» were eight red grapes. The grapes are counted over the wines that fit the person best, and reds are most
// of any catalogue, so the colour of the main style never reached the list. The grapes of the fitting wines of that
// colour now go first (three at most); the rest stay in their order. Nothing is invented: with no wine of that
// colour among the fitting ones, the list is the old one.
type Wine = { type?: string | null; grapes?: unknown[] | null };
const fold = (text: string | null | undefined) => (text ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
export const colourOf168 = (text: string | null | undefined) => { const value = fold(text);
  return /espumos|cava|champ|brut|burbuj|sparkl/.test(value) ? 'espumoso' : /rosad|rose/.test(value) ? 'rosado'
    : /blanc|white/.test(value) ? 'blanco' : /tint|red\b|rouge|negre/.test(value) ? 'tinto' : null; };
const grapeNames = (wine: Wine) => (wine.grapes ?? []).map(grape => (typeof grape === 'string' ? grape
  : grape && typeof grape === 'object' && typeof (grape as { name?: unknown }).name === 'string' ? (grape as { name: string }).name : '').trim()).filter(Boolean);
export const grapesForStyle168 = (grapes: readonly string[], wines: readonly Wine[], mainStyle: string | null | undefined, limit = 8): string[] => {
  const colour = colourOf168(mainStyle);
  if (!colour) return grapes.slice(0, limit);
  const count = new Map<string, number>();
  for (const wine of wines) if (colourOf168(wine.type) === colour) for (const name of grapeNames(wine)) count.set(name, (count.get(name) ?? 0) + 1);
  const first = [...count.entries()].sort((a, b) => b[1] - a[1]).map(([name]) => name).slice(0, 3);
  const seen = new Set<string>();
  return [...first, ...grapes].filter(name => { const id = fold(name); if (seen.has(id)) return false; seen.add(id); return true; }).slice(0, limit);
};
