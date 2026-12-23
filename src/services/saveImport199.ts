import { supabase } from '@/integrations/supabase/client';
import { allRows199 } from '@/utils/allRows199';
import type { Mine199, row199 } from '@/utils/importWines199';

export const loadMine199 = (ownerId: string) => allRows199<Mine199>((from, to) => supabase.from('user_wines').select('id,name,producer,vintage').eq('user_id', ownerId).order('id').range(from, to));

type Row199 = ReturnType<typeof row199>;
/** A hundred at a time. `left`: how many were not saved, when it was cut; trying again looks first at what is there. */
export const saveImport199 = async (rows: readonly Row199[], onStep: (done: number) => void): Promise<{ ids: string[]; had: number; left: number }> => { const ids: string[] = []; let had = 0;
  for (let from = 0; from < rows.length; from += 100) { const batch = rows.slice(from, from + 100); let failed: { code?: string } | null = null;
    try { const { data, error } = await supabase.from('user_wines').insert(batch).select('id'); if (error) failed = error; else ids.push(...(data ?? []).map(row => row.id)); } catch { failed = {}; }
    // One of the hundred was there already (written in another way): the others are saved one by one.
    if (failed?.code === '23505') { failed = null; for (const row of batch) { try { const { data, error } = await supabase.from('user_wines').insert([row]).select('id'); if (error?.code === '23505') had += 1; else if (error) { failed = error; break; } else ids.push(...(data ?? []).map(item => item.id)); } catch { failed = {}; break; } } }
    if (failed) return { ids, had, left: rows.length - ids.length - had }; onStep(ids.length + had); }
  return { ids, had, left: 0 }; };
const KEY = (ownerId: string) => `matchrim.import199.${ownerId}`, MONTH = 30 * 86_400_000;
/** Which wines came from the last file: whoever sees later that it was the wrong one can take them away together. */
export const keepImport199 = (ownerId: string, ids: readonly string[], now = Date.now()) => { try { if (ids.length) localStorage.setItem(KEY(ownerId), JSON.stringify({ at: now, ids })); else localStorage.removeItem(KEY(ownerId)); } catch { /* one by one, then */ } };
export const lastImport199 = (ownerId: string, now = Date.now()): string[] => { try { const kept = JSON.parse(localStorage.getItem(KEY(ownerId)) ?? 'null') as { at?: unknown; ids?: unknown } | null;
  return kept && typeof kept.at === 'number' && now - kept.at < MONTH && Array.isArray(kept.ids) ? kept.ids.filter((id): id is string => typeof id === 'string') : []; } catch { return []; } };
/** «Deshacer»: only what this file brought. Says how many are still there. */
export const undoImport199 = async (ownerId: string, ids: readonly string[]): Promise<string[]> => { let left = [...ids];
  while (left.length) { try { const { error } = await supabase.from('user_wines').delete().eq('user_id', ownerId).in('id', left.slice(0, 100)); if (error) return left; } catch { return left; } left = left.slice(100); }
  return left; };
