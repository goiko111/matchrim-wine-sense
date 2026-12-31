import { useEffect, useState } from 'react';
import { allRows199 } from '@/utils/allRows199';
import { colour200 } from '@/utils/teach200';
import { readCellar198 } from '@/utils/privateDraft198';
import { WRITTEN199 } from '@/utils/ratedEvent168';
import type { Wanted215 } from '@/utils/wanted215';

// 215: what the person has in «Por probar» and has not rated, to find it in a list. Read when there is a list on screen and after each change of theirs (the reads of the
// last half minute are answered from memory, readCache174); meanwhile, and without a connection, what the phone keeps of «Mis vinos».
const NONE: Wanted215[] = [];
type Kept = Wanted215 & { rating?: string | null; place_details?: unknown };
/** Its colour: the one of its sheet or, for what was saved from a list, the one that the list said. Without it, the white of a house was also its red. */
const colour = (sheet: unknown, list: unknown) => colour200(sheet) ?? colour200(list);
const fromPhone = (owner: string): Wanted215[] => (readCellar198<Kept>(owner, 'wishlist')?.rows ?? []).filter(row => !row.rating)
  .map(({ id, name, producer, vintage, place_details, created_at }) => { const more = place_details as Record<string, unknown> | null; return { id, name, producer, vintage, created_at, kind: colour(more?.wine_type, more?.scanned_type) }; });
export const useWanted215 = (owner: string | null, enabled: boolean): Wanted215[] => { const [held, setHeld] = useState<{ owner: string; rows: Wanted215[] } | null>(null), [turn, setTurn] = useState(0);
  useEffect(() => { if (!enabled) return; const again = () => setTurn(value => value + 1); window.addEventListener(WRITTEN199, again); window.addEventListener('online', again);
    return () => { window.removeEventListener(WRITTEN199, again); window.removeEventListener('online', again); }; }, [enabled]);
  useEffect(() => { if (!owner || !enabled) return; let live = true;
    setHeld(before => before?.owner === owner ? before : { owner, rows: fromPhone(owner) }); // at once: with bad coverage the answer takes seconds, and the list is already being read
    void import('@/integrations/supabase/client').then(({ supabase }) => allRows199<Wanted215 & { scanned?: string | null }>((from, to) => supabase.from('user_wines').select('id,name,producer,vintage,created_at,kind:place_details->>wine_type,scanned:place_details->>scanned_type' as 'id').eq('user_id', owner).eq('status', 'wishlist').is('rating', null).order('id').range(from, to)))
      .then(rows => { if (live) setHeld({ owner, rows: rows.map(({ scanned, ...row }) => ({ ...row, kind: colour(row.kind, scanned) })) }); }, () => undefined);
    return () => { live = false; }; }, [owner, enabled, turn]);
  return enabled && held?.owner === owner ? held.rows : NONE; };
