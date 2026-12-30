import { Capacitor } from '@capacitor/core';

// 211 (measured on 30-dic-2026 with a real list of 96 wines): Winerim lets in ten requests a second from one connection, with twenty more at once,
// and answers the rest with a page instead of data. The list asked about 28 a second: 73 of its 119 requests were refused and 61 wines were
// left without their sheet, with nobody told. The restaurant's own tablets and the other phones at the table may share that connection.
// Now everything the iPhone asks goes through one door: ten at once and then eight a second, first what somebody is waiting for. What is
// refused all the same waits and is asked again, twice at most. When one has been refused its three times and nobody was let in meanwhile, it is Winerim
// that is not there: for twenty seconds nobody waits nor asks again, or a list would be minutes «buscando». The website asks as it always did.
const RATE = 8, BURST = 10, AGAIN = 2, REST = 20_000;
let lastIn = -Infinity, closedUntil = 0;
type Turn = { go: () => void };
const waiting: [Turn[], Turn[]] = [[], []]; // what somebody waits for; what may come later
let left = BURST, at = 0, timer: ReturnType<typeof setTimeout> | null = null;
const refill = () => { const now = performance.now(); left = Math.min(BURST, left + Math.max(0, now - at) / 1000 * RATE); at = now; };
const next = () => { timer = null; refill();
  while (left >= 1) { const turn = waiting[0].shift() ?? waiting[1].shift(); if (!turn) return; left -= 1; turn.go(); }
  if (waiting[0].length || waiting[1].length) timer = setTimeout(next, Math.max(10, Math.ceil((1 - left) / RATE * 1000))); };
const stopped = () => new DOMException('Aborted', 'AbortError');
const turn = (signal: AbortSignal | null | undefined, later: boolean) => new Promise<void>((resolve, reject) => {
  if (signal?.aborted) { reject(stopped()); return; }
  const line = waiting[later ? 1 : 0], mine: Turn = { go: () => { signal?.removeEventListener('abort', leave); resolve(); } };
  const leave = () => { const place = line.indexOf(mine); if (place >= 0) line.splice(place, 1); reject(stopped()); };
  signal?.addEventListener('abort', leave, { once: true }); line.push(mine); if (!timer) next();
});
/** Refused for asking too fast: a page with a 503 until 30-dic-2026, a 429 from the day after. */
const refused = (response: Response) => response.status === 503 || response.status === 429;
/** The search by lots also says 429 for too many lots in a minute: it is asked once more, and then it has its own rest. */
const triesOf = (response: Response, method: string) => response.status === 429 && method !== 'GET' ? 1 : AGAIN;

const door = (later: boolean): typeof fetch => async (input, init) => {
  let from = 0;
  for (let tries = 0; ; tries += 1) {
    await turn(init?.signal, later); if (!tries) from = performance.now();
    const response = await globalThis.fetch(input, init);
    const now = performance.now(), again = triesOf(response, (init?.method ?? 'GET').toUpperCase()); if (!refused(response)) { lastIn = now; closedUntil = 0; return response; }
    if (now < closedUntil) return response; if (tries >= again) { if (again === AGAIN && lastIn < from) closedUntil = now + REST; return response; }
    void response.body?.cancel().catch(() => undefined);
    refill(); left = Math.min(left, -RATE * (tries + 1)); // everybody waits a second, then two: the others would be refused too
  }
};
const now211 = door(false), later211 = door(true);
/** How to ask Winerim. `later`: nobody is looking at it (the sheets of a list, the usual prices). A transport given by the caller is left as it is. */
export const paced211 = (fetcher: typeof fetch = globalThis.fetch, later = false): typeof fetch =>
  Capacitor.isNativePlatform() && fetcher === globalThis.fetch ? later ? later211 : now211 : fetcher;
