// 160 (owner's video of the 159, 20-nov-2026): a person without a session tapped «Ya lo he probado · No me gustó» in
// the scanner, was thrown to the sign-in screen with no word of why, then to the old «Añadir vino» form, and the
// rating was lost. The choice now waits here (this tab only, 30 minutes), the sign-in screen says why an account is
// needed, and once there is a session the wine is saved where the person said, with the rating.
import type { QuickSaveWine141 } from '@/components/NativeQuickSave141';
import { latest202, savedSaid202, type Said202 } from '@/utils/ownScore202';

export type PendingPlace160 = 'wishlist' | 'tasted' | 'collection';
/** 202: or one of the four states, or the person's own number. */
export type PendingRating160 = Said202;
export type PendingSave160 = { wine: QuickSaveWine141; place: PendingPlace160; rating: PendingRating160; at: number;
  /** 196: whose it is, once a first try to save it failed. */
  owner?: string;
  /** 201: how many others were saved with it. */
  more?: number };
export const savedLine201 = ({ wine, more }: PendingSave160) => more ? `«${wine.name}» y ${more} ${more === 1 ? 'vino' : 'vinos'} más guardados en tus vinos` : `«${wine.name}» guardado en tus vinos`;
const KEY160 = 'matchrim.pending_save160', KEY196 = 'matchrim.pending_retry196', WAIT = 30 * 60_000, RETRY = 7 * 24 * 3600_000, MOST = 10;
const fresh = (item: PendingSave160 | null) => item && typeof item.at === 'number' && Date.now() - item.at < (item.owner ? RETRY : WAIT) && typeof item.wine?.name === 'string' && item.wine.name.trim() ? item : null;
const which = ({ wine, owner }: PendingSave160) => [wine.name, wine.producer ?? '', wine.vintage ?? '', wine.type ?? '', owner ?? ''].join('|');
const same = (a: PendingSave160, b: PendingSave160) => which(a) === which(b);
const maybeSame = (a: PendingSave160, b: PendingSave160) => (!a.wine.type || !b.wine.type) && which({ ...a, wine: { ...a.wine, type: null } }) === which({ ...b, wine: { ...b.wine, type: null } });
// The same wine said twice is one: the last answer, without losing the rating of the first; «Por probar» never takes a wine back.
const joined = (old: PendingSave160, now: PendingSave160): PendingSave160 => ({ ...now, place: now.place === 'wishlist' ? old.place : now.place, rating: latest202(old.rating, now.rating) });
let memory160: PendingSave160[] = [];
// The one of the 160 and the 196 was a single wine: it is read as a list of one.
const read = (store: Storage | undefined, key: string): PendingSave160[] => { try { const raw = JSON.parse(store?.getItem(key) ?? '[]') as PendingSave160 | PendingSave160[]; return ([] as PendingSave160[]).concat(raw).flatMap(item => fresh(item) ? [{ ...item, rating: savedSaid202(item.rating) }] : []); } catch { return []; } };
// 203: on the iPhone what is kept for the session goes away when iOS closes the app, and making an account sends the person to
// Mail to confirm it: the wine they made it for could be gone on the way back. It waits on the phone, for the same half hour.
const KEY203 = 'matchrim.pending_save203', phone203 = () => (globalThis as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor?.isNativePlatform?.() === true;
const all = () => [...memory160.flatMap(item => fresh(item) ?? []), ...read(globalThis.sessionStorage, KEY160), ...(phone203() ? read(globalThis.localStorage, KEY203) : []), ...read(globalThis.localStorage, KEY196)].filter((item, index, list) => list.findIndex(other => same(other, item)) === index);
const write = (list: PendingSave160[]) => { memory160 = list; const bare = (items: PendingSave160[]) => JSON.stringify(items.map(item => ({ ...item, wine: { ...item.wine, labelPhoto: null } })));
  for (const [store, key, items] of [[globalThis.sessionStorage, KEY160, list.filter(item => !item.owner)], [globalThis.localStorage, KEY196, list.filter(item => item.owner)], ...(phone203() ? [[globalThis.localStorage, KEY203, list.filter(item => !item.owner)] as const] : [])] as const) try { if (items.length) store.setItem(key, bare(items)); else store.removeItem(key); } catch { /* memory is enough */ } };
const keep = (item: PendingSave160) => write([item, ...all().filter(other => !same(other, item))].slice(0, MOST));
const drop = (item: PendingSave160) => write(all().filter(other => !same(other, item)));
const waiting = (userId: string) => all().filter(item => !item.owner || item.owner === userId).reverse().sort((a, b) => a.at - b.at);
export const pendingLine196 = (userId: string): string | null => { const items = waiting(userId).filter(item => item.owner); return !items.length ? null : items.length === 1 ? `«${items[0].wine.name}» aún no se ha guardado. Lo volveremos a intentar al abrir Mis vinos.` : `${items.length} vinos aún no se han guardado. Lo volveremos a intentar al abrir Mis vinos.`; };
export const stashPendingSave160 = (wine: QuickSaveWine141, place: PendingPlace160, rating: PendingRating160) => {
  const now: PendingSave160 = { wine, place, rating, at: Date.now() }, old = all().find(item => !item.owner && same(item, now)); keep(old ? joined(old, now) : now); };
export const peekPendingSave160 = (): PendingSave160 | null => all().filter(item => !item.owner).sort((a, b) => b.at - a.at)[0] ?? null;

let running160: Promise<PendingSave160 | null> | null = null;
export const settlePendingSave160 = (userId: string | null | undefined, save: (userId: string, item: PendingSave160) => Promise<boolean>): Promise<PendingSave160 | null> => {
  if (!userId) return Promise.resolve(null);
  if (running160) return running160;
  const items = waiting(userId);
  if (!items.length) return Promise.resolve(null);
  // From now on they are this person's, and wait on the phone until it is known that they are saved.
  const mine: PendingSave160[] = [];
  for (const item of items) { const own = { ...item, owner: userId, at: item.owner ? item.at : Date.now() }, at = mine.findIndex(other => same(other, own));
    if (at < 0) mine.push(own); else mine[at] = joined(mine[at], own); }
  items.forEach(drop); mine.forEach(keep);
  running160 = (async () => { let last: PendingSave160 | null = null;
    let more = 0; const done: PendingSave160[] = []; // the same wine, with and without its colour, is one
    for (const item of mine) { if (await save(userId, item).catch(() => false)) { drop(item); if (last && !done.some(other => maybeSame(other, item))) more += 1; done.push(item); last = { ...item, more }; } }
    return last; })().finally(() => { running160 = null; });
  return running160;
};
/** 202: whether a wine of theirs is still waiting to be saved, or on its way. */
export const isSettling202 = (userId: string): boolean => running160 !== null || waiting(userId).length > 0;
