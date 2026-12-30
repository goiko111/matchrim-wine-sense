// 198: a wine list or a menu that had been read (and corrected) was lost by going to aiRIM, to «Mis vinos» or to the
// wine list for a dish: coming back showed an empty screen and the photo had to be taken and read again. The last
// reading of each kind stays on this phone for a day, for that account, and is offered where a new photo is taken.
export type LastReading198<T> = { at: number; data: T; half?: unknown; /** 210: whose list it is, when it came from its link. */ from210?: unknown };
export type ReadingKind198 = 'wine-menu' | 'food-menu' | 'dish' | 'home-dinner';
const HOURS = 24, KEY = (kind: ReadingKind198, owner: string | null) => `matchrim.last_reading198.${kind}.${owner ?? 'anon'}`;
/** `at` is when it was read: opening it or correcting it later does not make it newer. 203: it says whether it was kept. With no room,
 *  what was there is another list, and would come back as if it were this one: it goes, unless it is this same one as it was before (`same`). */
export const keepReading198 = (kind: ReadingKind198, owner: string | null, data: unknown, at = Date.now(), half?: unknown, same = at, from210?: unknown): boolean => {
  try { globalThis.localStorage?.setItem(KEY(kind, owner), JSON.stringify({ at, data, half, from210 })); return true; }
  catch { if (readReading198(kind, owner, () => true)?.at !== same) dropReading198(kind, owner); return false; } };
export const readReading198 = <T,>(kind: ReadingKind198, owner: string | null, valid: (data: unknown) => boolean, now = Date.now()): LastReading198<T> | null => {
  try { const kept = JSON.parse(globalThis.localStorage?.getItem(KEY(kind, owner)) || 'null') as LastReading198<T> | null;
    return kept && typeof kept.at === 'number' && now - kept.at < HOURS * 3_600_000 && valid(kept.data) ? kept : null; } catch { return null; } };
export const dropReading198 = (kind: ReadingKind198, owner: string | null) => { try { globalThis.localStorage?.removeItem(KEY(kind, owner)); } catch { /* it expires on its own */ } };
export const readingAge198 = (at: number, now = Date.now()) => { const minutes = Math.max(0, Math.round((now - at) / 60_000));
  return minutes < 2 ? 'hace un momento' : minutes < 60 ? `hace ${minutes} minutos` : minutes < 90 ? 'hace una hora' : minutes < 1440 ? `hace ${Math.round(minutes / 60)} horas` : minutes < 2880 ? 'hace un día' : `hace ${Math.floor(minutes / 1440)} días`; };
