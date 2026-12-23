// 199 (iOS): a screen that fails is usually a copy kept to go faster, left by an older version or half written. Those
// copies can be asked for again, so they go first and the screen is loaded once more: the person only sees it take a
// moment. What the person wrote, saved or corrected is never touched here.
const FAST = /^matchrim\.(?:store_|home_wines\.|wine_types154)/;
// The last list of «Mis vinos» and of Inicio are copies too, but without network they are all there is: they go only when
// the first step was not enough.
const LISTS = /^matchrim\.(?:home192\.|cellar198\.)/;
const KEY = 'matchrim.healed199', PAUSE = 60_000;
export const isCopy199 = (key: string) => FAST.test(key) || LISTS.test(key);
export const dropCopies199 = (lists = false) => { let gone = 0; const which = lists ? LISTS : FAST;
  try { for (const key of Object.keys(localStorage)) if (which.test(key)) { localStorage.removeItem(key); gone += 1; } } catch { /* nothing kept */ }
  return gone; };
/** Two steps within a minute at most; if it still fails the copies were not the reason, and the person is told. */
export const heal199 = (offline: boolean, now = Date.now()) => {
  let done = 0;
  try { const [at, step] = JSON.parse(sessionStorage.getItem(KEY) ?? '[]') as [number?, number?]; if (at && step && now - at >= 0 && now - at < PAUSE) done = step; } catch { /* as if it were the first */ }
  let step = done + 1; if (step === 1 && !dropCopies199()) step = 2;
  if (step === 2 && (offline || !dropCopies199(true)) || step > 2) return false;
  try { sessionStorage.setItem(KEY, JSON.stringify([now, step])); } catch { return false; }
  return true; };
