import type { SourcedRestaurantRow91 } from './restaurantSession91';

// 198 (119): «¿Qué va con mi plato?» only understood the menus of a restaurant. At home there was nowhere to write the dish
// and the bottles of «Mis vinos» could not be chosen from. The server already takes what the person writes by hand.
export type HomeWine198 = { id: string; name: string; producer: string | null; vintage: number | null; region: string | null; country: string | null;
  grape_varieties: string[] | null; quantity: number | null; place_details?: unknown };
/** One question to the server takes 120 wines; the ones added last go first. */
export const HOME_LIMIT198 = 120;
const plain = (value: string | null | undefined) => (value ?? '').replace(/\s+/g, ' ').trim();
const same = (wine: HomeWine198) => [wine.name, wine.producer, wine.vintage].map(value => plain(String(value ?? '')).toLowerCase()).join('|');
/** The wines at home, as lines to choose from. `off`: the ones the person took off this list («este, hoy no»). */
export const homeRows198 = (wines: readonly HomeWine198[], off: readonly SourcedRestaurantRow91[] = []): SourcedRestaurantRow91[] => {
  const away = new Set(off.flatMap(row => row.home198 ? [row.home198.id] : [])), rows = new Map<string, SourcedRestaurantRow91>();
  for (const wine of wines) { const name = plain(wine.name).slice(0, 300); if (!name) continue;
    const key = same(wine), before = rows.get(key), quantity = Math.max(1, wine.quantity ?? 1);
    if (before) { before.home198!.quantity += quantity; if (away.has(wine.id)) away.add(before.home198!.id); continue; }
    const kind = (wine.place_details as { wine_type?: unknown } | null)?.wine_type, producer = plain(wine.producer).slice(0, 300), vintage = /^(19|20)\d{2}$/.test(String(wine.vintage ?? '')) ? String(wine.vintage) : undefined;
    const description = [typeof kind === 'string' ? plain(kind) : '', plain(wine.region), plain(wine.country), (wine.grape_varieties ?? []).slice(0, 6).map(plain).filter(Boolean).join(', ')].filter(Boolean).join(' · ').slice(0, 900);
    rows.set(key, { id: `home-${wine.id}`, kind: 'wine', name, sourceText: [name, producer, vintage, description].filter(Boolean).join(' · ').slice(0, 2400), ...(producer ? { producer } : {}), ...(vintage ? { vintage } : {}),
      ...(description ? { description } : {}), pageIds: [], reviewed: true, manual: true, availability: 'unknown', home198: { id: wine.id, quantity } }); }
  return [...rows.values()].filter(row => !away.has(row.home198!.id)).slice(0, HOME_LIMIT198); };
/** The dish as the person writes it. */
export const dishRow198 = (dish: string, id: string): SourcedRestaurantRow91 | null => { const name = plain(dish).slice(0, 200);
  return name ? { id: `manual-${id}`, kind: 'food', name, sourceText: name, pageIds: [], reviewed: true, manual: true, availability: 'unknown' } : null; };
/** A bottle opened, given away or bought since: the kept lines follow what there is now, and a wine that is gone leaves with its pairs. */
export const homeNow198 = <S extends { rows: SourcedRestaurantRow91[]; pairs: Array<{ wineId: string }> }>(state: S, wines: readonly HomeWine198[]): S => {
  if (!state.rows.some(row => row.home198)) return state;
  const now = new Map(homeRows198(wines).map(row => [row.id, row])); let changed = false;
  const rows = state.rows.flatMap(row => { if (!row.home198) return [row]; const fresh = now.get(row.id); if (!fresh) { changed = true; return []; }
    if (fresh.home198!.quantity === row.home198.quantity) return [row]; changed = true; return [{ ...row, home198: fresh.home198 }]; });
  return changed ? { ...state, rows, pairs: state.pairs.filter(pair => rows.some(row => row.id === pair.wineId)) } : state; };
/** What the server adds to any line written by hand is about a restaurant's list; said of one's own bottle it means nothing. */
export const homeMissing198 = (missing: readonly string[]) => missing.filter(text => !/lo has añadido tú; no sale de la carta/i.test(text));
export const bottlesAtHome198 = (quantity: number) => quantity > 1 ? `De tu bodega · tienes ${quantity} botellas` : 'De tu bodega';
