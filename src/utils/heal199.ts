// 199 (iOS): a screen that fails is usually a copy kept to go faster, left by an older version or half written. Those
// copies can be asked for again, so they go first and the screen is loaded once more: the person only sees it take a
// moment. What the person wrote, saved or corrected is never touched here.
const COPIES = /^matchrim\.(?:store_|home_wines\.|home192\.|wine_types154|cellar198\.)/;
const KEY = 'matchrim.healed199', PAUSE = 60_000;
export const isCopy199 = (key: string) => COPIES.test(key);
export const dropCopies199 = () => { let gone = 0;
  try { for (const key of Object.keys(localStorage)) if (isCopy199(key)) { localStorage.removeItem(key); gone += 1; } } catch { /* nothing kept */ }
  return gone; };
/** Once a minute at most: if it fails again the copies were not the reason, and the person is told. */
export const heal199 = (now = Date.now()) => {
  try { const last = Number(sessionStorage.getItem(KEY)); if (last && now - last >= 0 && now - last < PAUSE) return false; sessionStorage.setItem(KEY, String(now)); } catch { return false; }
  dropCopies199(); return true; };
