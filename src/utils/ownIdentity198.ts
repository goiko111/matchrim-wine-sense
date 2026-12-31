import type { Json } from '@/integrations/supabase/types';
import { COUNTRY_NAMES, formatCountryName } from './wineFormatters';
import { kindOf195, type WineKind195 } from './typeLeaning195';
import { identitySignature } from './bodegaAffinity';
import { REJECTED198, rejectWinerim198, teachesAgain198, UNTAUGHT198, winerimRejected198, wineSignature198 } from './rejectedSheet198';
import { COLOUR200, keptOut200, KEPTOUT200, LEFT200, onRequest200, ONREQUEST200, otherColour200, unsaid200 } from './teach200';
import { withoutEstimate202 } from './ownScore202';
import type { PublicGlobalRow103 } from './nativeGlobalCatalogue103';

// 198: what the label or the list said of a wine could only be corrected before saving it. In «Mis vinos» the name, the
// winery, the kind, the zone, the country and the grapes stayed wrong for good, and a Winerim sheet that was not of that
// wine could not be taken away.
export type OwnIdentity198 = { name: string; producer: string | null; vintage: number | null; region: string | null; country: string | null; grape_varieties: string[] | null };
type Saved198 = OwnIdentity198 & { place_details?: unknown; image_url?: string | null; rating?: string | null; use_for_profile_training?: boolean | null; sensory_attributes?: unknown; matchrim_affinity?: number | null };
export type OwnDraft198 = { name: string; producer: string; vintage: string; type: WineKind195 | ''; region: string; country: string; grapes: string; store: { id: number; slug: string } | null };
const fold = (value: unknown) => String(value ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const record = (value: unknown): Record<string, unknown> => value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {};
const tidy = (value: string, max: number) => Array.from(value).map(char => { const code = char.charCodeAt(0); return code < 32 || (code >= 127 && code <= 159) || (code >= 0x202a && code <= 0x202e) || (code >= 0x2066 && code <= 0x2069) ? ' ' : char; }).join('').replace(/\s+/g, ' ').trim().slice(0, max);
export { rejectWinerim198, winerimRejected198 };
/** The row of the store the wine was saved from: its sheet opens that one, not whichever a search by name answers. */
export const savedStoreRow198 = (details: unknown): { id: number; slug: string } | null => { const { store_id: id, store_slug: slug } = record(details);
  return typeof id === 'number' && Number.isSafeInteger(id) && id > 0 && typeof slug === 'string' && /^[a-z0-9][a-z0-9_-]{0,239}$/i.test(slug) ? { id, slug } : null; };
export const savedType198 = (details: unknown): string | null => { const type = record(details).wine_type; return typeof type === 'string' && kindOf195(type) ? type : null; };
export const isWinerimPhoto198 = (url: string | null | undefined) => /^https:\/\/([a-z0-9-]+\.)*winerim\.(com|wine)\//i.test(url ?? '');

export const ownDraft198 = (wine: Saved198): OwnDraft198 => ({ name: wine.name, producer: wine.producer ?? '', vintage: wine.vintage ? String(wine.vintage) : '', type: kindOf195(typeof record(wine.place_details).wine_type === 'string' ? record(wine.place_details).wine_type as string : null) ?? '',
  region: wine.region ?? '', country: formatCountryName(wine.country ?? undefined), grapes: (wine.grape_varieties ?? []).join(', '), store: null });
/** The draft with what Winerim says of the wine chosen; the bottle's own vintage stays. */
export const draftFromStore198 = (draft: OwnDraft198, row: PublicGlobalRow103, title: string): OwnDraft198 => { const grapes = (Array.isArray(row.grapes) ? row.grapes as unknown[] : []).flat(2).flatMap(grape => typeof grape === 'string' ? [grape] : typeof record(grape).name === 'string' ? [record(grape).name as string] : []);
  return { name: title, producer: row.winery ?? draft.producer, vintage: draft.vintage || String(row.vintage ?? ''), type: kindOf195(row.type) ?? draft.type, region: row.region ?? draft.region, country: formatCountryName(row.country ?? undefined) || draft.country, grapes: grapes.length ? grapes.join(', ') : draft.grapes, store: { id: row.id, slug: row.slugname } }; };
const countryOf = (text: string, before: string | null) => { const typed = tidy(text, 80); if (!typed) return null; if (before && fold(formatCountryName(before)) === fold(typed)) return before;
  const code = Object.entries(COUNTRY_NAMES).find(([iso, name]) => fold(name) === fold(typed) || fold(iso) === fold(typed))?.[0]; return code && (!before || /^[A-Z]{2}$/.test(before)) ? code : typed; };
export type OwnCheck198 = { ok: true; identity: OwnIdentity198; type: WineKind195 | '' } | { ok: false; field: 'name' | 'vintage'; message: string };
export const checkOwn198 = (wine: Saved198, draft: OwnDraft198, now = new Date().getFullYear()): OwnCheck198 => {
  const name = tidy(draft.name, 200), vintage = draft.vintage.trim(); if (!name) return { ok: false, field: 'name', message: 'Escribe el nombre del vino.' };
  if (vintage && (!/^\d{4}$/.test(vintage) || Number(vintage) < 1900 || Number(vintage) > now)) return { ok: false, field: 'vintage', message: `La añada es un año de cuatro cifras, entre 1900 y ${now}. Si no la lleva, déjala vacía.` };
  const seen = new Set<string>(), grapes = draft.grapes.split(/[,;/]|\s+y\s+/i).map(grape => tidy(grape, 60)).filter(grape => { const id = fold(grape); if (!id || seen.has(id)) return false; seen.add(id); return true; }).slice(0, 12);
  return { ok: true, type: draft.type, identity: { name, producer: tidy(draft.producer, 160) || null, vintage: vintage ? Number(vintage) : null, region: tidy(draft.region, 120) || null, country: countryOf(draft.country, wine.country), grape_varieties: grapes.length ? grapes : null } }; };
/** What only holds for the harvest and the colour it was taken for, and what holds for that wine alone. The first affinity and the
 *  person's «No es este vino» are tied to a year: they say nothing of another one, and hold again for whoever comes back to theirs. */
const TASTE200 = ['bodega_sensory_evidence', 'winerim_master_reference260', COLOUR200], FLAVOUR200 = [...TASTE200, 'matchrim_affinity_initial', 'matchrim_affinity_initial_v3', REJECTED198, UNTAUGHT198], SHEET198 = ['store_id', 'store_slug', 'winerim_public_catalogue', LEFT200];
/** The wine and the year a flavour was verified for, whatever its zone and its country are said to be. */
const bottleOf = (trace: unknown) => { try { return JSON.stringify((JSON.parse(String(record(trace).identity_signature)) as unknown[]).slice(0, 3)); } catch { return ''; } };
/** What is written. With another name or winery, what had been matched to the wrong one (sheet, photo, note) goes; with another
 *  year, or when the person says that it is a white and its flavour is a red's, only its flavour does (200). */
export const ownUpdate198 = (saved: Saved198, identity: OwnIdentity198, type: WineKind195 | '', store: OwnDraft198['store']): OwnIdentity198 & { place_details: Json; image_url?: null; matchrim_affinity?: number | null; sensory_attributes?: Json; use_for_profile_training?: boolean } => {
  const details = { ...record(saved.place_details) }, sheet = fold(saved.name) !== fold(identity.name) || fold(saved.producer) !== fold(identity.producer), other = sheet || Boolean(store);
  const year = (saved.vintage ?? null) !== identity.vintage, again = teachesAgain198(saved);
  const kind = kindOf195(typeof details.wine_type === 'string' ? details.wine_type : null) ?? '', recoloured = otherColour200(type, saved, kind !== type);
  const flavour = other || recoloured || (year && Boolean(details.bodega_sensory_evidence));
  // Winerim may not have it a second time, nor be asked without network: the flavour of the year or the colour it said is put aside, for
  // whoever put the wrong one, with the «No es este vino» there was over it.
  const aside = !other && (year || recoloured || (kind !== type && !saved.sensory_attributes)), had = { trace: details.bodega_sensory_evidence, taste: saved.sensory_attributes ?? null, colour: details[COLOUR200] ?? null, type: kind, affinity: saved.matchrim_affinity ?? null, refused: winerimRejected198(saved) };
  const signed = identitySignature(identity), back = aside ? [had, record(details[LEFT200])].find(item => item.taste && bottleOf(item.trace) === bottleOf({ identity_signature: signed })
    && !otherColour200(type, { place_details: { [COLOUR200]: item.colour }, sensory_attributes: item.taste }, item.type !== type)) : undefined;
  if (back && back !== had) delete details[LEFT200];
  if (aside && had.trace && had.taste && back !== had) details[LEFT200] = had;
  const onRequest = () => { details[ONREQUEST200] = true; if (details.matchrim_training_policy === 'included') delete details.matchrim_training_policy; };
  // 200: the flavour of the wrong wine goes, but not the person's decision of keeping the rating out of their profile, nor that it was off.
  if (flavour && keptOut200(saved) && !unsaid200(saved)) Object.assign(details, { matchrim_training_policy: 'excluded', [KEPTOUT200]: true });
  else if (flavour && saved.rating && saved.sensory_attributes && !again) onRequest();
  // A rating given meanwhile was only waiting for the flavour that is back, and counts. One that was off with a flavour nobody had
  // verified may have been switched off on the web: it is offered.
  const idle = Boolean(back && !flavour && saved.rating) && !saved.use_for_profile_training && !keptOut200(saved) && !onRequest200(saved);
  if (idle && saved.sensory_attributes) onRequest(); else if (idle && details.matchrim_training_policy === 'excluded') delete details.matchrim_training_policy;
  if (flavour) for (const field of other ? [...SHEET198, ...FLAVOUR200] : recoloured ? FLAVOUR200 : TASTE200) delete details[field];
  else if (year) delete details.winerim_master_reference260;
  // Only the zone or the country was wrong: it is the same wine, and what was verified of it stays verified.
  else {
    const before = identitySignature(saved), after = identitySignature(identity);
    for (const field of ['bodega_sensory_evidence', 'matchrim_affinity_initial', 'matchrim_affinity_initial_v3']) { const item = record(details[field]); if (item.identity_signature === before) details[field] = { ...item, identity_signature: after }; }
    const { name, producer, vintage, region, country } = identity;
    for (const field of ['winerim_public_catalogue', 'winerim_master_reference260']) { const linked = record(details[field]); if (linked.bottle_identity) details[field] = { ...linked, bottle_identity: { name, producer, vintage, region, country } }; }
  }
  if (back) { details.bodega_sensory_evidence = { ...record(back.trace), identity_signature: signed }; if (back.colour) details[COLOUR200] = back.colour; if (back.refused) details[REJECTED198] = wineSignature198(identity); }
  if (store) { details.store_id = store.id; details.store_slug = store.slug; }
  if (type !== kind) { if (type) details.wine_type = type; else delete details.wine_type; }
  // 202: the person's number stays; what Matchrim calculated beside it was of the wrong wine.
  const kept = other || recoloured ? withoutEstimate202(details) : details;
  // The taste data were of the wrong wine: without them the rating waits, and teaches again with the right sheet (not with one rejected).
  const refused = winerimRejected198({ ...identity, place_details: details });
  return { ...identity, place_details: kept as Json, ...(flavour || back ? { matchrim_affinity: (back?.affinity ?? null) as number | null, sensory_attributes: (back?.taste ?? null) as Json } : {}),
    ...(flavour ? { use_for_profile_training: again && !refused } : idle && !saved.sensory_attributes && !refused ? { use_for_profile_training: true }
      : (year || back) && refused && saved.use_for_profile_training ? { use_for_profile_training: false } : {}),
    ...(sheet && isWinerimPhoto198(saved.image_url) ? { image_url: null } : {}) }; };
