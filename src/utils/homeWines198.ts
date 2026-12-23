import type { RestaurantPair91, RestaurantRow91 } from '../../supabase/functions/_shared/matchrim-restaurant91';
import { dropReading198, keepReading198, readReading198 } from './lastReading198';

// 198 (119): «¿Qué va con mi plato?» only understood the menus of a restaurant. At home, with the bottles in front, there was
// nowhere to write «cordero asado». The server already takes dishes and wines written by hand. It is a place of its own:
// the bottles at home never mix with a restaurant's list, nor a dish of another day with today's.
export type HomeWine198 = { id: string; name: string; producer: string | null; vintage: number | null; region: string | null; country: string | null;
  grape_varieties: string[] | null; quantity: number | null; rating?: string | null; image_url?: string | null; place_details?: unknown; sensory_attributes?: unknown };
/** A wine at home: several entries of the same wine are one, with their bottles added up. */
export type HomeRow198 = { key: string; wine: HomeWine198; quantity: number; row: RestaurantRow91 };
export type DinnerPair198 = Pick<RestaurantPair91, 'band' | 'positives' | 'frictions' | 'missing'> & { dish: string; wine: string };
export type Dinner198 = { dishes: string[]; asked: { dishes: string[]; wines: string[] } | null; pairs: DinnerPair198[] };
/** Three rounds of the server. Beyond, the newest ones, and the screen says so. */
export const HOME_LIMIT198 = 360;
export const NO_DINNER198: Dinner198 = { dishes: [], asked: null, pairs: [] };
const plain = (value: string | null | undefined) => (value ?? '').replace(/\s+/g, ' ').trim();
export const homeKey198 = (wine: Pick<HomeWine198, 'name' | 'producer' | 'vintage'>) => [wine.name, wine.producer, wine.vintage].map(value => plain(String(value ?? '')).toLowerCase()).join('|');
export const homeRows198 = (wines: readonly HomeWine198[]): HomeRow198[] => { const rows = new Map<string, HomeRow198>();
  for (const wine of wines) { const name = plain(wine.name).slice(0, 300); if (!name || wine.quantity === 0) continue;
    const key = homeKey198(wine), before = rows.get(key), quantity = Math.max(1, wine.quantity ?? 1);
    if (before) { before.quantity += quantity; if (!before.wine.rating && wine.rating) before.wine = { ...before.wine, rating: wine.rating }; continue; }
    const kind = (wine.place_details as { wine_type?: unknown } | null | undefined)?.wine_type, producer = plain(wine.producer).slice(0, 300), vintage = /^(19|20)\d{2}$/.test(String(wine.vintage ?? '')) ? String(wine.vintage) : undefined;
    const description = [typeof kind === 'string' ? plain(kind) : '', plain(wine.region), plain(wine.country), (wine.grape_varieties ?? []).slice(0, 6).map(plain).filter(Boolean).join(', ')].filter(Boolean).join(' · ').slice(0, 900);
    rows.set(key, { key, wine, quantity, row: { id: `home-${wine.id}`, kind: 'wine', name, sourceText: [name, producer, vintage, description].filter(Boolean).join(' · ').slice(0, 2400), ...(producer ? { producer } : {}), ...(vintage ? { vintage } : {}),
      // «available»: it is at home. Otherwise a «La Consulta» would be left out, as if the list said «consultar».
      ...(description ? { description } : {}), manual: true, availability: 'available' } }); }
  return [...rows.values()]; };
export const addDish198 = (dishes: readonly string[], typed: string): string[] => { const dish = plain(typed).slice(0, 200);
  return !dish || dishes.some(item => item.toLowerCase() === dish.toLowerCase()) ? [...dishes] : [...dishes, dish].slice(-6); };
