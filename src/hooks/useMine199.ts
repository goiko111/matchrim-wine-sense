import { useEffect, useMemo, useState } from 'react';
import { allRows199 } from '@/utils/allRows199';
import { findMine199, type Found199 } from '@/utils/mineSearch199';
import { readCellar198 } from '@/utils/privateDraft198';
import { WRITTEN199 } from '@/utils/ratedEvent168';

// All the person's wines, only what is needed to find one: read when the search opens (the reads of the last half minute
// are answered from memory, readCache174). A bottle drunk or a wine saved since then makes what was known old.
// 203: it was read at the second letter, and in a shop with bad coverage the wine they had not liked took 8 seconds to
// appear. What the phone keeps of Mis vinos is shown from the second letter, until the answer comes; not right after a
// change of theirs, when that copy may still say what was there before.
let cache: { owner: string; wines: Found199[] } | null = null, changed203 = false;
if (typeof window !== 'undefined') window.addEventListener(WRITTEN199, () => { cache = null; changed203 = true; });
const fromPhone = (owner: string): Found199[] => { const all = new Map<string, Found199>(); for (const section of ['collection', 'tasted', 'wishlist']) for (const row of readCellar198<Found199>(owner, section)?.rows ?? []) all.set(row.id, row); return [...all.values()]; };
/** 204: whether all their wines have been read; until then nobody can say that one is not among them. */
export const mineRead204 = (owner: string | null | undefined): boolean => Boolean(owner && cache?.owner === owner);
export const useFoundMine199 = (owner: string | null, query: string): Found199[] => { const [held, setHeld] = useState(() => cache?.owner === owner ? cache : null), [turn, setTurn] = useState(0), typing = query.trim().length >= 2;
  useEffect(() => { const again = () => setTurn(value => value + 1); window.addEventListener(WRITTEN199, again); return () => window.removeEventListener(WRITTEN199, again); }, []);
  useEffect(() => { if (!owner) return; let live = true;
    void import('@/integrations/supabase/client').then(({ supabase }) => allRows199<Found199>((from, to) => supabase.from('user_wines').select('id,name,producer,vintage,region,grape_varieties,rating,status,quantity,kind:place_details->>wine_type,liked:place_details->>matchrim_liked202,score:place_details->matchrim_own_score202,said:place_details->>matchrim_said_day202,day:place_details->>matchrim_rating_at' as 'id').eq('user_id', owner).order('id').range(from, to)))
      .then(wines => { if (!live) return; const now = { owner, wines }; cache = now; changed203 = false; setHeld(now); }, () => { if (live) setHeld(before => before?.owner === owner ? before : { owner, wines: fromPhone(owner) }); });
    return () => { live = false; }; }, [owner, turn]);
  const known = held?.owner === owner ? held.wines : null, phone = useMemo(() => owner && typing && !known && !changed203 ? fromPhone(owner) : null, [owner, typing, known]);
  return useMemo(() => findMine199(known ?? phone ?? [], query), [known, phone, query]); };
