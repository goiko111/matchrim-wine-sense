import { LIKED202, OWN_SCORE202, ratingOfScore202, readLiked202, readOwnScore202, SAIDDAY202, type OwnScore202 } from '../../supabase/functions/_shared/matchrim-fit-v4';

// 202 (27-dec-2026): a person loved a wine, it was a 95 for them, and the app said 61. There was no step between «Correcto» and
// «Me encantó», nowhere to write their number, and the next time it said 61 again. A wine has now four states and, if they want,
// their own number, which is the one shown wherever that wine turns up. The database only knows three ratings: «Me gustó» is an
// «ok» with a mark, and the number lives beside it in place_details, so the web and older versions go on as before. Both are read
// only while they agree with the rating, and with its day if it was noted (SAIDDAY202): whoever changes it elsewhere does not leave the
// number of another opinion behind.
export { LIKED202, OWN_SCORE202, SAIDDAY202, type OwnScore202 };
export type Rating202 = 'love' | 'ok' | 'not_for_me';
export type State202 = 'love' | 'liked' | 'ok' | 'not_for_me';
/** From worst to best, with the numbers of each. */
export const STATES202: ReadonlyArray<{ state: State202; label: string; from: number; to: number }> = [
  { state: 'not_for_me', label: 'No me gustó', from: 0, to: 49 }, { state: 'ok', label: 'Correcto', from: 50, to: 69 },
  { state: 'liked', label: 'Me gustó', from: 70, to: 84 }, { state: 'love', label: 'Me encantó', from: 85, to: 100 }];
/** What a person says of a wine: a state, their number (with what Matchrim calculates now; if one was noted with the number before, that one
 *  stays), that their number goes (`score: null`, the state stays), or nothing at all. */
export type Said202 = State202 | { score: number | null; estimate?: number | null } | null;
/** `year`: only when it was said of another harvest than the one asked for (ownShow202). */
export type Opinion202 = { state: State202 | null; score: OwnScore202 | null; year?: number };
type Rated202 = { rating?: string | null; place_details?: unknown };
const record = (value: unknown): Record<string, unknown> => value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {};

/** A number typed or slid by hand, as it is kept: whole and between 0 and 100. Null if it is not a number. */
export const cleanScore202 = (value: unknown): number | null => typeof value === 'number' && Number.isFinite(value) ? Math.round(Math.max(0, Math.min(100, value))) : null;
export const stateOfScore202 = (score: number): State202 => { const rating = ratingOfScore202(score); return rating === 'ok' && score >= 70 ? 'liked' : rating; };
export const ratingOfState202 = (state: State202 | null): Rating202 | null => state === 'liked' ? 'ok' : state;
/** What a saved wine says now. */
export const opinion202 = (wine: Rated202): Opinion202 => { const { rating } = wine, score = readOwnScore202(wine.place_details, rating);
  return { score, state: rating === 'love' || rating === 'not_for_me' ? rating : rating === 'ok' ? readLiked202(wine.place_details, rating) ? 'liked' : 'ok' : null }; };
export const ownScore202 = (wine: Rated202): number | null => opinion202(wine).score?.value ?? null;

/** What is left of what was said when something else is said. The number stays while the new state is its own. */
export const after202 = (before: Opinion202, said: Said202, at: string): Opinion202 => {
  if (said === null) return { state: null, score: null };
  if (typeof said === 'string') return { state: said, score: before.state === said ? before.score : null };
  if (said.score === null) return { state: before.state, score: null };
  const value = cleanScore202(said.score); if (value === null) return before;
  return { state: stateOfScore202(value), score: { value, at, estimate: before.score?.estimate ?? cleanScore202(said.estimate) } }; };
/** The rating a saved wine has once this is said of it. */
export const ratingAfter202 = (wine: Rated202, said: Said202): Rating202 | null => ratingOfState202(after202(opinion202(wine), said, '').state);
/** The number that saying this would take away, to tell the person. */
export const lostScore202 = (wine: Rated202, said: Said202): number | null => { const before = opinion202(wine); return before.score && !after202(before, said, '').score ? before.score.value : null; };
/** Two opinions of one wine that become one: the first holds, with the number of the other if it had none and they say the same. */
export const joined202 = (first: Opinion202, other: Opinion202): Opinion202 => first.state === null ? other
  : first.score || first.state !== other.state ? first : { ...first, score: other.score };
