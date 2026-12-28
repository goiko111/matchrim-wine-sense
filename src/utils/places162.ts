import { Capacitor, registerPlugin } from '@capacitor/core';

// 162: place search for «¿Dónde lo tomaste?». On the iPhone it asks Apple's maps through the app's own plugin (free,
// no key, no location permission). Where the plugin is missing (the web, an older build) it answers nothing and the
// person keeps what they typed: the screen never depends on it.
export type Place162 = { name: string; address: string; lat: number | null; lng: number | null };
type Transport = { search(input: { query: string }): Promise<{ places?: unknown }> };
const native = registerPlugin<Transport>('MatchrimPlaces');
const text = (value: unknown, max: number) => typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, max) : '';
const coordinate = (value: unknown, limit: number) => typeof value === 'number' && Number.isFinite(value) && Math.abs(value) <= limit ? value : null;
export const parsePlaces162 = (value: unknown): Place162[] => (Array.isArray(value) ? value : []).slice(0, 8).flatMap(item => {
  const raw = item && typeof item === 'object' ? item as Record<string, unknown> : {}, name = text(raw.name, 120);
  return name ? [{ name, address: text(raw.address, 160), lat: coordinate(raw.lat, 90), lng: coordinate(raw.lng, 180) }] : [];
});
// 204: Apple answers something even when it knows nothing: «Bar Nestor San Sebastian» gave an airport in China, and «Asador de prueba» four
// asadores in Mexico. What shares no word with what was typed, other than the kind of place («bar», «asador», «tienda», «pizzería»), is not shown; the name typed is kept as it is.
const COMMON204 = new Set('bar bares restaurante restaurantes restaurant rest ristorante asador casa taberna tasca meson bodega bodegon bodeguita vinoteca cafe cafeteria hotel sidreria marisqueria tienda tiendas supermercado supermercados super hiper hipermercado mercado enoteca trattoria chiringuito gasolinera estacion pub club shop store wine vino vinos queso quesos iberico ibericos jamon jamones gourmet pizzeria cerveceria arroceria cocteleria pasteleria panaderia heladeria hamburgueseria pulperia taqueria croqueteria jamoneria charcuteria carniceria licoreria vermuteria chocolateria creperia churreria parrilla grill bistro brasserie gastrobar bodegas tabernas mesones asadores parrillas cafes hoteles queseria braseria taperia fruteria vineria bocateria abaceria freiduria tapas gastroteca bistrot sala el la los las un una lo de del en y e al the da do di le les il san santa santo'.split(' '));
// Of a name made only of them («La Estación», «La Pulpería»), these say nothing: the others have to be in the place's name.
const LIGHT204 = new Set('bar bares restaurante restaurantes restaurant rest ristorante el la los las un una lo de del en y e al the da do di le les il'.split(' '));
const plain204 = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9ñ]+/g, ' ').trim();
const apart204 = (one: string, other: string): number => { let row = Array.from({ length: other.length + 1 }, (_, index) => index);
  for (let i = 1; i <= one.length; i += 1) { const next = [i]; for (let j = 1; j <= other.length; j += 1) next.push(Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (one[i - 1] === other[j - 1] ? 0 : 1))); row = next; } return row[other.length]; };
const alike204 = (typed: string, text: string): boolean => text.split(' ').some(word => word.startsWith(typed) || (word.length >= 4 && typed.startsWith(word)) || (typed.length >= 5 && word.length >= 4 && apart204(typed, word) <= (typed.length >= 7 ? 2 : 1))) || (typed.length >= 4 && text.replace(/ /g, '').includes(typed));
/** Whether a place can be the one typed: its name has the first word that says something, or two of them, or what was typed is a town and it is there. */
export const canBe204 = (query: string, place: Pick<Place162, 'name' | 'address'>): boolean => { const all = plain204(query).split(' ').filter(Boolean), own = all.filter(word => !COMMON204.has(word)), words = own;
  const name = plain204(place.name), whole = `${name} ${plain204(place.address)}`, inName = words.filter(word => alike204(word, name));
  if (!own.length) { const said = all.filter(word => !LIGHT204.has(word)); return !all.length || !name || (said.length ? said : all).every(word => alike204(word, name)); }
  return !name || inName[0] === words[0] || inName.length >= 2 || words.every(word => alike204(word, whole)); };
export const searchPlaces162 = async (query: string): Promise<Place162[]> => {
  const asked = query.trim(); if (asked.length < 3 || asked.length > 80) return [];
  // QA hook of the simulator harness: a fixed answer instead of Apple's maps.
  const qa = (globalThis as { __matchrimPlacesQa162?: (query: string) => unknown }).__matchrimPlacesQa162;
  if (qa) return parsePlaces162(qa(asked)).filter(place => canBe204(asked, place));
  if (!Capacitor.isNativePlatform()) return [];
  try { return parsePlaces162((await native.search({ query: asked })).places).filter(place => canBe204(asked, place)); } catch { return []; }
};
/** What is kept with the wine: the name and, when a place was picked, where it is. */
export const placeLabel162 = (place: Place162) => place.address ? `${place.name} · ${place.address}` : place.name;
/** Opens the place in the phone's maps. */
export const placeMapUrl162 = (place: Place162) => typeof place.lat === 'number' && typeof place.lng === 'number'
  ? `https://maps.apple.com/?q=${encodeURIComponent(place.name)}&ll=${place.lat.toFixed(5)},${place.lng.toFixed(5)}`
  : `https://maps.apple.com/?q=${encodeURIComponent(placeLabel162(place))}`;
/** 163: the same place in Google Maps (its public search link: no key, no cost; opens the app when installed). */
export const googleMapUrl163 = (place: Place162) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(placeLabel162(place))}`;
