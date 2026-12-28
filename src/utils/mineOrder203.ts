import { opinion202, STATES202, type Opinion202 } from './ownScore202';
import { ownOpinion202 } from './ownShow202';

// 203: a month after giving their numbers, a person had no way of seeing their best wines: «Probados» only went by date.
type Row203 = { rating?: string | null; name: string; producer?: string | null; vintage?: number | null; created_at: string; place_details?: unknown };
/** Where an opinion goes from 100 to 0: their number or, if they only touched a face, the middle of its stretch. Null if they have said nothing. */
export const rank203 = (own: Opinion202 | null): number | null => { if (own?.score) return own.score.value;
  const known = STATES202.find(({ state }) => state === own?.state); return known ? (known.from + known.to) / 2 : null; };
/** The best first and, at the end, the ones not rated. Two alike stay as they came: the newest first. A bottle not rated goes with what they said
 *  of that wine in another one, which is what its card shows. */
export const byOwnNote203 = <T extends Row203>(rows: readonly T[]): T[] => rows.map((row, at) => ({ row, at, rank: rank203(row.rating ? opinion202(row) : ownOpinion202(rows, row)) ?? -1 }))
  .sort((one, two) => two.rank - one.rank || one.at - two.at).map(({ row }) => row);
/** With four wines everything is in sight, and if all are worth the same there is nothing to order. */
export const canOrder203 = (rows: readonly Row203[]): boolean => { if (rows.length < 5) return false; let first: number | null = null;
  for (const row of rows) { const rank = row.rating ? rank203(opinion202(row)) : null; if (rank === null) continue; if (first === null) first = rank; else if (rank !== first) return true; } return false; };
/** The order they chose, while the app is open: going to see another tab and coming back does not undo it. */
export const kept203 = { byNote: false };
