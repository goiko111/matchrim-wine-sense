import type { Sold216 } from './places216';

// 216 (owner: «no puedo consultar el historial de lo que he subido ni dónde lo he subido»). Of a wine list only the last one was kept, for a day; of a bottle, its name. Each photo, file or link
// read stays now on this phone with its day, its place, what was read on it and the photo, until the person takes it away. In the phone's file store: photos do not fit where the rest is.
// Two drawers: what a row of the history shows, and what is only looked at when it is opened.
export const READINGS_DB216 = 'matchrim.readings216';
const ROWS = 'rows', BODIES = 'bodies';
export type What216 = 'carta' | 'botella' | 'estanteria' | 'platos' | 'plato';
export type Reading216 = { id: string; owner: string; at: number; what: What216; /** What it was called when it was read: the wine, or the restaurant that a link says. */ title: string; /** How many wines, bottles or dishes. */ count: number;
  /** A small photo for its row. */ thumb?: string; place: string | null; /** What the person said of its prices; without it, what its kind of place says (soldBy216). */ sold?: Sold216 | 'ambos' | null; /** The saved list it is, if it was saved. */ menu?: string | null;
  from: 'foto' | 'enlace'; /** When the last reading kept for a day (lastReading198) was noted: that is how it is known to be this one. */ last?: number; /** It was read before this phone kept its photos. */ old?: boolean };
export type Body216 = { id: string; lines: Record<string, unknown>[]; photos: Blob[] };
/** As it is on the phone: the photos, in bytes. A file read from the store and written again with what had been corrected could not be seen on the iPhone until the app was opened again. */
type Kept216 = Omit<Body216, 'photos'> & { photos: ArrayBuffer[] };
const seen216 = (kept: Kept216 | undefined): Body216 | null => kept ? { ...kept, photos: kept.photos.map(photo => new Blob([photo], { type: 'image/jpeg' })) } : null;
const OWN = (owner: string | null) => owner ?? 'anon';
const MAX_ROWS = 400, MAX_PHOTOS = 80, MAX_PAGES = 6;
export const READINGS_EVENT216 = 'matchrim:readings216';
const told = () => { if (typeof window !== 'undefined') window.dispatchEvent(new Event(READINGS_EVENT216)); };
const done = <T,>(request: IDBRequest<T>) => new Promise<T>((resolve, reject) => { request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); });
const run = <T,>(mode: IDBTransactionMode, work: (rows: IDBObjectStore, bodies: IDBObjectStore) => Promise<T>) => new Promise<T>((resolve, reject) => {
  const opening = indexedDB.open(READINGS_DB216, 1);
  opening.onupgradeneeded = () => { opening.result.createObjectStore(ROWS, { keyPath: 'id' }).createIndex('owner', 'owner'); opening.result.createObjectStore(BODIES, { keyPath: 'id' }); };
  opening.onerror = () => reject(opening.error); opening.onblocked = () => reject(new Error('BLOCKED'));
  opening.onsuccess = () => { const db = opening.result; db.onversionchange = () => db.close(); const transaction = db.transaction([ROWS, BODIES], mode); let answer: T;
    transaction.oncomplete = () => { db.close(); resolve(answer); }; transaction.onerror = transaction.onabort = () => { db.close(); reject(transaction.error); };
    work(transaction.objectStore(ROWS), transaction.objectStore(BODIES)).then(value => { answer = value; }, error => { try { transaction.abort(); } catch { /* it had ended */ } reject(error); }); }; });
// One after another: the last thing said of a reading is what stays.
let queue: Promise<unknown> = Promise.resolve();
const next = <T,>(work: () => Promise<T>, otherwise: T): Promise<T> => { const turn = queue.then(() => typeof indexedDB === 'undefined' ? otherwise : work()).catch(() => otherwise); queue = turn; return turn; };
const valid = (row: unknown): row is Reading216 => { const it = row as Reading216 | null; return Boolean(it && typeof it.id === 'string' && typeof it.at === 'number' && typeof it.title === 'string' && typeof it.what === 'string'); };

/** Everything uploaded, the last first. */
export const listReadings216 = (owner: string | null): Promise<Reading216[] | null> => next<Reading216[] | null>(() => run('readonly', async rows => (await done(rows.index('owner').getAll(OWN(owner)))).filter(valid).sort((a, b) => b.at - a.at)), null);
export const readBody216 = (id: string): Promise<Body216 | null> => next<Body216 | null>(() => run('readonly', async (_rows, bodies) => seen216(await done(bodies.get(id)) as Kept216 | undefined)), null);
export const readReading216 = (owner: string | null, id: string): Promise<{ row: Reading216; body: Body216 | null } | null> => next<{ row: Reading216; body: Body216 | null } | null>(() => run('readonly', async (rows, bodies) => { const row = await done(rows.get(id)) as Reading216 | undefined;
  return valid(row) && row.owner === OWN(owner) ? { row, body: seen216(await done(bodies.get(id)) as Kept216 | undefined) } : null; }), null);
