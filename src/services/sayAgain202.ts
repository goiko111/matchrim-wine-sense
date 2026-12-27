import { supabase } from '@/integrations/supabase/client';
import type { Json } from '@/integrations/supabase/types';
import { ratedWinesChanged168 } from '@/hooks/useRatedWines157';
import { readSoon200, saveOnRow200, teachFromRating200, tellTaught200 } from '@/services/teach200';
import { localAccount198 } from '@/utils/matchrimLocalOwner';
import { opinion202, type Opinion202 } from '@/utils/ownScore202';
import { flavour200, rated202, type Rated200 } from '@/utils/teach200';

const said202 = ({ state, score }: Opinion202) => `${state}|${score?.value ?? ''}`;
/** 202: the number that a notice of «Mis vinos» offers to bring back or to save («Deshacer», «Guardar 45»). The wine was looked for among
 *  those of the tab on screen: from another tab, or from Home, their number was lost. It is read again by its id and written on it as it is.
 *  `left`: how that rating left the wine; if something else has been said of it since, that stays. `day`: the one it was said, if it comes back.
 *  Once saved, the wine as it was and the day written. Null if somebody else has signed in meanwhile: it is not theirs to read. */
export const sayAgain202 = async (ownerId: string, wineId: string, said: { score: number; estimate: number | null }, left: Opinion202, day?: string): Promise<'since' | 'failed' | { was: Rated200; at: string } | null> => {
  const at = day ?? new Date().toISOString(); let since = false;
  const save = async () => {
    const { data, error } = await readSoon200(() => supabase.from('user_wines').select('*').eq('id', wineId).eq('user_id', ownerId).limit(1).retry(false)), wine = data?.[0] as Rated200 | undefined;
    if (error || !wine) return 'failed' as const;
    // Tried again, it may have arrived already: only the answer was lost.
    const saved = opinion202(wine).score?.value === said.score ? { data: wine, error: null, row: wine, patch: { use_for_profile_training: Boolean(wine.use_for_profile_training), place_details: wine.place_details as Json } }
      : await saveOnRow200(ownerId, wine, row => { if (said202(opinion202(row)) !== said202(left)) { since = true; throw new Error('Changed since'); } return rated202(row, said, at); }, 'id');
    if (saved.error || !saved.data) return 'failed' as const;
    ratedWinesChanged168();
    if (flavour200(saved.row)) tellTaught200(wineId, { sensory_attributes: saved.row.sensory_attributes as Json, ...saved.patch }, 'first'); else void teachFromRating200(ownerId, wineId, 'first');
    return { was: saved.row, at };
  };
  const done = await save().catch(() => since ? 'since' as const : 'failed' as const);
  return localAccount198() === ownerId ? done : null;
};
