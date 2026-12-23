import { Capacitor } from '@capacitor/core';
import { supabase } from '@/integrations/supabase/client';
import type { Json } from '@/integrations/supabase/types';
import { ratedWinesChanged168 } from '@/hooks/useRatedWines157';
import { invokeEdgeFunction } from '@/utils/invokeEdgeFunction';
import { resolveMasterCandidate259 } from '@/utils/nativeMasterLink259';
import { wineSignature198 } from '@/utils/rejectedSheet198';
import { brought200, candidate200, counted200, flavour200, offers200, taught200, waits200, type Rated200, type Why200 } from '@/utils/teach200';

export const TAUGHT200 = 'matchrim-taught200';
export type Teaching200 = 'taught' | 'known' | 'nothing' | 'unavailable';
const COLUMNS = 'id,name,producer,vintage,region,country,grape_varieties,alcohol_content,rating,sensory_attributes,place_details,use_for_profile_training,updated_at';
const same = (one: Rated200, other: Rated200) => (['name', 'producer', 'vintage', 'region', 'country'] as const).every(key => one[key] === other[key]);
const running = new Map<string, Promise<Teaching200>>();
// Winerim had no flavour for these: Perfil does not offer them again for a month, unless the wine is corrected (also its zone or
// country: with a wrong one the catalogue is not sure of which wine it is).
const asked200 = (wine: Rated200) => [wineSignature198(wine), wine.region ?? '', wine.country ?? ''].join('|').toLowerCase();
const MISSED = 'matchrim-taste-missed200:', MONTH = 30 * 86_400_000, JUST_NOW = 600_000, TRIES = 3; type Missed200 = Record<string, [at: number, wine: string]>;
const missed = (ownerId: string): Missed200 => { try { const kept = JSON.parse(localStorage.getItem(MISSED + ownerId) ?? '{}') as Missed200;
  return Object.fromEntries(Object.entries(kept).filter(([, item]) => Array.isArray(item) && Date.now() - item[0] < MONTH)); } catch { return {}; } };
const miss = (ownerId: string, wine: Rated200): Teaching200 => { try { localStorage.setItem(MISSED + ownerId, JSON.stringify({ ...missed(ownerId), [wine.id]: [Date.now(), asked200(wine)] })); } catch { /* it is asked again */ } return 'nothing'; };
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
    let save = supabase.from('user_wines').update(patch).eq('id', wineId).eq('user_id', ownerId);
    if (now.updated_at) save = save.eq('updated_at', now.updated_at);
    const { data: done, error: unsaved } = await save.select('id');
    if (unsaved) return 'unavailable';
    if (!done?.length) continue;
    ratedWinesChanged168();
    window.dispatchEvent(new CustomEvent(TAUGHT200, { detail: { id: wineId, patch } }));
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
/** The details of a wine as they are saved. A rated wine that the screen holds without its flavour may have just received it:
 *  writing the screen's copy would take it away. */
export const detailsNow200 = async (ownerId: string, wine: Rated200): Promise<Json | null> => {
  if (!Capacitor.isNativePlatform() || !wine.rating || flavour200(wine)) return wine.place_details as Json | null;
  const { data, error } = await supabase.from('user_wines').select('place_details').eq('id', wine.id).eq('user_id', ownerId).single();
  if (error || !data) throw error ?? new Error('Wine details not read');
  return data.place_details;
};
/** The rated wines that teach nothing yet: the person's own, and the ones brought from another application. */
export const untaught200 = async (ownerId: string): Promise<{ own: string[]; brought: string[] }> => {
  const { data, error } = (await supabase.from('user_wines').select(COLUMNS).eq('user_id', ownerId).not('rating', 'is', null)
    .order('created_at', { ascending: false }).limit(1000)) as unknown as { data: Rated200[] | null; error: unknown };
  if (error) return { own: [], brought: [] };
  const no = missed(ownerId), rows = (data ?? []).filter(wine => no[wine.id]?.[1] !== asked200(wine) && offers200(wine));
  return { own: rows.filter(wine => !brought200(wine)).map(wine => wine.id), brought: rows.filter(brought200).map(wine => wine.id) };
};
