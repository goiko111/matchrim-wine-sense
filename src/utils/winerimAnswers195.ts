import { readPage140 } from './storeListing139';

/** Whether Winerim's store answers right now. The searches give an empty list when they fail, and «no lo dice» is not
 *  the same as «no hemos podido preguntar». Never from memory: it is one real, small request. */
export const winerimAnswers195 = async (): Promise<boolean> => {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return false;
  const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 8000);
  try { await readPage140('rioja', 1, controller.signal); return true; } catch { return false; } finally { clearTimeout(timer); }
};
