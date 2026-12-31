import type { Json } from '@/integrations/supabase/types';
import { identitySignature, isVerifiedCellarTrainingWine, makeCellarCatalogEvidence, readCellarSensoryEvidence, type CellarAffinityWine } from '@/utils/bodegaAffinity';
import { makeCellarMasterReference260 } from '@/utils/cellarMasterReference260';
import type { WineCandidate } from '@/utils/multiWineScan';
import { after202, LIKED202, opinion202, OWN_SCORE202, ratingAfter202, SAIDDAY202, withOpinion202, written202, type Rating202, type Said202 } from '@/utils/ownScore202';
import { ONREQUEST200, REJECTED198, rejectWinerim198, teachesAgain198, UNTAUGHT198, winerimRejected198 } from '@/utils/rejectedSheet198';
import { kindOf195 } from '@/utils/typeLeaning195';
import { guessWineType154 } from '@/utils/wineTypeGuess154';
import { normalizeWineAttributesForInsight, type WineAttributeInput } from '@/utils/wineAffinityExplanation';

// 200: only the camera asked Winerim's master catalogue for the flavour of a wine. One saved from the search, a menu or
// a shared page was rated and taught the profile nothing. It asks for it now when it is rated, by the camera's own rule
// (285): the row of the bottle's harvest or the general one, never another year's.
export type Rated200 = CellarAffinityWine & { id: string; rating: string | null; grape_varieties?: string[] | null; alcohol_content?: number | null;
  use_for_profile_training?: boolean | null; consumption_date?: string | null; created_at?: string | null; status?: string | null };
/** Why the wine is looked at: just rated here (while its flavour was unknown), asked for in Perfil, or corrected (its year, its
 *  name, two entries made one). */
export type Why200 = 'first' | 'asked' | 'corrected';
export const KEPTOUT200 = 'matchrim_training_kept_out200';
export { ONREQUEST200 };
/** The colour of the sheet the flavour came from. */
export const COLOUR200 = 'matchrim_taste_colour200';
/** The flavour that a wine had for another year or another colour, put aside while it says this one (ownIdentity198). */
export const LEFT200 = 'matchrim_taste_left200';
type Ratable200 = CellarAffinityWine & { rating?: string | null; use_for_profile_training?: boolean | null };
const details = (wine: { place_details?: unknown }): Record<string, unknown> => wine.place_details && typeof wine.place_details === 'object' && !Array.isArray(wine.place_details)
  ? wine.place_details as Record<string, unknown> : {};
export const flavour200 = (wine: Ratable200) => Boolean(readCellarSensoryEvidence(wine, true));
/** Wines brought in a file (199) do not change the profile by themselves: their scores were given with another scale. */
export const brought200 = (wine: { place_details?: unknown }) => Boolean(details(wine).import199);
/** Not once the person has said that it counts, by asking for it in Perfil, with the switch or by rating it here. */
export const onRequest200 = (wine: { place_details?: unknown }) => details(wine).matchrim_training_policy !== 'included' && (brought200(wine) || Boolean(details(wine)[ONREQUEST200]));
const claimed200 = (wine: { place_details?: unknown }, why: Why200 = 'first') => brought200(wine) && why !== 'corrected' ? { matchrim_training_policy: 'included' } : {};
/** Whether the person keeps this rating out of their profile. They can only say so of a wine whose flavour is known: before
 *  this version, rating twice a wine without it left the same mark. A known flavour that is not used is their decision too,
 *  mark or no mark, except in a wine that waits to be asked for. One that counts is not kept out, whatever mark it has: the web's
 *  switch puts it back without touching the mark. */
export const keptOut200 = (wine: Ratable200, first = false) => { const own = details(wine);
  if (wine.use_for_profile_training) return false;
  return own.matchrim_training_policy === 'excluded' ? Boolean(own.bodega_sensory_evidence || own[KEPTOUT200])
    : !first && !onRequest200(wine) && Boolean(wine.rating) && flavour200(wine) && !teachesAgain198(wine); };
/** Rated before this version from the search, the camera or Home: only the rating was written, neither its day nor any decision. It does
 *  not start to count by itself, but nobody has said no: Perfil offers it, and rating it again settles it. */
export const unsaid200 = (wine: Ratable200) => { const own = details(wine);
  return !wine.use_for_profile_training && own.matchrim_training_policy === undefined && own[KEPTOUT200] === undefined && typeof own.matchrim_rating_at !== 'string'; };
