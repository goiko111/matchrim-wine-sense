import { parseRestaurantRequest91 } from '../../supabase/functions/_shared/matchrim-restaurant91';
import type { StoreAttributes138 } from './storeEstimate138';
import { restaurantRowForRequest91, type RestaurantSession91, type SourcedRestaurantRow91 } from './restaurantSession91';

// 210: «Maridar con la carta de comida», under a list just read, opened an empty form that asked for one wine in writing. The wines read now go to «Comida y vino»: only the
// dishes are missing. Nothing is read or sent again.
export type TableLine210 = { name: string; producer?: string; vintage?: string; glass?: number; bottle?: number; /** With no word on whether it is a glass or a bottle. */ price?: number; currency?: string; source?: string; taste?: StoreAttributes138; /** Its name in Winerim, when the list prints another. */ known?: string };
export type Table210 = { ownerId: string | null; restaurant: string; dish: string; lines: TableLine210[] };
export const tableState210 = (table: Table210) => ({ table210: table });
const text = (value: unknown, most: number) => typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, most) : '';
const amount = (value: unknown) => typeof value === 'number' && Number.isFinite(value) && value > 0 && value <= 100_000 ? value : undefined;
const TASTE = ['power', 'acidity', 'sweetness', 'tannin', 'fruity'] as const;
const tasteOf = (value: unknown): StoreAttributes138 | undefined => { const raw = value as Record<string, unknown> | null | undefined; return raw?.scale === 'winerim-0-5' && TASTE.every(key => typeof raw[key] === 'number' && (raw[key] as number) >= 0 && (raw[key] as number) <= 5) ? { scale: 'winerim-0-5', ...Object.fromEntries(TASTE.map(key => [key, raw[key]])) as Omit<StoreAttributes138, 'scale'> } : undefined; };
/** What the other screen left, if it is of this account and still makes sense. */
export const readTable210 = (state: unknown, ownerId: string | null): Table210 | null => {
  const raw = (state as { table210?: Partial<Table210> } | null)?.table210; if (!raw || (raw.ownerId ?? null) !== ownerId || !Array.isArray(raw.lines)) return null;
  const lines = raw.lines.flatMap((line): TableLine210[] => { const name = text(line?.name, 200); if (!name) return []; const vintage = String(line.vintage ?? '');
    return [{ name, producer: text(line.producer, 160) || undefined, vintage: /^(?:19|20)\d{2}$/.test(vintage) ? vintage : undefined, glass: amount(line.glass), bottle: amount(line.bottle), price: amount(line.price),
      currency: /^[A-Z]{3}$/.test(line.currency ?? '') ? line.currency : undefined, source: text(line.source, 1500) || undefined, taste: tasteOf(line.taste), known: text(line.known, 240) || undefined }]; });
  return lines.length ? { ownerId, restaurant: text(raw.restaurant, 200), dish: text(raw.dish, 200), lines } : null;
};

const same = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
/** Which line of the list a row is. With another name, winery or vintage it is another wine, and what was known of the line no longer stands. */
const lineOf = (wine: { name: string; producer?: string; vintage?: string }) => [wine.name, wine.producer ?? '', wine.vintage ?? ''].map(same).join('|');
export const taste210 = (row: SourcedRestaurantRow91): StoreAttributes138 | undefined => row.taste210 && row.line210 === lineOf(row) ? row.taste210 : undefined;
const number = (value: number) => String(value).replace('.', ',');
/** The server takes a price only if the text of the line says it, and answers the whole question with an error if one is not. */
const accepted = (row: SourcedRestaurantRow91) => { try { parseRestaurantRequest91({ operation: 'rank', foods: [{ id: 'x', kind: 'food', name: 'x', sourceText: 'x', manual: true }], wines: [restaurantRowForRequest91(row)] }); return true; } catch { return false; } };
const rowOf = (line: TableLine210, id: string): SourcedRestaurantRow91 => {
  const said = [line.name, line.producer, line.vintage, line.source === line.name ? undefined : line.source, ...([['copa', line.glass], ['botella', line.bottle], ['', line.price]] as const).flatMap(([word, value]) => value === undefined ? [] : [`${word} ${number(value)} ${line.currency ?? ''}`.trim()])].filter(Boolean).join(' · ');
  const base: SourcedRestaurantRow91 = { id, kind: 'wine', name: line.name, sourceText: said, producer: line.producer, vintage: line.vintage, pageIds: [], reviewed: true, manual: true, availability: 'unknown', list210: true, line210: lineOf(line), ...(line.taste ? { taste210: line.taste } : {}), ...(line.known ? { known210: line.known } : {}) };
  const at = line.bottle ?? line.price ?? line.glass, service = line.bottle !== undefined ? 'bottle' as const : line.price !== undefined ? 'unknown' as const : 'glass' as const;
  const priced: SourcedRestaurantRow91 = at === undefined ? base : { ...base, price: at, currency: line.currency, service };
  const both = priced.service === 'bottle' && line.glass !== undefined ? { ...priced, glass210: line.glass } : priced;
  // Without its price it is still a wine of the list.
  return [both, base, { ...base, sourceText: line.name }].find(accepted) ?? { ...base, sourceText: line.name, producer: undefined, vintage: undefined };
};
/** The same wine by the glass, when that is what is being looked for. A price the person has typed is not touched. */
export const served210 = <T extends SourcedRestaurantRow91>(row: T, service: 'any' | 'glass' | 'bottle'): T => service === 'glass' && row.glass210 !== undefined && !row.priceByUser ? { ...row, price: row.glass210, service: 'glass' } : row;

