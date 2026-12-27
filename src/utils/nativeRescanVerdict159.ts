import { z } from 'zod';
import type { WineCandidate } from './multiWineScan';
import { isGlobalWine103, exactGlobalVintage103 } from './nativeGlobalCatalogue103';
import { isVerifiedNativeMaster102 } from './nativeMasterCatalog102';
import { isVerifiedWinerimSheetForIdentity, hasExactWinerimProducer, hasWinerimGeographyConflict } from './winerimOriginalSheet';
import { readCellarPublicReference107 } from './cellarPublicReference107';
import { readCellarSensoryEvidence } from './bodegaAffinity';
import { isSafeCanonicalLabelMatch } from './winerimLabelIdentity';
import { nativeMasterLink259 } from './nativeMasterLink259';
import { readCellarMasterReference260 } from './cellarMasterReference260';
import { readEvolution164, type Evolution164 } from './evolution164';
import { oneOpinion202 } from './ownShow202';
import type { Opinion202 } from './ownScore202';
import { winerimRejected198 } from './rejectedSheet198';
import { clearlyOther200, COLOUR200, colour200 } from './teach200';

export type PersonalRating159 = 'love' | 'ok' | 'not_for_me';
const rowSchema = z.object({ id: z.string().min(1), user_id: z.string().min(1),
  name: z.string().trim().min(1), producer: z.string().nullable(),
  vintage: z.number().int().min(1900).max(2099).nullable(),
  region: z.string().nullable(), country: z.string().nullable(),
  rating: z.enum(['love', 'ok', 'not_for_me']), place_details: z.unknown(), sensory_attributes: z.unknown(), grape_varieties: z.unknown() });
export interface SavedVerdictRow159 {
  id: string; user_id: string; name: string; producer: string | null; vintage: number | null;
  region: string | null; country: string | null; rating: PersonalRating159; place_details?: unknown; sensory_attributes?: unknown; grape_varieties?: unknown;
}
export type NativeVerdicts159 = { ownerId: string | null; status: 'ready' | 'unavailable'; rows: SavedVerdictRow159[] };
// A complete owner-bound read is separate from which tastings train the profile.
export const nativeVerdictsSnapshot159 = (ownerId: string | null, rows: unknown, count: unknown): NativeVerdicts159 => {
  const unavailable: NativeVerdicts159 = { ownerId, status: 'unavailable', rows: [] };
  if (!ownerId || !Array.isArray(rows) || !Number.isSafeInteger(count) || count !== rows.length || rows.length > 1000) return unavailable;
  const parsed = z.array(rowSchema).safeParse(rows);
  if (!parsed.success || parsed.data.some(row => row.user_id !== ownerId)
    || new Set(parsed.data.map(row => row.id)).size !== parsed.data.length) return unavailable;
  return { ownerId, status: 'ready', rows: parsed.data as SavedVerdictRow159[] };
};

export const personalVerdictTitle159 = (rating: PersonalRating159) => rating === 'love'
  ? 'Tu valoración: te encanta' : rating === 'not_for_me' ? 'Tu valoración: no es para ti' : 'Tu valoración: correcto';

