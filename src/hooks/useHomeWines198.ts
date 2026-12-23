import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { HOME_LIMIT198, type HomeWine198 } from '@/utils/homeWines198';

/** The wines with a bottle at home; null while it is not known. */
export const useHomeWines198 = (owner: string | null) => { const [answer, setAnswer] = useState<{ owner: string; wines: HomeWine198[] | null } | null>(null), [turn, setTurn] = useState(0);
  useEffect(() => { if (!owner) return; let live = true;
    void supabase.from('user_wines').select('id,name,producer,vintage,region,country,grape_varieties,quantity,rating,image_url,place_details,sensory_attributes').eq('user_id', owner).eq('status', 'collection')
      .or('quantity.gt.0,quantity.is.null').order('created_at', { ascending: false }).limit(HOME_LIMIT198).then(({ data, error }) => { if (live) setAnswer({ owner, wines: error ? null : (data ?? []) as unknown as HomeWine198[] }); }, () => { if (live) setAnswer({ owner, wines: null }); });
    return () => { live = false; }; }, [owner, turn]);
  const mine = answer && answer.owner === owner ? answer : null; // never another account's
  return { wines: mine?.wines ?? null, failed: Boolean(mine && !mine.wines), again: () => { setAnswer(null); setTurn(value => value + 1); } }; };
