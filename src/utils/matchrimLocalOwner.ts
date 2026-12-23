import { adoptMenus196 } from './savedMenus162';
import { DRAFT_PREFIXES198 } from './privateDraft198';
import { dropAllFiles198 } from './keptFiles198';
import { dropAnonymousTest196, keepAnonymousTest196 } from './anonymousTest196';

const OWNER_KEY = 'matchrim.local_profile_owner.v1';
const PRIVATE_KEYS = [
  'matchrim_quiz_result', 'matchrim_quiz_answers', 'matchrim_test_completed',
  'matchrim.scan_history.v1', 'matchrim.home192.v1',
  // 195: the aromas and the guided tasting of each sheet are of one person, and Perfil adds them up.
  'matchrim.aromas164.v1', 'matchrim.aromas_offered191.v1', 'matchrim.cata185.v1',
];

// 198: a session that ends by itself (closed from another phone, a renewal refused) is not a person leaving. What was theirs
// is set aside, out of sight, and is back when they sign in again; signing out, or somebody else signing in, erases it.
const ASIDE198 = 'matchrim.aside198.', ASIDE_DAYS198 = 30;
const keys198 = (match: (key: string) => boolean) => Array.from({ length: localStorage.length }, (_, index) => localStorage.key(index)).filter((key): key is string => key !== null && match(key));
const loose198 = (key: string) => key.startsWith('matchrim.affinity_feedback.');
const setAside198 = (owner: string, now: number) => {
  const kept = Object.fromEntries([...PRIVATE_KEYS, ...keys198(loose198)].map(key => [key, localStorage.getItem(key)] as const).filter(([, value]) => value !== null));
  Object.keys(kept).forEach(key => localStorage.removeItem(key));
  try { localStorage.setItem(`${ASIDE198}${owner}`, JSON.stringify({ at: now, kept })); } catch { /* no room: as before, it is lost */ } };
const bringBack198 = (userId: string | null, now: number) => { for (const key of keys198(key => key.startsWith(ASIDE198))) {
  let aside: { at?: number; kept?: Record<string, string> } | null = null;
  try { aside = JSON.parse(localStorage.getItem(key) || 'null'); } catch { /* unreadable: erased below */ }
  const old = typeof aside?.at !== 'number' || now - aside.at > ASIDE_DAYS198 * 86_400_000;
  if (userId || old) localStorage.removeItem(key);
  if (key !== `${ASIDE198}${userId}` || old) continue;
  try {
    for (const [name, value] of Object.entries(aside?.kept ?? {})) if ((PRIVATE_KEYS.includes(name) || loose198(name)) && typeof value === 'string') localStorage.setItem(name, value); } catch { /* nothing to bring back */ } } };
/** The account this phone keeps things for, if any. */
export const localAccount198 = (): string | null => { try { const owner = localStorage.getItem(OWNER_KEY); return owner && owner !== 'anonymous' ? owner : null; } catch { return null; } };

// Local cache ownership only; this is not server authorization.
export const isMatchrimLocalOwner = (userId: string | null): boolean => {
  try {
    return localStorage.getItem(OWNER_KEY) === (userId || 'anonymous');
  } catch {
    return false;
  }
};

export const reconcileMatchrimLocalOwner = (userId: string | null, signedOut = false, ended198 = false, now = Date.now()) => {
  try {
    const owner = localStorage.getItem(OWNER_KEY);
    const next = userId || 'anonymous';
    if (ended198 && !userId && owner && owner !== 'anonymous') {
      setAside198(owner, now); localStorage.setItem(OWNER_KEY, 'anonymous');
      if (typeof window !== 'undefined') window.dispatchEvent(new Event('matchrim:scan-history-updated'));
      return;
    }
    // Never silently import another account's cached taste or scan history.
    // 196: a test done on this phone before signing in was erased here without a word. It is set aside for the person who
    // signs in next, who is asked (Home) before it is used; the lists kept without an account follow them.
    if (!signedOut && owner === 'anonymous' && userId) { keepAnonymousTest196(); adoptMenus196(userId); }
    if (signedOut) dropAnonymousTest196();
    if (signedOut || (owner !== null && owner !== next) || (owner === null && userId)) {
      PRIVATE_KEYS.forEach(key => localStorage.removeItem(key));
      const feedbackKeys: string[] = [];
      for (let index = 0; index < localStorage.length; index += 1) {
        const key = localStorage.key(index);
        // Drafts carry the account in their name: the ones of whoever signs in are still theirs.
        if (key?.startsWith('matchrim.affinity_feedback.') || (DRAFT_PREFIXES198.some(prefix => key?.startsWith(prefix)) && !(userId && key?.includes(`.${userId}`)))) feedbackKeys.push(key!);
        if (signedOut && key?.startsWith(ASIDE198)) feedbackKeys.push(key);
      }
      feedbackKeys.forEach(key => localStorage.removeItem(key));
      if (signedOut || (userId && localStorage.getItem(`${ASIDE198}${userId}`) === null)) void dropAllFiles198();
      if (typeof window !== 'undefined') window.dispatchEvent(new Event('matchrim:scan-history-updated'));
    }
    if (!signedOut) bringBack198(userId, now);
    localStorage.setItem(OWNER_KEY, next);
  } catch {
    // An unavailable local cache must not prevent authentication.
  }
};
