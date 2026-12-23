import type { Session, User } from '@supabase/supabase-js';

// 198: signing in lasts an hour and renewing it needs the network. Opened in a cellar or a basement, the library waited
// half a minute and said «there is no session»: the app behaved as if nobody had signed in, «Mis vinos» asked for the
// password and what the phone kept for that account was erased. The session left on the phone answers meanwhile.
export const sessionKey198 = (url: string) => `sb-${new URL(url).hostname.split('.')[0]}-auth-token`;
export const keptSession198 = (key: string): Session | null => {
  try { const kept = JSON.parse(globalThis.localStorage?.getItem(key) || 'null') as Session | null;
    return kept && typeof kept.access_token === 'string' && typeof kept.refresh_token === 'string' && kept.refresh_token !== '' && typeof kept.user?.id === 'string' ? kept : null; } catch { return null; } };
export const offline198 = () => typeof navigator !== 'undefined' && navigator.onLine === false;
/** Each renewal brings another copy of the same person: the screens do not have to be read again for it. */
export const sameUser198 = (a: User | null, b: User | null) => a === b || Boolean(a && b && a.id === b.id && a.updated_at === b.updated_at
  && a.email === b.email && JSON.stringify(a.user_metadata ?? {}) === JSON.stringify(b.user_metadata ?? {}));
/** With the session still to be renewed the library signs with the public key: the server answers «no rows» to somebody who
 *  has them, and the app believed it. Such a request counts as «no network» and is not sent. */
export const signedFetch198 = (publicKey: string, key: string, send: typeof fetch = (input, init) => fetch(input, init)): typeof fetch => async (input, init) => {
  const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
  if (/\/(?:rest|functions)\/v1\//.test(url) && new Headers(init?.headers).get('Authorization') === `Bearer ${publicKey}` && keptSession198(key)) throw new TypeError('Load failed');
  return send(input, init); };
