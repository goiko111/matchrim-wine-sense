import { Capacitor, registerPlugin } from '@capacitor/core';
import { canBe204 } from '@/utils/placeNames204';

// 162: place search for «¿Dónde lo tomaste?». On the iPhone it asks Apple's maps through the app's own plugin (free,
// no key, no location permission). Where the plugin is missing (the web, an older build) it answers nothing and the
// person keeps what they typed: the screen never depends on it.
export type Place162 = { name: string; address: string; lat: number | null; lng: number | null };
/** 216: as the map gives it: with what kind of place it is for Apple and, if it was asked what there is around, how far. Neither is kept: only what the person says it is (places216). */
export type Found216 = Place162 & { category?: string; metres?: number };
type Transport = { search(input: { query: string }): Promise<{ places?: unknown }>; locationState(): Promise<{ status?: unknown }>; nearby(input: { prompt: boolean }): Promise<{ status?: unknown; places?: unknown }>; openSettings(): Promise<unknown> };
export const native216 = registerPlugin<Transport>('MatchrimPlaces');
const native = native216;
const text = (value: unknown, max: number) => typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, max) : '';
const coordinate = (value: unknown, limit: number) => typeof value === 'number' && Number.isFinite(value) && Math.abs(value) <= limit ? value : null;
export const parsePlaces162 = (value: unknown, most = 8): Found216[] => (Array.isArray(value) ? value : []).slice(0, most).flatMap(item => {
  const raw = item && typeof item === 'object' ? item as Record<string, unknown> : {}, name = text(raw.name, 120);
  return name ? [{ name, address: text(raw.address, 160), lat: coordinate(raw.lat, 90), lng: coordinate(raw.lng, 180), ...(text(raw.category, 40) ? { category: text(raw.category, 40) } : {}), ...(typeof raw.metres === 'number' && raw.metres >= 0 ? { metres: Math.round(raw.metres) } : {}) }] : [];
});
export { canBe204 };
export const searchPlaces162 = async (query: string): Promise<Found216[]> => {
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
