import type { Session, User } from '@supabase/supabase-js';

// 198: signing in lasts an hour and renewing it needs the network. Opened in a cellar or a basement, the library waited
// half a minute and said «there is no session»: the app behaved as if nobody had signed in, «Mis vinos» asked for the
// password and what the phone kept for that account was erased. The session left on the phone answers meanwhile.
export const sessionKey198 = (url: string) => `sb-${new URL(url).hostname.split('.')[0]}-auth-token`;
export const keptSession198 = (key: string): Session | null => {
  try { const kept = JSON.parse(globalThis.localStorage?.getItem(key) || 'null') as Session | null;
    return kept && typeof kept.access_token === 'string' && typeof kept.refresh_token === 'string' && kept.refresh_token !== '' && typeof kept.user?.id === 'string' ? kept : null; } catch { return null; } };
/** The phone forgets the session without asking anybody: for signing out where the library cannot (no network). */
export const forgetSession198 = (key: string) => { for (const name of [key, `${key}-code-verifier`, `${key}-user`]) { try { globalThis.localStorage?.removeItem(name); } catch { /* nothing kept there */ } } };
/** What the end of a session means. `left`: the person signed out, and what is theirs is erased. `ended`: it ended by itself, and
 *  waits for them. The library says «signed out» twice when a renewal is refused: only the person's own tap erases. */
export const sessionEnd198 = (event: string, signedIn: boolean, leaving: boolean, account: string | null) => ({ left: event === 'SIGNED_OUT' && !signedIn && leaving, ended: !signedIn && !leaving && account !== null });
export const offline198 = () => typeof navigator !== 'undefined' && navigator.onLine === false;
/** Until the network is back, or the app is on screen again with it; `ms` at most. */
const network198 = (ms: number) => new Promise<void>(done => {
  const end = () => { clearTimeout(timer); globalThis.removeEventListener?.('online', end); globalThis.document?.removeEventListener('visibilitychange', look); done(); };
  const look = () => { if (!offline198()) end(); }, timer = setTimeout(end, ms);
  globalThis.addEventListener?.('online', end); globalThis.document?.addEventListener('visibilitychange', look); });
/** Each renewal brings another copy of the same person: the screens do not have to be read again for it. */
export const sameUser198 = (a: User | null, b: User | null) => a === b || Boolean(a && b && a.id === b.id && a.updated_at === b.updated_at
  && a.email === b.email && JSON.stringify(a.user_metadata ?? {}) === JSON.stringify(b.user_metadata ?? {}));
/** Whoever asks for the session waits for the renewal, half a minute without network. Two seconds, and it counts as «no network». */
export const soon198 = <T,>(ask: () => Promise<T>, none: T, key: string, ms = 2000) => (): Promise<T> => { const kept = offline198() ? keptSession198(key) : null;
  return !kept || (kept.expires_at ?? 0) * 1000 - Date.now() > 90_000 ? ask() : Promise.race([ask(), new Promise<T>(done => { setTimeout(() => done(none), ms); })]); };
/** With the session still to be renewed the library signs with the public key: the server answers «no rows» to somebody who
 *  has them, and the app believed it. Such a request counts as «no network» and is not sent. */
export const signedFetch198 = (publicKey: string, key: string, send: typeof fetch = (input, init) => fetch(input, init)): typeof fetch => async (input, init) => {
  const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
  if (/\/auth\/v1\/logout/.test(url)) { // eight seconds at most: a late answer would close the session of whoever signs in next
    const stop = new AbortController(), timer = setTimeout(() => stop.abort(new TypeError('Load failed')), 8000);
    return send(input, { ...init, signal: stop.signal }).finally(() => clearTimeout(timer)); }
  if (/\/auth\/v1\/token\?grant_type=refresh_token/.test(url)) { // the library tries again later and later, up to thirteen seconds: with the network back it goes at once
    try { return await send(input, init); } catch (error) { if (!offline198()) throw error; await network198(12_000); if (offline198()) throw error; return send(input, init); } }
  if (/\/(?:rest|functions)\/v1\//.test(url) && new Headers(init?.headers).get('Authorization') === `Bearer ${publicKey}` && keptSession198(key)) throw new TypeError('Load failed');
  return send(input, init); };
