import { supabase } from '@/integrations/supabase/client';
import { bottleAdvice191 } from './bottleAdvice191';
import { ownBottles197, type OwnWine197 } from './ownWines197';

const within = <T,>(work: Promise<T>, ms: number): Promise<T | null> => { let timer: ReturnType<typeof setTimeout> | undefined;
  return Promise.race([work.catch(() => null), new Promise<null>(resolve => { timer = setTimeout(() => resolve(null), ms); })]).finally(() => clearTimeout(timer)); };
/** The person's wines and when to drink each bottle. Null when they cannot be read: then the question goes as before. */
export const ownWines197 = async (ownerId: string, signal: AbortSignal, wait = 4500): Promise<{ wines: OwnWine197[]; advice: ReadonlyMap<string, string> } | null> => {
  const read = await within(Promise.resolve(supabase.from('user_wines').select('id,name,producer,vintage,region,grape_varieties,rating,status,quantity,place_details,updated_at').eq('user_id', ownerId)
    // 199: in a big cellar, the bottles at home before the others («collection» is the first by name).
    .order('status').order('updated_at', { ascending: false }).limit(300).abortSignal(signal)), 6000);
  if (!read || read.error || !read.data || signal.aborted) return null;
  const wines = read.data as unknown as OwnWine197[], advice = new Map<string, string>();
  // When Winerim says from when to drink a bottle, that goes too: eight bottles at most, and never a long wait.
  const queue = wines.filter(wine => ownBottles197(wine) > 0 && wine.vintage).slice(0, 8);
  const worker = async () => { for (let wine = queue.shift(); wine && !signal.aborted; wine = queue.shift()) { const found = await bottleAdvice191(wine, null, signal).catch(() => null); if (found) advice.set(wine.id, found.advice.text); } };
  await within(Promise.all([worker(), worker(), worker()]), wait);
  return signal.aborted ? null : { wines, advice }; };
