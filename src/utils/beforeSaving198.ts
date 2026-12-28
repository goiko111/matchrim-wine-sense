import type { LabelSaveBatch } from './labelScanSave';
import { sameSaved196 } from './sameSaved196';

// 198: several wines saved at once were added without looking: one the person already had was there twice, and so was one
// whose saving was cut (the phone locked, another tab) and tried again. The wines with those names are asked for first.
export type Place198 = 'wishlist' | 'tasted' | 'collection';
export type Mine198 = { id: string; name: string; producer: string | null; vintage: number | null; status: string | null; rating: string | null };
/** `mine`: null when it could not be asked. Then nothing is sent: what may already be there would be repeated. */
export const beforeSaving198 = (batch: Pick<LabelSaveBatch, 'wines' | 'results'>, mine: readonly Mine198[], ownerId: string): { results: LabelSaveBatch['results']; had: Array<Place198 | undefined> } => {
  const had: Array<Place198 | undefined> = [], taken = new Set<string>(batch.results.flatMap(result => result?.status === 'saved' ? [result.rowId] : []));
  const results = batch.wines.map((wine, index): LabelSaveBatch['results'][number] => { const before = batch.results[index]; if (before?.status === 'saved') return before;
    const row = sameSaved196(mine.filter(item => item.name === wine.nombre && !taken.has(item.id)), { producer: wine.productor, vintage: wine.anada });
    // One that was not known to be saved, and is not there, is still to be saved.
    if (!row) return before?.status === 'ambiguous' ? undefined : before;
    taken.add(row.id); if (before?.status !== 'ambiguous') had[index] = row.status === 'tasted' || row.status === 'collection' ? row.status : 'wishlist';
    return { status: 'saved', rowId: row.id, ownerId }; });
  return { results, had }; };
/** `name=in.("…","…")`, with commas, brackets and quotes inside a name taken for what they are. */
export const namesIn198 = (names: readonly string[]) => `(${[...new Set(names)].map(name => `"${name.replace(/["\\]/g, '\\$&')}"`).join(',')})`;
/** What is said when it ends: the ones added now and the ones that were already there. */
export const savedSaid198 = (had: ReadonlyArray<Place198 | undefined>, total: number, name204?: string | null) => { const before = had.filter(Boolean).length, added = total - before;
  const where = { wishlist: 'en Por probar', tasted: 'en Probados', collection: 'en casa' } as const, only = had.find(Boolean);
  if (!before) return total === 1 ? `${name204?.trim() || 'Vino'} guardado en Por probar` : `${total} vinos guardados en Por probar`;
  if (total === 1) return `Ya lo tenías ${where[only as Place198]}`;
  return added ? `${added === 1 ? '1 vino guardado' : `${added} vinos guardados`} en Por probar. ${before === 1 ? `Otro ya lo tenías ${where[only as Place198]}` : `Otros ${before} ya los tenías`}` : 'Ya los tenías todos en Mis vinos'; };