/** Whether something is missing for the rating to count: the flavour, or only using the one it has. A correction never switches on
 *  what was off: only what counted already, or a wine whose flavour nobody ever had, and so nobody could have kept out. */
export const waits200 = (wine: Rated200, why: Why200) => Boolean(wine.rating && wine.name?.trim() && wine.producer?.trim()) && !winerimRejected198(wine)
  && (why !== 'corrected' || Boolean(wine.use_for_profile_training) || (!onRequest200(wine) && !wine.sensory_attributes))
  && !(flavour200(wine) && (wine.use_for_profile_training || (keptOut200(wine, why === 'first') && !(why === 'asked' && unsaid200(wine)))));
/** What Perfil offers: neither what counts already nor what the person keeps out. */
export const offers200 = (wine: Rated200) => waits200(wine, 'asked') && (!keptOut200(wine) || unsaid200(wine));
export const candidate200 = (wine: Rated200): WineCandidate => ({ id: wine.id, name: wine.name, producer: wine.producer, vintage: wine.vintage, region: wine.region,
  country: wine.country, grapes: wine.grape_varieties ?? [], alcohol: wine.alcohol_content ?? null, source: 'manual', confidence: 1, evidence: [],
  uncertaintyReasons: [], inferredFields: [], sensoryAttributes: null });
/** The details of a wine whose flavour arrives: the mark that nobody made goes, the person's own stays. */
export const settled200 = (wine: Ratable200, first = false): Record<string, unknown> => { const { matchrim_training_policy: policy, [ONREQUEST200]: _asked, ...rest } = details(wine);
  return policy === undefined || (policy === 'excluded' && !keptOut200(wine, first)) ? rest : { ...rest, matchrim_training_policy: policy }; };
/** The day of the rating, which says how much it weighs: the one noted, now if it has just been given here, or the day the entry says. */
export const day200 = (wine: Rated200, why: Why200): { matchrim_rating_at?: string; [SAIDDAY202]?: string } => { if (typeof details(wine).matchrim_rating_at === 'string') return {};
  const now = Date.now(), said = Date.parse(why === 'first' ? '' : wine.consumption_date ?? wine.created_at ?? ''), day = new Date(Math.min(now, Number.isFinite(said) ? said : now)).toISOString();
  return { matchrim_rating_at: day, ...(Object.keys(written202(opinion202(wine))).length ? { [SAIDDAY202]: day } : {}) }; };
/** What a rating given here writes besides itself: its day, and whether it counts from now on. It is the person's own, whoever gave the
 *  one before; what they had kept out of their profile stays out. 202: with it go «Me gustó» and the person's number, or what is left of
 *  them after saying something else. */
export const rated200 = (wine: Rated200, said: Said202, at = new Date().toISOString()): { use_for_profile_training: boolean; place_details: Json } => {
  const now = after202(opinion202(wine), said, at), rating = now.state, before = details(wine), day = rating === null ? null : takenAway202(said) ? moment202(typeof before.matchrim_rating_at === 'string' ? before.matchrim_rating_at : wine.consumption_date ?? wine.created_at ?? at /* 214: nor is it today's when none was noted */) : at;
  const { [ONREQUEST200]: _asked, [UNTAUGHT198]: _off, ...own } = withOpinion202({ ...before, matchrim_rating_at: day }, now), out = !wine.use_for_profile_training && (own.matchrim_training_policy === 'excluded' || (keptOut200(wine) && !unsaid200(wine)));
  if (!out && own.matchrim_training_policy === 'excluded') { delete own.matchrim_training_policy; delete own[KEPTOUT200]; }
  return { use_for_profile_training: rating !== null && flavour200(wine) && !out, place_details: { ...own, ...(out ? { matchrim_training_policy: 'excluded' } : rating === null ? {} : claimed200(wine)) } as Json }; };
/** Taking the number away is not tasting it again: the rating keeps its day, a thousandth of a second later. An older version with this wine
 *  open only looks at that day before writing what it holds: with the same one it put the number back. */
const takenAway202 = (said: Said202) => typeof said === 'object' && said !== null && said.score === null;
const moment202 = (day: string) => Number.isFinite(Date.parse(day)) ? new Date(Date.parse(day) + 1).toISOString() : day;
/** 202: all that is written of what the person has just said of a saved wine: one of the four states, their number, or that it goes. */
export const rated202 = (wine: Rated200, said: Said202, at = new Date().toISOString()): { rating: Rating202 | null } & ReturnType<typeof rated200> =>
  ({ rating: ratingAfter202(wine, said), ...rated200(wine, said, at) });
