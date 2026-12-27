import { ratedRow202 } from './evolution164';

// 184 (five people with different tastes, 10-dic): a wine the person had rated «No me gustó» came back on a
// restaurant carta as «Para ti: probablemente te guste» and in the search as if they had never met it. What they
// said about a wine outranks what we estimate about it, wherever that wine turns up again.
export type OwnRating184 = 'love' | 'ok' | 'not_for_me';
type Row184 = { rating?: string | null; name?: string | null; producer?: string | null };
type Rated184 = ReadonlyArray<Row184>;

/** The person's own rating of this wine (same name and winery; the year may differ or be written after the name). */
export const ownRating184 = (rows: Rated184, wine: { name?: string | null; producer?: string | null }): OwnRating184 | null => (ownRow202(rows, wine)?.rating ?? null) as OwnRating184 | null;
/** The name without the year written after it. */
export const bareName202 = (name: string | null | undefined): string => String(name ?? '').replace(/[\s,·-]+(?:19|20)\d{2}\.?$/, '').trim();
/** 202: the saved wine it comes from. */
export const ownRow202 = <R extends Row184>(rows: readonly R[], wine: { name?: string | null; producer?: string | null }): R | null => {
  const direct = ratedRow202(rows, wine);
  if (direct) return direct;
  const name = String(wine.name ?? ''), bare = bareName202(name);
  return bare && bare !== name.trim() ? ratedRow202(rows, { name: bare, producer: wine.producer }) : null;
};

export const ownRatingText184 = (rating: OwnRating184) => rating === 'love' ? 'ya lo probaste y te encantó'
  : rating === 'ok' ? 'ya lo probaste y te pareció correcto' : 'ya lo probaste y no te gustó';
