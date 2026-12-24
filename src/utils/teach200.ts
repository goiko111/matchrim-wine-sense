import type { Json } from '@/integrations/supabase/types';
import { isVerifiedCellarTrainingWine, makeCellarCatalogEvidence, readCellarSensoryEvidence, type CellarAffinityWine } from '@/utils/bodegaAffinity';
import { makeCellarMasterReference260 } from '@/utils/cellarMasterReference260';
import type { WineCandidate } from '@/utils/multiWineScan';
import { REJECTED198, teachesAgain198, winerimRejected198 } from '@/utils/rejectedSheet198';
import { kindOf195 } from '@/utils/typeLeaning195';

// 200: only the camera asked Winerim's master catalogue for the flavour of a wine. One saved from the search, a menu or
// a shared page was rated and taught the profile nothing. It asks for it now when it is rated, by the camera's own rule
// (285): the row of the bottle's harvest or the general one, never another year's.
export type Rated200 = CellarAffinityWine & { id: string; rating: string | null; grape_varieties?: string[] | null; alcohol_content?: number | null;
  use_for_profile_training?: boolean | null; consumption_date?: string | null; created_at?: string | null };
/** Why the wine is looked at: just rated here (while its flavour was unknown), asked for in Perfil, or corrected (its year, its
 *  name, two entries made one). */
export type Why200 = 'first' | 'asked' | 'corrected';
export const KEPTOUT200 = 'matchrim_training_kept_out200';
/** The rating does not count, and it is not known that the person wants it to: it was given in another application and the file's
 *  mark is gone, or it was off with a flavour nobody had verified (perhaps with the web's switch, which leaves no mark). It never
 *  starts counting by itself: Perfil offers it, and rating the wine again here settles it. */
export const ONREQUEST200 = 'matchrim_training_on_request200';
/** The colour of the sheet the flavour came from. */
export const COLOUR200 = 'matchrim_taste_colour200';
type Ratable200 = CellarAffinityWine & { rating?: string | null; use_for_profile_training?: boolean | null };
const details = (wine: { place_details?: unknown }): Record<string, unknown> => wine.place_details && typeof wine.place_details === 'object' && !Array.isArray(wine.place_details)
  ? wine.place_details as Record<string, unknown> : {};
export const flavour200 = (wine: Ratable200) => Boolean(readCellarSensoryEvidence(wine, true));
/** Wines brought in a file (199) do not change the profile by themselves: their scores were given with another scale. */
export const brought200 = (wine: { place_details?: unknown }) => Boolean(details(wine).import199);
export const onRequest200 = (wine: { place_details?: unknown }) => brought200(wine) || Boolean(details(wine)[ONREQUEST200]);
/** Whether the person keeps this rating out of their profile. They can only say so of a wine whose flavour is known: before
 *  this version, rating twice a wine without it left the same mark. A known flavour that is not used is their decision too,
 *  mark or no mark, except in a wine that waits to be asked for. */
export const keptOut200 = (wine: Ratable200, first = false) => { const own = details(wine);
  return own.matchrim_training_policy === 'excluded' ? Boolean(own.bodega_sensory_evidence || own[KEPTOUT200])
    : !first && !onRequest200(wine) && Boolean(wine.rating) && flavour200(wine) && !teachesAgain198(wine); };
/** Whether something is missing for the rating to count: the flavour, or only using the one it has. A correction never switches on
 *  what was off: only what counted already, or a wine whose flavour nobody ever had, and so nobody could have kept out. */
export const waits200 = (wine: Rated200, why: Why200) => Boolean(wine.rating && wine.name?.trim() && wine.producer?.trim()) && !winerimRejected198(wine)
  && (why !== 'corrected' || Boolean(wine.use_for_profile_training) || (!onRequest200(wine) && !wine.sensory_attributes))
  && !(flavour200(wine) && (wine.use_for_profile_training || keptOut200(wine, why === 'first')));
/** What Perfil offers: neither what counts already nor what the person keeps out. */
export const offers200 = (wine: Rated200) => waits200(wine, 'asked') && !keptOut200(wine);
export const candidate200 = (wine: Rated200): WineCandidate => ({ id: wine.id, name: wine.name, producer: wine.producer, vintage: wine.vintage, region: wine.region,
  country: wine.country, grapes: wine.grape_varieties ?? [], alcohol: wine.alcohol_content ?? null, source: 'manual', confidence: 1, evidence: [],
  uncertaintyReasons: [], inferredFields: [], sensoryAttributes: null });
/** The details of a wine whose flavour arrives: the mark that nobody made goes, the person's own stays. */
export const settled200 = (wine: Ratable200, first = false): Record<string, unknown> => { const { matchrim_training_policy: policy, [ONREQUEST200]: _asked, ...rest } = details(wine);
  return policy === undefined || (policy === 'excluded' && !keptOut200(wine, first)) ? rest : { ...rest, matchrim_training_policy: policy }; };
