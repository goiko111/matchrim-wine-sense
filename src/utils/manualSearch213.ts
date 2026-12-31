import { asked203 } from '@/utils/storeListing139';
import { askedName197, searchWines193 } from '@/utils/searchWines193';
import { askedYear203 } from '@/utils/yearApart203';
import { grapeOrder194, groupStoreRows139, wineKey202 } from '@/utils/storeGroup198';
import { wineTitle193 } from '@/utils/storeName192';
import type { PublicGlobalRow103 } from '@/utils/nativeGlobalCatalogue103';

// 213 (owner's iPhone, 31-dec-2026): «Añadir un vino a mano» looked for the wine in an old table of ours, almost empty, and said of Viña Tondonia and of Marqués de Riscal
// «No lo encontramos en Winerim», with the name to be confirmed each time. It asks Winerim now, like the search of Home, and saving never depends on the answer.
export type Look213 = 'idle' | 'loading' | 'late' | 'found' | 'none' | 'error';
export type Search213 = { name: string | null; look: Look213; rows: readonly PublicGlobalRow103[] };
/** From the last letter: after this, whoever is writing can save without the answer. */
export const LATE213 = 4000;
const PAUSE = 450;
/** Asks for one name and tells what there is each time it changes. What it returns stops it: nothing is told after that. */
export const lookFor213 = (name: string, tell: (now: Search213) => void, search: (name: string, signal: AbortSignal) => Promise<readonly PublicGlobalRow103[]> = searchWines193, pause = asked203(name) ? 0 : PAUSE): (() => void) => {
  const controller = new AbortController(), say = (look: Look213, rows: readonly PublicGlobalRow103[] = []) => { if (!controller.signal.aborted) tell({ name, look, rows }); };
  say('loading'); const late = setTimeout(() => say('late'), LATE213), end: typeof say = (look, rows) => { clearTimeout(late); say(look, rows); };
  const start = setTimeout(() => { search(name, controller.signal).then(rows => end(rows.length ? 'found' : 'none', rows), () => end('error')); }, pause);
  return () => { controller.abort(); clearTimeout(late); clearTimeout(start); }; };
/** The year of the bottle: the one of its field or, without it, the one written in the name. */
export const yearOf213 = (name: string, vintage: string): string => vintage.trim() || askedYear203(name) || '';
/** «Mauro Vendimia Seleccionada 1998» is how one restaurant wrote it: the year at the end is of its bottle, and it stays out of the name of anybody else's. */
export const title213 = (row: PublicGlobalRow103): string => { const title = wineTitle193(row), plain = title.replace(/[\s,·-]+(?:19[5-9]|20[0-4])\d$/, ''); return plain.length >= 3 ? plain : title; };
/** Six wines at most, one line each, and of each one the row of that year if Winerim has it. */
export const found213 = (rows: readonly PublicGlobalRow103[], name: string, vintage: string): PublicGlobalRow103[] => { const year = yearOf213(name, vintage), bare = askedName197(name).replace(/\b(?:19[5-9]|20[0-4])\d\b/g, ' ').replace(/\s+/g, ' ').trim() || name;
  return grapeOrder194(groupStoreRows139(rows, /^(?:19[5-9]|20[0-4])\d$/.test(year) ? `${bare} ${year}` : bare), bare).slice(0, 6); };
/** The row its sheet is linked to when it is saved: of the wine chosen, the one of the year that was left written. */
export const linked213 = (chosen: PublicGlobalRow103, rows: readonly PublicGlobalRow103[], vintage: string): PublicGlobalRow103 => { const id = wineKey202(chosen);
  return String(chosen.vintage ?? '') === vintage.trim() ? chosen : rows.find(row => wineKey202(row) === id && String(row.vintage ?? '') === vintage.trim() && vintage.trim() !== '') ?? chosen; };

export type Fields213 = { name: string; producer: string; vintage: string; region: string; country: string; grape_varieties: string };
/** What the form wrote by itself when a wine was chosen, and what there was before: with another name it goes away, unless the person has changed it since. */
export type Filled213 = { name: string; was: Fields213; put: Fields213 };
const PUT = ['producer', 'vintage', 'region', 'country', 'grape_varieties'] as const, fold = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
export const unfilled213 = <T extends Fields213>(form: T, filled: Filled213 | null): T => { if (!filled) return form; const next = { ...form }; for (const field of PUT) if (next[field] === filled.put[field]) next[field] = filled.was[field]; return next; };
/** Still the wine chosen, being corrected («Imperial Reserva», «Imperial Res», «Imperial Reserva Magnum»), or already another one. */
export const near213 = (name: string, filled: Filled213): boolean => { const [now, chosen] = [fold(name), fold(filled.name)]; return now.length >= 3 && (now.startsWith(chosen) || chosen.startsWith(now)); };
/** The form with another name. A year written in it goes before the one the form had written. */
export const renamed213 = <T extends Fields213>(form: T, name: string, filled: Filled213 | null): T => { if (!filled) return { ...form, name }; if (!near213(name, filled)) return { ...unfilled213(form, filled), name };
  return { ...form, name, ...(askedYear203(name) && form.vintage === filled.put.vintage ? { vintage: filled.was.vintage } : {}) }; };
