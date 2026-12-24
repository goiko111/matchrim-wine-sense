import type { Json } from '@/integrations/supabase/types';

// 198: the person said that Winerim's sheet is not of this wine. It counts for nothing from then on: neither for the
// estimate, nor for the high-affinity filter, nor for what their rating teaches. It is tied to the name, the winery and
// the vintage: correcting the wine asks again.
type Wine198 = { name?: string | null; producer?: string | null; vintage?: number | string | null; place_details?: unknown };
type Rated198 = Wine198 & { rating?: string | null; use_for_profile_training?: boolean | null };
const fold = (value: unknown) => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const record = (value: unknown): Record<string, unknown> => value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {};
export const REJECTED198 = 'winerim_rejected198', UNTAUGHT198 = 'winerim_rejected_untaught198';
/** The rating does not count, and it is not known that the person wants it to: it was given in another application and the file's
 *  mark is gone, or it was off with a flavour nobody had verified (perhaps with the web's switch, which leaves no mark). It never
 *  starts counting by itself: Perfil offers it, and rating the wine again here settles it. */
export const ONREQUEST200 = 'matchrim_training_on_request200';
export const wineSignature198 = (wine: Wine198) => JSON.stringify([fold(wine.name), fold(wine.producer), String(wine.vintage ?? '')]);
export const winerimRejected198 = (wine: Wine198) => record(wine.place_details)[REJECTED198] === wineSignature198(wine);
export const rejectWinerim198 = (wine: Rated198, details: unknown, off: boolean): Json => { const { [REJECTED198]: _before, [UNTAUGHT198]: _untaught, ...rest } = record(details);
  // A rating that the person had kept out of their profile stays out when the sheet comes back.
  return (off ? { ...rest, [REJECTED198]: wineSignature198(wine), ...(wine.rating && wine.use_for_profile_training === false ? { [UNTAUGHT198]: true } : {}) } : rest) as Json; };
/** Whether the rating teaches again once the rejection is gone (undone, or the wine corrected). A mark of another year says nothing of
 *  this one: it stays written for whoever comes back to that year (200). */
export const teachesAgain198 = (wine: Rated198) => { const details = record(wine.place_details);
  return Boolean(wine.use_for_profile_training || (wine.rating && winerimRejected198(wine) && !details[UNTAUGHT198] && !details[ONREQUEST200] && details.matchrim_training_policy !== 'excluded')); };