/** The day of the rating, which says how much it weighs: the one noted, now if it has just been given here, or the day the entry says. */
const day200 = (wine: Rated200, why: Why200): { matchrim_rating_at?: string } => { const now = Date.now(), said = Date.parse(why === 'first' ? '' : wine.consumption_date ?? wine.created_at ?? '');
  return typeof details(wine).matchrim_rating_at === 'string' ? {} : { matchrim_rating_at: new Date(Math.min(now, Number.isFinite(said) ? said : now)).toISOString() }; };
/** What a rating given here writes besides itself: its day, and whether it counts from now on. It is the person's own, whoever gave the
 *  one before; what they had kept out of their profile stays out. */
export const rated200 = (wine: Rated200, rating: string | null, at = new Date().toISOString()): { use_for_profile_training: boolean; place_details: Json } => {
  const { [ONREQUEST200]: _asked, ...own } = details(wine), out = own.matchrim_training_policy === 'excluded' || keptOut200(wine);
  return { use_for_profile_training: rating !== null && flavour200(wine) && !out, place_details: { ...own, matchrim_rating_at: rating === null ? null : at, ...(out ? { matchrim_training_policy: 'excluded' } : {}) } as Json }; };
/** What the switch of a wine writes: from now on it is known what the person wants. */
export const switched200 = (wine: { place_details?: unknown }, on: boolean): { use_for_profile_training: boolean; place_details: Json } => {
  const { [ONREQUEST200]: _asked, ...own } = details(wine); return { use_for_profile_training: on, place_details: { ...own, matchrim_training_policy: on ? 'included' : 'excluded' } as Json }; };
/** What says that a saved wine is still as it was read: what the person can change of it, and the flavour Winerim gives it.
 *  (`updated_at` does not say it: nobody moves it in production.) */
export const held200 = (wine: Rated200): Array<[column: string, value: string | null]> => { const own = details(wine), trace = own.bodega_sensory_evidence as { identity_signature?: unknown } | null | undefined;
  return ([...(['name', 'producer', 'vintage', 'region', 'country', 'rating', 'use_for_profile_training'] as const).map(key => [key, wine[key]]),
    ...['matchrim_rating_at', 'matchrim_evolution164', 'matchrim_training_policy', KEPTOUT200, ONREQUEST200, REJECTED198, 'store_id', 'wine_type', 'import199'].map(key => [`place_details->>${key}`, own[key]]),
    ['place_details->bodega_sensory_evidence->>identity_signature', trace?.identity_signature]] as Array<[string, unknown]>).filter(([, value]) => typeof (value ?? '') !== 'object')
    .map(([column, value]) => [column, value === null || value === undefined ? null : String(value)]); };
export type Taught200 = { sensory_attributes: Json; place_details: Json; use_for_profile_training: boolean };
/** The wine already had its flavour, and only had to count. */
export const counted200 = (wine: Rated200, why: Why200): Taught200 => ({ sensory_attributes: wine.sensory_attributes as unknown as Json, place_details: { ...settled200(wine, why === 'first'), ...day200(wine, why) } as Json, use_for_profile_training: true });
/** Red, white or rosé: the three that tell one wine of a house from another with the same name. */
export const colour200 = (type: unknown): 'tinto' | 'blanco' | 'rosado' | null => { const kind = kindOf195(typeof type === 'string' ? type : null); return kind === 'tinto' || kind === 'blanco' || kind === 'rosado' ? kind : null; };
/** What to write in the row, or null when Winerim has no flavour for that harvest. A rating kept out of the profile stays out. */
export const taught200 = (wine: Rated200, found: WineCandidate, why: Why200): Taught200 | null => {
  const attributes = found.sensorySource === 'catalog' && found.canonicalId ? found.sensoryAttributes ?? null : null;
  const evidence = attributes && makeCellarCatalogEvidence(wine, found.canonicalId!, attributes);
  const said = colour200(details(wine).wine_type), sheet = colour200(found.masterLink259?.wine.type);
  if (!attributes || !evidence || (said && sheet && said !== sheet)) return null;
  const first = why === 'first', before = settled200(wine, first), reference = makeCellarMasterReference260(found), menu = before.menu_wine_evidence;
  const patch = { sensory_attributes: attributes as unknown as Json, use_for_profile_training: !keptOut200(wine, first),
    place_details: { ...before, ...day200(wine, why), bodega_sensory_evidence: evidence, ...(sheet ? { [COLOUR200]: sheet } : {}), ...(reference ? { winerim_master_reference260: reference } : {}),
      // A wine kept from a menu says in its own trace where its flavour comes from, and the cellar goes by it.
      ...(menu && typeof menu === 'object' ? { menu_wine_evidence: { ...menu, version: 1, canonical_id: found.canonicalId!, sensory_source: 'catalog', identity_confirmed: true } } : {}) } as Json };
  return isVerifiedCellarTrainingWine({ ...wine, ...patch, use_for_profile_training: true }, true) ? patch : null;
};
