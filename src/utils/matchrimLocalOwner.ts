import { adoptMenus196 } from './savedMenus162';
import { DRAFT_PREFIXES198 } from './privateDraft198';
import { dropAnonymousTest196, keepAnonymousTest196 } from './anonymousTest196';

const OWNER_KEY = 'matchrim.local_profile_owner.v1';
const PRIVATE_KEYS = [
  'matchrim_quiz_result', 'matchrim_quiz_answers', 'matchrim_test_completed',
  'matchrim.scan_history.v1', 'matchrim.home192.v1',
  // 195: the aromas and the guided tasting of each sheet are of one person, and Perfil adds them up.
  'matchrim.aromas164.v1', 'matchrim.aromas_offered191.v1', 'matchrim.cata185.v1',
];

// Local cache ownership only; this is not server authorization.
export const isMatchrimLocalOwner = (userId: string | null): boolean => {
  try {
    return localStorage.getItem(OWNER_KEY) === (userId || 'anonymous');
  } catch {
    return false;
  }
};

export const reconcileMatchrimLocalOwner = (userId: string | null, signedOut = false) => {
  try {
    const owner = localStorage.getItem(OWNER_KEY);
    const next = userId || 'anonymous';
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
        if (key?.startsWith('matchrim.affinity_feedback.') || DRAFT_PREFIXES198.some(prefix => key?.startsWith(prefix))) feedbackKeys.push(key!);
      }
      feedbackKeys.forEach(key => localStorage.removeItem(key));
      if (typeof window !== 'undefined') window.dispatchEvent(new Event('matchrim:scan-history-updated'));
    }
    localStorage.setItem(OWNER_KEY, next);
  } catch {
    // An unavailable local cache must not prevent authentication.
  }
};