/** The same for something still to be saved: the last thing said, without losing the number said before it. */
export const latest202 = (before: Said202, now: Said202): Said202 => now === null ? before
  : typeof now === 'object' && now.score === null ? stateSaid202(before)
    : typeof now === 'string' && typeof before === 'object' && before && cleanScore202(before.score) !== null && stateOfScore202(cleanScore202(before.score)!) === now ? before : now;
const stateSaid202 = (said: Said202): State202 | null => { if (said === null) return null; if (typeof said !== 'object') return said; const value = cleanScore202(said.score); return value === null ? null : stateOfScore202(value); };
/** The rating of something said of a wine that is not saved yet; of one that is, `ratingAfter202`. */
export const ratingOf202 = (said: Said202): Rating202 | null => ratingOfState202(stateSaid202(said));
/** What was said, in a word: «Me gustó», «95». */
export const saidText202 = (said: Said202): string | null => typeof said === 'object' ? said?.score == null ? null : String(cleanScore202(said.score)) : STATES202.find(({ state }) => state === said)?.label ?? null;
/** Something said that was kept on the phone: null if it cannot be read. */
export const savedSaid202 = (value: unknown): Said202 => { if (STATES202.some(({ state }) => state === value)) return value as State202;
  const { score, estimate } = record(value), clean = cleanScore202(score); return clean === null ? null : { score: clean, ...(estimate === undefined ? {} : { estimate: cleanScore202(estimate) }) }; };

/** What was said, put back in its place, for whoever reads only that of place_details («liked:place_details->>matchrim_liked202, score:…, said:…, day:…»). */
export const marks202 = ({ liked, score, said, day }: { liked?: string | null; score?: unknown; said?: string | null; day?: string | null }): Record<string, unknown> =>
  ({ ...(liked === 'true' ? { [LIKED202]: true } : {}), ...(score ? { [OWN_SCORE202]: score } : {}), ...(said ? { [SAIDDAY202]: said } : {}), ...(day ? { matchrim_rating_at: day } : {}) });

/** How it is written in place_details. The marks are never left over: without «Me gustó» or without a number, their key goes. */
export const written202 = ({ state, score }: Opinion202): { [LIKED202]?: true; [OWN_SCORE202]?: OwnScore202 } =>
  ({ ...(state === 'liked' ? { [LIKED202]: true as const } : {}), ...(state && score ? { [OWN_SCORE202]: score } : {}) });
/** The details with this opinion and the day of its rating, which has to be in them already. */
export const withOpinion202 = (details: unknown, opinion: Opinion202): Record<string, unknown> => { const { [LIKED202]: _liked, [OWN_SCORE202]: _score, [SAIDDAY202]: _day, ...rest } = record(details), marks = written202(opinion), day = rest.matchrim_rating_at;
  return { ...rest, ...marks, ...(Object.keys(marks).length && typeof day === 'string' ? { [SAIDDAY202]: day } : {}) }; };
/** 202: the web knows three ratings. When it changes one, what was said with another goes; the same one again changes nothing. Null if there is nothing to take away. */
export const webRated202 = (wine: Rated202, rating: string | null): Record<string, unknown> | null => { const own = record(wine.place_details);
  return rating !== wine.rating && [LIKED202, OWN_SCORE202, SAIDDAY202].some(key => own[key] !== undefined) ? withOpinion202(own, { state: null, score: null }) : null; };
/** 208: whether something was said of a saved wine after that moment. A day still to come is of a phone with its clock ahead: it is not after what is said now. */
export const saidAfter208 = (wine: { place_details?: unknown }, at: number, now = Date.now()): boolean => { const day = record(wine.place_details).matchrim_rating_at, then = typeof day === 'string' ? Date.parse(day) : NaN; return then > at && then <= now; };
/** For «Deshacer»: these details with what the wine said before. */
export const undone202 = (details: unknown, before: Rated202) => withOpinion202(details, opinion202(before));
/** The wine turned out to be another one: what Matchrim had calculated was not of this. The person's number is, and stays. */
export const withoutEstimate202 = (details: Record<string, unknown>): Record<string, unknown> => { const own = record(details[OWN_SCORE202]);
  return own.estimate === undefined || own.estimate === null ? details : { ...details, [OWN_SCORE202]: { ...own, estimate: null } }; };

/** The figure of a wine: the person's if they have given one, or the calculated one. `matchrim` is what goes small beside theirs. */
export const shownScore202 = (own: Opinion202 | null, calculated: number | null): { value: number | null; own: boolean; matchrim: number | null } =>
  own?.score ? { value: own.score.value, own: true, matchrim: own.score.estimate ?? calculated } : { value: calculated, own: false, matchrim: null };
