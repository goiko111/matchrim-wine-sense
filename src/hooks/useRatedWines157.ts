import { useEffect, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import type { RatedWine157 } from '@/utils/history157';
import { RATED_EVENT168 } from '@/utils/ratedEvent168';

// 157: the person's rated wines (zone, grapes, rating) for the sheet's «Lo que ya has probado». Read once per
// minute per account at most; a failure simply shows nothing.
let cache: { owner: string; at: number; rows: RatedWine157[] } | null = null;
// 168: a wine rated a moment ago (from the search, on the same screen) was unknown here for a minute, so Home kept
// asking «¿Lo has probado?» about it. Saving a rating, a glass note or deleting a wine says so, and whoever is
// reading the list reads it again (Home reads it on opening, so without this a sheet opened within the minute was stale).
export const ratedWinesChanged168 = () => { cache = null; if (typeof window !== 'undefined') window.dispatchEvent(new Event(RATED_EVENT168)); };
export const useRatedWines157 = (enabled = true) => {
  const { user } = useAuth();
  const owner = user?.id ?? null;
  const [rows, setRows] = useState<RatedWine157[]>(() => owner && cache?.owner === owner ? cache.rows : []);
  const [turn168, setTurn168] = useState(0);
  useEffect(() => { const again = () => { cache = null; setTurn168(value => value + 1); };
    window.addEventListener(RATED_EVENT168, again); return () => window.removeEventListener(RATED_EVENT168, again); }, []);
  useEffect(() => {
    if (!owner || !enabled) { setRows([]); return; }
    if (cache?.owner === owner && Date.now() - cache.at < 60_000) { setRows(cache.rows); return; }
    let live = true;
    void (async () => { try {
      const { data, error } = await supabase.from('user_wines').select((Capacitor.isNativePlatform() ? 'id,region,grape_varieties,rating,name,producer,place_details,vintage,created_at,consumption_date' // 202: which of two entries holds
        : 'id,region,grape_varieties,rating,name,producer,place_details') as 'id,region,grape_varieties,rating,name,producer,place_details').eq('user_id', owner).not('rating', 'is', null).order('created_at', { ascending: false }).limit(1000); // 199: the latest thousand, in a big cellar
      if (error || !live) return;
      const rated = (data ?? []).filter(row => row.rating) as RatedWine157[];
      cache = { owner, at: Date.now(), rows: rated }; setRows(rated);
    } catch { /* nothing to show */ } })();
    return () => { live = false; };
  }, [owner, enabled, turn168]);
  return rows;
};
