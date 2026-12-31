import { asked203 } from '@/utils/storeListing139';
import { askedName197, searchWines193 } from '@/utils/searchWines193';
import { askedYear203, yearApart203 } from '@/utils/yearApart203';
import { draftFromStore198 } from '@/utils/ownIdentity198';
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
/** «Mauro Vendimia Seleccionada 1998» is how one restaurant wrote it: the year is of its bottle, and it stays out of the name of anybody else's. Also in the middle, if it is the one of the row: «Vega Sicilia Único 1999 Rare Wine». */
export const title213 = (row: PublicGlobalRow103): string => { const title = wineTitle193(row), own = String(row.vintage ?? ''), plain = (/^(?:19[5-9]|20[0-4])\d$/.test(own) ? title.replace(new RegExp(`[\\s,·-]+${own}(?=[\\s,·-]|$)`), '') : title).replace(/[\s,·-]+(?:19[5-9]|20[0-4])\d$/, ''); return plain.length >= 3 ? plain : title; };
/** Six wines at most, one line each, and of each one the row of that year if Winerim has it. */
export const found213 = (rows: readonly PublicGlobalRow103[], name: string, vintage: string): PublicGlobalRow103[] => { const year = yearOf213(name, vintage), bare = askedName197(name).replace(/\b(?:19[5-9]|20[0-4])\d\b/g, ' ').replace(/\s+/g, ' ').trim() || name;
  return grapeOrder194(groupStoreRows139(rows, /^(?:19[5-9]|20[0-4])\d$/.test(year) ? `${bare} ${year}` : bare), bare).slice(0, 6); };
/** The row its sheet is linked to when it is saved: of the wine chosen, the one of the year that was left written. */
export const linked213 = (chosen: PublicGlobalRow103, rows: readonly PublicGlobalRow103[], vintage: string): PublicGlobalRow103 => { const id = wineKey202(chosen);
  return String(chosen.vintage ?? '') === vintage.trim() ? chosen : rows.find(row => wineKey202(row) === id && String(row.vintage ?? '') === vintage.trim() && vintage.trim() !== '') ?? chosen; };

export type Fields213 = { name: string; producer: string; vintage: string; region: string; country: string; grape_varieties: string };
/** The wine chosen in the form: its row, what the person had written, what the form put, what of that it has there now, the last year they wrote in the name and the fields they have changed. */
export type Pick213 = { row: PublicGlobalRow103; rows: readonly PublicGlobalRow103[]; was: Fields213; put: Fields213; now: Fields213; said: string; own: ReadonlyArray<keyof Fields213> };
const PUT = ['producer', 'vintage', 'region', 'country', 'grape_varieties'] as const;
const YEAR = /\b(?:19[5-9]|20[0-4])\d\b/g, SIZE = new Set(['magnum', 'doble']), ANY = new Set('reserva gran crianza roble joven vina vinas vino blanco tinto rosado rose finca pago castillo chateau domaine bodega bodegas casa clos brut nature cuvee seleccion tierra monte vega del las los san les des von der the and'.split(' '));
const words = (text: string) => yearApart203(text).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(YEAR, ' ').split(/[^\p{L}\p{N}]+/u).filter(word => word && !SIZE.has(word));
const oneLetter = (one: string, two: string) => { if (one === two) return true; const [short, long] = one.length <= two.length ? [one, two] : [two, one]; if (short.length < 5 || long.length - short.length > 1 || /\d/.test(one + two)) return false;
  let at = 0; while (at < short.length && short[at] === long[at]) at += 1; return short.slice(short.length === long.length ? at + 1 : at) === long.slice(at + 1); };
/** What is written has the same words as the wine, with a letter wrong at most in the long ones; a year, also half written, or «magnum» does not count. «Mauro Godello» is not «Mauro». */
export const same213 = (written: string, wine: string): boolean => { const [a, b] = [words(written), words(wine)]; if (a.length === b.length + 1 && b.length && /^(?:19?|20?|19\d|20\d)$/.test(a[a.length - 1])) a.pop(); return a.length > 0 && a.length === b.length && a.every((word, index) => oneLetter(word, b[index])); };
/** Of what they had written something is left: «Imperial Gran Reserva», after «imperial 2018», is still the bottle of 2018. */
const about = (name: string, before: string) => { const now = words(name); return words(before).some(word => word.length >= 3 && !ANY.has(word) && now.includes(word)); };
/** Whether what is written is still the wine chosen: with another name or winery it is not, and written again as it was, it is. */
export const holds213 = (form: Fields213, pick: Pick213): boolean => same213(form.name, pick.put.name) && (form.producer.trim() === pick.put.producer.trim() || same213(form.producer, pick.put.producer));
const theirs = (form: Fields213, pick: Pick213) => PUT.filter(field => pick.own.includes(field) || form[field] !== pick.now[field]);
const placed = <T extends Fields213>(form: T, pick: Pick213, want: Fields213): T => { const next = { ...form }, own = theirs(form, pick); for (const field of PUT) if (!own.includes(field)) next[field] = want[field]; return next; };
/** The form without what it had put by itself; what the person wrote or corrected stays. */
export const unfilled213 = <T extends Fields213>(form: T, pick: Pick213 | null): T => pick ? placed(form, pick, pick.was) : form;
/** The form with another name. What a wine filled in goes with its name, and comes back with it; the year is of the bottle, not of the wine, and it stays while they write of the same one, also taken out of the name. What they emptied by hand stays empty. Erased whole, it starts again. */
export const renamed213 = <T extends Fields213>(form: T, name: string, pick: Pick213 | null): { form: T; pick: Pick213 | null } => { if (!pick) return { form: { ...form, name }, pick }; if (name.trim().length < 3) return { form: { ...unfilled213(form, pick), name }, pick: null };
  const same = same213(name, pick.put.name), asked = askedYear203(name), said = asked || pick.said, want = { ...(same ? pick.put : pick.was), vintage: pick.was.vintage || asked || (same || about(name, pick.was.name) || about(name, pick.put.name) ? said : '') };
  return { form: { ...placed(form, pick, want), name }, pick: { ...pick, now: want, said, own: theirs(form, pick) } }; };
/** The form with a wine chosen. The year is the one the person says, never the one of the row, which is of some restaurant. */
export const chosen213 = <T extends Fields213>(form: T, pick: Pick213 | null, row: PublicGlobalRow103, rows: readonly PublicGlobalRow103[]): { form: T; pick: Pick213 } => { const was = unfilled213(form, pick), vintage = yearOf213(form.name, form.vintage);
  const said = draftFromStore198({ name: was.name, producer: was.producer, vintage, type: '', region: was.region, country: was.country, grapes: was.grape_varieties, store: null }, row, title213(row)), put = { name: said.name, producer: said.producer, vintage, region: said.region, country: said.country, grape_varieties: said.grapes };
  return { form: { ...was, ...put }, pick: { row, rows, was: { name: was.name, producer: was.producer, vintage: was.vintage, region: was.region, country: was.country, grape_varieties: was.grape_varieties }, put, now: put, said: vintage, own: [] } }; };
