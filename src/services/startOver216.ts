import { supabase } from '@/integrations/supabase/client';
import { allRows199 } from '@/utils/allRows199';
import { readCompany206 } from '@/utils/company206';
import { import199 } from '@/utils/importState199';
import { dropFiles198 } from '@/utils/keptFiles198';
import { keptSession198, offline198, sessionKey198 } from '@/utils/keptSession198';
import { finishMatchrimOnboarding, shouldShowMatchrimOnboarding } from '@/utils/matchrimOnboarding';
import { settlePendingSave160 } from '@/utils/pendingSave160';
import { listPlaces216 } from '@/utils/places216';
import { dropReadings216, listReadings216 } from '@/utils/readings216';
import { listSavedMenus162 } from '@/utils/savedMenus162';
import { cleanHere216, clearMark216, goesOn216, readMark216, told216, writeMark216, type Choice216, type Counts216, type Here216, type Mark216 } from '@/utils/startOver216';
import { inLine201 } from '@/utils/turn201';

// 216: «Empezar de cero», from the last question to the first screen. First the account, which the server cleans as many times as needed; then it is looked at again, and only what
// it says counts; then this phone. The mark is written before the first order, so that wherever it is cut (no network, the iPhone closing the app) the next opening goes on from there.

/** `offline`: there is no network. `lost`: it left and no answer came: nobody knows what was done. `account`: the session is not theirs or has ended. `refused`: the server would not do it, so nothing has been done. `server`: it could not finish. */
export type Why216 = 'offline' | 'lost' | 'account' | 'refused' | 'server';
type Said216 = { done: boolean; left: number; counts?: Counts216 };
type Answer216 = { ok: true; said: Said216 } | { ok: false; why: Why216 };
/** More than the server allows itself for one turn. */
const PATIENCE = 40_000;
const COUNTS = ['wines', 'collection', 'tasted', 'wishlist', 'rejected', 'rated', 'notes', 'tests'] as const;
const number = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value) && value >= 0;

