import { dayKey199, dayText199 } from '@/utils/day199';
import { listCurrency213, listedPrices213, noList213, ownPrice212, readMenuPrice } from '@/utils/menuWineSave';
import { canBe204 } from '@/utils/places162';
import { formatScanPrice } from '@/utils/scanMoney';

// 212: where a wine was, for how much and which day are one memory. Joining two entries took a piece of each: the price of one restaurant under the name of another, or a
// dinner in a place where it never was. They go together now, and the question says which of the two is lost.
type Row212 = { status?: string | null; price?: number | null; consumption_place?: string | null; consumption_place_type?: string | null; consumption_date?: string | null; place_details?: unknown };
/** What a list said of the price of a wine: it belongs to that list, and to its restaurant. */
export const LIST212 = ['scanned_price', 'scanned_currency', 'menu_price_snapshot'] as const;
const record = (value: unknown): Record<string, unknown> => value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {};
const fold = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim().replace(/^(?:bar )?(?:restaurante?|rte) (?=.)/, '');
const ANY = new Set(['casa', 'bar', 'cafe', 'tienda', 'vinoteca', 'bodega', 'hotel', 'taberna', 'meson', 'mercado', 'cerveceria', 'sidreria', 'asador', 'restaurante', 'el', 'la', 'los', 'las']);
const begins = (long: string, short: string) => !ANY.has(short) && long.startsWith(`${short} `) && !/^(?:de|del|y) /.test(long.slice(short.length + 1)), bare = (name: string) => name.replace(/^(?:casa|bar|cafe|taberna|meson|asador|bodega|hotel|el|la|los|las) (?=.)/, '');
/** The same place written in two ways: a list says «Narru», who picks it from the map «Narru · San Martín 22, Donostia», who types it «narru donostia». «La Viña del Ensanche» is not «La Viña». */
export const samePlace212 = (one: string, two: string): boolean => { const [[a, at], [b, bt]] = [one, two].map(text => { const [name, ...rest] = text.split(' · '); return [fold(name) || text.trim(), fold(rest.join(' '))]; });
  return (a === b || begins(a, b) || begins(b, a) || bare(a) === b || a === bare(b)) && (!at || !bt || at === bt); };
/** The price its sheet shows: the unconfirmed amount of an old list is not one. */
export const shownPrice212 = (wine: Row212): number | null => { const read = readMenuPrice(wine.place_details, wine.price, true); return (read ? read.price : wine.price) || null; };
/** The amounts that its list said: a list whose price could not be read says none. */
export const listed212 = (wine: Row212): number[] => { const details = record(wine.place_details), read = record(details.menu_price_snapshot);
  return [details.source === 'menu_scanner' ? details.scanned_price : null, read.raw_amount, ...Object.values(record(read.prices))].filter((value): value is number => typeof value === 'number' && value > 0); };
const amounts = (wine: Row212): number[] => { const price = shownPrice212(wine); return [...(price ? [price] : []), ...listed212(wine)]; };
const AWAY = new Set(['online', 'home']);
const seen = (wine: Row212) => wine.status === 'wishlist';
/** Whether they tell of two different times: another place, another day or, with one of them not saying where, another price. */
export const elsewhere212 = (one: Row212, two: Row212): boolean => { const [a, b] = [one, two].map(wine => wine.consumption_place?.trim() || null), [x, y] = [one, two].map(wine => wine.consumption_place_type || null), [day, other] = [one, two].map(wine => dayKey199(wine.consumption_date));
  if (a && b && !samePlace212(a, b)) return true;
  // Seen in a restaurant one day and drunk there another, what its list said is still of there.
  if (day && other && day !== other) return !(a && b && seen(one) !== seen(two));
  if (a && b) return false;
  if (x && y ? x !== y : (a && AWAY.has(y ?? '')) || (b && AWAY.has(x ?? ''))) return true;
  const [paid, asked] = [one, two].map(amounts); if (paid.length && asked.length) return !paid.some(value => asked.includes(value));
  if (day && other) return false; // the same day, and nothing says otherwise
  // Drunk one day, or for a price, without saying where: where it was only seen is not where it was.
  return Boolean(seen(two) && !seen(one) ? b && !a && (day || paid.length) : seen(one) && !seen(two) && a && !b && (other || asked.length)); };