/** «No es este vino», or back. Without its sheet, a rating kept out of the profile could not be told from one that waits for its
 *  flavour: what the person decided stays written, and the mark that the web's switch left behind goes. */
export const rejected200 = (wine: Rated200, off: boolean): { place_details: Json; use_for_profile_training: boolean } => {
  const { matchrim_training_policy: policy, [KEPTOUT200]: _kept, ...rest } = details(wine), out = off && keptOut200(wine) && !unsaid200(wine), stale = off && wine.use_for_profile_training && policy === 'excluded';
  return { place_details: rejectWinerim198(wine, out ? { ...rest, matchrim_training_policy: 'excluded', [KEPTOUT200]: true } : stale ? rest : wine.place_details, off), use_for_profile_training: !off && teachesAgain198(wine) }; };
/** What the switch of a wine writes: from now on it is known what the person wants, also if the row has lost its flavour meanwhile (its
 *  year was corrected). One that starts to count weighs by the day it was rated. */
export const switched200 = (wine: Rated200, on: boolean): { use_for_profile_training: boolean; place_details: Json } => {
  const { [ONREQUEST200]: _asked, [KEPTOUT200]: _kept, ...own } = details(wine);
  return { use_for_profile_training: on, place_details: { ...own, ...(on ? day200(wine, 'corrected') : { [KEPTOUT200]: true }), matchrim_training_policy: on ? 'included' : 'excluded' } as Json }; };
/** What says that a saved wine is still as it was read: what the person can change of it, and the flavour Winerim gives it.
 *  (`updated_at` does not say it: nobody moves it in production.) */
export const held200 = (wine: Rated200): Array<[column: string, value: string | null]> => { const own = details(wine), score = own[OWN_SCORE202] as { value?: unknown; at?: unknown } | null | undefined, trace = own.bodega_sensory_evidence as { identity_signature?: unknown } | null | undefined;
  return ([...(['name', 'producer', 'vintage', 'region', 'country', 'rating', 'use_for_profile_training', ...(wine.status === undefined ? [] : ['status' as const])] as const).map(key => [key, wine[key]]),
    ...['matchrim_rating_at', 'matchrim_evolution164', 'matchrim_training_policy', KEPTOUT200, ONREQUEST200, REJECTED198, LIKED202, 'store_id', 'wine_type', 'import199'].map(key => [`place_details->>${key}`, own[key]]),
    ...(['value', 'at'] as const).map(key => [`place_details->${OWN_SCORE202}->>${key}`, score?.[key]]),
    ['place_details->bodega_sensory_evidence->>identity_signature', trace?.identity_signature]] as Array<[string, unknown]>).filter(([, value]) => typeof (value ?? '') !== 'object')
    .map(([column, value]) => [column, value === null || value === undefined ? null : String(value)]); };
export type Taught200 = { sensory_attributes: Json; place_details: Json; use_for_profile_training: boolean };
/** The wine already had its flavour, and only had to count. */
export const counted200 = (wine: Rated200, why: Why200): Taught200 => ({ sensory_attributes: wine.sensory_attributes as unknown as Json, place_details: { ...settled200(wine, why === 'first'), ...day200(wine, why), ...claimed200(wine, why) } as Json, use_for_profile_training: true });
/** Red, white or rosé: the three that tell one wine of a house from another with the same name. */
export const colour200 = (type: unknown): 'tinto' | 'blanco' | 'rosado' | null => { const kind = kindOf195(typeof type === 'string' ? type : null); return kind === 'tinto' || kind === 'blanco' || kind === 'rosado' ? kind : null; };
/** Whether the flavour of a wine is that of another colour: its sheet says so. Where the sheet's was not noted (the camera, a menu, the
 *  library) and the person has just said another colour (`now`), its tannins do: hardly any white reaches 2 of 5, and reds have some.
 *  The ones that the web guesses, without Winerim's scale, are read otherwise: it gives a 3 to whites without tannins. */
