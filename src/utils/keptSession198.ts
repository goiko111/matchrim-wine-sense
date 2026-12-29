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
/** 208: the server read it, and its rules, its columns or its kinds of data say no: the same thing sent again is refused again. With no network, a server that is down or a session to be renewed, it is worth trying later. */
export const refused208 = (error: unknown): boolean => /^(?:(?:22|23|42|54|P0)\w{3}|PGRST(?:10|20)\d)$/.test(String((error as { code?: unknown } | null)?.code ?? ''));
/** Until the network is back, or the app is on screen again with it; `ms` at most. */
const network198 = (ms: number) => new Promise<void>(done => {
  const end = () => { clearTimeout(timer); globalThis.removeEventListener?.('online', end); globalThis.document?.removeEventListener('visibilitychange', look); done(); };
  const look = () => { if (!offline198()) end(); }, timer = setTimeout(end, ms);
  globalThis.addEventListener?.('online', end); globalThis.document?.addEventListener('visibilitychange', look); });
/** Each renewal brings another copy of the same person: the screens do not have to be read again for it. */
export const sameUser198 = (a: User | null, b: User | null) => a === b || Boolean(a && b && a.id === b.id
  && a.email === b.email && JSON.stringify(a.user_metadata ?? {}) === JSON.stringify(b.user_metadata ?? {}));
/** 201: the server says when the session ends by its own clock. With the phone an hour ahead it was over at birth and each request renewed it; behind, it was
 *  never renewed. What it lasts is counted on the phone's clock, */
const onPhoneClock201 = async (answer: Response, asked: number): Promise<Response> => { if (!answer.ok) return answer;
  const given = await answer.clone().json().catch(() => null) as { expires_in?: unknown; access_token?: unknown } | null;
  if (typeof given?.access_token !== 'string' || typeof given.expires_in !== 'number') return answer;
  return new Response(JSON.stringify({ ...given, expires_at: Math.floor(Math.min(asked, Date.now()) / 1000) + given.expires_in }), { status: answer.status, headers: { 'Content-Type': 'application/json' } }); };
/** and one with more left than it lasts was given before the clock was put back: it is renewed (0 would mean «never ends»). */
const clockMoved201 = (key: string) => { const kept = keptSession198(key); if (!kept?.expires_at || !(kept.expires_in > 0) || kept.expires_at - Date.now() / 1000 <= kept.expires_in + 60) return;
  try { globalThis.localStorage?.setItem(key, JSON.stringify({ ...kept, expires_at: 1 })); } catch { /* as before */ } };
/** 201: somebody was left without reading (without session, or waiting for it longer than the screens wait): once it is renewed, they read again. */
export const missed201 = { current: false };
const waited201 = <T,>(asked: Promise<T>): Promise<T> => { const late = setTimeout(() => { missed201.current = true; }, 5000); return asked.finally(() => clearTimeout(late)); };
/** Whoever asks for the session waits for the renewal, half a minute without network. Two seconds, and it counts as «no network». */
export const soon198 = <T,>(ask: () => Promise<T>, none: T, key: string, ms = 2000) => (): Promise<T> => { clockMoved201(key); const kept = offline198() ? keptSession198(key) : null;
  return !kept || (kept.expires_at ?? 0) * 1000 - Date.now() > 90_000 ? waited201(ask()) : Promise.race([ask(), new Promise<T>(done => { setTimeout(() => done(none), ms); })]); };
/** With the session still to be renewed the library signs with the public key: the server answers «no rows» to somebody who
 *  has them, and the app believed it. Such a request counts as «no network» and is not sent. */
export const signedFetch198 = (publicKey: string, key: string, send: typeof fetch = (input, init) => fetch(input, init)): typeof fetch => async (input, init) => {
  const asked = Date.now(), url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
  if (/\/auth\/v1\/logout/.test(url)) { // eight seconds at most: a late answer would close the session of whoever signs in next
    const stop = new AbortController(), timer = setTimeout(() => stop.abort(new TypeError('Load failed')), 8000);
    return send(input, { ...init, signal: stop.signal }).finally(() => clearTimeout(timer)); }
  if (/\/auth\/v1\/token\?grant_type=refresh_token/.test(url)) { // the library tries again later and later, up to thirteen seconds: with the network back it goes at once
    try { return await onPhoneClock201(await send(input, init), asked); } catch (error) { if (!offline198()) throw error; await network198(12_000); if (offline198()) throw error; const again = Date.now(); return onPhoneClock201(await send(input, init), again); } }
  if (/\/auth\/v1\/(?:token|signup|verify)/.test(url)) return onPhoneClock201(await send(input, init), asked);
  if (/\/(?:rest|functions)\/v1\//.test(url) && new Headers(init?.headers).get('Authorization') === `Bearer ${publicKey}` && keptSession198(key)) { missed201.current = true; throw new TypeError('Load failed'); }
  return send(input, init); };
