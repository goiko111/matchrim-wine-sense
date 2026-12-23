// 199: the search only knew Winerim's wines. Whoever has two hundred saved could not find one of them, nor see in the shop
// that the bottle in front is the one they did not like. What the person has comes first.
export interface Found199 { id: string; name: string; producer: string | null; vintage: number | null; region: string | null; grape_varieties: string[] | null; rating: 'love' | 'ok' | 'not_for_me' | null; status: 'collection' | 'wishlist' | 'tasted'; quantity: number | null; kind?: string | null }
const fold = (value: unknown) => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const EMPTY = new Set(['de', 'del', 'la', 'el', 'los', 'las', 'y', 'vino', 'vinos', 'mi', 'mis']);
const bottles = (wine: Found199) => wine.status === 'collection' ? wine.quantity ?? 1 : 0;
/** Every word typed begins a word of the wine: name, winery, year, zone, grape or kind. The ones that begin like it first. */
export const findMine199 = (wines: readonly Found199[], query: string): Found199[] => { const asked = fold(query), all = asked.split(' ').filter(Boolean), words = all.filter(word => !EMPTY.has(word)); if (asked.length < 2 || !words.length) return [];
  return wines.flatMap(wine => { const name = fold(wine.name), text = ` ${name} ${fold(wine.producer)} ${wine.vintage ?? ''} ${fold(wine.region)} ${(wine.grape_varieties ?? []).map(fold).join(' ')} ${fold(wine.kind)}`;
    return words.every(word => text.includes(` ${word}`)) ? [{ wine, rank: name.startsWith(asked) ? 0 : words.every(word => ` ${name}`.includes(` ${word}`)) ? 1 : 2 }] : []; })
    .sort((a, b) => a.rank - b.rank || Math.min(1, bottles(b.wine)) - Math.min(1, bottles(a.wine)) || Number(Boolean(b.wine.rating)) - Number(Boolean(a.wine.rating)) || a.wine.name.localeCompare(b.wine.name, 'es') || (b.wine.vintage ?? 0) - (a.wine.vintage ?? 0)).map(item => item.wine); };
const SAID = { love: 'Te encantó', ok: 'Te pareció correcto', not_for_me: 'No te gustó' } as const;
/** What the person has to do with it, in one line. */
export const mineLine199 = (wine: Found199): string => { const count = bottles(wine); return [count > 0 ? `${count} ${count === 1 ? 'botella' : 'botellas'} en casa` : wine.status === 'collection' ? 'Sin botellas en casa' : '', wine.rating ? SAID[wine.rating] : wine.status === 'wishlist' ? 'Por probar' : wine.status === 'tasted' ? 'Probado, sin valorar' : ''].filter(Boolean).join(' · '); };
export const mineRoute199 = (wine: Found199): string => `/my-wines/${wine.status}`;