const euros = (value: number) => `${value.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`;
const inEuros = (wine: Row212) => { const code = listCurrency213(wine.place_details); return code === null || code === 'EUR'; };
/** An amount as its list says it: in its currency, or alone if the list has none. */
const listMoney = (wine: Row212, amount: number) => { const code = listCurrency213(wine.place_details); return code ? formatScanPrice(amount, code) ?? String(amount) : amount.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
/** 213: two entries of the same time and two prices written: the one that is not kept. Not if the sheet goes on showing it, nor if it is of a list, which is told apart. */
export const lostPaid213 = (one: Row212, two: Row212, left: Row212): string => { const now = shownPrice212(left), listed = inEuros(left) ? listedPrices213(left.place_details).map(([, amount]) => amount) : [];
  const gone = [one, two].map(wine => ({ wine, price: shownPrice212(wine) })).find(({ wine, price }) => price !== null && price !== now && !listed.includes(price) && !(inEuros(wine) && listedPrices213(wine.place_details).some(([, amount]) => amount === price)))?.price;
  return !gone ? '' : now ? ` Se queda el precio de ${euros(now)} y se pierde el de ${euros(gone)}.` : ` Se pierde el precio de ${euros(gone)}.`; };
/** 213: of what the lists of two entries said, what the one that is left does not say: « De la carta se pierde: copa 5,00 € y botella 27,00 €.». */
export const lostPrices213 = (one: Row212, two: Row212, left: Row212, told: string): string => { const has = listedPrices213(left.place_details), code = listCurrency213(left.place_details), shown = shownPrice212(left), lines = new Map<string, string>();
  // Whole amounts: «25,00 €» is not «5,00 €». And what was paid in one place does not say what the list of another one said.
  const gone: string[] = told.slice(told.indexOf('se pierde') + 1).match(/[\d.]+,\d\d €/g) ?? [], [a, b] = [one, two].map(wine => wine.consumption_place?.trim() ?? ''), apart = Boolean(a && b && !samePlace212(a, b)) || elsewhere212(one, two);
  for (const wine of [one, two]) for (const [label, amount] of listedPrices213(wine.place_details)) { if ((listCurrency213(wine.place_details) === code || (inEuros(wine) && inEuros(left))) && has.some(([other, value]) => value === amount && (other === label || !label || !other))) continue;
    if (inEuros(wine) && ((!apart && (!label || label === 'botella') && shown === amount) || gone.includes(euros(amount)))) continue;
    const line = [label, listMoney(wine, amount)].filter(Boolean).join(' '); lines.set(line, line); }
  const all = [...lines.values()]; return !all.length ? '' : ` De la carta se pierde: ${all.length > 1 ? `${all.slice(0, -1).join(', ')} y ${all.at(-1)}` : all[0]}.`; };
/** «Mugariz», corrected to the «Mugaritz · Aldura Aldea 20» that the app itself offers for it, is the same restaurant. */
const corrected213 = (one: string, two: string) => { const [[a, at], [b, bt]] = [one, two].map(text => { const [name, ...rest] = text.split(' · '); return [name, rest.join(' ')]; });
  return !(at && bt) && (canBe204(a, { name: b, address: '' }) || canBe204(b, { name: a, address: '' })); };
/** 213: what is left of the list when the person says where, for how much and when. Taking it all away takes the list too; and the glass and the bottle that came with another entry are of
 *  the place of that list, not of a new one. In a wine saved straight from a list they stay: there the name of the place may be what was wrong. Null if nothing changes. */
export const detailsAt213 = (wine: Row212, now: Pick<Row212, 'consumption_place' | 'consumption_place_type' | 'consumption_date' | 'price'>): Record<string, unknown> | null => { const before = wine.consumption_place?.trim(), after = now.consumption_place?.trim();
  if (!after && !now.consumption_place_type && !now.consumption_date && !now.price) return noList213(wine.place_details);
  const kind = wine.consumption_place_type ?? '', moved = after ? Boolean(before) && !samePlace212(before!, after) && !corrected213(before!, after) : Boolean(before || kind) && !['restaurant', kind, ''].includes(now.consumption_place_type ?? '');
  if (record(wine.place_details).source !== 'menu_scanner' && moved) return noList213(wine.place_details);
  return ownPrice212(wine.place_details, now.price); };
/** 213: «Ikili · 31 dic 2026», without the price, for the note that says that a wine is saved twice; with the same name in another address, the whole address. */
export const whereWhen213 = (one: Row212, two: Row212): [string, string] => { const [a, b] = [one, two].map(wine => wine.consumption_place?.trim() ?? ''), short = (text: string) => text.split(' · ')[0].trim(), alike = short(a) === short(b) && a !== b && !samePlace212(a, b);
  return [one, two].map((wine, index) => [(alike ? [a, b][index] : short([a, b][index])) || KIND[wine.consumption_place_type ?? ''], dayText199(wine.consumption_date, { day: 'numeric', month: 'short', year: 'numeric' })].filter(Boolean).join(' · ')) as [string, string]; };
const KIND: Record<string, string> = { restaurant: 'un restaurante', store: 'una tienda', online: 'Internet', home: 'en casa', other: 'otro sitio' };
/** «Ikili · 27,00 € · 12 dic 2026». */
export const sceneLine212 = (wine: Row212): string => { const price = shownPrice212(wine);
  return [wine.consumption_place?.trim() || KIND[wine.consumption_place_type ?? ''], price && euros(price), dayText199(wine.consumption_date, { day: 'numeric', month: 'short', year: 'numeric' })].filter(Boolean).join(' · '); };
