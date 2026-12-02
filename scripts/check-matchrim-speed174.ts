// 174: the read cache of the speed audit. Run: npx tsx scripts/check-matchrim-speed174.ts
import assert from 'node:assert/strict';
import fs from 'node:fs';
const { createReadCache174 } = await import('../src/utils/readCache174');
let n = 0; const test = async (label: string, fn: () => void | Promise<void>) => { await fn(); n += 1; console.log(`  ok ${label}`); };
const BASE = 'https://x.supabase.co';
const make = () => { let clock = 1000; const calls: string[] = []; let fail = false;
  const network = (async (input: RequestInfo | URL, init?: RequestInit) => { const url = String(input); calls.push(`${init?.method ?? 'GET'} ${url.replace(BASE, '')}`); await new Promise(r => setTimeout(r, 5));
    return fail ? new Response('{"message":"down"}', { status: 503 }) : new Response(JSON.stringify({ url, n: calls.length }), { status: 200, headers: { 'content-type': 'application/json' } }); }) as typeof fetch;
  return { cache: createReadCache174(network, () => clock), calls, tick: (ms: number) => { clock += ms; }, down: (value: boolean) => { fail = value; } }; };
const auth = (who: string) => ({ headers: { Authorization: `Bearer ${who}` } });

await test('a read answered a moment ago is not asked again; after its time it is', async () => {
  const { cache, calls, tick } = make(); const url = `${BASE}/rest/v1/user_wines?select=*&user_id=eq.1`;
  const a = await (await cache.fetch(url, auth('ana'))).json(); const b = await (await cache.fetch(url, auth('ana'))).json();
  assert.equal(calls.length, 1); assert.deepEqual(a, b);
  tick(29_000); await cache.fetch(url, auth('ana')); assert.equal(calls.length, 1);
  tick(2_000); await cache.fetch(url, auth('ana')); assert.equal(calls.length, 2);
});
await test('two identical reads at once travel once, and both get the whole answer', async () => {
  const { cache, calls } = make(); const url = `${BASE}/rest/v1/quiz_results?select=*`;
  const [a, b] = await Promise.all([cache.fetch(url, auth('ana')), cache.fetch(url, auth('ana'))]);
  assert.equal(calls.length, 1); assert.deepEqual(await a.json(), await b.json());
});
await test('a write to a table forgets what was kept of it, and only of it', async () => {
  const { cache, calls } = make(); const wines = `${BASE}/rest/v1/user_wines?select=*`, quiz = `${BASE}/rest/v1/quiz_results?select=*`;
  await cache.fetch(wines, auth('ana')); await cache.fetch(quiz, auth('ana'));
  await cache.fetch(`${BASE}/rest/v1/user_wines?id=eq.7`, { method: 'PATCH', ...auth('ana'), body: '{}' });
  await cache.fetch(wines, auth('ana')); await cache.fetch(quiz, auth('ana'));
  assert.deepEqual(calls.map(call => call.split('?')[0]), ['GET /rest/v1/user_wines', 'GET /rest/v1/quiz_results', 'PATCH /rest/v1/user_wines', 'GET /rest/v1/user_wines']);
});
await test('a call to a server function forgets the person\'s wines and test (it may have written them)', async () => {
  const { cache, calls } = make(); const wines = `${BASE}/rest/v1/user_wines?select=*`;
  await cache.fetch(wines, auth('ana')); await cache.fetch(`${BASE}/functions/v1/ai-wine-chat`, { method: 'POST', ...auth('ana'), body: '{}' }); await cache.fetch(wines, auth('ana'));
  assert.equal(calls.filter(call => call.startsWith('GET /rest/v1/user_wines')).length, 2);
});
await test('one account never gets another account\'s answer', async () => {
  const { cache, calls } = make(); const url = `${BASE}/rest/v1/user_wines?select=*`;
  await cache.fetch(url, auth('ana')); await cache.fetch(url, auth('luis')); assert.equal(calls.length, 2);
});
await test('a failed answer is never kept, and other tables and other servers are never touched', async () => {
  const { cache, calls, down } = make(); const url = `${BASE}/rest/v1/user_wines?select=*`;
  down(true); assert.equal((await cache.fetch(url, auth('ana'))).status, 503); down(false);
  assert.equal((await cache.fetch(url, auth('ana'))).status, 200); assert.equal(calls.length, 2);
  await cache.fetch(`${BASE}/rest/v1/restaurants?select=*`, auth('ana')); await cache.fetch(`${BASE}/rest/v1/restaurants?select=*`, auth('ana'));
  await cache.fetch('https://example.com/a'); await cache.fetch('https://example.com/a'); assert.equal(calls.length, 6);
});
await test('Winerim\'s read-only functions are kept five minutes', async () => {
  const { cache, calls, tick } = make(); const url = `${BASE}/functions/v1/matchrim-recommendations?power=3`;
  await cache.fetch(url, { method: 'GET' }); tick(299_000); await cache.fetch(url, { method: 'GET' }); assert.equal(calls.length, 1);
  tick(2_000); await cache.fetch(url, { method: 'GET' }); assert.equal(calls.length, 2);
});
await test('a caller that gives up is told so, and the shared request still serves the others', async () => {
  const { cache, calls } = make(); const url = `${BASE}/rest/v1/user_wines?select=id`; const gone = new AbortController();
  const first = cache.fetch(url, { ...auth('ana'), signal: gone.signal }); const second = cache.fetch(url, auth('ana')); gone.abort();
  await assert.rejects(first); assert.equal((await second).status, 200); assert.equal(calls.length, 1);
});
await test('the cache is installed first, on iOS only', () => {
  const main = fs.readFileSync(new URL('../src/main.tsx', import.meta.url), 'utf8');
  assert.equal(main.split('\n').find(line => line.startsWith('import ')), "import './utils/readCache174'");
  assert.match(fs.readFileSync(new URL('../src/utils/readCache174.ts', import.meta.url), 'utf8'), /!Capacitor\.isNativePlatform\(\)\) return;/);
});
console.log(`${n}/${n} checks passed`);
