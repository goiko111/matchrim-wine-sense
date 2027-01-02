import { changePlace216, findSaid216, keepPlace216, kindWord216, markSince216, placeOf216, proposedKind216, since216, soldBy216, type Place216, type Sold216 } from './places216';
import { changeReading216, keepReading216, listReadings216, readingAt216, readReading216, READINGS_EVENT216, removeReading216, type Reading216 } from './readings216';
import { keptMenu203 } from './halfMenu203';
import { dayKey199 } from './day199';
import { bare216 } from './near216';
import { listSavedMenus162, removeSavedMenu162, saveMenu162, type SavedMenu162 } from './savedMenus162';
import { forgetScannedWine178, getScannedWines139 } from './scannedWines139';
import { dropReading198, keepReading198 } from './lastReading198';
import { arePhotos198, dropFiles198, readFiles198 } from './keptFiles198';
import type { Place162 } from './places162';
import { formatScanPrice, normalizeScanPrice } from './scanMoney';

// 216: a place is known from four sides: kept by hand, with a saved list, with a photo, or because a wine was there. They are one place, and the history is one list, whatever side it comes from.
export type PlacedWine216 = { id: string; name: string; producer: string | null; vintage: string | null; status: string; rating: string | null; consumption_place: string | null; consumption_place_type: string | null; consumption_date: string | null };
export type Spot216 = Place216 & { /** Kept as a place. If not, it is known from a list or from a wine, and it is kept the first time the person says something of it. */ kept: boolean; readings: Reading216[]; wines: PlacedWine216[]; /** The last time something happened there. */ last: number };
export type Spots216 = { spots: Spot216[]; /** All of it, the last first. */ readings: Array<Reading216 & { spot: Spot216 | null }>; /** What does not say where it was. */ loose: Reading216[] };
const moment = (day: string | null) => { const key = dayKey199(day); return key ? Date.parse(`${key}T12:00:00`) : 0; };
export const menuRow216 = (menu: SavedMenu162): Reading216 => ({ id: `menu:${menu.id}`, owner: '', at: menu.at, what: 'carta', title: '', count: menu.wines.length, place: null, menu: menu.id, from: 'foto', old: true });
export const spots216 = (places: readonly Place216[], readings: readonly Reading216[], menus: readonly SavedMenu162[], wines: readonly PlacedWine216[]): Spots216 => {
  const spots: Spot216[] = places.map(place => ({ ...place, kept: true, readings: [], wines: [], last: place.at })), byId = new Map(spots.map(spot => [spot.id, spot]));
  const at = (place: Place162, kind: Place216['kind'] = null): Spot216 | null => { if (!place.name) return null; const known = findSaid216(spots, place); if (known) { if (!known.kept && !known.address && place.address) Object.assign(known, bare216(place)); return known; }
    const said = proposedKind216(place) ?? kind, spot: Spot216 = { ...bare216(place), id: `v:${place.name}|${place.address}`, kind: said, by: said ? 'mapa' : null, at: 0, kept: false, readings: [], wines: [], last: 0 }; spots.push(spot); return spot; };
  const saved = new Map(menus.map(menu => [menu.id, menu])), seen = new Set<string>(), all: Spots216['readings'] = [];
  const put = (row: Reading216, spot: Spot216 | null) => { all.push({ ...row, spot }); if (spot) { spot.readings.push(row); spot.last = Math.max(spot.last, row.at); } };
  for (const row of readings) { const menu = row.menu ? saved.get(row.menu) : undefined; if (menu) seen.add(menu.id);
    put(menu ? { ...row, count: menu.wines.length } : row.menu ? { ...row, menu: null } : row, (row.place ? byId.get(row.place) ?? null : null) ?? (menu ? at(menu.place) : null)); }
  for (const menu of menus) if (!seen.has(menu.id)) put(menuRow216(menu), at(menu.place));
  for (const wine of wines) { const label = wine.consumption_place?.trim(); if (!label || wine.consumption_place_type === 'home') continue; const spot = at(placeOf216(label), wine.consumption_place_type === 'online' ? 'online' : null);
    if (spot) { spot.wines.push(wine); spot.last = Math.max(spot.last, moment(wine.consumption_date)); } }
  for (const spot of spots) { spot.readings.sort((a, b) => b.at - a.at); spot.wines.sort((a, b) => moment(b.consumption_date) - moment(a.consumption_date)); }
  all.sort((a, b) => b.at - a.at); spots.sort((a, b) => b.last - a.last || a.name.localeCompare(b.name, 'es'));
  return { spots, readings: all, loose: all.filter(row => !row.spot).map(({ spot: _spot, ...row }) => row) }; };

