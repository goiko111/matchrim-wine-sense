import { Capacitor } from '@capacitor/core';
import { OPINION205, WRITTEN199 } from './ratedEvent168';

// 174 (speed audit): every tab asked the server for everything again each time it was opened — Home 3 requests,
// Mis vinos 5, Perfil 15 (measured in the QA simulator) — and over 4G that wait is what the person feels. On iOS,
// reads that were answered a moment ago are answered from memory, two identical reads in flight travel once, and any
// write to a table forgets what was remembered of it, so nothing saved is ever shown stale.
//   - tables the person changes (user_wines): 30 s; tables they rarely change (quiz_results, user_roles, wine_styles): 60 s
//   - Winerim's read-only functions (recommendations, catalogue and store lookups by GET): 5 min
// Only successful answers are kept, only in memory (a relaunch starts clean), and the key includes the account's
// Authorization header, so one account never sees another's answer. The web is not touched.
type Kept = { at: number; status: number; statusText: string; headers: [string, string][]; body: ArrayBuffer };
const RULES: ReadonlyArray<{ test: RegExp; ttl: number; table?: string }> = [
  { test: /\/rest\/v1\/user_wines(\?|$)/, ttl: 30_000, table: 'user_wines' },
  { test: /\/rest\/v1\/quiz_results(\?|$)/, ttl: 60_000, table: 'quiz_results' },
  { test: /\/rest\/v1\/user_roles(\?|$)/, ttl: 60_000, table: 'user_roles' },
  { test: /\/rest\/v1\/wine_styles(\?|$)/, ttl: 300_000, table: 'wine_styles' },
  { test: /\/functions\/v1\/(matchrim-recommendations|winerim-api)(\/|\?|$)/, ttl: 300_000 },
];
const MAX_ENTRIES = 80;

/** 205: what is known of a write of one row. `opinion`: whether it can change what is said of a wine: its `rating` (or taking the wine away), only the `words` that go
 *  with it (its details, its name), or nothing (a bottle less). `state`: about to leave, done, failed, or `never`: tried with no network at all, it did not leave the
 *  phone. Only what is over is told to the rest of the app, as before. */
export type Written205 = { opinion: 'rating' | 'words' | null; state: 'leaving' | 'done' | 'failed' | 'never' };
const opinion205 = (method: string, body: unknown): Written205['opinion'] => method === 'DELETE' || typeof body !== 'string' || (method === 'POST' ? /"rating"\s*:\s*"/ : /"rating"\s*:/).test(body) ? 'rating'
  : method !== 'POST' && /"(?:place_details|name|producer|vintage|region|grape_varieties|consumption_date)"\s*:/.test(body) ? 'words' : null;

export const createReadCache174 = (network: typeof fetch, now: () => number = Date.now, written: (table: string, told: Written205) => void = () => undefined) => {
  const kept = new Map<string, Kept>();
  const flying = new Map<string, Promise<Kept | Response>>();
  // 199: a list asked for before a save and answered after it brought the old one, and it was kept for half a minute: what
  // had just been saved «was not there». What was on its way when something changed is neither kept nor shared.
  let changes = 0;
  const forget = (table?: string) => { changes += 1; for (const all of [kept, flying]) for (const key of [...all.keys()]) if (!table || key.includes(`/rest/v1/${table}`)) all.delete(key); };
  const answer = (entry: Kept) => new Response(entry.body.slice(0), { status: entry.status, statusText: entry.statusText, headers: entry.headers });
  const cached = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const request = typeof input === 'object' && 'url' in input ? input : null;
    const url = request ? request.url : String(input);
    const method = (init?.method ?? request?.method ?? 'GET').toUpperCase();
    const read = method === 'GET' || method === 'HEAD';
    if (!read) {
      // A write: what was remembered of that table is no longer true. A function may write anywhere, so it clears the
      // person's own tables too.
      const table = url.match(/\/rest\/v1\/([a-z_]+)/)?.[1];
      const changed = () => { if (table) forget(table); else if (/\/functions\/v1\//.test(url)) { forget('user_wines'); forget('quiz_results'); } };
      const opinion = opinion205(method, init?.body), alone = typeof navigator !== 'undefined' && navigator.onLine === false, done = (state: Written205['state']) => { changed(); if (table) written(table, { opinion, state }); };
      changed(); if (table && !alone) written(table, { opinion, state: 'leaving' }); // 205: the app may be closed before the answer
      const sent = network(input, init); void sent.then(reply => done(reply.ok ? 'done' : 'failed'), () => done(alone ? 'never' : 'failed')); // before, and when it is really done
      return sent;
    }
    const rule = RULES.find(item => item.test.test(url));
    if (!rule) return network(input, init);
    const headers = new Headers(init?.headers ?? request?.headers);
    const key = [method, url, headers.get('authorization') ?? '', headers.get('accept') ?? '', headers.get('prefer') ?? '', headers.get('range') ?? ''].join('\n');
    const signal = init?.signal ?? request?.signal ?? null;
    if (signal?.aborted) return network(input, init);
    const hit = kept.get(key);
    if (hit && now() - hit.at < rule.ttl) return answer(hit);
    let flight = flying.get(key);
    if (!flight) {
      // The shared request does not carry one caller's abort signal: another caller may still be waiting for it.
      const asked = changes, mine: Promise<Kept | Response> = network(input, { ...init, signal: undefined }).then(async response => {
        if (!response.ok) return response;
        const entry: Kept = { at: now(), status: response.status, statusText: response.statusText, headers: [...response.headers.entries()], body: await response.arrayBuffer() };
        if (asked === changes) kept.set(key, entry);
        if (kept.size > MAX_ENTRIES) kept.delete(kept.keys().next().value as string);
        return entry;
      }).finally(() => { if (flying.get(key) === mine) flying.delete(key); });
      flight = mine; flying.set(key, flight);
    }
    const result = signal ? await Promise.race([flight, new Promise<never>((_, reject) => {
      signal.addEventListener('abort', () => reject(signal.reason ?? new DOMException('Aborted', 'AbortError')), { once: true }); })]) : await flight;
    // A failed answer is shared by whoever was waiting for it: each one gets its own copy to read.
    if (result instanceof Response) return result.clone();
    return answer(result);
  };
  return { fetch: cached as typeof fetch, forget, size: () => kept.size };
};

/** Wraps the page's fetch once, on iOS only. Imported first in main.tsx, before the data client is created. */
export const installReadCache174 = () => {
  if (typeof window === 'undefined' || !Capacitor.isNativePlatform()) return;
  const marked = window as unknown as { __matchrimReadCache174?: ReturnType<typeof createReadCache174> };
  if (marked.__matchrimReadCache174) return;
  const cache = createReadCache174(window.fetch.bind(window), Date.now, (table, { opinion, state }) => { if (table !== 'user_wines') return; if (opinion && state !== 'never') window.dispatchEvent(new CustomEvent(OPINION205, { detail: { opinion, state } })); if (state !== 'leaving') window.dispatchEvent(new Event(WRITTEN199)); });
  marked.__matchrimReadCache174 = cache;
  window.fetch = cache.fetch;
  // Coming back to the app after a while, or a wine rated from another screen: start from fresh answers.
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') cache.forget(); });
  window.addEventListener('matchrim:rated168', () => cache.forget('user_wines'));
  window.addEventListener('online', () => cache.forget());
};
installReadCache174();