export const resolveNativeRescanVerdict159 = (
  ownerId: string | null, snapshot: NativeVerdicts159 | null, candidate: WineCandidate | null,
): PersonalRating159 | null => {
  const matches = rescanMatches164(ownerId, snapshot, candidate);
  const ratings = new Set(matches.map(row => row.rating));
  return ratings.size === 1 ? matches[0].rating : null;
};
/** 202: the same rows with their number and «Me gustó»; null when it is not certain that it is that wine. */
export const resolveNativeRescanOpinion202 = (ownerId: string | null, snapshot: NativeVerdicts159 | null, candidate: WineCandidate | null): Opinion202 | null => oneOpinion202(rescanMatches164(ownerId, snapshot, candidate));
// 164: the same saved rows also say whether the wine changed in the glass; shown only when they agree.
export const resolveNativeRescanEvolution164 = (
  ownerId: string | null, snapshot: NativeVerdicts159 | null, candidate: WineCandidate | null,
): Evolution164 | null => {
  const seen = new Set(rescanMatches164(ownerId, snapshot, candidate).map(row => readEvolution164(row.place_details)).filter(Boolean));
  return seen.size === 1 ? [...seen][0] as Evolution164 : null;
};
const rescanMatches164 = (
  ownerId: string | null, snapshot: NativeVerdicts159 | null, candidate: WineCandidate | null,
): SavedVerdictRow159[] => {
  if (!ownerId || snapshot?.ownerId !== ownerId || snapshot.status !== 'ready' || !candidate) return [];
  const global = isGlobalWine103(candidate, candidate.globalRecord) ? candidate.globalRecord : null;
  const master = isVerifiedNativeMaster102(candidate, candidate.masterRecord) ? candidate.masterRecord : null;
  const sheet = isVerifiedWinerimSheetForIdentity(candidate, candidate.originalSheet) ? candidate.originalSheet : null;
  const hosted = nativeMasterLink259(candidate);
  if (!global && !master && !sheet && !hosted) return [];
  if (candidate.vintage == null && !global) return [];
  // Unknown bottle years must not inherit the verdict for a dated catalogue row.
  if (global && !exactGlobalVintage103(candidate, global)
    && !(candidate.vintage === null && global.vintage === null)) return [];
  if (hosted && !hosted.wine.vintages.includes(String(candidate.vintage))) return [];
  const identity = hosted ? { name: hosted.wine.name, producer: hosted.wine.winery,
    vintage: candidate.vintage, region: hosted.wine.region, country: hosted.wine.country } : global ?? master ?? sheet ?? candidate;
  return snapshot.rows.filter(row => {
    if (row.user_id !== ownerId || row.vintage !== candidate.vintage
      || !isSafeCanonicalLabelMatch(row, identity) || !hasExactWinerimProducer(row.producer, identity.producer)) return false;
    if (hasWinerimGeographyConflict(row, identity)) return false;
    const details = row.place_details && typeof row.place_details === 'object' && !Array.isArray(row.place_details)
      ? row.place_details as Record<string, unknown> : null;
    // 200: a house may give the same name to its red and its white, and the rating of one was read out over the bottle of the other.
    const seen200 = colour200(hosted?.wine.type ?? global?.type ?? sheet?.type), said200 = colour200(details?.wine_type);
    // When neither the store nor the sheet says its colour, what was found is compared with the one that the saved wine says.
    if (seen200 ? (said200 ? said200 !== seen200 : clearlyOther200(seen200, row))
      : clearlyOther200(said200 ?? (winerimRejected198(row) ? null : details?.[COLOUR200]), { sensory_attributes: candidate.sensoryAttributes, grape_varieties: candidate.grapes })) return false;
    const trace = details?.bodega_sensory_evidence;
    if (trace) {
      if (!readCellarSensoryEvidence(row)) return false;
      const savedId = (trace as Record<string, unknown>).canonical_id;
      const expectedId = hosted ? `mantalak-master:${hosted.wine.mantalakWineId}`
        : global ? `winerim-public-store:${global.id}` : master ? `mantalak:${master.id}` : sheet?.id;
      if (hosted && savedId !== expectedId && savedId !== `mantalak:${hosted.wine.mantalakWineId}`
        && !(hosted.wine.representativePublicId !== null
          && savedId === `winerim-public-store:${hosted.wine.representativePublicId}`)) return false;
      if (!hosted && typeof savedId === 'string' && (/^(mantalak|winerim-public-store):/.test(savedId)
        || sheet && !savedId.includes(':')) && savedId !== expectedId) return false;
    }
    const publicReference = readCellarPublicReference107(row);
    const hostedReference = readCellarMasterReference260(row);
    if (details && Object.prototype.hasOwnProperty.call(details, 'winerim_master_reference260')) {
      if (!hostedReference) return false;
      if (hosted && hostedReference.mantalak_wine_id !== hosted.wine.mantalakWineId) return false;
      if (master && String(hostedReference.mantalak_wine_id) !== master.id) return false;
    }
    if (hosted && details && Object.prototype.hasOwnProperty.call(details, 'winerim_public_catalogue') && !publicReference) return false;
    if (hosted && publicReference && publicReference.id !== hosted.wine.representativePublicId) return false;
    if (global && publicReference && publicReference.id !== global.id) return false;
    // Null is not evidence of NV. Undated public matches need the same saved public ID.
    if (global && candidate.vintage === null && publicReference?.id !== global.id) return false;
    return true;
  });
};
