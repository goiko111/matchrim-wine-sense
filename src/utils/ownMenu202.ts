import type { Opinion202 } from './ownScore202';
import { menuVerdictCertain140, menuVerdictRank139, type MenuVerdict139 } from './menuEstimates139';
import { matchrimLine202, order202, ownText202, yours202 } from './ownShow202';

// 202: a list with a wine that is a 95 for the person showed it as a 61, below others they have never tried. What they said goes with each line:
// their number is the one on the row, on the photo and in the choice, and what they did not like is never the choice.
export type SaidVerdict202 = MenuVerdict139 & { own202?: Opinion202; matchrim202?: number | null };
export const saidVerdict202 = (verdict: MenuVerdict139, own: Opinion202 | null): SaidVerdict202 => { if (!own?.state) return verdict;
  const known = menuVerdictCertain140(verdict), matchrim202 = known ? verdict.score : null; if (!own.score) return { ...verdict, own202: own, matchrim202 };
  // A line that Winerim does not know, or not yet, already has a number: theirs.
  return known ? { ...verdict, score: own.score.value, own202: own, matchrim202 } : { kind: 'verified', title: 'Tu nota', score: own.score.value, own202: own, matchrim202 }; };
/** The order of menuVerdictRank139 with what they said in it. A line without any number stays at the end, with the reason it has none. */
export const saidRank202 = (verdict: SaidVerdict202): number => { const own = verdict.own202 ?? null, plain = menuVerdictRank139(verdict); if (!own || !menuVerdictCertain140(verdict)) return plain;
  const rank = order202(own, verdict.matchrim202 ?? null); return own.state === 'not_for_me' ? (own.score?.value ?? 0) / 100 : rank < 0 ? plain : 2000 + rank; };
export const sortSaid202 = <T extends { verdict: SaidVerdict202 }>(rows: readonly T[]): T[] => rows.map((row, at) => ({ row, at, rank: saidRank202(row.verdict) })).sort((a, b) => b.rank - a.rank || a.at - b.at).map(({ row }) => row);
/** The line of what they said: «Tu nota · Matchrim calculaba 61», «Ya lo probaste y te gustó». */
export const saidLine202 = (verdict: SaidVerdict202): string | null => { const own = verdict.own202; if (!own) return null;
  return own.score ? [yours202(own), matchrimLine202(own, verdict.matchrim202 ?? null)].filter(Boolean).join(' · ') : ownText202(own).replace(/^y/, 'Y'); };
