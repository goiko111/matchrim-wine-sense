import { wineKey202 } from './storeGroup198';
import { yearApart203 } from './yearApart203';
import type { PublicGlobalRow103 } from './nativeGlobalCatalogue103';

// 203: someone in a shop opens a wine, goes back and opens the next one. Each time the search started again: an empty list for a
// quarter of a second and the first results, although they were on the twelfth. What was found is remembered while the app is
// open, with the place of the list where the wine was. Only wines of the public store and the text searched; nothing is written.
const lists = new Map<string, readonly PublicGlobalRow103[]>(), MOST = 20;
export const listOf203 = (query: string): PublicGlobalRow103[] | null => { const wines = lists.get(query); return wines ? [...wines] : null; };
/** The whole answer to a text; an empty one is not kept: the next time it is asked for as if it were new. */
export const keepList203 = (query: string, wines: readonly PublicGlobalRow103[]) => { lists.delete(query); if (!wines.length) return; lists.set(query, wines); if (lists.size > MOST) lists.delete(lists.keys().next().value as string); };
export const sameRows203 = (one: readonly PublicGlobalRow103[], other: readonly PublicGlobalRow103[]): boolean => one.length === other.length && one.every((row, index) => row.id === other[index].id);
/** The wines of a kind («rioja») already read in this session. */
const kinds = new Map<string, readonly PublicGlobalRow103[]>();
export const seenKinds203 = { get: (query: string) => kinds.get(query), set: (query: string, rows: readonly PublicGlobalRow103[]) => { kinds.set(query, rows); if (kinds.size > 6) kinds.delete(kinds.keys().next().value as string); } };

export type Back203 = { list: string; top: number };
let left: (Back203 & { query: string }) | null = null, opened: { query: string; rows: Map<string, PublicGlobalRow103> } | null = null;
const scrollerOf = (from: Element): Element | null => { for (let box = from.parentElement; box; box = box.parentElement) if (/auto|scroll/.test(getComputedStyle(box).overflowY)) return box; return null; };
/** A wine is opened: which row it is and, with its button, where its list was (only the search of Inicio closes to open a wine). */
export const openedFrom203 = (query: string, wine: PublicGlobalRow103, button: Element | null) => {
  if (opened?.query !== query) opened = { query, rows: new Map() }; opened.rows.set(wineKey202(wine), wine); if (!button) return;
  const list = button.closest('ul'), box = list && scrollerOf(list); left = list && box ? { query, list: list.getAttribute('aria-label') ?? '', top: list.getBoundingClientRect().top - box.getBoundingClientRect().top } : null; };
/** Once: the search opened again with the same text goes back to where it was; opened from the start, to the first results. */
export const takeBack203 = (query: string): Back203 | null => { const place = left?.query === query ? left : null; return place && { list: place.list, top: place.top }; };
export const backPlace203 = (root: Element | null, place: Back203) => { left = null; const list = root && [...root.querySelectorAll('ul')].find(item => item.getAttribute('aria-label') === place.list), box = list && scrollerOf(list); if (!list || !box) return;
  const off = list.getBoundingClientRect().top - box.getBoundingClientRect().top - place.top; if (Math.abs(off) >= 1) box.scrollTop += off; };
const YEAR = /\b(?:19[5-9]|20[0-4])\d\b/;
/** The second search can bring another year of a wine that was opened before it answered: the list keeps the year they have just
 *  seen, with its note, unless another one was asked for by its number. */
export const keepAsOpened203 = (query: string, wines: readonly PublicGlobalRow103[]): PublicGlobalRow103[] => { const seen = opened?.query === query ? opened.rows : null, asked = yearApart203(query).match(YEAR)?.[0];
  return wines.map(wine => { const row = seen?.get(wineKey202(wine)); return row && !(asked && String(wine.vintage ?? '') === asked) ? row : wine; }); };
