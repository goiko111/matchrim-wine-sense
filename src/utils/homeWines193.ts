import { orderByLeaning172 } from './recommendOrder172';
import { isNonWineIdentity } from './wineCategory';

// 193 (six palates against Winerim's real answers): the notes and reasons were right, but the first wines a person in
// Spain saw were often from Bolivia, Slovakia or Crete with a Spanish wine on the same note further down, a 1996 or a
// dealcoholised wine, or not a wine at all (vermouth, an amaro). Only wines with the SAME note change places.
type Wine = { name?: string | null; winery?: string | null; type?: string | null; country?: string | null; vintage?: string | number | null; matchPercentage?: number | null };
const NO_ALCOHOL = /\b0[.,]0\b|\b(?:alcohol[ -]free|sin alcohol|(?:partially )?dealcoholi[sz]ed|desalcoholizado|point[ -]five)\b/i;
/** «es-ES» → ES. A language without a country («es») says nothing about where the person is. */
export const phoneCountry193 = (languages: readonly string[] | undefined = typeof navigator === 'undefined' ? [] : navigator.languages?.length ? navigator.languages : [navigator.language]): string | null => {
  for (const tag of languages ?? []) { const region = /^[a-z]{2,3}(?:-[A-Z][a-z]{3})?-([A-Z]{2})\b/.exec(tag ?? '')?.[1]; if (region) return region; } return null; };
const weight = (wine: Wine, country: string | null, now: number): number => {
  const year = Number(wine.vintage), old = year > 1900 && year < now - 12 && !/postre|fortific|generos/i.test(wine.type ?? '');
  return (old || NO_ALCOHOL.test(wine.name ?? '') ? -2 : 0) + (country && wine.country === country ? 1 : 0); };
export const homeWines193 = <T extends Wine>(wines: readonly T[], country = phoneCountry193(), now = new Date().getFullYear()): T[] =>
  orderByLeaning172(wines.filter(wine => !isNonWineIdentity(wine.name, wine.type)), wine => wine.matchPercentage ?? null, wine => weight(wine, country, now));
