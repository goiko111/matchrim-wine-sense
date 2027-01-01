import { useEffect } from 'react';
import { toast } from 'sonner';
import { saveStoreWine196, type SaveResult196 } from '@/components/NativeSaveChoice142';
import { useRatedWines157 } from '@/hooks/useRatedWines157';
import { supabase } from '@/integrations/supabase/client';
import { readSoon200 } from '@/services/teach200';
import { offline198, refused208 } from '@/utils/keptSession198';
import { localAccount198 } from '@/utils/matchrimLocalOwner';
import { saidAfter208, type Said202 } from '@/utils/ownScore202';
import { changeOrder207, dayOf207, dropOrder207, readOrdered207, settled207, useOrdered207, type Ordered207 } from '@/utils/ordered207';
import { holds216 } from '@/utils/startOver216';
import { inLine201, tellLate201 } from '@/utils/turn201';

/** 207: what they said of the wine they asked for, kept in Mis vinos as any other, with where, how much and when. `gone`: the bottle of their own is no longer there. `at`: when they said it (208). */
export const saveOrdered207 = async (owner: string, order: Ordered207, said: Said202, at?: number): Promise<SaveResult196 & { gone?: boolean }> => {
  const wine = { said208: at, name: order.name, producer: order.producer, vintage: order.vintage, region: order.region, country: order.country, grapes: order.grapes, photo: order.photo, type: order.type, storeId: order.storeId, storeSlug: order.storeSlug };
  if (!order.rowId) return saveStoreWine196(owner, { ...wine, source: 'menu', seen201: { place: order.place, price: order.price, details: order.details as { [key: string]: string | number | null } }, drunk207: dayOf207(order.at) }, 'tasted', said, undefined, order.id);
  // It may have been corrected since: the entry holds, not the name it had.
  const { data, error } = await readSoon200(() => supabase.from('user_wines').select('id,name,producer,vintage').eq('id', order.rowId).eq('user_id', owner).limit(1).retry(false)); if (error) return { ok: false, refused: refused208(error) }; const row = data?.[0]; if (!row) return { ok: false, gone: true };
  return saveStoreWine196(owner, { ...wine, name: row.name, producer: row.producer, vintage: row.vintage }, 'tasted', said, row.id); };

/** Mounted once: a wine that has been rated somewhere else since it was asked for (in Mis vinos, from a search) is not asked about again, nor announced. */
export const useSettled207 = (owner: string | null | undefined) => { const orders = useOrdered207(owner), open = orders.some(order => !order.said), rated = useRatedWines157(open);
  useEffect(() => { if (!owner || !open || !rated.length) return;
    for (const order of orders) { if (order.said) continue;
      const since = rated.filter(row => { const at = (row.place_details as { matchrim_rating_at?: unknown } | null)?.matchrim_rating_at; return typeof at === 'string' && Date.parse(at) > order.at; });
      if (settled207(order, orders, since)) changeOrder207(owner, order.id, { said: true }); } }, [owner, orders, rated, open]); };

/** 208: an answer kept on the phone goes to Mis vinos, one at a time and only for the account it is of. What stops it for now (no network, a server that is down) leaves it as it
 *  was; what the server would not have is not sent again by itself, and Inicio says so. `late`: they said it some time ago, and may have rated the wine somewhere else since: that holds. */
export const sendOrdered208 = (owner: string, id: string, late = false): Promise<Awaited<ReturnType<typeof saveOrdered207>>> => inLine201(owner, 'ordered208', async () => {
  const orders = readOrdered207(owner), order = orders.find(item => item.id === id), waits = order?.waits; if (!order || !waits) return { ok: true };
  if (offline198() || localAccount198() !== owner || holds216(owner)) return { ok: false }; // 216: they are starting over, and it would be back a moment after being deleted
  const { data, error } = late ? await readSoon200(() => supabase.from('user_wines').select('id,region,grape_varieties,rating,name,producer,place_details,vintage,created_at,consumption_date').eq('user_id', owner).not('rating', 'is', null)
    .gt('place_details->>matchrim_rating_at', new Date(waits.at).toISOString()).limit(1000).retry(false)) : { data: [], error: null };
  const result = error ? { ok: false, refused: refused208(error) } : settled207(order, orders, (data ?? []).filter(row => saidAfter208(row, waits.at))) ? { ok: true } : await saveOrdered207(owner, order, waits.said, waits.at);
  if (localAccount198() !== owner) return { ok: false }; // the account went meanwhile: what was answered to nobody says nothing
  const now = readOrdered207(owner).find(item => item.id === id); if (result.ok) { tellLate201(); if (!now) toast.message(`«${order.name}» ya había llegado a Mis vinos. Si no lo quieres, quítalo allí.`); }
  if (now?.waits?.at !== waits.at) return result; // they have said something else meanwhile, which is still to be sent
  if ('gone' in result && result.gone) { dropOrder207(owner, id); toast.message(`«${order.name}» ya no está en Mis vinos: no hemos guardado qué te pareció.`, { duration: 7000 }); }
  else if (result.ok || result.refused) changeOrder207(owner, id, { waits: result.ok ? undefined : { ...waits, refused: true } });
  return result; }).catch(() => ({ ok: false }));

const passing208 = new Set<string>();
/** All of them, in the order they were said. At the first one that cannot go, the rest wait for the next time. */
export const sendAll208 = async (owner: string): Promise<void> => { if (passing208.has(owner) || offline198() || holds216(owner)) return; passing208.add(owner);
  try { for (const { id } of readOrdered207(owner).filter(item => item.waits && !item.waits.refused).sort((one, two) => one.waits!.at - two.waits!.at)) { const sent = await sendOrdered208(owner, id, true); if (!sent.ok && !sent.refused && !sent.gone) return; } } finally { passing208.delete(owner); } };
/** Mounted once: on opening the app, on coming back to it and when the network is back. */
export const useSend208 = (owner: string | null | undefined) => { useEffect(() => { if (!owner) return; const go = () => { if (!document.hidden) void sendAll208(owner); };
  go(); window.addEventListener('online', go); document.addEventListener('visibilitychange', go); return () => { window.removeEventListener('online', go); document.removeEventListener('visibilitychange', go); }; }, [owner]); };
