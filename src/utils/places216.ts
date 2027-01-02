import { placeLabel162, type Place162 } from './places162';
import { samePlace212 } from './wineScene212';

// 216 (owner, 1 January 2027, after photographing the board of a bar: «me interesa que se puedan guardar los lugares aunque no haya probado
// ni un vino»). A place only existed stuck to a wine or to a saved list. Now it is something of its own: its name, where it is and what kind of place
// it is, kept ON THIS PHONE for that account. Nothing of this goes to a server.
export type Kind216 = 'restaurante' | 'bar' | 'cafeteria' | 'wine-bar' | 'vinoteca' | 'tienda' | 'supermercado' | 'hotel' | 'bodega' | 'online' | 'otro';
export const KINDS216: ReadonlyArray<readonly [Kind216, string]> = [['restaurante', 'Restaurante'], ['bar', 'Bar'], ['cafeteria', 'Cafetería'], ['wine-bar', 'Wine bar'], ['vinoteca', 'Vinoteca'],
  ['tienda', 'Tienda especializada'], ['supermercado', 'Supermercado'], ['hotel', 'Hotel'], ['bodega', 'Bodega'], ['online', 'Tienda online'], ['otro', 'Otro']];
const KNOWN = new Map<string, string>(KINDS216);
export const kindWord216 = (kind: Kind216 | null | undefined): string => KNOWN.get(kind ?? '') ?? '';
export const isKind216 = (value: unknown): value is Kind216 => typeof value === 'string' && KNOWN.has(value);
/** `by`: who says what kind of place it is. What the map proposes is only a proposal until the person touches it. */
export type Place216 = Place162 & { id: string; kind: Kind216 | null; by: 'persona' | 'mapa' | null; at: number; /** How it was called before the person corrected it: their wines and their lists go on saying it that way. */ also?: string[] };

/** What the map calls it, when it says something that leaves no doubt. Apple has no «vinoteca», no «wine bar» and no «bar de tapas»: «store» is any shop and «nightlife» any place open at night. */
export const kindOfMap216 = (category: string | null | undefined): Kind216 | null => { const word = (category ?? '').replace(/^MKPOICategory/, '').toLowerCase();
  return word === 'restaurant' ? 'restaurante' : word === 'cafe' || word === 'bakery' ? 'cafeteria' : word === 'foodmarket' ? 'supermercado' : word === 'hotel' ? 'hotel' : word === 'winery' ? 'bodega' : word === 'nightlife' || word === 'brewery' ? 'bar' : null; };
const plain = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
/** Its own name says it before the map does: «Bar Goya» is a restaurant for Apple. */
export const kindOfName216 = (name: string): Kind216 | null => { const text = ` ${plain(name).replace(/[^a-z0-9ñ]+/g, ' ').trim()} `;
  return /(?:^| )(?:wine ?bar|bar de vinos)(?= )/.test(text) ? 'wine-bar' : /(?:^| )(?:vinoteca|enoteca|vinacoteca)(?= )/.test(text) ? 'vinoteca'
    : /^ (?:cafe|cafeteria)(?= )/.test(text) ? 'cafeteria' : /^ (?:bar|taberna|tasca|cerveceria|gastrobar|sidreria)(?= )/.test(text) ? 'bar' : /^ (?:restaurante|asador|meson|marisqueria)(?= )/.test(text) ? 'restaurante'
    : /^ (?:hotel|parador)(?= )/.test(text) ? 'hotel'
    : /(?:^| )(?:mercadona|carrefour|eroski|alcampo|lidl|aldi|consum|ahorramas|hipercor|supercor|supermercados?|hipermercado|gadis|froiz|bonpreu|caprabo)(?= )/.test(text) ? 'supermercado' : /^ bodegas?(?= )/.test(text) ? 'bodega' : null; };
/** «Bodega» is also what many bars are called: there, the map goes first. */
export const proposedKind216 = (place: Pick<Place162, 'name'> & { category?: string | null }): Kind216 | null => { const name = kindOfName216(place.name), map = kindOfMap216(place.category); return name === 'bodega' ? map ?? name : name ?? map; };