export const otherColour200 = (type: unknown, wine: { place_details?: unknown; sensory_attributes?: unknown }, now: boolean): boolean => {
  const said = colour200(type), sheet = colour200(details(wine)[COLOUR200]); if (!said || sheet || !now) return Boolean(said && sheet && said !== sheet);
  const tannin = normalizeWineAttributesForInsight(wine.sensory_attributes as WineAttributeInput)?.tanico;
  return typeof tannin === 'number' && (said === 'tinto' ? tannin === 0 : tannin >= ((wine.sensory_attributes as WineAttributeInput).scale !== 'winerim-0-5' ? 4 : said === 'blanco' ? 2 : 3)); };
/** The colour that the grapes of a wine say, when all those known are of the same one («Tempranillo Blanco» is a white). */
export const byGrapes200 = (grapes: unknown) => { const kinds = new Set((Array.isArray(grapes) ? grapes : []).filter((grape): grape is string => typeof grape === 'string')
  .map(grape => /\bblanc[ao]?\b|\bgris\b/i.test(grape) ? 'blanco' : colour200(guessWineType154('', [grape]))).filter(Boolean)); return kinds.size === 1 ? [...kinds][0] : null; };
/** The same where nobody has said that its colour is wrong: saving from the search, joining two entries, remembering a rating. Of Winerim's
 *  wines one in four thousand shares its name, its winery and its year with one of another colour, and one white in twenty-six has the
 *  tannins of a red: it takes the grapes saying so too, or tannins that no white has. A sheet that was rejected says nothing of the wine. */
export const clearlyOther200 = (type: unknown, wine: { name?: string | null; producer?: string | null; vintage?: number | null; place_details?: unknown; sensory_attributes?: unknown; grape_varieties?: unknown }): boolean => {
  if (winerimRejected198(wine)) return false;
  const said = colour200(type), sheet = colour200(details(wine)[COLOUR200]); if (!said || sheet || !otherColour200(said, wine, true)) return Boolean(said && sheet && said !== sheet);
  const tannin = normalizeWineAttributesForInsight(wine.sensory_attributes as WineAttributeInput)?.tanico ?? 0, grapes = byGrapes200(wine.grape_varieties);
  return said === 'tinto' ? grapes === 'blanco' : tannin >= 4 || (said === 'blanco' && grapes === 'tinto'); };
/** The same wine with its zone, its country or its winery written otherwise: what was verified of it stays verified. */
export const resigned200 = (own: Record<string, unknown>, before: CellarAffinityWine, after: CellarAffinityWine): Record<string, unknown> => {
  const was = identitySignature(before), now = identitySignature(after); if (was === now) return own;
  const { name, producer = null, vintage = null, region = null, country = null } = after;
  return Object.fromEntries(Object.entries(own).map(([key, value]) => { const item = details({ place_details: value }), bottle = item.bottle_identity as CellarAffinityWine | undefined;
    return [key, item.identity_signature === was ? { ...item, identity_signature: now }
      : bottle && typeof bottle.name === 'string' && identitySignature(bottle) === was ? { ...item, bottle_identity: { name, producer, vintage, region, country } } : value]; })); };
/** What to write in the row, or null when Winerim has no flavour for that harvest. A rating kept out of the profile stays out. */
export const taught200 = (wine: Rated200, found: WineCandidate, why: Why200): Taught200 | null => {
  const attributes = found.sensorySource === 'catalog' && found.canonicalId ? found.sensoryAttributes ?? null : null;
  const evidence = attributes && makeCellarCatalogEvidence(wine, found.canonicalId!, attributes);
  const said = colour200(details(wine).wine_type), sheet = colour200(found.masterLink259?.wine.type);
  if (!attributes || !evidence || (said && sheet && said !== sheet)) return null;
  const first = why === 'first', before = settled200(wine, first), reference = makeCellarMasterReference260(found), menu = before.menu_wine_evidence;
  const out = keptOut200(wine, first), patch = { sensory_attributes: attributes as unknown as Json, use_for_profile_training: !out,
    place_details: { ...before, ...day200(wine, why), ...(out ? {} : claimed200(wine, why)), bodega_sensory_evidence: evidence, ...(sheet ? { [COLOUR200]: sheet } : {}), ...(reference ? { winerim_master_reference260: reference } : {}),
      // A wine kept from a menu says in its own trace where its flavour comes from, and the cellar goes by it.
      ...(menu && typeof menu === 'object' ? { menu_wine_evidence: { ...menu, version: 1, canonical_id: found.canonicalId!, sensory_source: 'catalog', identity_confirmed: true } } : {}) } as Json };
  return isVerifiedCellarTrainingWine({ ...wine, ...patch, use_for_profile_training: true }, true) ? patch : null;
};
