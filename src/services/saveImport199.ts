import { supabase } from '@/integrations/supabase/client';
import { allRows199 } from '@/utils/allRows199';
import type { Mine199, row199 } from '@/utils/importWines199';
import { offline198 } from '@/utils/keptSession198';

// Without network the library waits half a minute before saying so. And under another account's session the server does not
// fail, it answers that there is nothing: «no se ha guardado ninguno» when half of them were there.
const reach199 = async (ownerId: string) => !offline198() && (await supabase.auth.getSession()).data.session?.user.id === ownerId;
export const loadMine199 = async (ownerId: string): Promise<Mine199[]> => { if (!await reach199(ownerId)) throw new Error('offline'); return allRows199<Mine199>((from, to) => supabase.from('user_wines').select('id,name,producer,vintage').eq('user_id', ownerId).order('id').range(from, to)); };

type Row199 = ReturnType<typeof row199>;
/** A hundred at a time. `cut`: something did not arrive, or nobody knows whether it did; `had`: already there, written in another way. */
export const saveImport199 = async (rows: readonly Row199[], onStep: (done: number) => void): Promise<{ had: number; cut: boolean }> => { let had = 0;
  for (let from = 0; from < rows.length; from += 100) { if (offline198()) return { had, cut: true }; const batch = rows.slice(from, from + 100); let failed: { code?: string } | null = null;
    try { const { error } = await supabase.from('user_wines').insert(batch); failed = error; } catch { failed = {}; }
    // One of the hundred was there already: the others are saved one by one.
    if (failed?.code === '23505') { failed = null; for (const row of batch) { try { const { error } = await supabase.from('user_wines').insert([row]); if (error?.code === '23505') had += 1; else if (error) { failed = error; break; } } catch { failed = {}; break; } } }
    if (failed) return { had, cut: true }; onStep(Math.min(rows.length, from + 100)); }
  return { had, cut: false }; };
const KEY = (ownerId: string) => `matchrim.import199.${ownerId}`, MONTH = 30 * 86_400_000;
/** The last file brought: whoever sees days later that it was the wrong one can take its wines away together. */
export const keepImport199 = (ownerId: string, last: { id: string; files: string; done: boolean } | null, now = Date.now()) => { try { if (last) localStorage.setItem(KEY(ownerId), JSON.stringify({ at: now, ...last, files: last.files.slice(0, 400) })); else localStorage.removeItem(KEY(ownerId)); } catch { /* one by one, then */ } };
export const lastImport199 = (ownerId: string, now = Date.now()): { id: string; files: string; done: boolean } | null => { try { const kept = JSON.parse(localStorage.getItem(KEY(ownerId)) ?? 'null') as { at?: unknown; id?: unknown; files?: unknown; done?: unknown } | null;
  return kept && typeof kept.at === 'number' && now - kept.at < MONTH && typeof kept.id === 'string' && kept.id ? { id: kept.id, files: String(kept.files ?? ''), done: kept.done === true } : null; } catch { return null; } };
/** Each wine carries the mark of the file that brought it: also the ones whose answer was lost on the way. */
export const countImport199 = async (ownerId: string, id: string): Promise<number | null> => { try { if (!await reach199(ownerId)) return null; const { count, error } = await supabase.from('user_wines').select('id', { count: 'exact', head: true }).eq('user_id', ownerId).filter('place_details->>import199', 'eq', id); return error ? null : count ?? 0; } catch { return null; } };
/** «Deshacer»: only what this file brought. False when it could not be done. */
export const undoImport199 = async (ownerId: string, id: string): Promise<boolean> => { try { if (!await reach199(ownerId)) return false; const { error } = await supabase.from('user_wines').delete().eq('user_id', ownerId).filter('place_details->>import199', 'eq', id); return !error; } catch { return false; } };