const many = (count: number, one: string, more: string) => `${count} ${count === 1 ? one : more}`;
/** «Carta de vinos», «Botella»… what it is, in two words. */
export const whatWord216 = (row: Reading216): string => row.what === 'carta' ? 'Carta de vinos' : row.what === 'estanteria' ? 'Varias botellas' : row.what === 'botella' ? 'Botella' : row.what === 'platos' ? 'Carta de platos' : 'Plato';
export const readingTitle216 = (row: Reading216): string => row.what === 'carta' || row.what === 'platos' ? row.title ? `${whatWord216(row)} de ${row.title}` : whatWord216(row) : row.title || whatWord216(row);
/** What there is on it. Nothing when its title already says it. */
export const readingDetail216 = (row: Reading216): string => row.what === 'carta' ? many(row.count, 'vino', 'vinos') : row.what === 'platos' ? many(row.count, 'plato', 'platos') : row.what === 'estanteria' ? many(row.count, 'botella', 'botellas') : row.what === 'plato' && row.count > 1 ? many(row.count, 'plato', 'platos') : '';
/** «Bar · Calle Mayor 3, Burgos». */
export const spotWhere216 = (spot: Pick<Spot216, 'kind' | 'address'> & { wines?: readonly PlacedWine216[] }): string => [kindWord216(spot.kind) || (spot.wines?.some(wine => wine.consumption_place_type === 'store') ? 'Tienda' : ''), spot.address].filter(Boolean).join(' · ');
/** «2 cartas · 1 foto de botellas · 3 vinos tuyos». */
export const spotHas216 = (spot: Spot216): string => { const of = (...what: Reading216['what'][]) => spot.readings.filter(row => what.includes(row.what)).length, lists = of('carta'), bottles = of('botella', 'estanteria'), dishes = of('platos', 'plato');
  return [lists && many(lists, 'carta', 'cartas'), bottles && many(bottles, 'foto de botellas', 'fotos de botellas'), dishes && many(dishes, 'foto de comida', 'fotos de comida'), spot.wines.length && many(spot.wines.length, 'vino tuyo', 'vinos tuyos')].filter(Boolean).join(' · '); };
/** How its prices are: what the person said, or what the kind of place leaves no doubt of. Of a dish there is nothing to ask. */
export const soldOf216 = (row: Pick<Reading216, 'sold' | 'what'>, kind: Place216['kind']): { sold: Sold216 | 'ambos' | null; said: boolean } | null => row.what === 'platos' || row.what === 'plato' ? null : row.sold ? { sold: row.sold, said: true } : { sold: soldBy216(kind), said: false };

/** Once for each account: the wines it had scanned and the list it was reading last, which would have been erased in a day, are the beginning of the history. */
let importing: Promise<void> = Promise.resolve();
/** Tried once each time the app opens: with no room left to write that it is done, every note would start it again, and again. */
const tried = new Set<string>();
export const importOld216 = (owner: string | null): Promise<void> => importing = importing.then(async () => { if (typeof indexedDB === 'undefined' || tried.has(owner ?? '') || since216(owner) !== null) return; tried.add(owner ?? '');
  const last = keptMenu203(owner), now = Date.now();
  // What was read without an account, or before Inicio was opened, has noted itself already.
  const first = Math.min(Infinity, ...(await listReadings216(owner) ?? []).filter(row => !row.old).map(row => row.at)) - 2 * 60_000;
  const done = !last || Boolean(await readingAt216(owner, last.at)) || await keepReading216(owner, { id: `c${last.at.toString(36)}`, what: 'carta', title: last.from210?.name ?? '', count: last.data.length, from: last.from210 ? 'enlace' : 'foto', last: last.at, menu: last.half?.saved ?? null, old: true, lines: last.data }, last.at);
  for (const wine of getScannedWines139(owner)) if (wine.at < first) await keepReading216(owner, { id: `b${wine.at.toString(36)}`, what: 'botella', title: wine.name, count: 1, old: true, lines: [{ nombre: wine.name, productor: wine.winery, anada: wine.vintage }] }, wine.at);
  if (done) markSince216(owner, now); }).catch(() => undefined);

/** Says where a reading was. A wine list goes with its restaurant to the saved ones, as from the list itself; if there is no room there, it is still in the history with its place. */
export const placeReading216 = async (owner: string | null, row: Reading216, lines: readonly Record<string, unknown>[], place: Place216): Promise<boolean> => { const at = bare216(place), menu = row.menu ? listSavedMenus162(owner).find(it => it.id === row.menu) : undefined;
  if (row.id.startsWith('menu:')) return Boolean(menu && saveMenu162(owner, at, menu.wines, menu.at, menu.id));
  const saved = row.what !== 'carta' ? null : menu ? saveMenu162(owner, at, menu.wines, menu.at, menu.id) : lines.length ? saveMenu162(owner, at, lines, row.at) : null;
  // «Escanear» offers to go back to it for a day: it is a saved list now, and what was corrected there was not seen here. Left half-read it stays, knowing which one it is.
  const day = saved && !menu ? keptMenu203(owner) : null;
  if (day && (row.last ?? row.at) === day.at) { const half = day.half ?? (await readFiles198<File[]>('menu-unread', owner, arePhotos198) ? { left: 0, rows: day.data.map(() => -1), touched: [] } : null); // a photo of it that could not be read is only reached from there
    if (half) keepReading198('wine-menu', owner, day.data, day.at, { ...half, saved: saved!.id }, day.at, day.from210); else dropReading198('wine-menu', owner); }
  return changeReading216(owner, row.id, { place: place.id, ...(saved ? { menu: saved.id } : {}) }); };
