import type { Json } from '@/integrations/supabase/types';

// 198: the person said that Winerim's sheet is not of this wine. It counts for nothing from then on: neither for the
// estimate, nor for the high-affinity filter, nor for what their rating teaches. It is tied to the name, the winery and
// the vintage: correcting the wine asks again.
type Wine198 = { name?: string | null; producer?: string | null; vintage?: number | string | null; place_details?: unknown };
type Rated198 = Wine198 & { rating?: string | null; use_for_profile_training?: boolean | null };
const fold = (value: unknown) => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const record = (value: unknown): Record<string, unknown> => value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {};
export const REJECTED198 = 'winerim_rejected198', UNTAUGHT198 = 'winerim_rejected_untaught198';
export const wineSignature198 = (wine: Wine198) => JSON.stringify([fold(wine.name), fold(wine.producer), String(wine.vintage ?? '')]);
export const winerimRejected198 = (wine: Wine198) => record(wine.place_details)[REJECTED198] === wineSignature198(wine);
export const rejectWinerim198 = (wine: Rated198, details: unknown, off: boolean): Json => { const { [REJECTED198]: _before, [UNTAUGHT198]: _untaught, ...rest } = record(details);
  // A rating that the person had kept out of their profile stays out when the sheet comes back.
  return (off ? { ...rest, [REJECTED198]: wineSignature198(wine), ...(wine.rating && wine.use_for_profile_training === false ? { [UNTAUGHT198]: true } : {}) } : rest) as Json; };
/** Whether the rating teaches again once the rejection is gone (undone, or the wine corrected). */
export const teachesAgain198 = (wine: Rated198) => { const details = record(wine.place_details);
  return Boolean(wine.use_for_profile_training || (wine.rating && details[REJECTED198] && !details[UNTAUGHT198] && details.matchrim_training_policy !== 'excluded')); };
