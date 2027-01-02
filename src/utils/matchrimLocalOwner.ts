import { Capacitor } from '@capacitor/core';
import { adoptMenus196 } from './savedMenus162';
import { adoptPlaces216 } from './places216';
import { adoptReadings216 } from './readings216';
import { readMark216, spare216 } from './startOver216';
import { DRAFT_PREFIXES198 } from './privateDraft198';
import { adoptFiles198, dropAllFiles198 } from './keptFiles198';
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
// 203: what was half done without an account was erased on signing in: a wine list (the one waiting for the test, and the last one read), and the test.
// It follows the person, as the saved lists do (196), and never takes the place of what the account has of its own; only the list that is waiting does,
// when it is newer: they are going back to it. From one account to another nothing goes: only what is under nobody's name is looked at.
const at203 = (key: string, hours: number, now: number): number | null => { try { const at = (JSON.parse(localStorage.getItem(key) || 'null') as { at?: unknown } | null)?.at; return typeof at === 'number' && now - at < hours * 3_600_000 ? at : null; } catch { return null; } };
const follow203 = (name: string, owner: string, hours: number, now: number, newer = false): boolean => {
  const from = `${name}.anon`, to = `${name}.${owner}`, loose = at203(from, hours, now), mine = at203(to, hours, now);
  if (mine !== null && !(newer && loose !== null && loose > mine)) return false;
  if (loose !== null) try { localStorage.setItem(to, localStorage.getItem(from)!); localStorage.removeItem(from); } catch { return false; }
  return true; };
// 208: what they said of a wine they asked for and could not be sent yet is not a draft: as with a wine that could not be saved (pendingSave160), it waits on the
// phone under its account, out of sight, and only that account sends it when it is back. The rest of what they had asked for goes, as always.
const unsent208 = (key: string): string | null => { if (!key.startsWith('matchrim.ordered207.')) return null;
  try { const left = (JSON.parse(localStorage.getItem(key) || '[]') as Array<{ waits?: unknown } | null>).filter(item => item?.waits); return left.length ? JSON.stringify(left) : null; } catch { return null; } };
// Of an account that is not the one signed in, thirty days, as what is set aside (198): whoever does not come back, or has their account deleted, leaves nothing here.
const forget208 = (userId: string | null, now: number) => { for (const key of keys198(key => key.startsWith('matchrim.ordered207.') && key !== `matchrim.ordered207.${userId}`)) try {
  const all = JSON.parse(localStorage.getItem(key) || '[]') as Array<{ waits?: { at?: unknown } } | null>, left = all.filter(item => !item?.waits || now - Number(item.waits.at) < ASIDE_DAYS198 * 86_400_000);
  if (!left.length) localStorage.removeItem(key); else if (left.length < all.length) localStorage.setItem(key, JSON.stringify(left)); } catch { localStorage.removeItem(key); } };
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
    let photos203 = false, over216 = false, mark216: ReturnType<typeof readMark216> = null;
    if (!signedOut && owner === 'anonymous' && userId) { spare216(userId); mark216 = readMark216(userId); over216 = mark216?.since !== undefined; // 216: what the account had is on its way out: what they did after asking for it takes its place
      keepAnonymousTest196(); adoptMenus196(userId);
      // 216: the places and everything photographed, too.
      if (Capacitor.isNativePlatform()) void adoptReadings216(userId, adoptPlaces216(userId, mark216?.choice === 'all' ? mark216.since : undefined));
      follow203('matchrim.pending_menu166', userId, 6, now, true);
      // Whoever is known to have their profile is not told that they left the test half-way.
      if (over216 || !localStorage.getItem(`${ASIDE198}${userId}`)?.includes('matchrim_quiz_result')) follow203('matchrim.quiz_progress198', userId, 7 * 24, now, over216);
      photos203 = follow203('matchrim.last_reading198.wine-menu', userId, 24, now, over216); }
    if (signedOut) { dropAnonymousTest196(); localStorage.removeItem('matchrim.pending_save203'); }
    if (signedOut || (owner !== null && owner !== next) || (owner === null && userId)) {
      PRIVATE_KEYS.forEach(key => localStorage.removeItem(key));
      const feedbackKeys: string[] = [];
      for (let index = 0; index < localStorage.length; index += 1) {
        const key = localStorage.key(index);
        // Drafts carry the account in their name: the ones of whoever signs in are still theirs.
        if (key?.startsWith('matchrim.affinity_feedback.') || (DRAFT_PREFIXES198.some(prefix => key?.startsWith(prefix)) && !(userId && key?.includes(`.${userId}`)))) feedbackKeys.push(key!);
        if (signedOut && key?.startsWith(ASIDE198)) feedbackKeys.push(key);
      }
      feedbackKeys.forEach(key => { const unsent = unsent208(key); if (unsent) localStorage.setItem(key, unsent); else localStorage.removeItem(key); });
      const aside216 = userId !== null && localStorage.getItem(`${ASIDE198}${userId}`) !== null;
      if (userId && (photos203 || (owner === 'anonymous' && Capacitor.isNativePlatform()))) void adoptFiles198(userId, over216, photos203).then(done => done || (aside216 && !photos203) || dropAllFiles198());
      else if (signedOut || (userId && localStorage.getItem(`${ASIDE198}${userId}`) === null)) void dropAllFiles198();
      if (typeof window !== 'undefined') window.dispatchEvent(new Event('matchrim:scan-history-updated'));
    }
    if (!signedOut) bringBack198(userId, now);
    forget208(userId, now);
    localStorage.setItem(OWNER_KEY, next);
  } catch {
    // An unavailable local cache must not prevent authentication.
  }
};