/** Takes a reading away for good: its photo, what was read and, if it is a saved list, the list. */
export const forgetReading216 = async (owner: string | null, row: Reading216): Promise<boolean> => { const virtual = row.id.startsWith('menu:'), wine = row.what === 'botella' && !virtual ? (await readReading216(owner, row.id))?.body?.lines[0] : undefined;
  if (!virtual && !await removeReading216(owner, row.id)) return false; if (row.menu) removeSavedMenu162(owner, row.menu);
  // The list that «Escanear» offers to go back to for a day is this one: it would come back to the history on being opened.
  const last = row.what === 'carta' ? keptMenu203(owner) : null; if (last && (row.last === last.at || row.at === last.at || (row.menu && last.half?.saved === row.menu))) { dropReading198('wine-menu', owner); await Promise.all([dropFiles198('menu-half', owner), dropFiles198('menu-unread', owner)]); }
  if (wine) forgetScannedWine178(owner, { name: String(wine.nombre ?? ''), winery: (wine.productor as string | null | undefined) ?? null, vintage: (wine.anada as string | number | null | undefined) ?? null });
  if (virtual && typeof window !== 'undefined') window.dispatchEvent(new Event(READINGS_EVENT216)); return true; };
/** «No sé dónde era»: it goes back to having no place. A saved list needs one, so it stops being one: what was read, with what was corrected, stays in the history. */
export const unplaceReading216 = async (owner: string | null, row: Reading216): Promise<boolean> => { const menu = row.menu ? listSavedMenus162(owner).find(it => it.id === row.menu) : undefined;
  if (menu && !await keepReading216(owner, { id: row.id, what: row.what, title: row.title, count: menu.wines.length, from: row.from, lines: menu.wines })) return false;
  // «Escanear» may still have it as it was before it was corrected in the saved one.
  const day = menu ? keptMenu203(owner) : null; if (menu && day && (day.half?.saved === menu.id || row.last === day.at)) {
    const { saved: _saved, ...half } = day.half ?? { left: 0, rows: [], touched: [] }; keepReading198('wine-menu', owner, menu.wines, day.at, !day.half ? undefined : menu.wines.length === day.data.length ? half : { ...half, rows: menu.wines.map(() => -1), touched: [] }, day.at, day.from210); }
  if (!await changeReading216(owner, row.id, { place: null, menu: null })) return false; if (menu) { removeSavedMenu162(owner, menu.id); if (typeof window !== 'undefined') window.dispatchEvent(new Event(READINGS_EVENT216)); } return true; };
/** A place known only from a list or from a wine is kept the first time something is said of it. */
export const keptSpot216 = (owner: string | null, spot: Spot216): Place216 | null => spot.kept ? spot : keepPlace216(owner, spot, spot.by === 'persona' ? spot.kind : undefined);
/** Corrects its name, its address or its kind. Its saved lists are called as it is called now. */
export const changeSpot216 = (owner: string | null, spot: Spot216, change: Partial<Pick<Place216, 'name' | 'address' | 'lat' | 'lng' | 'kind' | 'by'>>): Place216 | null => { const kept = keptSpot216(owner, spot), now = kept && changePlace216(owner, kept.id, change); if (!now) return null;
  if (change.name !== undefined) { const ids = new Set(spot.readings.map(row => row.menu)); for (const menu of listSavedMenus162(owner)) if (ids.has(menu.id)) saveMenu162(owner, bare216(now), menu.wines, menu.at, menu.id); } return now; };
/** «copa 4,50 € · 24,00 €»: what a line says of its price. */
export const linePrice216 = (line: Record<string, unknown>): string => { const code = typeof line.moneda === 'string' ? line.moneda : null, by = (line.precios && typeof line.precios === 'object' ? line.precios : {}) as Record<string, unknown>;
  const money = (value: unknown) => { const amount = normalizeScanPrice(value); return !amount ? '' : code ? formatScanPrice(amount, code) ?? '' : amount.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }, glass = money(by.copa), bottle = money(by.botella), away = money(by.llevar);
  return [glass && `copa ${glass}`, bottle && (glass || away ? `botella ${bottle}` : bottle), away && `para llevar ${away}`].filter(Boolean).join(' · ') || money(line.precio); };