export const tableKey210 = (table: Table210) => JSON.stringify(table.lines.map(({ name, producer, vintage, glass, bottle, price }) => [name, producer ?? '', vintage ?? '', glass ?? 0, bottle ?? 0, price ?? 0]));
/** `kept`: that list is already on the table. `ready`: it fits with what there is. `dishes`: there are only dishes, of this meal or of another one. `other`: there are menus of another meal. In the last two, the person says. */
export const tableFit210 = (session: RestaurantSession91, table: Table210): 'kept' | 'ready' | 'dishes' | 'other' => {
  if (session.list210 === tableKey210(table) && session.rows.some(row => row.list210)) return 'kept';
  const wines = session.rows.filter(row => row.kind === 'wine'), read = session.documents.length > 0;
  if (!session.rows.length && !read) return 'ready';
  if (session.restaurant.trim() && table.restaurant && same(session.restaurant) !== same(table.restaurant)) return 'other';
  if (!wines.length && !session.documents.some(doc => doc.kind === 'wine')) return session.rows.length ? 'dishes' : 'other';
  // The same list, with a line corrected or one more page read: what one is going to order stays.
  const before = new Set([...wines, ...(session.removed198 ?? [])].filter(row => row.list210).map(row => row.line210?.split('|')[0] ?? same(row.name))), again = table.lines.filter(line => before.has(same(line.name))).length;
  return !session.documents.some(doc => doc.kind === 'wine') && before.size > 0 && again * 2 >= before.size ? 'ready' : 'other';
};
export const layTable210 = (session: RestaurantSession91, table: Table210, id: () => string): RestaurantSession91 => {
  const dish = table.dish && !session.rows.some(row => row.kind === 'food' && same(row.name) === same(table.dish)) ? [{ id: `manual-${id()}`, kind: 'food' as const, name: table.dish, sourceText: table.dish, pageIds: [], reviewed: false, manual: true, availability: 'unknown' as const }] : [];
  if (tableFit210(session, table) === 'kept') {
    // The list may know more of a wine now than when it was brought: its figure was still being looked for, or the person has said which one it is.
    const news = new Map(table.lines.map(line => [lineOf(line), line])), rows = session.rows.map(row => { const line = row.list210 ? news.get(row.line210 ?? '') : undefined;
      return !line || (JSON.stringify(line.taste) === JSON.stringify(row.taste210) && line.known === row.known210) ? row : { ...row, taste210: line.taste, known210: line.known }; });
    if (dish.length) return { ...session, revision: session.revision + 1, pairs: [], pairWarnings: [], rows: [...rows, ...dish] };
    return rows.some((row, index) => row !== session.rows[index]) ? { ...session, rows } : session;
  }
  // What the person corrected or took off here is not undone by bringing the list again.
  const mine = new Map<string, SourcedRestaurantRow91[]>(), off = new Map<string, SourcedRestaurantRow91[]>();
  for (const [rows, by] of [[session.rows, mine], [session.removed198 ?? [], off]] as const) rows.filter(row => row.list210 && row.line210).forEach(row => by.set(row.line210!, [...(by.get(row.line210!) ?? []), row]));
  const kept: SourcedRestaurantRow91[] = [], removed: SourcedRestaurantRow91[] = [];
  table.lines.forEach(line => { const row = rowOf(line, `list-${id()}`), was = mine.get(row.line210!)?.shift(), gone = was ? undefined : off.get(row.line210!)?.shift(), before = was ?? gone;
    (gone ? removed : kept).push(before ? { ...row, id: before.id, ...(before.correction ? { ...before.correction, correction: before.correction } : {}) } : row); });
  return { ...session, revision: session.revision + 1, pairs: [], pairWarnings: [], restaurant: table.restaurant || session.restaurant, list210: tableKey210(table),
    rows: [...session.rows.filter(row => !row.list210), ...dish, ...kept], removed198: [...(session.removed198 ?? []).filter(row => !row.list210), ...removed] };
};