// What is for drinking there and what is for taking away are two different prices of the same wine: 24 € in a bar and 9 € in the shop next door. It belongs to each
// reading, not to the place: a vinoteca has a board of glasses and a shelf of bottles.
export type Sold216 = 'aqui' | 'llevar';
export const SOLD216: ReadonlyArray<readonly [Sold216, string]> = [['aqui', 'Para tomar allí'], ['llevar', 'Para llevar']];
/** Only where there is no doubt. In a vinoteca, a wine bar, a specialised shop, a hotel or a winery both exist: the person is asked. */
export const soldBy216 = (kind: Kind216 | null | undefined): Sold216 | null => kind === 'restaurante' || kind === 'bar' || kind === 'cafeteria' ? 'aqui' : kind === 'supermercado' || kind === 'online' ? 'llevar' : null;

const KEY = (owner: string | null) => `matchrim.places216.${owner ?? 'anon'}`, MAX = 300;
export const PLACES_EVENT216 = 'matchrim:places216';
type Kept = { since?: number; places: Place216[] };
const number = (value: unknown, limit: number) => typeof value === 'number' && Number.isFinite(value) && Math.abs(value) <= limit ? value : null;
const clean = (value: unknown): Place216 | null => { const it = value as Partial<Place216> | null;
  return it && typeof it === 'object' && typeof it.id === 'string' && typeof it.name === 'string' && it.name.trim() ? { id: it.id, name: it.name, address: typeof it.address === 'string' ? it.address : '', lat: number(it.lat, 90), lng: number(it.lng, 180),
    kind: isKind216(it.kind) ? it.kind : null, by: it.by === 'persona' || it.by === 'mapa' ? it.by : null, at: typeof it.at === 'number' ? it.at : 0,
    ...(Array.isArray(it.also) && it.also.length ? { also: it.also.filter((label): label is string => typeof label === 'string').slice(-6) } : {}) } : null; };
const read = (owner: string | null): Kept => { try { const kept = JSON.parse(globalThis.localStorage?.getItem(KEY(owner)) || 'null') as Partial<Kept> | null;
  return { since: typeof kept?.since === 'number' ? kept.since : undefined, places: (Array.isArray(kept?.places) ? kept.places : []).map(clean).filter((it): it is Place216 => it !== null).slice(0, MAX) }; } catch { return { places: [] }; } };
const write = (owner: string | null, kept: Kept): boolean => { try { globalThis.localStorage?.setItem(KEY(owner), JSON.stringify(kept)); if (typeof window !== 'undefined') window.dispatchEvent(new Event(PLACES_EVENT216)); return true; } catch { return false; } };
export const listPlaces216 = (owner: string | null): Place216[] => read(owner).places;
/** Since when this phone keeps what is uploaded for this account; null until then. */
export const since216 = (owner: string | null): number | null => read(owner).since ?? null;
export const markSince216 = (owner: string | null, at = Date.now()) => { const kept = read(owner); if (kept.since === undefined) write(owner, { ...kept, since: at }); };

const METRES = 111_320;
/** Less than eighty metres away; null if one of them does not say where it is. */
const near = (one: Place162, two: Place162): boolean | null => { if (one.lat === null || one.lng === null || two.lat === null || two.lng === null) return null;
  return Math.hypot((one.lat - two.lat) * METRES, (one.lng - two.lng) * METRES * Math.cos(one.lat * Math.PI / 180)) < 80; };
/** Two ways of writing the same place. With both on the map, the map decides: two branches of one chain are two places. */
export const samePlace216 = (one: Place162, two: Place162): boolean => samePlace212(one.name, two.name) && (near(one, two) ?? samePlace212(placeLabel162(one), placeLabel162(two)));
/** The one it is among those already kept. A name typed without its address is one of them only if there is just one it can be. */
export const findPlace216 = <T extends Place162 & { also?: string[] }>(places: readonly T[], place: Place162): T | null => { const wasCalled = (other: T) => Boolean(other.also?.some(label => samePlace216(placeOf216(label), place)));
  // Called something else since, and still on the very same spot of the map: it is that one. Somewhere else, it was the wrong one that was corrected, and this is another place.
  const same = places.filter(other => samePlace216(other, place) || (place.lat !== null && other.lat === place.lat && other.lng === place.lng && wasCalled(other)));
  return same.length === 1 ? same[0] : same.find(other => other.name === place.name && other.address === place.address) ?? (place.address || place.lat !== null ? same[0] ?? null : null); };
