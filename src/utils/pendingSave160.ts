// 160 (owner's video of the 159, 20-nov-2026): a person without a session tapped «Ya lo he probado · No me gustó» in
// the scanner, was thrown to the sign-in screen with no word of why, then to the old «Añadir vino» form, and the
// rating was lost. The choice now waits here (this tab only, 30 minutes), the sign-in screen says why an account is
// needed, and once there is a session the wine is saved where the person said, with the rating.
import type { QuickSaveWine141 } from '@/components/NativeQuickSave141';

export type PendingPlace160 = 'wishlist' | 'tasted' | 'collection';
export type PendingRating160 = 'love' | 'ok' | 'not_for_me' | null;
export type PendingSave160 = { wine: QuickSaveWine141; place: PendingPlace160; rating: PendingRating160; at: number;
  /** 196: whose it is, once a first try to save it failed. */
  owner?: string };
const KEY160 = 'matchrim.pending_save160';
let memory160: PendingSave160 | null = null;
// 196: a choice made signed out waits thirty minutes in this session; one that already has an owner and could not be
// saved waits a week on the phone, only for that person.
const KEY196 = 'matchrim.pending_retry196', WAIT = 30 * 60_000, RETRY = 7 * 24 * 3600_000;
const fresh = (item: PendingSave160 | null) => item && typeof item.at === 'number' && Date.now() - item.at < (item.owner ? RETRY : WAIT) && typeof item.wine?.name === 'string' && item.wine.name.trim() ? item : null;
const read = (store: Storage | undefined, key: string): PendingSave160 | null => { try { const raw = store?.getItem(key); return raw ? fresh(JSON.parse(raw) as PendingSave160) : null; } catch { return null; } };
const keep = (item: PendingSave160) => { memory160 = item;
  // The label photo stays in memory only: it is large and never leaves the phone.
  try { (item.owner ? localStorage : sessionStorage).setItem(item.owner ? KEY196 : KEY160, JSON.stringify({ ...item, wine: { ...item.wine, labelPhoto: null } })); } catch { /* memory is enough */ } };
/** The one chosen signed out first; if there is none, the one this person is still waiting for. */
const waiting = (userId: string): PendingSave160 | null => { const now = peekPendingSave160(); if (now) return now;
  const later = fresh(memory160)?.owner ? memory160 : read(globalThis.localStorage, KEY196); return later?.owner === userId ? later : null; };
/** 196: what to say when the wine is still waiting after a try. */
export const pendingLine196 = (userId: string): string | null => { const item = waiting(userId); return item?.owner ? `«${item.wine.name}» aún no se ha guardado. Lo volveremos a intentar al abrir Mis vinos.` : null; };

export const stashPendingSave160 = (wine: QuickSaveWine141, place: PendingPlace160, rating: PendingRating160) => {
  keep({ wine, place, rating, at: Date.now() });
};
export const peekPendingSave160 = (): PendingSave160 | null => { const now = fresh(memory160); if (now && !now.owner) return now;
  return read(globalThis.sessionStorage, KEY160); };
const forget = (item: PendingSave160) => { if (memory160 === item || !item.owner || memory160?.owner) memory160 = null;
  try { if (item.owner) localStorage.removeItem(KEY196); else sessionStorage.removeItem(KEY160); } catch { /* nothing kept */ } };

let running160: Promise<PendingSave160 | null> | null = null;
/** Saves the waiting wine once for the person now signed in; every caller awaits the same save. Resolves to what was saved, or null. */
export const settlePendingSave160 = (userId: string | null | undefined, save: (userId: string, item: PendingSave160) => Promise<boolean>): Promise<PendingSave160 | null> => {
  if (!userId) return Promise.resolve(null);
  if (running160) return running160;
  const item = waiting(userId);
  if (!item) return Promise.resolve(null);
  forget(item);
  // 196: if it cannot be saved it waits for the next try (the wine and its rating were dropped without a word).
  const back = () => { keep({ ...item, owner: userId, at: item.owner ? item.at : Date.now() }); return null; };
  running160 = save(userId, item).then(ok => ok ? item : back(), back).finally(() => { running160 = null; });
  return running160;
};
