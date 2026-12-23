import type { Json } from '@/integrations/supabase/types';
import { isVerifiedCellarTrainingWine, makeCellarCatalogEvidence, readCellarSensoryEvidence, type CellarAffinityWine } from '@/utils/bodegaAffinity';
import { makeCellarMasterReference260 } from '@/utils/cellarMasterReference260';
import type { WineCandidate } from '@/utils/multiWineScan';
import { teachesAgain198, winerimRejected198 } from '@/utils/rejectedSheet198';

// 200: only the camera asked Winerim's master catalogue for the flavour of a wine. One saved from the search, a menu or
// a shared page was rated and taught the profile nothing. It asks for it now when it is rated, by the camera's own rule
// (285): the row of the bottle's harvest or the general one, never another year's.
export type Rated200 = CellarAffinityWine & { id: string; rating: string | null; grape_varieties?: string[] | null; alcohol_content?: number | null;
  use_for_profile_training?: boolean | null; updated_at?: string | null };
/** Why the wine is looked at: rated here for the first time (or while its flavour was unknown), rated again, asked for in Perfil,
 *  or corrected (its year, its name, two entries made one). */
export type Why200 = 'first' | 'rated' | 'asked' | 'corrected';
export const KEPTOUT200 = 'matchrim_training_kept_out200';
type Ratable200 = CellarAffinityWine & { rating?: string | null; use_for_profile_training?: boolean | null };
const details = (wine: { place_details?: unknown }): Record<string, unknown> => wine.place_details && typeof wine.place_details === 'object' && !Array.isArray(wine.place_details)
  ? wine.place_details as Record<string, unknown> : {};
export const flavour200 = (wine: Ratable200) => Boolean(readCellarSensoryEvidence(wine, true));
/** Wines brought in a file (199) do not change the profile by themselves: their scores were given with another scale. */
export const brought200 = (wine: { place_details?: unknown }) => Boolean(details(wine).import199);
/** Whether the person keeps this rating out of their profile. They can only say so of a wine whose flavour is known: before
 *  this version, rating twice a wine without it left the same mark. A known flavour that is not used is their decision too,
 *  mark or no mark, except in a wine brought in a file: that one waits to be asked for. */
export const keptOut200 = (wine: Ratable200, first = false) => { const own = details(wine);
  return own.matchrim_training_policy === 'excluded' ? Boolean(own.bodega_sensory_evidence || own[KEPTOUT200])
    : !first && !brought200(wine) && Boolean(wine.rating) && flavour200(wine) && !teachesAgain198(wine); };
/** Whether something is missing for the rating to count: the flavour, or only using the one it has. */
export const waits200 = (wine: Rated200, why: Why200) => Boolean(wine.rating && wine.name?.trim() && wine.producer?.trim()) && !winerimRejected198(wine)
  && (why !== 'corrected' || !brought200(wine) || Boolean(wine.use_for_profile_training))
  && !(flavour200(wine) && (wine.use_for_profile_training || keptOut200(wine, why === 'first')));
/** What Perfil offers: neither what counts already nor what the person keeps out. */
export const offers200 = (wine: Rated200) => waits200(wine, 'asked') && !keptOut200(wine);
export const candidate200 = (wine: Rated200): WineCandidate => ({ id: wine.id, name: wine.name, producer: wine.producer, vintage: wine.vintage, region: wine.region,
  country: wine.country, grapes: wine.grape_varieties ?? [], alcohol: wine.alcohol_content ?? null, source: 'manual', confidence: 1, evidence: [],
  uncertaintyReasons: [], inferredFields: [], sensoryAttributes: null });
/** The details of a wine whose flavour arrives: the mark that nobody made goes, the person's own stays. */
export const settled200 = (wine: Ratable200, first = false): Record<string, unknown> => { const { matchrim_training_policy: policy, ...rest } = details(wine);
  return policy === undefined || (policy === 'excluded' && !keptOut200(wine, first)) ? rest : { ...rest, matchrim_training_policy: policy }; };
export type Taught200 = { sensory_attributes: Json; place_details: Json; use_for_profile_training: boolean };
/** The wine already had its flavour, and only had to count. */
export const counted200 = (wine: Rated200, why: Why200): Taught200 => ({ sensory_attributes: wine.sensory_attributes as unknown as Json, place_details: settled200(wine, why === 'first') as Json, use_for_profile_training: true });
/** What to write in the row, or null when Winerim has no flavour for that harvest. A rating kept out of the profile stays out. */
export const taught200 = (wine: Rated200, found: WineCandidate, why: Why200): Taught200 | null => {
  const attributes = found.sensorySource === 'catalog' && found.canonicalId ? found.sensoryAttributes ?? null : null;
  const evidence = attributes && makeCellarCatalogEvidence(wine, found.canonicalId!, attributes);
  if (!attributes || !evidence) return null;
  const first = why === 'first', before = settled200(wine, first), reference = makeCellarMasterReference260(found), menu = before.menu_wine_evidence;
  const patch = { sensory_attributes: attributes as unknown as Json, use_for_profile_training: !keptOut200(wine, first),
    place_details: { ...before, bodega_sensory_evidence: evidence, ...(reference ? { winerim_master_reference260: reference } : {}),
      // A wine kept from a menu says in its own trace where its flavour comes from, and the cellar goes by it.
      ...(menu && typeof menu === 'object' ? { menu_wine_evidence: { ...menu, version: 1, canonical_id: found.canonicalId!, sensory_source: 'catalog', identity_confirmed: true } } : {}) } as Json };
  return isVerifiedCellarTrainingWine({ ...wine, ...patch, use_for_profile_training: true }, true) ? patch : null;
};
