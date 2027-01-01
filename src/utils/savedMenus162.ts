import type { Place162 } from './places162';

// 162 (owner's video of the 159: «me gustaría guardar la carta con su restaurante y encontrarla en el mapa»). A wine
// list that was read is kept ON THIS PHONE with the restaurant the person names, so it can be opened again without
// photographing it and found on the map. Nothing goes to a server: sharing lists between phones or people needs
// development and the owner's decision. The photo is not kept, only the lines read. 196: forty lists of three hundred lines; the oldest
// one left without a word when the thirteenth was saved.
export type SavedMenu162 = { id: string; at: number; place: Place162; wines: Record<string, unknown>[] };
const KEY = (owner: string | null) => `matchrim.saved_menus.v1.${owner ?? 'anon'}`;
const MAX_MENUS = 40, MAX_WINES = 1000; // 210: 300 until the list of a restaurant came whole
export { MAX_WINES as MAX_LINES162 };
// 199: three of the five megabytes the phone gives the app; the rest is for the session and for what is being written.
const MOST_LETTERS199 = 1_500_000;
const valid = (value: unknown): value is SavedMenu162 => { const item = value as SavedMenu162;
  return Boolean(item) && typeof item === 'object' && typeof item.id === 'string' && typeof item.at === 'number'
    && Boolean(item.place) && typeof item.place.name === 'string' && item.place.name.length > 0 && Array.isArray(item.wines) && item.wines.length > 0; };
export const listSavedMenus162 = (owner: string | null): SavedMenu162[] => {
  try { const parsed = JSON.parse(globalThis.localStorage?.getItem(KEY(owner)) || '[]');
    return (Array.isArray(parsed) ? parsed : []).filter(valid).map(lines199).filter(item => item.wines.length > 0).sort((a, b) => b.at - a.at).slice(0, MAX_MENUS); }
  catch { return []; }
};
// 199: a line that is not a wine is left out, and a field that is not what it should be counts as not read.
const TEXTS = ['productor', 'region', 'pais', 'tipo', 'seccion', 'descripcion', 'razon', 'texto_fuente', 'formato', 'moneda', 'servicio'], LISTS = ['uvas', 'dudas', 'campos_inferidos'];
export const menuLines199 = (lines: readonly unknown[]): Record<string, unknown>[] => lines.filter((line): line is Record<string, unknown> => Boolean(line) && typeof line === 'object' && typeof (line as { nombre?: unknown }).nombre === 'string').map(line => {
  const wrong = [...TEXTS.filter(key => key in line && line[key] !== null && typeof line[key] !== 'string').map(key => [key, null]), ...LISTS.filter(key => key in line && line[key] !== null && !Array.isArray(line[key])).map(key => [key, []])];
  return wrong.length ? { ...line, ...Object.fromEntries(wrong) } : line; });
const lines199 = (item: SavedMenu162): SavedMenu162 => ({ ...item, wines: menuLines199(item.wines) });
const write = (owner: string | null, menus: SavedMenu162[]) => { try { globalThis.localStorage?.setItem(KEY(owner), JSON.stringify(menus.slice(0, MAX_MENUS))); return true; } catch { return false; } };
/** Lines as read, without what belonged to the photo (its position, its page) or to the screen. */
const strip = (wine: Record<string, unknown>) => { const { posicion: _p, pagina141: _g, ...rest } = wine; return rest; };
/** 216: what a person read in a restaurant in January and in June are two lists of their history: the first one left without a word when the second was saved. The earlier ones of the same address only
 *  give way when there is no room, the oldest first and no more than needed. */
const twin216 = (place: Place162) => { const name = place.name.replace(/\s+/g, ' ').trim().slice(0, 120).toLowerCase(); return (item: SavedMenu162) => Boolean(place.address) && item.place.name.toLowerCase() === name && item.place.address === place.address; };
export const saveMenu162 = (owner: string | null, place: Place162, wines: readonly Record<string, unknown>[], now = Date.now(), replaceId?: string): SavedMenu162 | null => {
  const name = place.name.replace(/\s+/g, ' ').trim().slice(0, 120);
  if (!name || !wines.length) return null;
  const menu: SavedMenu162 = { id: `m${now.toString(36)}`, at: now, place: { name, address: place.address, lat: place.lat, lng: place.lng }, wines: wines.slice(0, MAX_WINES).map(strip) };
  // The list that was open is replaced by this one.
  const before = listSavedMenus162(owner), rest = before.filter(item => item.id !== replaceId), twin = twin216(place), fits = (next: SavedMenu162[]) => next.length <= MAX_MENUS && (next.length <= before.length || JSON.stringify(next).length <= MOST_LETTERS199);
  const old = rest.filter(twin).sort((a, b) => a.at - b.at);
  for (let gone = 0; gone <= old.length; gone += 1) { const next = [menu, ...rest.filter(item => !old.slice(0, gone).includes(item))]; if (fits(next) && write(owner, next)) return menu; }
  return null;
};
/** 196: the lists kept before signing in follow the person into their account (they were left under nobody's name). */
export const adoptMenus196 = (owner: string) => { const loose = listSavedMenus162(null); if (!loose.length) return;
  const mine = listSavedMenus162(owner); if (mine.length + loose.length > MAX_MENUS) return;
  if (write(owner, [...mine, ...loose].sort((a, b) => b.at - a.at))) try { globalThis.localStorage?.removeItem(KEY(null)); } catch { /* they stay where they were */ } };
export const savedMenusFull196 = (owner: string | null, place: Place162, replaceId?: string) => { const rest = listSavedMenus162(owner).filter(item => item.id !== replaceId); return rest.length >= MAX_MENUS && !rest.some(twin216(place)); };
export const removeSavedMenu162 = (owner: string | null, id: string) => { write(owner, listSavedMenus162(owner).filter(item => item.id !== id)); };