/** The one a wine or an old list speaks of: they go on saying what the place was called before it was corrected. Only for them: whoever keeps a place with that name keeps another one. */
export const findSaid216 = <T extends Place162 & { also?: string[] }>(places: readonly T[], place: Place162): T | null => findPlace216(places, place) ?? (place.lat !== null ? null : (said => said.length === 1 ? said[0] : null)(places.filter(other => other.also?.some(label => samePlace216(placeOf216(label), place)))));
const newId = (now: number) => `s${now.toString(36)}${Math.random().toString(36).slice(2, 7)}`;
/** «Bar Goya · Calle Mayor 3, Burgos», as a wine says where it was. */
export const placeOf216 = (label: string): Place162 => { const [name, ...rest] = label.split(' · '); return { name: name.replace(/\s+/g, ' ').trim().slice(0, 120), address: rest.join(' · ').trim().slice(0, 160), lat: null, lng: null }; };
/** Keeps a place, or finds the one it already is and completes it. What the person said of it is never changed by what the map says. Null: there is no room, or it has no name. */
export const keepPlace216 = (owner: string | null, place: Place162 & { category?: string | null }, said?: Kind216 | null, now = Date.now()): Place216 | null => {
  const name = place.name.replace(/\s+/g, ' ').trim().slice(0, 120); if (!name) return null;
  const kept = read(owner), fresh: Place162 = { name, address: place.address.trim().slice(0, 160), lat: place.lat, lng: place.lng }, before = findPlace216(kept.places, fresh), proposed = proposedKind216({ name, category: place.category });
  const kind = said !== undefined ? said : before?.kind ?? proposed, by: Place216['by'] = said !== undefined ? said ? 'persona' : null : before?.kind ? before.by : proposed ? 'mapa' : null;
  const located = fresh.address || fresh.lat !== null, now216: Place216 = before ? { ...before, ...(located && (!before.address || before.lat === null) ? fresh : {}), kind, by } : { ...fresh, id: newId(now), kind, by, at: now };
  if (!before && kept.places.length >= MAX) return null;
  return write(owner, { ...kept, places: before ? kept.places.map(it => it === before ? now216 : it) : [now216, ...kept.places] }) ? now216 : null; };
/** Corrects one of them: another name, another address, another kind. Its readings go on being of it. */
export const changePlace216 = (owner: string | null, id: string, change: Partial<Pick<Place216, 'name' | 'address' | 'lat' | 'lng' | 'kind' | 'by'>>): Place216 | null => { const kept = read(owner), before = kept.places.find(it => it.id === id); if (!before) return null;
  const was = placeLabel162(before), moved = was !== placeLabel162({ ...before, ...change }), now = clean({ ...before, ...change, ...(moved ? { also: [...(before.also ?? []).filter(label => label !== was), was] } : {}) }); return now && write(owner, { ...kept, places: kept.places.map(it => it === before ? now : it) }) ? now : null; };
export const removePlace216 = (owner: string | null, id: string) => { const kept = read(owner); write(owner, { ...kept, places: kept.places.filter(it => it.id !== id) }); };
/** What was kept without an account follows whoever signs in, as their lists do (196). Says which place each one is now. */
export const adoptPlaces216 = (owner: string, /** What was kept until then is being erased: what has been said since is what counts. */ since?: number): Map<string, string> => { const loose = read(null), mine = read(owner), moved = new Map<string, string>(); if (!loose.places.length && loose.since === undefined) return moved;
  const places = [...mine.places]; for (const place of loose.places) { const same = findPlace216(places, place); // kept again without an account, it is as new as the last time
    if (same) { moved.set(place.id, same.id); if (place.at > same.at) places[places.indexOf(same)] = since !== undefined && same.at <= since && place.at > since ? { ...place, id: same.id } : { ...same, at: place.at }; } else if (places.length < MAX) { places.push(place); moved.set(place.id, place.id); } }
  if (!write(owner, { since: mine.since, places })) return new Map();
  try { globalThis.localStorage?.removeItem(KEY(null)); } catch { /* they stay where they were */ } return moved; };