/** The reading a saved list came from. */
export const readingOfMenu216 = (owner: string | null, menu: string): Promise<string | null> => next<string | null>(() => run('readonly', async rows => (await done(rows.index('owner').getAll(OWN(owner)))).filter(valid).find(row => row.menu === menu)?.id ?? null), null);
/** The reading of a list that is being gone on with: the one whose last note is of that moment. */
export const readingAt216 = (owner: string | null, last: number): Promise<string | null> => next<string | null>(() => run('readonly', async rows => (await done(rows.index('owner').getAll(OWN(owner)))).filter(valid).find(row => row.what === 'carta' && (row.last === last || row.at === last))?.id ?? null), null);

/** The photo of a bottle is its own name: opened under two accounts of the same iPhone, each one has its reading, and neither takes the other's away. */
const mine216 = async (rows: IDBObjectStore, id: string, owner: string): Promise<string> => { const own = `${id}-${owner}`; if (valid(await done(rows.get(own)))) return own; const row = await done(rows.get(id)) as Reading216 | undefined; return valid(row) && row.owner !== owner ? own : id; };
/** A menu of dishes, or the one of a draft still open in «Comida y vino», taken out of the history: looking at it again there does not bring it back with the day of today. */
const GONE = 'matchrim.gone216', gone216 = (): string[] => { try { const ids = JSON.parse(globalThis.localStorage?.getItem(GONE) || '[]') as unknown; return Array.isArray(ids) ? ids.filter((id): id is string => typeof id === 'string') : []; } catch { return []; } };
type Now216 = { id: string; what: What216; title: string; late?: boolean; count: number; from?: Reading216['from']; last?: number; menu?: string | null; old?: boolean; lines: readonly Record<string, unknown>[] };
export type Shot216 = { photo: Blob; thumb: string };
/** Notes a reading, or what has changed on it. Its day, its place, its photos, where it came from and what the person said of its prices are never lost by correcting a wine; nor the restaurant that a link said, by opening it later. */
export const keepReading216 = (owner: string | null, now: Now216, at = Date.now()): Promise<boolean> => gone216().some(id => id === now.id || id === `${now.id}-${OWN(owner)}`) ? Promise.resolve(false) : next(() => run('readwrite', async (rows, bodies) => {
  const id = await mine216(rows, now.id, OWN(owner)), kept = await done(rows.get(id)) as Reading216 | undefined, before = valid(kept) ? kept : undefined, body = before ? await done(bodies.get(id)) as Kept216 | undefined : undefined;
  rows.put({ ...(before ?? { id, owner: OWN(owner), at, place: null }), what: now.what, title: (now.late && before ? before.title : now.title || now.late === undefined && now.what === 'carta' && before?.title || '').slice(0, 200), count: now.count, from: before?.from ?? now.from ?? 'foto',
    ...(now.last !== undefined ? { last: now.last } : {}), ...(now.menu !== undefined ? { menu: now.menu } : {}), ...(now.old ? { old: true } : {}) } satisfies Reading216);
  bodies.put({ id, lines: now.lines.map(({ posicion: _p, pagina141: _g, ...line }) => line), photos: body?.photos ?? [] } satisfies Kept216);
  if (!before) await thin(rows, bodies, OWN(owner)); return true; }).then(ok => { told(); return ok; }), false);
/** Its photos, which take longer to be made than what was read on them. With no room for them, the reading stays without them. `more`: they are pages added to one that was there; the same photo, read again or opened again, makes the same file and is not put twice. */
export const keepPhotos216 = (owner: string | null, called: string, shots: readonly Shot216[], more = false): Promise<boolean> => !shots.length ? Promise.resolve(false) : next(async () => { const made = await Promise.all(shots.map(async shot => ({ bytes: await shot.photo.arrayBuffer(), thumb: shot.thumb }))); return run('readwrite', async (rows, bodies) => {
  const id = await mine216(rows, called, OWN(owner)), row = await done(rows.get(id)) as Reading216 | undefined, body = await done(bodies.get(id)) as Kept216 | undefined; if (!valid(row) || row.owner !== OWN(owner) || !body) return false;
  const sizes = new Set(more ? body.photos.map(photo => photo.byteLength) : []), fresh = made.filter(shot => !sizes.has(shot.bytes.byteLength)); if (!fresh.length) return false;
  bodies.put({ ...body, photos: [...(more ? body.photos : []), ...fresh.map(shot => shot.bytes)].slice(0, MAX_PAGES) }); rows.put({ ...row, thumb: more && row.thumb ? row.thumb : fresh[0].thumb }); return true; }); }, false).then(ok => { if (ok) told(); return ok; });
/** The oldest rows go past four hundred, and the oldest photos past eighty: what was read on them stays. */
const thin = async (rows: IDBObjectStore, bodies: IDBObjectStore, owner: string) => { const all = (await done(rows.index('owner').getAll(owner))).filter(valid).sort((a, b) => b.at - a.at);
  for (const row of all.slice(MAX_ROWS)) { rows.delete(row.id); bodies.delete(row.id); }
  const last = all.filter(row => row.thumb).slice(MAX_PHOTOS, MAX_PHOTOS + 4); for (const row of last) { const body = await done(bodies.get(row.id)) as Kept216 | undefined; if (body?.photos.length) bodies.put({ ...body, photos: [] }); } };
