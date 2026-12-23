import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import type { HomeWine198 } from '@/utils/homeWines198';

/** The wines with a bottle at home; null while it is not known (or could not be asked). */
export const useHomeWines198 = (userId: string | undefined, on: boolean) => { const [wines, setWines] = useState<HomeWine198[] | null>(null);
  useEffect(() => { setWines(null); if (!on || !userId) return; let live = true;
    void supabase.from('user_wines').select('id,name,producer,vintage,region,country,grape_varieties,quantity,place_details').eq('user_id', userId).eq('status', 'collection')
      .or('quantity.gt.0,quantity.is.null').order('created_at', { ascending: false }).limit(300).then(({ data, error }) => { if (live && !error) setWines((data ?? []) as HomeWine198[]); });
    return () => { live = false; }; }, [userId, on]);
  return wines; };