/** Always with the session of the person whose phone it is: with that of another, the wines of another would go. */
const ask = async (owner: string, body: { choice: Choice216; untasted?: boolean; count?: true }): Promise<Answer216> => {
  if (offline198()) return { ok: false, why: 'offline' };
  const { data: { session } } = await supabase.auth.getSession().catch(() => ({ data: { session: null } }));
  // The phone still keeps their session and it could not be renewed: it is the network that is missing. Nothing has left, and it is tried again by itself.
  if (!session || session.user?.id !== owner) return { ok: false, why: offline198() || (!session && keptSession198(sessionKey198(import.meta.env.VITE_SUPABASE_URL))?.user?.id === owner) ? 'offline' : 'account' };
  const stop = new AbortController(), late = setTimeout(() => stop.abort(), PATIENCE);
  try {
    const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/matchrim-start-over`, { method: 'POST', signal: stop.signal, body: JSON.stringify(body),
      headers: { apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY, Authorization: `Bearer ${session.access_token}`, 'Content-Type': 'application/json' } });
    const said = await response.json().catch(() => null) as Said216 | null;
    if (response.status === 401) return { ok: false, why: 'account' };
    if (response.status >= 400 && response.status < 500 && response.status !== 408 && response.status !== 429) return { ok: false, why: 'refused' };
    // An answer that cannot be read says nothing of what was done.
    if (!response.ok) return { ok: false, why: 'server' };
    return said && typeof said.done === 'boolean' && number(said.left) && said.done === (said.left === 0) ? { ok: true, said } : { ok: false, why: 'lost' };
  } catch { return { ok: false, why: 'lost' }; } finally { clearTimeout(late); } };

/** «Entrar»: a session closed from another phone goes on looking open here. If it can be renewed, it goes on; if not, the phone finds out that it has ended and the way in lets them pass. */
export const enter216 = async (owner: string): Promise<boolean> => { const { data: { session } } = await supabase.auth.refreshSession().catch(() => ({ data: { session: null } })); return session?.user?.id === owner; };

/** What there is now, to say it before choosing and again in the last question. Nothing changes. */
export const look216 = async (owner: string): Promise<{ ok: true; counts: Counts216; here: Here216 } | { ok: false; why: Why216 }> => {
  const answer = await ask(owner, { choice: 'all', count: true }); if (answer.ok === false) return { ok: false, why: answer.why };
  const { counts } = answer.said; if (!counts || !COUNTS.every(key => number(counts[key]))) return { ok: false, why: 'server' };
  return { ok: true, counts, here: { places: listPlaces216(owner).length, menus: listSavedMenus162(owner).length, readings: (await listReadings216(owner))?.length ?? 0, people: readCompany206(owner).people.length } }; };

// The files of the phone. Each one is opened as the screen that uses it does: if it was not there, it is left as that screen would have made it.
const files = <T,>(name: string, version: number, stores: readonly string[], mode: IDBTransactionMode, work: (store: (name: string) => IDBObjectStore) => IDBRequest<T> | void) => new Promise<T | undefined>((resolve, reject) => {
  const opening = indexedDB.open(name, version);
  opening.onupgradeneeded = () => { for (const store of stores) if (!opening.result.objectStoreNames.contains(store)) opening.result.createObjectStore(store); };
  opening.onerror = () => reject(opening.error); opening.onblocked = () => reject(new Error('BLOCKED'));
  opening.onsuccess = () => { const db = opening.result; db.onversionchange = () => db.close();
    try { const going = db.transaction([...stores], mode), request = work(store => going.objectStore(store));
      going.oncomplete = () => { db.close(); resolve(request ? request.result : undefined); }; going.onerror = going.onabort = () => { db.close(); reject(going.error); }; } catch (error) { db.close(); reject(error); } }; });
const PHOTOS = ['matchrim-own-photos133', 1, ['thumbnails']] as const;
/** The label photos of the phone that are of this person's wines: they only say of which wine they are, and two accounts can share the phone. Null if the account could not be read. */
const photosOf = async (owner: string): Promise<string[] | null> => {
  const kept = typeof indexedDB === 'undefined' ? [] : (await files(...PHOTOS, 'readonly', store => store('thumbnails').getAllKeys()).catch(() => undefined) ?? []).map(String); if (!kept.length) return [];
  try { const rows = new Set((await allRows199<{ id: string }>((from, to) => supabase.from('user_wines').select('id').eq('user_id', owner).order('id').range(from, to))).map(row => row.id)); return kept.filter(id => rows.has(id)); } catch { return null; } };
const cleanFiles = async (owner: string, photos: readonly string[], since?: number): Promise<boolean> => { if (typeof indexedDB === 'undefined') return true;
  const went = await Promise.all([...(['shelf', 'menu-photos', 'menu-unread', 'menu-half'] as const).map(kind => dropFiles198(kind, owner, since)), dropReadings216(owner, since),
    files('matchrim.restaurant91', 2, ['sessions', 'files'], 'readwrite', store => { store('sessions').delete(owner); store('files').delete(IDBKeyRange.bound(`${owner}:`, `${owner}:\uffff`)); }).then(() => true, () => false),
    photos.length ? files(...PHOTOS, 'readwrite', store => { for (const id of photos) store('thumbnails').delete(id); }).then(() => true, () => false) : true]);
  return went.every(Boolean); };

/** How it has ended, or why it has stopped. `old`: it was asked for some time ago and is not finished; it is asked again. `stuck`: the server goes on and there is always something left. `half`: only this phone is missing. */
export type End216 = { at: 'done' } | { at: 'none' } | { at: 'old' } | { at: 'stuck'; left: number } | { at: 'half' } | { at: 'stopped'; why: Why216 };
/** How many things are left in the account, as it goes. */
type Tell216 = (left: number) => void;
const TURNS_STILL = 3, TRIES = 3;

const account = async (owner: string, mark: Mark216, again: boolean, tell: Tell216): Promise<End216 | null> => { const asked = { choice: mark.choice, ...(mark.untasted ? { untasted: true } : {}) };
  const look = () => ask(owner, { ...asked, count: true }); let sent = again;
  // Nothing has been done yet if the very first order was refused: no mark is left of something that never began.
  const stop = (why: Why216): End216 => { if (!sent && (why === 'refused' || why === 'account' || why === 'offline')) clearMark216(owner); return { at: 'stopped', why }; };
  if (again) { const seen = await look(); if (seen.ok === false) return stop(seen.why); if (seen.said.done) return null; if (!goesOn216(mark)) { clearMark216(owner); return { at: 'old' }; } tell(seen.said.left); }
  for (let least = Infinity, still = 0; ;) { const answer = await ask(owner, asked); if (answer.ok === false) return stop(answer.why); sent = true; let { left } = answer.said;
    if (answer.said.done) { const seen = await look(); if (seen.ok === false) return stop(seen.why); if (seen.said.done) return null; left = seen.said.left; }
    tell(left); if (left < least) { least = left; still = 0; } else if ((still += 1) >= TURNS_STILL) return { at: 'stuck', left }; } };

const phone = async (owner: string, mark: Mark216): Promise<End216> => { const gone = mark.choice === 'taste' || await cleanFiles(owner, mark.photos, mark.since), clean = cleanHere216(owner, mark.choice, mark.untasted, mark.since), tries = mark.tries + 1;
  if (!(gone && clean) && tries < TRIES) { writeMark216(owner, { ...mark, tries }); return { at: 'half' }; }
  // After trying at three openings it is not worth holding the app back: it is said, and they go on.
  const told = gone && clean ? mark.told : `${mark.told} Puede que quede alguna foto antigua en este iPhone.`;
  // Without wines and without having finished the tour of the first day, it opened over the offer of doing the test. They already know the app, and Inicio still has «Cómo funciona».
  if (shouldShowMatchrimOnboarding(false, owner)) finishMatchrimOnboarding('skipped', owner);
  if (!writeMark216(owner, { ...mark, at: Date.now(), step: 'done', photos: [], told })) clearMark216(owner);
  window.location.assign('/'); return { at: 'done' }; };

const going = new Map<string, Promise<End216>>();
/** From where it was left. Asked twice, it is done once. */
export const goOn216 = (owner: string, tell: Tell216 = () => undefined, again = true): Promise<End216> => { const now = going.get(owner); if (now) return now;
  const work = (async (): Promise<End216> => { let mark = readMark216(owner); if (!mark) return { at: 'none' };
    if (mark.step === 'server') { const end = await account(owner, mark, again, tell); if (end) return end; mark = { ...mark, at: Date.now(), step: 'phone' }; writeMark216(owner, mark); }
    return phone(owner, mark); })().catch((): End216 => ({ at: 'stopped', why: 'lost' })).finally(() => { going.delete(owner); });
  going.set(owner, work); return work; };

/** What stops it before beginning: then nothing has been deleted. */
export type Unbegun216 = { at: 'unbegun'; why: 'offline' | 'importing' | 'room' | 'server' };
export const begin216 = async (owner: string, choice: Choice216, untasted: boolean, counts: Counts216, tell?: Tell216): Promise<End216 | Unbegun216> => {
  if (offline198()) return { at: 'unbegun', why: 'offline' };
  if (['saving', 'undoing', 'reading'].includes(import199(owner).step.at)) return { at: 'unbegun', why: 'importing' };
  const photos = choice === 'all' ? await photosOf(owner) : []; if (!photos) return { at: 'unbegun', why: offline198() ? 'offline' : 'server' };
  if (!writeMark216(owner, { at: Date.now(), choice, untasted: choice === 'taste' && untasted, step: 'server', photos, told: told216(choice, counts), tries: 0 })) return { at: 'unbegun', why: 'room' };
  // What was already on its way to the account arrives before it is cleaned, and not after. Nothing else leaves from now on (holds216).
  await Promise.race([Promise.all([settlePendingSave160(owner, async () => false), inLine201(owner, 'ordered208', async () => undefined)]).catch(() => undefined), new Promise(done => { setTimeout(done, 15_000); })]);
  return goOn216(owner, tell, false); };
/** They leave it as it is: what was deleted does not come back, and nothing else is. */
export const leaveIt216 = (owner: string) => clearMark216(owner);
