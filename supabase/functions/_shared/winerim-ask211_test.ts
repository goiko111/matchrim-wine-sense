import { assertEquals } from 'jsr:@std/assert@1';
import { createAsk211 } from './winerim-ask211.ts';

const URL_OK = 'https://app.winerim.com/api/v1/matchrim/recommendations?power=3';
type Said = { status: number; retry?: string };
const setup = (answers: Said[], key: string | undefined = 'clave-de-prueba') => {
  const sent: { url: string; key: string | null; accept: string | null; redirect?: string }[] = [], waits: number[] = [];
  const fetcher = ((url: string, init: RequestInit = {}) => {
    const headers = new Headers(init.headers);
    sent.push({ url, key: headers.get('X-Matchrim-Key'), accept: headers.get('Accept'), redirect: init.redirect });
    const said = answers[Math.min(sent.length, answers.length) - 1];
    return Promise.resolve(new Response(JSON.stringify({ n: sent.length }), { status: said.status, headers: said.retry ? { 'Retry-After': said.retry } : {} }));
  }) as unknown as typeof fetch;
  const ask = createAsk211({ fetcher, readKey: () => key, wait: ms => { waits.push(ms); return Promise.resolve(); }, random: () => 0 });
  return { sent, waits, ask: (url = URL_OK) => ask(url, { method: 'GET', headers: { Accept: 'application/json' } }) };
};

Deno.test('it says who asks, only to Winerim, and what was asked for goes as it was', async () => {
  const { sent, waits, ask } = setup([{ status: 200 }]);
  assertEquals((await ask()).status, 200);
  assertEquals(sent, [{ url: URL_OK, key: 'clave-de-prueba', accept: 'application/json', redirect: 'error' }]);
  assertEquals(waits, []);
  for (const other of ['https://api.test/x', 'http://app.winerim.com/x', 'https://app.winerim.com.otro.test/x']) {
    const away = setup([{ status: 200 }]); await away.ask(other);
    assertEquals([away.sent[0].key, away.sent[0].redirect], [null, undefined], other);
  }
});

Deno.test('without a good key it asks as before', async () => {
  for (const key of [undefined, '', '  ', 'con\nsalto', 'x'.repeat(2049)]) {
    const { sent, ask } = setup([{ status: 200 }], key);
    if (key === undefined) { const plain = createAsk211({ fetcher: (() => Promise.resolve(new Response('ok'))) as unknown as typeof fetch }); assertEquals(await (await plain(URL_OK)).text(), 'ok'); }
    assertEquals((await ask()).status, 200);
    if (key !== undefined) assertEquals(sent[0].key, null, key);
  }
});

Deno.test('refused, it waits what Winerim says and asks again, twice at most', async () => {
  for (const status of [429, 503]) {
    const once = setup([{ status, retry: '2' }, { status: 200 }]);
    assertEquals([(await once.ask()).status, once.sent.length, once.waits], [200, 2, [2000]]);
    const always = setup([{ status }]), last = await always.ask();
    assertEquals([last.status, always.sent.length, always.waits], [status, 3, [1000, 1000]]);
    assertEquals(await last.json(), { n: 3 }, 'the last answer can still be read');
  }
});

Deno.test('almost a minute is not waited for, and nothing else is asked again', async () => {
  const long = setup([{ status: 429, retry: '47' }]);
  assertEquals([(await long.ask()).status, long.sent.length, long.waits], [429, 1, []]);
  for (const status of [200, 400, 404, 500]) { const { sent, ask } = setup([{ status }]); assertEquals([(await ask()).status, sent.length], [status, 1]); }
});

Deno.test('a key that is no longer good does not take a public answer away', async () => {
  const { sent, ask } = setup([{ status: 401 }, { status: 200 }]);
  assertEquals((await ask()).status, 200);
  assertEquals(sent.map(one => one.key), ['clave-de-prueba', null]);
  const never = setup([{ status: 403 }]);
  assertEquals([(await never.ask()).status, never.sent.length], [403, 2]);
});
