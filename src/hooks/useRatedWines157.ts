import { useEffect, useRef, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import type { RatedWine157 } from '@/utils/history157';
import { OPINION205, RATED_EVENT168 } from '@/utils/ratedEvent168';
import { localAccount198 } from '@/utils/matchrimLocalOwner';
import type { Written205 } from '@/utils/readCache174';
import { dropRated205, keepRated205, readRated205 } from '@/utils/ratedKept205';

// 157: the person's rated wines (zone, grapes, rating) for the sheet's «Lo que ya has probado». Read once per
// minute per account at most; a failure simply shows nothing.
let cache: { owner: string; at: number; rows: RatedWine157[] } | null = null;
// 205: on the iPhone, what the server said last is also kept on the phone, for when there is no network. What can change an opinion erases it,
// before leaving and when it is over: better to ask again than to say a score they have changed. `writes205` counts those, so that an answer asked
// for before one is not kept. And a moment later it is read again: whoever rates a bottle at home and closes the app has it whole in the cellar
// with no coverage. What was known in this visit stays meanwhile, as in 204, unless a rating has changed (or the wine is no longer there): then it is empty.
const native205 = Capacitor.isNativePlatform(), REREAD205 = 'matchrim:reread205'; let writes205 = 0, open205 = 0, last205: string | null = null, later205: ReturnType<typeof setTimeout> | undefined;
const changed205 = (event: Event) => { const { opinion, state } = (event as CustomEvent<Written205 | null>).detail ?? {}; writes205 += 1; open205 = Math.max(0, open205 + (state === 'leaving' ? 1 : state ? -1 : 0));
  if (opinion === 'rating' && state === 'done') cache = null; if (cache) cache.at = 0; for (const owner of new Set([localAccount198(), last205])) if (owner) dropRated205(owner);
  clearTimeout(later205); if (state !== 'leaving') later205 = setTimeout(() => window.dispatchEvent(new Event(REREAD205)), 1500); };
if (native205 && typeof window !== 'undefined') for (const name of [RATED_EVENT168, OPINION205]) window.addEventListener(name, changed205);
/** What is known without asking: of this visit, or what the phone keeps. It is shown at once and the answer takes its place. */
const known205 = (owner: string): RatedWine157[] | null => { if (cache?.owner === owner) return cache.rows; const rows = native205 ? readRated205(owner) : null; if (rows) cache = { owner, at: 0, rows }; return rows; };
// 168: a wine rated a moment ago (from the search, on the same screen) was unknown here for a minute, so Home kept
// asking «¿Lo has probado?» about it. Saving a rating, a glass note or deleting a wine says so, and whoever is
// reading the list reads it again (Home reads it on opening, so without this a sheet opened within the minute was stale).
export const ratedWinesChanged168 = () => { cache = null; if (typeof window !== 'undefined') window.dispatchEvent(new Event(RATED_EVENT168)); };
/** 205: «nothing yet», to tell it apart from «none rated». */
const UNREAD205: RatedWine157[] = [];
export const ratedKnown205 = (rows: RatedWine157[]) => rows !== UNREAD205;
export const useRatedWines157 = (enabled = true) => {
  const { user } = useAuth();
  const owner = user?.id ?? null;
  const [rows, setRows] = useState<RatedWine157[]>(() => owner && enabled && known205(owner) || UNREAD205);
  const [turn168, setTurn168] = useState(0), of205 = useRef(owner), here205 = useRef<string | null>(null), shown205 = useRef(-1);
  useEffect(() => { const again = () => { cache = null; setTurn168(value => value + 1); };
    const reread = () => setTurn168(value => value + 1); if (native205) window.addEventListener(REREAD205, reread); // one request for all the screens (readCache174), or none if it is already known
    window.addEventListener(RATED_EVENT168, again); return () => { window.removeEventListener(RATED_EVENT168, again); window.removeEventListener(REREAD205, reread); here205.current = null; }; }, []);
  useEffect(() => {
    here205.current = enabled ? owner : null;
    if (!owner || !enabled) { setRows(UNREAD205); return; }
    if (of205.current !== owner) { of205.current = owner; setRows(known205(owner) ?? UNREAD205); } // never the ones of another account while these arrive
    if (cache?.owner === owner && Date.now() - cache.at < 60_000) { setRows(cache.rows); return; }
    let live = true; const asked205 = writes205; last205 = owner;
    // 205: while it answers, or if it cannot: with bad coverage the phone says that there is a network and it takes seven seconds to give up.
    const kept205 = () => { const known = live && native205 ? known205(owner) : null; if (known) setRows(known); }; kept205();
    const back205 = () => setTurn168(value => value + 1); if (native205) window.addEventListener('online', back205);
    void (async () => { try {
      const { data, error } = await supabase.from('user_wines').select((native205 ? 'id,region,grape_varieties,rating,name,producer,place_details,vintage,created_at,consumption_date' // 202: which of two entries holds
        : 'id,region,grape_varieties,rating,name,producer,place_details') as 'id,region,grape_varieties,rating,name,producer,place_details').eq('user_id', owner).not('rating', 'is', null).order('created_at', { ascending: false }).limit(1000); // 199: the latest thousand, in a big cellar
      if (error) kept205();
      // 205: asked for again meanwhile (REREAD205), and this one is good: nothing has been written since. With a slow network the old score stayed for as long as the second one took.
      if (error || !live && !(native205 && here205.current === owner && asked205 === writes205 && turn168 > shown205.current)) return; shown205.current = turn168;
      const rated = (data ?? []).filter(row => row.rating) as RatedWine157[];
      const old = native205 && (asked205 !== writes205 || open205 > 0); // 205: asked for before a change, or with one on its way: shown until it is read again, and not kept
      cache = { owner, at: old ? 0 : Date.now(), rows: rated }; setRows(rated); if (native205 && !old) keepRated205(owner, rated);
    } catch { kept205(); } })();
    return () => { live = false; window.removeEventListener('online', back205); };
  }, [owner, enabled, turn168]);
  return rows;
};
