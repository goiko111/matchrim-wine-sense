// 198 (iOS): photos waiting to be read, and a shelf already read, lived only in memory: another tab, or the iPhone closing
// the page to give the camera room, lost them. They are too big for the store of the drafts (privateDraft198), so they go
// to the phone's file store, for that account and for a few hours. They are erased when the account changes.
const NAME = 'matchrim.kept198', STORE = 'kept';
/** `menu-photos`: still to be read. `menu-unread`: the ones that could not be, of a list whose other photos were. `menu-half` (203): photos read in part, with what was read. */
export type KeptKind198 = 'shelf' | 'menu-photos' | 'menu-unread' | 'menu-half';
const HOURS: Record<KeptKind198, number> = { shelf: 24, 'menu-photos': 2, 'menu-unread': 24, 'menu-half': 24 };
export const arePhotos198 = (data: unknown): boolean => Array.isArray(data) && data.length > 0 && data.every(file => file instanceof Blob);
const KEY = (kind: KeptKind198, owner: string | null) => `${kind}.${owner ?? 'anon'}`;
const run = <T,>(mode: IDBTransactionMode, work: (store: IDBObjectStore) => IDBRequest<T>) => new Promise<T>((resolve, reject) => {
  const opening = indexedDB.open(NAME, 1);
  opening.onupgradeneeded = () => { opening.result.createObjectStore(STORE); };
  opening.onerror = () => reject(opening.error); opening.onblocked = () => reject(new Error('BLOCKED'));
  opening.onsuccess = () => { const db = opening.result, transaction = db.transaction(STORE, mode), request = work(transaction.objectStore(STORE));
    db.onversionchange = () => db.close();
    transaction.oncomplete = () => { db.close(); resolve(request.result); };
    transaction.onerror = transaction.onabort = () => { db.close(); reject(transaction.error); }; }; });
// One after another: the last thing written is the one that stays.
let queue: Promise<unknown> = Promise.resolve();
const next = <T,>(work: () => Promise<T>, otherwise: T): Promise<T> => { const done = queue.then(() => typeof indexedDB === 'undefined' ? otherwise : work()).catch(() => otherwise); queue = done; return done; };
/** 216: `then`: the ones of another list, that wait for these to be read. They are never one list. */
export type Photos216 = { at: number; data: File[]; then?: Photos216 | null };
export const keepFiles198 = (kind: KeptKind198, owner: string | null, data: unknown, at = Date.now(), then: Photos216 | null = null) => next(() => run('readwrite', store => store.put({ at, data, ...(then ? { then } : {}) }, KEY(kind, owner))).then(() => true), false);
/** 216: `since`: only what was kept until then. */
export const dropFiles198 = (kind: KeptKind198, owner: string | null, since?: number) => next(async () => { if (since !== undefined && Number((await run<unknown>('readonly', store => store.get(KEY(kind, owner))) as { at?: number } | undefined)?.at) > since) return true;
  await run('readwrite', store => store.delete(KEY(kind, owner))); return true; }, false);
/** 216: the same photos, in memory. What the store gives is the file of its record: kept again, or with the record already being another one, the iPhone no longer finds it and the photo was lost. */
const held216 = async (value: unknown): Promise<unknown> => value instanceof Blob
  ? value.arrayBuffer().then(body => value instanceof File ? new File([body], value.name, { type: value.type, lastModified: value.lastModified }) : new Blob([body], { type: value.type }), () => value)
  : Array.isArray(value) ? Promise.all(value.map(held216))
  : value && Object.getPrototypeOf(value) === Object.prototype ? Object.fromEntries(await Promise.all(Object.entries(value).map(async ([key, one]) => [key, await held216(one)] as const))) : value;
export const readFiles198 = <T,>(kind: KeptKind198, owner: string | null, valid: (data: unknown) => boolean, now = Date.now()) => next<{ at: number; data: T } | null>(async () => {
  const kept = await run<unknown>('readonly', store => store.get(KEY(kind, owner))) as { at?: number; data?: T } | undefined; if (!kept) return null;
  if (typeof kept.at === 'number' && now - kept.at < HOURS[kind] * 3_600_000 && valid(kept.data)) return await held216(kept) as { at: number; data: T };
  await run('readwrite', store => store.delete(KEY(kind, owner))); return null; }, null);
/** 203: the photos of a wine list taken before signing in go with the person, with their list; nobody else's are left. */
export const adoptFiles198 = (owner: string, /** 216: their list takes the place of the one of the account, whose photos are not of it. */ instead = false, /** 216: whether their list goes with them. What is still to be read is of no list yet, and goes in any case. */ list = true) => next(async () => {
  for (const kind of list ? ['menu-photos', 'menu-unread', 'menu-half'] as const : ['menu-photos'] as const) { const kept = await run<unknown>('readonly', store => store.get(KEY(kind, null))); if (kept) await run('readwrite', store => store.put(kept, KEY(kind, owner))); else if (instead && kind !== 'menu-photos') await run('readwrite', store => store.delete(KEY(kind, owner))); }
  for (const key of await run('readonly', store => store.getAllKeys(IDBKeyRange.bound('', '\uffff')))) if (!String(key).endsWith(`.${owner}`)) await run('readwrite', store => store.delete(key));
  return true; }, false);
export const dropAllFiles198 = () => next(() => new Promise<boolean>(resolve => { const gone = indexedDB.deleteDatabase(NAME); gone.onsuccess = () => resolve(true); gone.onerror = gone.onblocked = () => resolve(false); }), false);
