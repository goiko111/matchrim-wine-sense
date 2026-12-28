import { batchRows160, searchStore139, type StoreRow140 } from './storeListing139';
import { yearApart203 } from './yearApart203';

// 193: the store's search answers with twenty rows, and for a well-known winery all twenty are the same wine as each
// restaurant wrote it: «Marqués de Riscal» showed one wine, «Mar de Frades» one. The search the wine lists use gives
// one row per wine (0.2 s), so both are asked and the second completes the first.
/** How the same name is often heard: «vega cicilia», «carraobejas», «herencia» without h. Only for a search with nothing; one letter at a time. */
export const spellings193 = (query: string): string[] => { const text = query.toLowerCase().trim(), out = new Set<string>();
  const each = (from: RegExp, to: (found: string) => string) => { for (const match of text.matchAll(from)) out.add(text.slice(0, match.index) + to(match[0]) + text.slice(match.index! + match[0].length)); };
  each(/c(?=[eiéí])/g, () => 's'); each(/s(?=[eiéí])/g, () => 'c'); each(/[bv]/g, letter => letter === 'b' ? 'v' : 'b'); each(/z/g, () => 's'); each(/ll/g, () => 'y'); each(/y(?=[aeiou])/g, () => 'll'); each(/h/g, () => ''); each(/g(?=[ei])/g, () => 'j'); each(/j(?=[ei])/g, () => 'g');
  each(/n(?=[pb])/g, () => 'm'); if (/^[aeiou]/.test(text)) out.add(`h${text}`); each(/s(?=[aou\u00e1\u00f3\u00fa])/g, () => 'z'); // 203: «ardansa»
  out.delete(text); return [...out].filter(item => item.length >= 4).slice(0, 12); }; // 203: they travel in one question, so twelve cost the same as eight
const within = <T>(work: Promise<T>, ms: number): Promise<T | null> => { let timer: ReturnType<typeof setTimeout> | undefined;
  return Promise.race([work.catch(() => null), new Promise<null>(resolve => { timer = setTimeout(() => resolve(null), ms); })]).finally(() => clearTimeout(timer)); };
/** 197: «bodegas muga» gave one wine and «muga» all of them: the word in front of a winery is not part of its name. */
export const askedName197 = (query: string): string => yearApart203(query.trim()).replace(/^(?:bodegas?|bod\.|vi[nñ]edos|vinos)(?: (?:y|&) (?:vi[nñ]edos|bodegas?))?(?: (?:de|del))?\s+(?=\S{3})/i, '');
/** 202: `onPartial` gets the wines of the store's search as soon as they are here (never an empty list, never after a cancel), always in the
 *  order the whole answer starts with; the promise is the same as without it. Only whoever paints a list passes it: aiRIM waits for all of them. */
export const searchWines193 = async (query: string, signal?: AbortSignal, onPartial?: (rows: readonly StoreRow140[]) => void): Promise<readonly StoreRow140[]> => {
  const name = askedName197(query); if (name === yearApart203(query.trim())) return searchOne193(name, signal, onPartial);
  const [short, whole] = await Promise.all([searchOne193(name, signal, onPartial).then(rows => { if (rows.length && !signal?.aborted) onPartial?.(rows); return rows; }), searchOne193(query, signal).catch(error => { if (signal?.aborted) throw error; return [] as readonly StoreRow140[]; })]);
  const seen = new Set(short.map(row => row.id)); return [...short, ...whole.filter(row => !seen.has(row.id))]; };
const searchOne193 = async (query: string, signal?: AbortSignal, onPartial?: (rows: readonly StoreRow140[]) => void): Promise<readonly StoreRow140[]> => {
  const batch = query.trim().length >= 3 ? batchRows160(query.trim(), null).catch(() => null) : Promise.resolve(null);
  let rows: readonly StoreRow140[] = [], failed: unknown = null;
  try { rows = await searchStore139(query, signal); } catch (error) { if (signal?.aborted) throw error; failed = error; }
  if (rows.length && !signal?.aborted) onPartial?.(rows);
  const more = await within(batch, rows.length ? 1500 : 6000) ?? []; if (signal?.aborted) throw new DOMException('Cancelled', 'AbortError');
  if (rows.length || more.length) { const seen = new Set(rows.map(row => row.id)); return [...rows, ...more.filter(row => !seen.has(row.id))]; }
  if (failed) throw failed;
  // 203: with the year of the bottle in front, and no wine with that text, the same wine of any year (the sheet says which one it is).
  const anyYear = query.replace(/\b(?:19[5-9]|20[0-4])\d\b/g, ' ').replace(/\s+/g, ' ').trim(); if (anyYear.length >= 3 && anyYear !== query.trim()) return searchOne193(anyYear, signal, onPartial);
  // Nothing at all: the usual spelling mistakes, all at once, and the first that finds something.
  for (const found of await Promise.all(spellings193(query).map(item => within(batchRows160(item, null), 4000)))) { if (signal?.aborted) throw new DOMException('Cancelled', 'AbortError'); if (found?.length) return found; }
  return []; };
