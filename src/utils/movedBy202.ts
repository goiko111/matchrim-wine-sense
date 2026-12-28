import { calculateLearnedMatchrimProfile, type TrainableWine } from './matchrimLearningPlatform';
import type { MatchrimProfileLike } from './matchrimPassport';
import { opinion202, STATES202, withOpinion202 } from './ownScore202';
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
  return movedOf203(from, now!.profile, wine, was); };
/** How far a profile is from a wine. */
const far205 = (from: MatchrimProfileLike | null, taste: NonNullable<TrainableWine['sensory_attributes']>): number => from ? (Number(from.potente) - Number(taste.potencia)) ** 2 + (Number(from.acidez) - Number(taste.acidez)) ** 2
  + (Number(from.dulce) - Number(taste.dulzura)) ** 2 + (Number(from.tanico) - Number(taste.taninos)) ** 2 + (Number(from.afrutado) - Number(taste.afrutado)) ** 2 : Infinity;
const movedOf203 = (from: { base: MatchrimProfileLike; training: readonly TrainableWine[] }, now: MatchrimProfileLike | null, wine: TrainableWine, was: Was202 | null): string | null => {
  const said = opinion202(wine), at = dayOf(was?.place_details), days = from.training.flatMap(row => { const time = Date.parse(row.updated_at || row.created_at || ''); return Number.isFinite(time) ? [time] : []; });
  const before = from.training.flatMap((row): TrainableWine[] => row !== wine ? [row] : !was?.rating || !was.use_for_profile_training ? []
    : [{ ...wine, rating: was.rating as TrainableWine['rating'], created_at: at, updated_at: at, place_details: withOpinion202({ ...(wine.place_details as object), matchrim_rating_at: at }, opinion202(was)) }]);
  const profile = calculateLearnedMatchrimProfile(from.base, before, days.length ? { reference: Math.max(...days) } : {}).profile, taste = wine.sensory_attributes;
  // What they liked can only bring them towards it, and what they did not, away from it: the rest is the sum settling.
  const side = said.state === 'not_for_me' ? 'away' as const : said.state === 'love' || said.state === 'liked' ? 'toward' as const : null;
  // 205: whoever scores low has their 45 learnt as a wine they liked (lowScale205), and their first 95 says that they use the whole scale after all. The tastes went
  // the other way as a whole, and the little that went where it was expected was told as if it were all.
  if (side && taste && (side === 'away' ? far205(now, taste) < far205(profile, taste) : far205(now, taste) > far205(profile, taste))) return null;
  return moved202(profile, now, side && taste ? { side, wine: { potente: taste.potencia, acidez: taste.acidez, dulce: taste.dulzura, tanico: taste.taninos, afrutado: taste.afrutado } } : null); };

// 203: that was told once, in a notice of a few seconds. Who went to Perfil afterwards to see what their 95 had done found the circles in
// another place and nothing that said why.
const LONG203 = 150;
/** The last wine they rated, if it moves their tastes, and where to: «Barón de Ley (tu nota: 95), hacia vinos con más tanino». If it does not,
 *  nothing: another one of two months ago, right after rating this one, is not what they came to see; `rated` are all the rated ones, as the last may be of unknown taste. Nor if the test in force (`test`, its day)
 *  came after it: the circles are where the test put them. With a long history no single wine moves them, and it is not even looked for. */
export const lastMove203 = (base: MatchrimProfileLike, training: readonly TrainableWine[], now: MatchrimProfileLike, test: string | null = null, rated: ReadonlyArray<{ place_details?: unknown; rating?: unknown; updated_at?: string | null }> = []): string | null => { if (training.length > LONG203) return null;
  const last = training.flatMap(wine => { const at = dayOf(wine.place_details); return at && wine.rating ? [{ wine, at: Date.parse(at) }] : []; }).sort((one, two) => two.at - one.at)[0];
  // The web rates without writing the day: one touched later may be the last, and then nothing is said. Nor with a day that has not come yet.
  const day = (wine: { place_details?: unknown; updated_at?: string | null }) => Date.parse(dayOf(wine.place_details) ?? wine.updated_at ?? '');
  if (!last || last.at > Date.now() + 60_000 || (test && Date.parse(test) > last.at) || [...rated, ...training.filter(wine => wine.rating)].some(wine => day(wine) > last.at)) return null;
  const moved = movedOf203({ base, training }, now, last.wine, null), name = (last.wine as { name?: string | null }).name?.trim(); if (!moved || !name) return null;
  const { state, score } = opinion202(last.wine), said = score ? `tu nota: ${score.value}` : `«${STATES202.find(item => item.state === state)?.label}»`; return `${name} (${said}), ${moved.slice(moved.indexOf('hacia'))}`; };
