import { useEffect, useRef, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import type { RatedWine157 } from '@/utils/history157';
import { RATED_EVENT168, WRITTEN199 } from '@/utils/ratedEvent168';
import { localAccount198 } from '@/utils/matchrimLocalOwner';
import { dropRated205, keepRated205, readRated205 } from '@/utils/ratedKept205';

// 157: the person's rated wines (zone, grapes, rating) for the sheet's «Lo que ya has probado». Read once per
// minute per account at most; a failure simply shows nothing.
let cache: { owner: string; at: number; rows: RatedWine157[] } | null = null;
// 205: on the iPhone, what the server said last is also kept on the phone, for when there is no network. Whatever writes one of their wines
// erases it: better to ask again than to say a score they have changed. `writes205` counts those, so that an answer asked for before one is not
// kept. And a moment later it is read again: whoever saves a bottle at home and closes the app has it whole in the cellar with no coverage.
const native205 = Capacitor.isNativePlatform(), REREAD205 = 'matchrim:reread205'; let writes205 = 0, later205: ReturnType<typeof setTimeout> | undefined;
const changed205 = (event: Event) => { if ((event as CustomEvent<{ sent?: boolean } | null>).detail?.sent === false) return; // tried with no network: nothing was written
  writes205 += 1; if (navigator.onLine) cache = null; else if (cache) cache.at = 0; const owner = localAccount198(); if (owner) dropRated205(owner);
  clearTimeout(later205); later205 = setTimeout(() => window.dispatchEvent(new Event(REREAD205)), 1500); };
if (native205 && typeof window !== 'undefined') for (const name of [RATED_EVENT168, WRITTEN199]) window.addEventListener(name, changed205);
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
  const [rows, setRows] = useState<RatedWine157[]>(() => owner && cache?.owner === owner ? cache.rows : UNREAD205);
  const [turn168, setTurn168] = useState(0), of205 = useRef(owner);
  useEffect(() => { const again = () => { cache = null; setTurn168(value => value + 1); };
    const reread = () => setTurn168(value => value + 1); if (native205) window.addEventListener(REREAD205, reread); // one request for all the screens (readCache174), or none if it is already known
    window.addEventListener(RATED_EVENT168, again); return () => { window.removeEventListener(RATED_EVENT168, again); window.removeEventListener(REREAD205, reread); }; }, []);
  useEffect(() => {
    if (!owner || !enabled) { setRows(UNREAD205); return; }
    if (of205.current !== owner) { of205.current = owner; setRows(UNREAD205); } // never the ones of another account while these arrive
    if (cache?.owner === owner && Date.now() - cache.at < 60_000) { setRows(cache.rows); return; }
    let live = true; const asked205 = writes205;
    // 205: the server could not answer: what is known of this visit, else what the phone keeps, and again as soon as there is a network.
    const kept205 = () => { if (!live || !native205) return; const known = cache?.owner === owner ? cache.rows : readRated205(owner); if (known) setRows(known); };
    const back205 = () => setTurn168(value => value + 1); if (native205) window.addEventListener('online', back205);
    if (native205 && navigator.onLine === false) kept205();
    void (async () => { try {
      const { data, error } = await supabase.from('user_wines').select((native205 ? 'id,region,grape_varieties,rating,name,producer,place_details,vintage,created_at,consumption_date' // 202: which of two entries holds
        : 'id,region,grape_varieties,rating,name,producer,place_details') as 'id,region,grape_varieties,rating,name,producer,place_details').eq('user_id', owner).not('rating', 'is', null).order('created_at', { ascending: false }).limit(1000); // 199: the latest thousand, in a big cellar
      if (error) kept205(); if (error || !live) return;
      const rated = (data ?? []).filter(row => row.rating) as RatedWine157[];
      if (native205 && asked205 !== writes205) { setRows(rated); return; } // asked for before a change: shown, but not taken as known
      cache = { owner, at: Date.now(), rows: rated }; setRows(rated); if (native205) keepRated205(owner, rated);
    } catch { kept205(); } })();
    return () => { live = false; window.removeEventListener('online', back205); };
  }, [owner, enabled, turn168]);
  return rows;
};
