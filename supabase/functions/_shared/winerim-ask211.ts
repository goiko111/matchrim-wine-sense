// Winerim limits how often one connection may ask (10 a second, 60 recommendations a minute), and everybody
// who uses Matchrim shares the server's. With the key it can give this server a limit of its own; refused for
// asking too fast, it waits as long as Winerim says and asks again, twice at most.
// The key is server-only and goes to Winerim's own address and nowhere else.
const WINERIM = 'https://app.winerim.com';
const AGAIN = 2, WAIT_MS = 1000, LONGEST_MS = 4000;

const usable = (key: string | undefined): key is string => {
  if (!key?.trim() || key.length > 2048) return false;
  try { return new Headers({ 'X-Matchrim-Key': key }).get('X-Matchrim-Key') === key; } catch { return false; }
};
const refused = (response: Response) => response.status === 429 || response.status === 503;
/** What it says, or a second. The minute's limit may ask for almost a whole one: nobody waits that long, so it is not asked again. */
const waitOf = (response: Response) => {
  const said = response.headers.get('retry-after')?.trim() ?? '';
  return /^\d{1,5}$/.test(said) ? Math.max(Number(said) * 1000, 200) : WAIT_MS;
};

export type Ask211 = { fetcher?: typeof fetch; readKey?: () => string | undefined; wait?: (ms: number) => Promise<void>; random?: () => number };
export const createAsk211 = ({ fetcher = fetch, readKey = () => undefined,
  wait = ms => new Promise(done => setTimeout(done, ms)), random = Math.random }: Ask211 = {}) =>
  async (input: string, init: RequestInit = {}): Promise<Response> => {
    const key = readKey(), own = new URL(input).origin === WINERIM && usable(key) ? key : '';
    const ask = (withKey: boolean) => {
      if (!withKey) return fetcher(input, init);
      const headers = new Headers(init.headers); headers.set('X-Matchrim-Key', own);
      return fetcher(input, { ...init, headers, redirect: 'error' });
    };
    let named = Boolean(own);
    for (let tries = 0; ; ) {
      const response = await ask(named);
      // These answers are public: a key that is no longer good must not take them away.
      if (named && (response.status === 401 || response.status === 403)) { await response.body?.cancel(); named = false; continue; }
      const ms = waitOf(response);
      if (!refused(response) || tries >= AGAIN || ms > LONGEST_MS) return response;
      await response.body?.cancel(); tries += 1;
      // Not all at once again.
      await wait(ms + Math.round(random() * 300));
    }
  };
