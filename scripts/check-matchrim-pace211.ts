// 211: everything the iPhone asks Winerim goes through one door. The server of the test does as theirs: ten a second and twenty more at once.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import type { LiveWine202 } from '../src/utils/menuLive202';

const world = globalThis as unknown as { webkit?: unknown; fetch: typeof fetch }; world.webkit = { messageHandlers: { bridge: { postMessage() {} } } };
let done = 0; const check = async (name: string, run: () => void | Promise<void>) => { await run(); done += 1; console.log(`  ok ${name}`); };
const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
let room = 21, at = performance.now(), sent: string[] = [], refusals = 0, down = 0, fast = 0;
const server = (async (input: string, init?: RequestInit) => { const now = performance.now(); room = Math.min(21, room + (now - at) / 100); at = now; sent.push(String(input)); if (init?.signal?.aborted) throw new DOMException('x', 'AbortError');
  await wait(20); if (down > 0) { down -= 1; return new Response('Mantenimiento', { status: 503, headers: { 'content-type': 'text/html' } }); }
  if (String(input).includes('lots')) return new Response('{}', { status: 429 }); if (fast > 0) { fast -= 1; return new Response('{"error":"too_fast"}', { status: 429 }); }
  if (room < 1) { refusals += 1; return new Response('Mantenimiento', { status: 503, headers: { 'content-type': 'text/html' } }); } room -= 1; return new Response('{}', { status: 200, headers: { 'content-type': 'application/json' } }); }) as typeof fetch;
world.fetch = server;
const { paced211 } = await import('../src/utils/winerimPace211'), { createSheetQueue202, tagRows202 } = await import('../src/utils/menuLive202');
const quiet = async () => { await wait(1500); sent = []; refusals = 0; };

await check('forty asked at once: none is refused, and it does not take longer than it must', async () => { const from = performance.now(); const all = await Promise.all(Array.from({ length: 40 }, (_, index) => paced211(undefined, true)(`w${index}`)));
  assert.ok(all.every(response => response.ok)); assert.equal(refusals, 0); assert.equal(sent.length, 40); const seconds = (performance.now() - from) / 1000; assert.ok(seconds > 3 && seconds < 6, String(seconds)); });
await quiet();
await check('what somebody waits for goes before what may come later', async () => { const later = Array.from({ length: 16 }, (_, index) => paced211(undefined, true)(`later${index}`)); await paced211()('now'); assert.ok(sent.indexOf('now') <= 11, String(sent.indexOf('now'))); await Promise.all(later); });
await quiet();
await check('refused all the same, it waits and asks again; twice, no more', async () => { down = 1; const from = performance.now(); assert.equal((await paced211()('a')).status, 200); assert.equal(sent.length, 2); assert.ok(performance.now() - from > 900); await quiet(); down = 9; assert.equal((await paced211()('b')).status, 503); assert.equal(sent.length, 3); down = 0; });
await wait(2500); await quiet();
await check('with Winerim not there, a long list gives up in seconds, and once it is back it goes on as before', async () => { await wait(1500); sent = []; down = 9999; const queue = Array.from({ length: 60 }, (_, index) => index), from = performance.now();
  await Promise.all(Array.from({ length: 6 }, async () => { while (queue.length) { const mine = queue.shift()!; assert.equal((await paced211()(`d${mine}`)).status, 503); } })); const seconds = (performance.now() - from) / 1000; console.log(`     60 preguntas con Winerim caído: ${seconds.toFixed(1)} s`); assert.ok(seconds < 16, String(seconds)); assert.ok(sent.length < 80, String(sent.length));
  down = 0; room = 21; assert.equal((await paced211()('back')).status, 200); down = 1; sent = []; assert.equal((await paced211()('again')).status, 200); assert.equal(sent.length, 2, 'a single refusal is asked again'); });
await wait(2500); await quiet();
await check('refused with a 429, as Winerim says it since 31-dic-2026, it waits and asks again; also the search by lots', async () => { for (const method of ['GET', 'POST']) { await quiet(); fast = 1; const from = performance.now(); assert.equal((await paced211()('quick', { method })).status, 200); assert.equal(sent.length, 2); assert.ok(performance.now() - from > 900, method); } });
await wait(2500); await quiet();
await check('too many lots is asked once more, no more: it has its own rest, and the others go on', async () => { assert.equal((await paced211()('lots', { method: 'POST' })).status, 429); assert.equal(sent.length, 2); fast = 1; sent = []; assert.equal((await paced211()('other')).status, 200); assert.equal(sent.length, 2, 'Winerim is not taken as gone'); });
await check('stopped while it waits its turn, it never leaves the phone, and the ones behind go on', async () => { await quiet(); const stop = new AbortController(), all = Array.from({ length: 14 }, (_, index) => paced211(undefined, true)(`x${index}`, { signal: index === 12 ? stop.signal : undefined }).then(() => 'ok', error => (error as Error).name)); await wait(30); stop.abort();
  const said = await Promise.all(all); assert.equal(said[12], 'AbortError'); assert.equal(said.filter(item => item === 'ok').length, 13); assert.ok(!sent.includes('x12')); });
await check('a sheet that could not be asked for is asked for once more, at the end; one that Winerim does not have, not', async () => { const rows = tagRows202([1, 2, 3, 4].map(n => ({ nombre: `Vino ${n}`, productor: null, anada: null, region: null, pais: null, precio: null, tipo: 'tinto', descripcion: null })), 0), asked: string[] = [], given: Array<[string, boolean]> = [];
  await new Promise<void>(end => { const queue = createSheetQueue202({ atOnce: 1, every: 5, wanted: () => true, lookup: async (wine: LiveWine202) => { asked.push(wine.nombre); if (wine.nombre === 'Vino 1' && asked.length === 1) throw new Error('x'); if (wine.nombre === 'Vino 2') throw new Error('x'); return wine.nombre === 'Vino 1' ? { id: '1', name: 'Vino 1' } as never : null; },
    give: found => { given.push(...found.map(item => [item.wine.nombre, Boolean(item.sheet)] as [string, boolean])); if (given.length === 4) end(); } }); queue.add(rows.map((wine, key) => ({ key, wine }))); });
  assert.deepEqual(asked, ['Vino 1', 'Vino 2', 'Vino 3', 'Vino 4', 'Vino 1', 'Vino 2']); assert.deepEqual(given, [['Vino 3', false], ['Vino 4', false], ['Vino 1', true], ['Vino 2', false]]); });
await check('nothing asks Winerim by another way from the iPhone, a transport given is left as it is, and the website asks as always', () => {
  for (const file of readdirSync(new URL('../src/utils/', import.meta.url)).filter(name => /\.ts$/.test(name))) { const text = readFileSync(new URL(`../src/utils/${file}`, import.meta.url), 'utf8'); if (/https:\/\/app\.winerim\.com\/api/.test(text)) { assert.match(text, /paced211\(/, file); assert.doesNotMatch(text, /await fetch\(|= fetcher\(|=> fetch\(/, file); } }
  const own = (async () => new Response('')) as typeof fetch; assert.equal(paced211(own), own); delete world.webkit; assert.equal(paced211(), server); });
console.log(`matchrim-pace211: ${done} comprobaciones`);
