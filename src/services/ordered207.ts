import { useEffect } from 'react';
import { saveStoreWine196, type SaveResult196 } from '@/components/NativeSaveChoice142';
import { useRatedWines157 } from '@/hooks/useRatedWines157';
import { supabase } from '@/integrations/supabase/client';
import { readSoon200 } from '@/services/teach200';
import type { Said202 } from '@/utils/ownScore202';
import { ownRow202 } from '@/utils/ownRating184';
import { apart191 } from '@/utils/twinWines191';
import { yearOf196 } from '@/utils/sameSaved196';
import { changeOrder207, dayOf207, useOrdered207, type Ordered207 } from '@/utils/ordered207';

/** 207: what they said of the wine they asked for, kept in Mis vinos as any other, with where, how much and when. `gone`: the bottle of their own is no longer there. */
export const saveOrdered207 = async (owner: string, order: Ordered207, said: Said202): Promise<SaveResult196 & { gone?: boolean }> => {
  const wine = { name: order.name, producer: order.producer, vintage: order.vintage, region: order.region, country: order.country, grapes: order.grapes, photo: order.photo, type: order.type, storeId: order.storeId, storeSlug: order.storeSlug };
  if (!order.rowId) return saveStoreWine196(owner, { ...wine, source: 'menu', seen201: { place: order.place, price: order.price, details: order.details as { [key: string]: string | number | null } }, drunk207: dayOf207(order.at) }, 'tasted', said, undefined, order.id);
  // It may have been corrected since: the entry holds, not the name it had.
  const { data, error } = await readSoon200(() => supabase.from('user_wines').select('id,name,producer,vintage').eq('id', order.rowId).eq('user_id', owner).limit(1).retry(false)); if (error) return { ok: false }; const row = data?.[0]; if (!row) return { ok: false, gone: true };
  return saveStoreWine196(owner, { ...wine, name: row.name, producer: row.producer, vintage: row.vintage }, 'tasted', said, row.id); };

/** Mounted once: a wine that has been rated somewhere else since it was asked for (in Mis vinos, from a search) is not asked about again, nor announced. */
export const useSettled207 = (owner: string | null | undefined) => { const orders = useOrdered207(owner), open = orders.some(order => !order.said), rated = useRatedWines157(open);
  useEffect(() => { if (!owner || !open || !rated.length) return;
    for (const order of orders) { if (order.said) continue;
      const since = rated.filter(row => { const at = (row.place_details as { matchrim_rating_at?: unknown } | null)?.matchrim_rating_at; return typeof at === 'string' && Date.parse(at) > order.at; }), type = { name: order.name, place_details: order.type ? { wine_type: order.type } : {} } as Parameters<typeof apart191>[1];
      // The red and the white of a house may be called the same, and so may two harvests: having told one is not having told the other.
      const its = since.filter(row => !apart191(row as Parameters<typeof apart191>[0], type) && (row.vintage == null || order.vintage === null || yearOf196(row.vintage) === order.vintage) && !orders.some(other => other.id === row.id && other !== order));
      if (since.some(row => row.id === order.rowId) || (!order.rowId && ownRow202(its, order))) changeOrder207(owner, order.id, { said: true }); } }, [owner, orders, rated, open]); };
