import { bareName202, ownRow202 } from './ownRating184';
import { nearby202 } from './ownShow202';
import { yearOf196 } from './sameSaved196';
import { colour200 } from './teach200';

// 215 (31-dic-2026): one keeps a wine in «Por probar» to order it some day, and the day it was on the list in front nothing said so. The same wine by the rule of
// what they have rated (name and winery, any year, not of another colour). One that they have already rated says that instead, and is no longer to be tried.
export type Wanted215 = { id: string; name: string; producer?: string | null; vintage?: number | null; kind?: string | null; created_at?: string | null };
type Wine215 = { name?: string | null; producer?: string | null; type?: string | null };
const kept = new WeakMap<object, (Wanted215 & { rating: 'ok' })[]>();
/** `rating` is only what the rule of ownRow202 asks a row to have. */
const rowsOf = (rows: readonly Wanted215[]) => { let own = kept.get(rows); if (!own) kept.set(rows, own = rows.map(row => ({ ...row, rating: 'ok' as const }))); return own; };

export const wantedRow215 = (rows: readonly Wanted215[], wine: Wine215): Wanted215 | null => { if (!rows.length || !bareName202(wine.name)) return null;
  const colour = colour200(wine.type), near = nearby202(rowsOf(rows), wine) as (Wanted215 & { rating: 'ok' })[];
  return ownRow202(colour ? near.filter(row => { const its = colour200(row.kind); return !its || its === colour; }) : near, wine); };

/** «En tu lista Por probar», and the harvest they wrote down when the one on the list is another. */
export const wantedText215 = (row: Wanted215, vintage?: string | number | null): string => { const own = yearOf196(row.vintage), here = yearOf196(vintage);
  return `En tu lista Por probar${own && here && own !== here ? `, del ${own}` : ''}`; };
/** Whether what is saved is this very bottle, as sameSaved196 takes it: another harvest can still be saved apart. */
export const sameHarvest215 = (row: Wanted215, vintage?: string | number | null): boolean => { const own = yearOf196(row.vintage), here = yearOf196(vintage); return !own || !here || own === here; };

/** The names of the ones on this list, for the line that says there are: two, and how many more. */
export const wantedNames215 = (names: readonly string[]): string => { const all = [...new Set(names.map(name => name.trim()).filter(Boolean))]; if (all.length <= 1) return all[0] ?? '';
  const first = all.length > 3 ? all.slice(0, 2) : all.slice(0, -1), last = all.length > 3 ? `${all.length - 2} más` : all[all.length - 1];
  return `${first.join(', ')} ${/^(?:h?i)(?![aeou])/i.test(last.normalize('NFD').replace(/[̀-ͯ]/g, '')) ? 'e' : 'y'} ${last}`; };