export const dishRows198 = (dishes: readonly string[]): RestaurantRow91[] => dishes.map((name, index) => ({ id: `dish-${index}`, kind: 'food', name, sourceText: name, manual: true, availability: 'available' }));
/** What the server says of a line written by hand («no sale de la carta», «confírmalo al pedir») means nothing at home. */
export const homeMissing198 = (missing: readonly string[]) => missing.filter(text => !/\bcarta\b|restaurante|al pedir|\bprecio\b|has añadido tú/i.test(text));
export const dinnerFrom198 = (dishes: readonly string[], rows: readonly HomeRow198[], pairs: readonly RestaurantPair91[]): Dinner198 => { const foods = dishRows198(dishes);
  return { dishes: [...dishes], asked: { dishes: [...dishes], wines: rows.map(row => row.key) }, pairs: pairs.flatMap(pair => { const dish = foods.find(row => row.id === pair.foodId)?.name, wine = rows.find(row => row.row.id === pair.wineId)?.key;
    return dish && wine ? [{ dish, wine, band: pair.band, positives: pair.positives, frictions: pair.frictions, missing: homeMissing198(pair.missing) }] : []; }) }; };
/** The answer as it stands now: without the dishes taken off and without the bottles that are gone. */
export const dinnerNow198 = (dinner: Dinner198, rows: readonly HomeRow198[]) => (dinner.asked?.dishes ?? []).filter(dish => dinner.dishes.includes(dish)).map(dish => { const pairs = dinner.pairs.filter(pair => pair.dish === dish);
  const wines = pairs.flatMap(pair => { const home = rows.find(row => row.key === pair.wine); return home ? [{ ...pair, home }] : []; }); return { dish, wines, gone: pairs.length > 0 && !wines.length }; });
/** Something the answer does not count with: a dish written since, or bottles bought, opened or corrected since. */
export const dinnerChanged198 = (dinner: Dinner198, rows: readonly HomeRow198[]): 'dishes' | 'wines' | null => { const asked = dinner.asked; if (!asked) return null;
  if (dinner.dishes.some(dish => !asked.dishes.includes(dish))) return 'dishes';
  return rows.length !== asked.wines.length || rows.some(row => !asked.wines.includes(row.key)) ? 'wines' : null; };
const texts = (value: unknown) => Array.isArray(value) && value.every(item => typeof item === 'string');
const valid = (data: unknown) => { const dinner = data as Dinner198 | null; return Boolean(dinner) && texts(dinner!.dishes) && (dinner!.asked === null || (texts(dinner!.asked?.dishes) && texts(dinner!.asked?.wines))) && Array.isArray(dinner!.pairs)
  && dinner!.pairs.every(pair => typeof pair?.dish === 'string' && typeof pair.wine === 'string' && ['strong', 'possible', 'uncertain'].includes(pair.band) && texts(pair.positives) && texts(pair.frictions) && texts(pair.missing)); };
const HOURS = 8;
/** Kept on this phone for the meal, not for the next one. */
export const readDinner198 = (owner: string | null, now = Date.now()): Dinner198 => { const kept = readReading198<Dinner198>('home-dinner', owner, valid, now); return kept && now - kept.at < HOURS * 3_600_000 ? kept.data : NO_DINNER198; };
export const keepDinner198 = (owner: string | null, dinner: Dinner198) => { if (dinner.dishes.length) keepReading198('home-dinner', owner, dinner); else dropReading198('home-dinner', owner); };

export type Place198 = 'home' | 'restaurant';
const PLACE = 'matchrim.dinner_place198';
export const readPlace198 = (): Place198 => { try { return globalThis.localStorage?.getItem(PLACE) === 'home' ? 'home' : 'restaurant'; } catch { return 'restaurant'; } };
/** A door says its side; «last» is the one used last; without a word, the restaurant. */
export const askedPlace198 = (state: unknown): Place198 => { const asked = (state as { place198?: unknown } | null)?.place198; return asked === 'home' || asked === 'last' && readPlace198() === 'home' ? 'home' : 'restaurant'; };
export const keepPlace198 = (place: Place198) => { try { globalThis.localStorage?.setItem(PLACE, place); } catch { /* it is asked again next time */ } };
