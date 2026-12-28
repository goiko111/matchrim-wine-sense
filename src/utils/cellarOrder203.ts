// 203: a cellar of seven hundred bottles came in one order only, the day each was saved: neither what they liked most nor the oldest
// harvest could be put on top. The order is chosen for each tab, stays on this phone and goes with the account.
import { STATES202, type Opinion202 } from './ownScore202';

export const ORDERS203 = [['recent', 'Últimos guardados'], ['score', 'Tu nota, de más a menos'], ['old', 'Añada, primero la más antigua'], ['young', 'Añada, primero la más nueva'], ['house', 'Bodega, de la A a la Z']] as const;
export type Order203 = typeof ORDERS203[number][0];
export type Orders203 = Partial<Record<string, Order203>>;
type Wine203 = { name: string; producer?: string | null; vintage?: number | string | null };

const known = (value: unknown): value is Order203 => ORDERS203.some(([order]) => order === value);
/** Under the prefix of the lists kept on the phone: whatever empties them for another account takes this too. */
const KEY = (owner: string) => `matchrim.cellar198.${owner}.order203`;
export const readOrders203 = (owner: string): Orders203 => { try { const kept = JSON.parse(globalThis.localStorage?.getItem(KEY(owner)) || 'null') as unknown;
  return kept && typeof kept === 'object' && !Array.isArray(kept) ? Object.fromEntries(Object.entries(kept).filter((entry): entry is [string, Order203] => known(entry[1]))) : {}; } catch { return {}; } };
export const keepOrders203 = (owner: string, orders: Orders203) => { try { globalThis.localStorage?.setItem(KEY(owner), JSON.stringify(orders)); } catch { /* it holds while the screen does */ } };

/** A harvest that can be compared, or null. */
export const harvest203 = (value: unknown): number | null => { const year = Number(value); return year > 1000 ? year : null; };
/** By what the list shows of each wine: the four states from best to worst and, within each, their number; then what has only the state.
 *  What they said of another bottle of the same wine goes after the same thing said of this one. */
export const weight203 = (said: Opinion202 | null): number => { const state = said?.state ? STATES202.findIndex(item => item.state === said.state) : -1;
  return !said || state < 0 ? -1 : state * 1000 + (said.score ? 1 + said.score.value : 0) + (said.year ? 0 : .5); };
/** «Bodegas Muga» is looked for by its M. */
const house = (wine: Wine203) => (wine.producer?.trim() || wine.name).trim().replace(/^(?:bodegas?|bod\.)(?: (?:y|&) viñedos)?(?: (?:de|del))?\s+(?=\S{3})/i, '');
const words = new Intl.Collator('es', { sensitivity: 'base', numeric: true });
/** `wines` comes with the last saved first, and that is what decides between two that are equal. */
export const inOrder203 = <W extends Wine203>(wines: readonly W[], order: Order203, said: (wine: W) => Opinion202 | null): W[] => {
  if (order === 'recent') return [...wines];
  if (order === 'score') return wines.map(wine => ({ wine, key: weight203(said(wine)) })).sort((a, b) => b.key - a.key).map(({ wine }) => wine);
  const rows = wines.map(wine => ({ wine, year: harvest203(wine.vintage), house: house(wine) }));
  const byHouse = (a: typeof rows[number], b: typeof rows[number]) => words.compare(a.house, b.house) || words.compare(a.wine.name, b.wine.name);
  const byYear = (a: typeof rows[number], b: typeof rows[number], way: number) => a.year === b.year ? 0 : a.year === null ? 1 : b.year === null ? -1 : (a.year - b.year) * way; // without a harvest, at the end
  return rows.sort(order === 'house' ? (a, b) => byHouse(a, b) || byYear(a, b, 1) : (a, b) => byYear(a, b, order === 'old' ? 1 : -1) || byHouse(a, b)).map(({ wine }) => wine); };

/** The wines that are drawn: the first ones and, if the one to open is further down, that one too. All of them down to it were drawn, up to
 *  seven hundred cards to open one sheet. */
export const drawn203 = <W>(wines: readonly W[], shown: number, asked: number): W[] => asked > shown ? [...wines.slice(0, shown), wines[asked - 1]] : wines.slice(0, shown);
/** Past this many cards, coming back to the same place would take longer than it is worth on an old phone. */
export const drawnMost203 = 520;
