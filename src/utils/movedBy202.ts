import { calculateLearnedMatchrimProfile, type TrainableWine } from './matchrimLearningPlatform';
import { opinion202, withOpinion202 } from './ownScore202';
import { moved202 } from './ownShow202';
import { learntFrom202, type ScanProfileSnapshot } from './scanProfile';

/** What was said of the wine before, with whether it counted. */
export type Was202 = { rating?: string | null; place_details?: unknown; use_for_profile_training?: boolean | null };
const dayOf = (value: unknown): string | null => { const day = value && typeof value === 'object' ? (value as Record<string, unknown>).matchrim_rating_at : null; return typeof day === 'string' && Number.isFinite(Date.parse(day)) ? day : null; };

/** Where the tastes have moved because of one wine: the profile as it is, beside the one that the same ratings give without what has just been
 *  said of it (`was`: what was said before, if anything), both counted from the same day. The profile of a moment ago was compared before, and
 *  the first rating in months makes the others count less: that was told as if the new wine had done it.
 *  `day`: the one of the new rating. A profile that was read before it has nothing to say. */
export const movedBy202 = (now: ScanProfileSnapshot | null, wineId: string, was: Was202 | null = null, day: string | null = null): string | null => {
  const from = learntFrom202(now), wine = from?.training.find(row => row.id === wineId); if (!from || !wine || (day !== null && dayOf(wine.place_details) !== day)) return null;
  const said = opinion202(wine), at = dayOf(was?.place_details), days = from.training.flatMap(row => { const time = Date.parse(row.updated_at || row.created_at || ''); return Number.isFinite(time) ? [time] : []; });
  const before = from.training.flatMap((row): TrainableWine[] => row !== wine ? [row] : !was?.rating || !was.use_for_profile_training ? []
    : [{ ...wine, rating: was.rating as TrainableWine['rating'], created_at: at, updated_at: at, place_details: withOpinion202({ ...(wine.place_details as object), matchrim_rating_at: at }, opinion202(was)) }]);
  const profile = calculateLearnedMatchrimProfile(from.base, before, days.length ? { reference: Math.max(...days) } : {}).profile, taste = wine.sensory_attributes;
  // What they liked can only bring them towards it, and what they did not, away from it: the rest is the sum settling.
  const side = said.state === 'not_for_me' ? 'away' as const : said.state === 'love' || said.state === 'liked' ? 'toward' as const : null;
  return moved202(profile, now!.profile, side && taste ? { side, wine: { potente: taste.potencia, acidez: taste.acidez, dulce: taste.dulzura, tanico: taste.taninos, afrutado: taste.afrutado } } : null); };