export const changeReading216 = (owner: string | null, id: string, change: Partial<Pick<Reading216, 'place' | 'sold' | 'menu'>>): Promise<boolean> => next(() => run('readwrite', async rows => { const row = await done(rows.get(await mine216(rows, id, OWN(owner)))) as Reading216 | undefined;
  if (!valid(row) || row.owner !== OWN(owner)) return false; rows.put({ ...row, ...change }); return true; }).then(ok => { if (ok) told(); return ok; }), false);
export const removeReading216 = (owner: string | null, id: string): Promise<boolean> => next(() => run('readwrite', async (rows, bodies) => { const row = await done(rows.get(id)) as Reading216 | undefined;
  if (!row || row.owner !== OWN(owner)) return false; rows.delete(id); bodies.delete(id); return true; }).then(ok => { if (ok) { if (/^[qf]/.test(id)) try { localStorage.setItem(GONE, JSON.stringify([id, ...gone216()].slice(0, 40))); } catch { /* no room: it may come back with its draft */ } told(); } return ok; }), false);
/** A place that is taken away leaves its readings without a place, not without a reading. */
export const loosenPlace216 = (owner: string | null, place: string, to: string | null = null): Promise<boolean> => next(() => run('readwrite', async rows => { for (const row of (await done(rows.index('owner').getAll(OWN(owner)))).filter(valid)) if (row.place === place) rows.put({ ...row, place: to }); return true; }).then(ok => { told(); return ok; }), false);
/** Everything of an account («Empezar de cero»), up to a moment if it is said. Nothing of anybody else. */
export const dropReadings216 = (owner: string | null, since?: number): Promise<boolean> => next(() => run('readwrite', async (rows, bodies) => { for (const row of await done(rows.index('owner').getAll(OWN(owner))) as Reading216[]) if (since === undefined || !(row.at > since)) { rows.delete(row.id); bodies.delete(row.id); } return true; }).then(ok => { told(); return ok; }), typeof indexedDB === 'undefined');
/** What was read without an account goes with whoever signs in. */
export const adoptReadings216 = (owner: string, moved: ReadonlyMap<string, string>): Promise<boolean> => next(() => run('readwrite', async rows => { for (const row of (await done(rows.index('owner').getAll('anon'))).filter(valid)) rows.put({ ...row, owner, place: row.place ? moved.get(row.place) ?? null : null }); return true; }).then(ok => { told(); return ok; }), false);

const drawn = (image: HTMLImageElement, side: number): HTMLCanvasElement | null => { const width = image.naturalWidth, height = image.naturalHeight; if (!width || !height) return null;
  const scale = Math.min(1, side / Math.max(width, height)), canvas = document.createElement('canvas'); canvas.width = Math.max(1, Math.round(width * scale)); canvas.height = Math.max(1, Math.round(height * scale));
  const brush = canvas.getContext('2d'); if (!brush) return null; brush.drawImage(image, 0, 0, canvas.width, canvas.height); return canvas; };
/** The photo to look at later (1,400 points, a tenth of what it weighed) and the one of its row. */
export const shot216 = async (src: string): Promise<Shot216 | null> => { try {
  const image = new Image(); image.src = src; await image.decode();
  const big = drawn(image, 1400), small = drawn(image, 132); if (!big || !small) return null;
  const photo = await new Promise<Blob | null>(resolve => big.toBlob(resolve, 'image/jpeg', .74)), thumb = small.toDataURL('image/jpeg', .6); big.width = big.height = small.width = small.height = 0;
  return photo && { photo, thumb }; } catch { return null; } };
/** A page of a menu that had been left behind, read later: it goes after what there is of it, and nothing of that changes. */
export const addToReading216 = async (owner: string | null, now: Now216, pages: readonly string[], at: number): Promise<void> => { const kept = await readReading216(owner, now.id), key = (line: Record<string, unknown>) => JSON.stringify([line.nombre, line.productor ?? null, line.anada ?? null]), had = new Set((kept?.body?.lines ?? []).map(key));
  const lines = [...(kept?.body?.lines ?? []), ...now.lines.filter(line => !had.has(key(line)))]; if (await keepReading216(owner, { ...now, ...(kept ? { title: kept.row.title } : {}), lines, count: lines.length }, at)) await keepPhotos216(owner, now.id, await shots216(pages), true); };
/** One at a time: five pages drawn at once are a hundred megabytes. */
let drawing: Promise<unknown> = Promise.resolve();
export const shots216 = (pages: readonly string[]): Promise<Shot216[]> => { const turn = drawing.then(async () => { const all: Shot216[] = []; for (const page of pages.slice(0, MAX_PAGES)) { const one = await shot216(page); if (one) all.push(one); } return all; }); drawing = turn; return turn; };
