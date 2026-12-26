import { Capacitor } from '@capacitor/core';
import { supabase } from '@/integrations/supabase/client';
import { ratedWinesChanged168 } from '@/hooks/useRatedWines157';
import { allRows199 } from '@/utils/allRows199';
import { invokeEdgeFunction } from '@/utils/invokeEdgeFunction';
import { offline198 } from '@/utils/keptSession198';
import { resolveMasterCandidate259 } from '@/utils/nativeMasterLink259';
import { wineSignature198 } from '@/utils/rejectedSheet198';
import { brought200, candidate200, colour200, counted200, flavour200, held200, offers200, onRequest200, taught200, waits200, type Rated200, type Taught200, type Why200 } from '@/utils/teach200';

export const TAUGHT200 = 'matchrim-taught200';
/** A wine counts from now on, or counts otherwise: whoever shows it, or what the profile learnt, brings itself up to date. */
export const tellTaught200 = (id: string, patch: Taught200, why: Why200) => { window.dispatchEvent(new CustomEvent(TAUGHT200, { detail: { id, patch, why } })); };
export type Teaching200 = 'taught' | 'known' | 'nothing' | 'unavailable';
const COLUMNS = 'id,name,producer,vintage,region,country,grape_varieties,alcohol_content,rating,sensory_attributes,place_details,use_for_profile_training,consumption_date,created_at,status';
const same = (one: Rated200, other: Rated200) => (['name', 'producer', 'vintage', 'region', 'country'] as const).every(key => one[key] === other[key]);
const running = new Map<string, Promise<Teaching200>>();
// Winerim had no flavour for these: Perfil does not offer them again for a month, unless the wine is corrected (also its zone,
// its country or its colour: with a wrong one the catalogue is not sure of which wine it is). Wiped when the account changes (privateDraft198).
const asked200 = (wine: Rated200) => [wineSignature198(wine), wine.region ?? '', wine.country ?? '', colour200((wine.place_details as { wine_type?: unknown } | null)?.wine_type) ?? ''].join('|').toLowerCase();
const MISSED = 'matchrim.taste_missed200.', MONTH = 30 * 86_400_000, JUST_NOW = 600_000, TRIES = 3; type Missed200 = Record<string, [at: number, wine: string]>;
const missed = (ownerId: string): Missed200 => { try { const kept = JSON.parse(localStorage.getItem(MISSED + ownerId) ?? '{}') as Missed200;
  return Object.fromEntries(Object.entries(kept).filter(([, item]) => Array.isArray(item) && Date.now() - item[0] < MONTH)); } catch { return {}; } };
const miss = (ownerId: string, wine: Rated200): Teaching200 => { try { localStorage.setItem(MISSED + ownerId, JSON.stringify({ ...missed(ownerId), [wine.id]: [Date.now(), asked200(wine)] })); } catch { /* it is asked again */ } return 'nothing'; };
// A change is written only while the row is still as it was read. If it is not, it is read again and the change made on that.
type Write200 = { filter: (column: string, operator: string, value: unknown) => Write200; select: (columns: string) => PromiseLike<{ data: Array<Record<string, unknown>> | null; error: unknown }> };
const write = (ownerId: string, wineId: string, patch: object, still: Rated200 | null) => (still ? held200(still) : []).reduce((save, [column, value]) => save.filter(column, value === null ? 'is' : 'eq', value),
  supabase.from('user_wines').update(patch as never).eq('id', wineId).eq('user_id', ownerId) as unknown as Write200);
const teach = async (ownerId: string, wineId: string, why: Why200, again = TRIES): Promise<Teaching200> => { try {
  const read = async () => (await supabase.from('user_wines').select(COLUMNS).eq('id', wineId).eq('user_id', ownerId).limit(1)) as unknown as { data: Rated200[] | null; error: unknown };
  const { data, error } = await read(), wine = data?.[0];
  if (error || !wine) return 'unavailable';
  if (!waits200(wine, why)) return 'known';
  const has = flavour200(wine), lately = missed(ownerId)[wineId];
  if (!has && why !== 'asked' && lately?.[1] === asked200(wine) && Date.now() - lately[0] < JUST_NOW) return 'nothing';
  const found = has ? null : await resolveMasterCandidate259(candidate200(wine), (operation, signal) => invokeEdgeFunction('matchrim-master-catalog', operation, signal));
  if (found && found.status !== 'reference-ready') return found.status === 'unavailable' ? 'unavailable' : miss(ownerId, wine);
  // While Winerim answered, the person may have changed the rating, a note or the name: what is written is written on the row as it
  // is now, and only if nothing else is saved in between.
  for (let left = TRIES; left > 0; left -= 1) {
    const now = (await read()).data?.[0];
    if (!now) return 'unavailable';
    if (!same(wine, now)) return again > 0 ? teach(ownerId, wineId, why, again - 1) : 'unavailable';
    if (!waits200(now, why)) return 'known';
    const patch = found?.status === 'reference-ready' ? taught200(now, found.candidate, why) : counted200(now, why);
    if (!patch) return miss(ownerId, wine);
    const { data: done, error: unsaved } = await write(ownerId, wineId, patch, now).select('id');
    if (unsaved) return 'unavailable';
    if (!done?.length) continue;
    ratedWinesChanged168();
    tellTaught200(wineId, patch, why);
    return 'taught';
  }
  return 'unavailable';
} catch { return 'unavailable'; } };
/** After a rating: silent, never in the way of saving it. One at a time for each wine: the second one sees what the first one left. */
export const teachFromRating200 = (ownerId: string, wineId: string, why: Why200): Promise<Teaching200> => {
  if (!Capacitor.isNativePlatform()) return Promise.resolve('known');
  const before = running.get(wineId), at: Promise<Teaching200> = (before ? before.then(() => teach(ownerId, wineId, why)) : teach(ownerId, wineId, why))
    .finally(() => { if (running.get(wineId) === at) running.delete(wineId); });
  running.set(wineId, at); return at;
};
/** What has to be read before saving what a tap says. On its own a read is tried again three times, in seven seconds, with the buttons
 *  off: here it is said at once that there is no network, and a stumble is tried again once, soon. */
