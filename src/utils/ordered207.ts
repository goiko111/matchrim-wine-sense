// 207: the app helped to choose a wine from a list and there it ended: nobody told it which one was asked for, and nobody asked how it was. What
// it learns comes from the wines that are rated, and the best moment to rate one, the morning after, went by. «He pedido este» is one touch, also
// without coverage (it stays on this phone, under the account); Inicio asks about it, and whether those who drank it too liked it.
import { useEffect, useState } from 'react';
import { newId201 } from './newId201';
import { flavourKept207, readCompany206, type Flavour206 } from './company206';

export type Ordered207 = {
  /** The entry it will have in Mis vinos if it is a new one: sending it twice does not save it twice. */
  id: string; at: number;
  /** The line of the list it was asked for from, to say so there. Null for a bottle of their own. */
  line: string | null;
  /** The entry of Mis vinos it is, for a bottle opened at home. */
  rowId: string | null;
  name: string; producer: string | null; vintage: number | null; type: string | null; region: string | null; country: string | null; grapes: string[];
  photo: string | null; storeId: number | null; storeSlug: string | null; /** Whether the name is of Winerim or as the list prints it. */ known: boolean;
  place: string | null; price: number | null; /** What is kept beside the wine: the price as the list says it. */ details: Record<string, unknown>;
  /** What Matchrim calculated for them when it was asked for. */ estimate: number | null; flavour: Flavour206 | null;
  /** Who was at the table. */ with: { id: string; name: string }[];
  /** They have said how it was for them; and which of the others are already asked about. */ said: boolean; asked: string[] };
export type Draft207 = Omit<Ordered207, 'id' | 'at' | 'with' | 'said' | 'asked'>;

const KEY = (owner: string) => `matchrim.ordered207.${owner}`, EVENT = 'matchrim-ordered207', MOST = 20, DAYS = 30, DAY = 86_400_000;
const text = (value: unknown, most = 200) => typeof value === 'string' && value.trim() ? value.trim().slice(0, most).trim() : null;
const number = (value: unknown) => typeof value === 'number' && Number.isFinite(value) ? value : null;
const orderOf = (value: unknown): Ordered207 | null => { if (!value || typeof value !== 'object') return null; const from = value as Record<string, unknown>, id = text(from.id), name = text(from.name), at = number(from.at); if (!id || !name || at === null) return null;
  return { id, at, line: text(from.line, 700), rowId: text(from.rowId), name, producer: text(from.producer, 160), vintage: number(from.vintage), type: text(from.type, 40), region: text(from.region), country: text(from.country),
    grapes: Array.isArray(from.grapes) ? from.grapes.filter((one): one is string => typeof one === 'string').slice(0, 12) : [], photo: text(from.photo, 600), storeId: number(from.storeId), storeSlug: text(from.storeSlug), known: from.known === true,
    place: text(from.place, 240), price: number(from.price), details: from.details && typeof from.details === 'object' && !Array.isArray(from.details) ? from.details as Record<string, unknown> : {}, estimate: number(from.estimate), flavour: flavourKept207(from.flavour),
    with: Array.isArray(from.with) ? from.with.flatMap(one => { const who = one as { id?: unknown; name?: unknown } | null, whose = text(who?.id), called = text(who?.name); return whose && called ? [{ id: whose, name: called }] : []; }) : [], said: from.said === true, asked: Array.isArray(from.asked) ? from.asked.map(String) : [] }; };
/** Asked for and not told yet, the first one first. A month later nobody remembers how a wine was. */
export const readOrdered207 = (owner: string | null | undefined, now = Date.now()): Ordered207[] => { if (!owner) return [];
  try { const kept: unknown = JSON.parse(globalThis.localStorage?.getItem(KEY(owner)) || '[]'); return (Array.isArray(kept) ? kept : []).flatMap(item => orderOf(item) ?? []).filter(item => now - item.at < DAYS * DAY).sort((one, two) => one.at - two.at).slice(-MOST); } catch { return []; } };
const write = (owner: string, orders: readonly Ordered207[]): boolean => { try { if (orders.length) globalThis.localStorage.setItem(KEY(owner), JSON.stringify(orders)); else globalThis.localStorage.removeItem(KEY(owner)); } catch { return false; }
  if (typeof window !== 'undefined') window.dispatchEvent(new Event(EVENT)); return true; };
/** With who is at the table now. Null when the phone could not keep it. `said`: they have already told what they think of it; only the others are asked. */
export const order207 = (owner: string, draft: Draft207, said = false, now = Date.now()): Ordered207 | null => { const { people, with: seated } = readCompany206(owner, now);
  const made = orderOf({ ...draft, id: newId201(), at: now, with: people.filter(person => seated.includes(person.id)).map(({ id, name }) => ({ id, name })), said, asked: [] });
  return made && write(owner, [...readOrdered207(owner, now), made].slice(-MOST)) ? made : null; };
