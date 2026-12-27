// 199 (iOS): a screen that fails is usually a copy kept to go faster, left by an older version or half written. Those
// copies can be asked for again, so they go first and the screen is loaded once more: the person only sees it take a
// moment. What the person wrote, saved or corrected is never touched here.
const FAST = /^matchrim\.(?:store_|home_wines\.|wine_types154)/;
// The last list of «Mis vinos» and of Inicio are copies too, but without network they are all there is: they go only when
// dropping the others was not enough.
const LISTS = /^matchrim\.(?:home192\.|cellar198\.)/;
const KEY = 'matchrim.healed199', PAUSE = 60_000;
export const isCopy199 = (key: string) => FAST.test(key) || LISTS.test(key);
export const dropCopies199 = (lists = false) => { let gone = 0; const which = lists ? LISTS : FAST;
  try { for (const key of Object.keys(localStorage)) if (which.test(key)) { localStorage.removeItem(key); gone += 1; } } catch { /* nothing kept */ }
  return gone; };
/** 202: whether a screen has already failed since the app was opened; until it is closed, what is kept is not shown before the answer. */
export const healed199 = (): boolean => { try { return sessionStorage.getItem(KEY) !== null; } catch { return false; } };
/** One silent reload within a minute. If it fails again the person is told, and the lists go then too (they come back
    from the account), so that «Reintentar» can work; never without network. */
export const heal199 = (offline: boolean, now = Date.now()) => {
  try { const at = Number(sessionStorage.getItem(KEY)); if (at && now - at >= 0 && now - at < PAUSE) { if (!offline) dropCopies199(true); return false; } } catch { /* as if it were the first */ }
  if (!dropCopies199() && (offline || !dropCopies199(true))) return false;
  try { sessionStorage.setItem(KEY, String(now)); } catch { return false; }
  return true; };