export const readSoon200 = async <T extends { error: unknown }>(ask: () => PromiseLike<T>): Promise<T> => {
  const first = await ask(); if (!first.error || offline198()) return first;
  await new Promise(go => setTimeout(go, 600)); return ask(); };
// What is said of a wine is saved in the order it was said: with a slow network the second try of one rating could land on the next
// one, given on the same screen opened again. Whoever waits does not wait for ever for an answer that never comes.
const saving = new Map<string, Promise<unknown>>(), PATIENCE = 12_000;
const inTurn200 = async <T,>(wineId: string, save: () => Promise<T>): Promise<T> => {
  const before = saving.get(wineId);
  const mine = before ? new Promise<void>(go => { const late = setTimeout(go, PATIENCE); void before.catch(() => undefined).then(() => { clearTimeout(late); go(); }); }).then(save) : save();
  saving.set(wineId, mine);
  try { return await mine; } finally { if (saving.get(wineId) === mine) saving.delete(wineId); }
};
type Saved200<W, P> = { data: Record<string, unknown> | null; error: unknown; patch: P; row: W };
/** Saves what the person has just said of a wine, at once, on the copy that the screen holds: whoever leaves the screen before the
 *  server answers does not lose it. If the row is no longer like that copy (Winerim's flavour has just reached it, or another phone
 *  wrote), it is read and what the person said is made again on it. The last time nothing is asked of the row: what they said is saved. */
export const saveOnRow200 = async <W extends Rated200, P extends object>(ownerId: string, wine: W, make: (row: W) => P, columns: string, seen: (row: W) => W = row => row): Promise<Saved200<W, P>> => {
  if (Capacitor.isNativePlatform()) return inTurn200(wine.id, () => saveOn200(ownerId, wine, make, columns, seen));
  const patch = make(wine);
  return { ...(await supabase.from('user_wines').update(patch as never).eq('id', wine.id).eq('user_id', ownerId).select(columns).single()) as unknown as { data: Record<string, unknown> | null; error: unknown }, patch, row: wine };
};
const saveOn200 = async <W extends Rated200, P extends object>(ownerId: string, wine: W, make: (row: W) => P, columns: string, seen: (row: W) => W): Promise<Saved200<W, P>> => {
  let row = wine, patch = make(row), still: Rated200 = wine;
  for (let left = TRIES; ; left -= 1) {
    const { data, error } = await write(ownerId, wine.id, patch, left > 1 ? still : null).select(columns);
    if (error || data?.length || left === 1) return { data: data?.[0] ?? null, error, patch, row };
    const now = (await readSoon200(() => supabase.from('user_wines').select('*').eq('id', wine.id).eq('user_id', ownerId).limit(1).retry(false))) as unknown as { data: W[] | null; error: unknown };
    if (now.error || !now.data?.[0]) return { data: null, error: now.error ?? { code: 'PGRST116', message: 'Wine not found' }, patch, row };
    still = now.data[0]; row = seen(now.data[0]); patch = make(row);
  }
};
/** The rated wines that teach nothing yet: the person's own, and the ones brought from another application. Not the ones being asked for
 *  at this moment. It fails if they cannot be read. */
export const untaught200 = async (ownerId: string): Promise<{ own: string[]; brought: string[] }> => {
  const all = await allRows199<Rated200>((from, to) => supabase.from('user_wines').select(COLUMNS).eq('user_id', ownerId).not('rating', 'is', null)
    .order('created_at', { ascending: false }).order('id').range(from, to));
  const no = missed(ownerId), rows = all.filter(wine => !running.has(wine.id) && (flavour200(wine) || no[wine.id]?.[1] !== asked200(wine)) && offers200(wine));
  const brought = (wine: Rated200) => brought200(wine) && onRequest200(wine);
  return { own: rows.filter(wine => !brought(wine)).map(wine => wine.id), brought: rows.filter(brought).map(wine => wine.id) };
};