export const dropOrder207 = (owner: string, id: string) => write(owner, readOrdered207(owner).filter(item => item.id !== id));
export const changeOrder207 = (owner: string, id: string, change: Partial<Ordered207>) => { const before = readOrdered207(owner); return before.some(item => item.id === id) && write(owner, before.map(item => item.id === id ? { ...item, ...change } : item)); };
/** The line it was asked for from has been corrected, or its sheet has arrived since: what is asked and kept is what the list says now. */
export const refreshOrder207 = (owner: string, order: Ordered207, draft: Partial<Draft207>) => { const next = orderOf({ ...order, ...draft }); return next !== null && JSON.stringify(next) !== JSON.stringify(orderOf(order)) && changeOrder207(owner, order.id, next); };
/** Who is still to be asked about. Somebody who has been taken away is not. */
export const waiting207 = (order: Pick<Ordered207, 'with' | 'asked'>, people: ReadonlyArray<{ id: string; name: string }>) => order.with.flatMap(({ id }) => order.asked.includes(id) ? [] : people.filter(person => person.id === id));
/** A bottle of their own that they say they have drunk: once each evening, and only if there is something to ask. */
export const drank207 = (owner: string, wine: { id: string; name: string; producer?: string | null; vintage?: number | null; region?: string | null; country?: string | null; grape_varieties?: string[] | null; image_url?: string | null; rating?: string | null }, taste: { flavour: Flavour206; type?: string | null } | null, now = Date.now()): string | null => {
  if ((wine.rating && !readCompany206(owner, now).with.length) || readOrdered207(owner, now).some(item => item.rowId === wine.id && dayOf207(item.at) === dayOf207(now))) return null;
  return order207(owner, { line: null, rowId: wine.id, known: false, name: wine.name, producer: wine.producer ?? null, vintage: wine.vintage ?? null, type: taste?.type ?? null, region: wine.region ?? null, country: wine.country ?? null, grapes: wine.grape_varieties ?? [], photo: wine.image_url ?? null, storeId: null, storeSlug: null, place: null, price: null, details: {}, estimate: null, flavour: taste?.flavour ?? null }, Boolean(wine.rating), now)?.id ?? null; };
export const useOrdered207 = (owner: string | null | undefined): Ordered207[] => { const [orders, setOrders] = useState(() => readOrdered207(owner));
  useEffect(() => { const sync = () => setOrders(readOrdered207(owner)); sync(); window.addEventListener(EVENT, sync); document.addEventListener('visibilitychange', sync); return () => { window.removeEventListener(EVENT, sync); document.removeEventListener('visibilitychange', sync); }; }, [owner]);
  return orders; };
export const ORDERED_EVENT207 = EVENT;
/** Asked for from that line of a list, today: the same list opened next month is another dinner. */
export const orderedAt207 = (orders: readonly Ordered207[], line: string, now = Date.now()) => orders.find(item => item.line === line && !item.said && now - item.at < DAY / 2) ?? null;

// Until five in the morning it is still the night before.
const evening = (at: number) => { const day = new Date(at - 5 * 3_600_000); return new Date(day.getFullYear(), day.getMonth(), day.getDate()); };
const capital = (words: string) => words[0].toUpperCase() + words.slice(1);
/** «Anoche», «Ayer», «El viernes», «El 12 de diciembre»; with nothing to add, «Hoy». */
export const when207 = (at: number, now = Date.now()): string => { const day = evening(at), days = Math.round((evening(now).getTime() - day.getTime()) / DAY), hour = new Date(at).getHours(), night = hour >= 20 || hour < 5;
  return days <= 0 ? night ? 'Esta noche' : 'Hoy' : days === 1 ? night ? 'Anoche' : 'Ayer' : days < 7 ? capital(`el ${day.toLocaleDateString('es-ES', { weekday: 'long' })}`) : capital(`el ${day.toLocaleDateString('es-ES', { day: 'numeric', month: 'long' })}`); };
/** The day it was drunk, as Mis vinos keeps it. */
export const dayOf207 = (at: number): string => { const day = evening(at), two = (value: number) => String(value).padStart(2, '0'); return `${day.getFullYear()}-${two(day.getMonth() + 1)}-${two(day.getDate())}`; };
/** When to remind them: of a lunch, that evening; of a dinner, the next day at noon. */
export const remindAt207 = (at: number): number => { const hour = new Date(at).getHours(), day = evening(at); return hour >= 5 && hour < 17 ? new Date(day.getFullYear(), day.getMonth(), day.getDate(), 19, 30).getTime() : new Date(day.getFullYear(), day.getMonth(), day.getDate() + 1, 12).getTime(); };
export const remindWords207 = (at: number): string => { const hour = new Date(at).getHours(); return hour >= 5 && hour < 17 ? 'esta tarde a las 19:30' : hour < 5 ? 'hoy a las 12:00' : 'mañana a las 12:00'; };
