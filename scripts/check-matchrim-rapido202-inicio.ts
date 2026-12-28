// 202: Inicio y el buscador, más rápidos y con el mismo resultado. Desde el repo: node --import tsx scripts/check-matchrim-rapido202-inicio.ts
import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
const store = new Map<string, string>(); let reads = 0, writes = 0, room = Infinity;
Object.assign(globalThis, { localStorage: { getItem: (k: string) => { reads += 1; return store.get(k) ?? null; }, setItem: (k: string, v: string) => { writes += 1; if (v.length > room) throw new Error('QuotaExceededError'); store.set(k, String(v)); }, removeItem: (k: string) => { store.delete(k); } } });
let seed = 202; const rnd = (n: number) => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) % n; }, one = <X,>(list: readonly X[]) => list[rnd(list.length)];
const ok = (text: string) => console.log(`  ok ${text}`), tick = (ms = 0) => new Promise(resolve => setTimeout(resolve, ms));

// 1. Recomendados que no tienes ya: lo mismo que comparando cada uno con toda la bodega.
{ const { isSameWineIdentity, selectUnseenWineRecommendations } = await import('../src/utils/matchrimRecommendations'); type Wine = import('../src/utils/matchrimRecommendations').WineIdentityLike;
  const before = (candidates: Wine[], saved: Wine[], limit: number) => { const unseen = candidates.reduce<Wine[]>((all, wine) => { if (!saved.some(item => isSameWineIdentity(wine, item)) && !all.some(item => isSameWineIdentity(wine, item))) all.push(wine); return all; }, []);
    return { recommendations: unseen.slice(0, Math.max(0, limit)), exhausted: candidates.length > 0 && unseen.length === 0 }; };
  const names = ['Viña Ardanza', 'VINA ARDANZA', 'viña  ardanza.', 'Muga', 'muga ', 'Ñandú 2019', '', null, undefined, '***', 'Imperial', 2019, 'toString', '__proto__'], houses = [null, undefined, '', 'Bodegas Muga', 'BODEGAS  MUGA', 'CVNE', 'La Rioja Alta'], years = [null, undefined, '', 2019, '2019', 2020];
  let some = 0; for (let turn = 0; turn < 400; turn += 1) { const wine = (): Wine => ({ name: one<unknown>(names), ...(rnd(2) ? { producer: one(houses) } : {}), ...(rnd(2) ? { winery: one(houses) } : {}), vintage: one(years) });
    const candidates = Array.from({ length: rnd(16) }, wine), saved = Array.from({ length: rnd(20) }, wine), limit = one([0, 3, 20, -1]), now = selectUnseenWineRecommendations(candidates, saved, limit), then = before(candidates, saved, limit);
    assert.deepEqual(now, then); assert.ok(now.recommendations.every((item, index) => item === then.recommendations[index])); if (now.recommendations.length) some += 1; }
  assert.ok(some > 100); ok('recomendados: los mismos y en el mismo orden en 400 bodegas al azar'); }

// 2. El tipo apuntado de cada vino: se descifra una vez y se entera de lo que se escribe, también desde fuera.
{ const { rememberedWineType154, rememberWineType154 } = await import('../src/utils/wineTypeGuess154'); const KEY = 'matchrim.wine_types154';
  const before = (key: string) => { try { const value = JSON.parse(store.get(KEY) ?? '{}'); return (value && typeof value === 'object' ? value : {})[key] ?? null; } catch { return null; } };
  const parse = JSON.parse; let parsed = 0; JSON.parse = ((...args: [string]) => { parsed += 1; return parse(...args); }) as typeof JSON.parse;
  try { for (let i = 0; i < 300; i += 1) rememberWineType154(`w${i}`, i % 2 ? 'Tinto' : 'Blanco'); parsed = 0; for (let i = 0; i < 300; i += 1) assert.equal(rememberedWineType154(`w${i}`), i % 2 ? 'Tinto' : 'Blanco'); assert.equal(parsed, 1, 'una sola vez para 300 vinos'); }
  finally { JSON.parse = parse; }
  for (let turn = 0; turn < 3000; turn += 1) { const act = rnd(12), key = `w${rnd(330)}`; if (act < 3) rememberWineType154(key, one(['Tinto', 'Blanco', 'Rosado', '', null])); else if (act === 3 && rnd(20) === 0) store.set(KEY, one(['no es json', 'null', '{}', '[]', '{"w1":"Generoso"}'])); else if (act === 4 && rnd(40) === 0) store.delete(KEY);
    assert.equal(rememberedWineType154(key), before(key)); }
  ok('tipos de vino: lo mismo en 3.000 lecturas mezcladas con escrituras, borrados y texto roto'); }

// 3. Lo guardado de la tienda: un lote escrito de una vez queda igual que escrito uno a uno.
{ const { diskGet145, diskSet145, diskSetMany202 } = await import('../src/utils/storeDiskCache145'); let now = 1_800_000_000_000;
  for (let turn = 0; turn < 200; turn += 1) { now += one([0, 1, 60_000, 90_000_000]); const lot = Array.from({ length: rnd(27) }, () => [one([`q${rnd(60)}`, String(1880 + rnd(20)), 'toString']), { filas: [turn, rnd(9)] }] as const), max = one([40, 40, 6]);
    if (rnd(40) === 0) { const odd = one(['roto{', 'null', '[]', '{"q1":null,"q2":{"at":"x"},"q3":5}']); store.set('a', odd); store.set('b', odd); }
    diskSetMany202('a', lot, max, now); for (const [key, value] of lot) diskSet145('b', key, value, max, now); assert.equal(store.get('a'), store.get('b'));
    for (let look = 0; look < 6; look += 1) { const key = one([`q${rnd(60)}`, '1891', 'toString', '__proto__']), at = now + one([0, 0, 1000, 8 * 86_400_000, -5]); let entry: { at?: unknown; value?: unknown } | null; try { entry = (JSON.parse(store.get('b') ?? '{}') ?? {})[key]; } catch { entry = null; }
      assert.deepEqual(diskGet145('a', key, at), entry && typeof entry.at === 'number' && at - entry.at >= 0 && at - entry.at < 7 * 86_400_000 ? entry.value : null); } }
  reads = writes = 0; diskSetMany202('c', Array.from({ length: 25 }, (_, i) => [`k${i}`, i] as const), 40, now); assert.deepEqual([reads, writes], [1, 1]); diskSetMany202('c', [], 40, now); assert.equal(writes, 1);
  // Sin sitio para todo: se guarda lo que cabe, como antes; y nada se rompe si no cabe nada.
  store.delete('a'); store.delete('b'); room = 400; const big = Array.from({ length: 10 }, (_, i) => [`k${i}`, 'x'.repeat(60)] as const); diskSetMany202('a', big, 40, now); for (const [key, value] of big) diskSet145('b', key, value, 40, now); assert.ok(store.get('b')!.length > 100); assert.equal(store.get('a'), store.get('b'));
  room = 3; diskSetMany202('d', big, 40, now); assert.equal(store.has('d'), false); room = Infinity;
  ok('lo guardado de la tienda: 200 lotes al azar iguales que uno a uno, también con el teléfono lleno'); }

// 4. El buscador. La tienda y la búsqueda por lotes contestan cuando se les dice.
type Row = { id: number; name: string; winery: string }; const wine = (id: number, name: string, winery = 'CVNE'): Row => ({ id, name, winery });
let plan: { text: (query: string) => { ms: number; rows?: Row[] }; batch: (query: string) => { ms: number; rows?: Row[] } } = { text: () => ({ ms: 0, rows: [] }), batch: () => ({ ms: 0, rows: [] }) };
Object.assign(globalThis, { fetch: async (url: string, init?: { body?: string }) => { const json = (body: unknown) => ({ ok: true, status: 200, json: async () => body });
  if (/search-batch/.test(url)) { const texts = (JSON.parse(init!.body!).texts as Array<string | { text: string }>).map(item => typeof item === 'string' ? item : item.text), all = texts.map(plan.batch); await tick(Math.max(...all.map(item => item.ms))); if (all.some(item => !item.rows)) return { ok: false, status: 500, json: async () => ({}) }; return json({ results: all.map(item => ({ wines: item.rows })) }); }
  const item = plan.text(new URL(url).searchParams.get('text')!); await tick(item.ms); if (!item.rows) return { ok: false, status: 500, json: async () => ({}) }; return json({ count: item.rows.length, results: item.rows }); } });
{ const { searchWines193 } = await import('../src/utils/searchWines193'); const ids = (rows: readonly { id: number }[]) => rows.map(row => row.id);
  // `then`: lo que contestaba la 201 (primero la tienda, detrás lo que añade el lote).
  const ask = async (query: string, next: typeof plan, signal?: AbortSignal) => { plan = next; const seen: Array<{ at: number; ids: number[] }> = [], start = Date.now(); let failed = false, final: number[] = []; try { final = ids(await searchWines193(query, signal, rows => seen.push({ at: Date.now() - start, ids: ids(rows) }))); } catch { failed = true; } return { seen, final, failed, end: Date.now() - start }; };
  const A = wine(1, 'Imperial Reserva'), B = wine(2, 'Imperial Gran Reserva'), C = wine(3, 'Imperial Blanco');
  const slow = await ask('imperial uno', { text: () => ({ ms: 20, rows: [A, B] }), batch: () => ({ ms: 700, rows: [B, C] }) }); assert.deepEqual(slow.seen.map(item => item.ids), [[1, 2]]); assert.ok(slow.seen[0].at < slow.end - 300, 'no se espera a la segunda'); assert.deepEqual(slow.final, [1, 2, 3]);
  const quick = await ask('imperial dos', { text: () => ({ ms: 200, rows: [A] }), batch: () => ({ ms: 1, rows: [C, A] }) }); assert.deepEqual([quick.seen.map(item => item.ids), quick.final], [[[1]], [1, 3]]);
  const none = await ask('imperial tres', { text: () => ({ ms: 5, rows: [] }), batch: () => ({ ms: 150, rows: [C] }) }); assert.deepEqual([none.seen, none.final], [[], [3]], 'una tienda sin nada no se enseña: aún falta la otra');
  const down = await ask('imperial cuatro', { text: () => ({ ms: 5 }), batch: () => ({ ms: 100, rows: [C] }) }); assert.deepEqual([down.seen, down.final, down.failed], [[], [3], false]);
  const alone = await ask('imperial cinco', { text: () => ({ ms: 5, rows: [A] }), batch: () => ({ ms: 5 }) }); assert.deepEqual([alone.seen.map(item => item.ids), alone.final], [[[1]], [1]]);
  const both = await ask('imperial seis', { text: () => ({ ms: 5 }), batch: () => ({ ms: 5 }) }); assert.deepEqual([both.seen, both.failed], [[], true]);
  const house = await ask('bodegas muga', { text: query => query === 'muga' ? { ms: 60, rows: [A, B] } : { ms: 5, rows: [wine(9, 'Bodegas Muga')] }, batch: query => ({ ms: 200, rows: query === 'muga' ? [C] : [] }) });
  assert.deepEqual(house.final, [1, 2, 3, 9]); assert.ok(house.seen.length >= 1 && house.seen.every(item => item.ids.every((id, index) => id === house.final[index])), 'lo primero que se enseña es el principio de la respuesta entera');
  const stop = new AbortController(); setTimeout(() => stop.abort(), 40); const cut = await ask('imperial siete', { text: () => ({ ms: 120, rows: [A] }), batch: () => ({ ms: 10, rows: [] }) }, stop.signal); await tick(150); assert.deepEqual([cut.seen, cut.failed], [[], true], 'una búsqueda dejada atrás no enseña nada');
  // Sin `onPartial` (aiRIM) la respuesta es la misma promesa de antes, entera.
  plan = { text: () => ({ ms: 5, rows: [A, B] }), batch: () => ({ ms: 80, rows: [B, C] }) }; assert.deepEqual(ids(await searchWines193('imperial ocho')), [1, 2, 3]);
  const picks = readFileSync(new URL('../src/utils/answerPicks197.ts', import.meta.url), 'utf8'); assert.match(picks, /search\(`\$\{grape\[0\]\}\$\{named\}`, signal\)\.then/, 'aiRIM espera a todos los vinos');
  ok('buscador: los vinos de la tienda antes que la segunda búsqueda, y al final los mismos y en el mismo orden'); }

// 5. Un toque cuando la lista crece.
{ const { movedFrom202, tapsAfterMove202 } = await import('../src/utils/listTaps202'); let clock = 1000; const taps = tapsAfterMove202(400, () => clock);
  assert.deepEqual([movedFrom202(['a', 'b'], ['a', 'b', 'c']), movedFrom202(['a', 'b'], ['a', 'c', 'b']), movedFrom202(['a', 'b'], ['a']), movedFrom202([], ['a'])], [Infinity, 1, 1, Infinity]);
  taps.shown('', []); taps.shown('', ['a', 'b']); assert.deepEqual([taps.still('a'), taps.still('b')], [true, true], 'los primeros se pueden tocar en cuanto se ven');
  clock += 50; taps.shown('', ['a', 'b', 'c']); assert.deepEqual(['a', 'b', 'c'].map(taps.still), [true, true, true], 'si los nuevos van detrás no se pierde ningún toque');
  clock += 50; taps.shown('', ['a', 'z', 'b', 'c']); assert.deepEqual(['a', 'z', 'b', 'c'].map(taps.still), [true, false, false, false], 'el que ocupa el sitio de otro no se abre'); clock += 100; taps.shown('', ['a', 'z', 'b', 'c', 'd']); assert.equal(taps.still('b'), false, 'crecer por detrás no acorta la espera');
  clock += 399; assert.equal(taps.still('b'), true); taps.shown('En Mis vinos', ['a', 'z']); assert.equal(taps.still('a'), false, 'algo nuevo encima lo mueve todo'); clock += 400; assert.equal(taps.still('a'), true);
  // Al azar: nunca se abre un vino que en los últimos 400 ms estaba en otro sitio, y nunca se pierde el toque de uno que no se ha movido.
  for (let turn = 0; turn < 400; turn += 1) { let at = 0; const guard = tapsAfterMove202(400, () => at), past: Array<{ at: number; rows: string[] }> = []; for (let step = 0; step < 8; step += 1) { at += rnd(500); const rows = [...new Set(Array.from({ length: 1 + rnd(7) }, () => one(['a', 'b', 'c', 'd', 'e', 'f'])))]; guard.shown('', rows); past.push({ at, rows }); const now = at + rnd(450); const was = at; at = now;
      rows.forEach((id, place) => { const showing = past.filter((item, index) => (past[index + 1]?.at ?? Infinity) > now - 400); const other = showing.some(item => item.rows[place] !== undefined && item.rows[place] !== id); if (other) assert.equal(guard.still(id), false); if (showing.every(item => item.rows.slice(0, place + 1).join() === rows.slice(0, place + 1).join())) assert.equal(guard.still(id), true); }); at = was; } }
  ok('lista que crece: no se abre otro vino, y el que no se ha movido se abre al momento'); }

// 6. Las pantallas.
{ const src = (file: string) => readFileSync(new URL(`../src/${file}`, import.meta.url), 'utf8'), search = src('components/NativeStoreSearch139.tsx'), home = src('components/NativeAppHome.tsx');
  assert.match(search, /const partial = Capacitor\.isNativePlatform\(\) \?/, 'la web publicada busca como antes'); assert.match(search, /current\?\.phase === 'ready' && current\.wines\.length === 0 && !waiting198 && !chosen198\.length && <p role="status"[^>]*>\{mineRead204\(own199\?\.ownerId\) && !mine199\.length \? 'No lo encontramos ni en tus vinos ni en Winerim\.' : 'No lo encontramos en Winerim\.'\}/, '«No lo encontramos» solo al acabar las dos');
  assert.ok(search.indexOf('search-more202') > search.indexOf('{named198.map(row198)}'), 'el aviso va debajo: al irse no mueve los vinos'); assert.match(search, /if \(taps202\.still\(id202\(wine\)\)\) onSelect\(wine\)/);
  // Los vinos propios van encima de todo lo que llega: nada los mueve y se abren siempre, como en la 201.
  assert.match(search, /<button type="button" onClick=\{\(\) => own199\.onOpen\(wine\)\}/); assert.ok(search.indexOf('search-mine199') < Math.min(...['Buscando en Winerim…', 'search-kind-wait198', 'search-kind198', '{named198.map(row198)}', 'search-more202'].map(what => search.indexOf(what))), 'lo que cambia al llegar respuestas va debajo de «En Mis vinos»');
  assert.match(home, /const fresh202 = isNative \? null : recommendations, taste202 = isNative \? null : activeProfile;/); assert.match(home, /useLayoutEffect\(\(\) => \{ setSelection\(null\); \}, \[ownerId, taste202, fresh202\]\)/, 'otra cuenta sigue cerrando la ficha'); assert.match(home, /selection\?\.ownerId === ownerId && selection\.open !== false/);
  assert.match(home, /const stale202 = Boolean\(selectedWine\) && !all195\.includes\(selectedWine!\);/); assert.match(home, /profile=\{\(stale202 \? selection\?\.profile202 : null\) \?\? shownProfile148 \?\? selection\?\.profile202\}/, 'un vino que ya no está en la lista nueva sigue con el paladar con que se calculó'); assert.equal(home.match(/setSelection\(\{ wine, ownerId, open: true,[^}]*profile202: shownProfile148 \}\)/g)?.length, 2, 'también el que abre aiRIM');
  assert.match(home, /if \(week \|\| !ownerId \|\| healed199\(\)\) return week;/); assert.match(home, /readHome192<WinerimWineWithMatch>\(ownerId\)/);
  // Lo que se enseña tras más de una semana: solo de esta cuenta, entero y de hace menos de treinta días.
  const { readHome192, saveHome192 } = await import('../src/utils/homeSnapshot192'), { diskGet145, diskSet145 } = await import('../src/utils/storeDiskCache145');
  const me = '00000000-0000-4000-8000-000000000202', taste = { potente: 3, acidez: 3, dulce: 1, tanico: 3, afrutado: 3 }, day = 86_400_000, now = Date.now(); store.set('matchrim.local_profile_owner.v1', me);
  saveHome192({ owner: me, code: taste, active: taste, learning: null, wines: [{ name: 'Imperial' }] }, now - 10 * day); diskSet145('matchrim.home_wines.v1', me, { wines: [], profile: taste }, 3, now - 10 * day);
  assert.equal(diskGet145('matchrim.home_wines.v1', me, now), null); assert.equal(readHome192(me, now)?.wines.length, 1); assert.equal(readHome192(me, now + 21 * day), null); assert.equal(readHome192('00000000-0000-4000-8000-000000000999', now), null);
  store.set('matchrim.local_profile_owner.v1', 'otra'); assert.equal(readHome192(me, now), null);
  ok('pantallas: la web igual, la ficha abierta y lo último guardado'); }

// 7. La segunda búsqueda trae otra añada del mismo vino (respuestas de verdad de la tienda): sigue siendo ese vino en ese sitio, y su nota no cambia a la vista.
{ const { groupStoreRows139, grapeOrder194, wineKey202 } = await import('../src/utils/storeGroup198'), { askedName197 } = await import('../src/utils/searchWines193'), { tapsAfterMove202 } = await import('../src/utils/listTaps202'); type Store = Parameters<typeof wineKey202>[0];
  const snap = JSON.parse(readFileSync(new URL('./fixtures/store-snapshot165.json', import.meta.url), 'utf8')) as { get: Record<string, { results: Store[] }>; batch: Record<string, Store[]> }; const other: string[] = []; let same = 0, moved = 0;
  for (const query of Object.keys(snap.get).filter(text => text in snap.batch && snap.get[text].results.length)) { const list = (rows: readonly Store[]) => grapeOrder194(groupStoreRows139(rows, askedName197(query)), query, 'ES').slice(0, 20);
    const rows = snap.get[query].results, seen = new Set(rows.map(row => row.id)), first = list(rows), whole = list([...rows, ...snap.batch[query].filter(row => !seen.has(row.id))]); assert.equal(new Set(whole.map(wineKey202)).size, whole.length, 'una fila por vino');
    const guard = tapsAfterMove202(400, () => 1000); guard.shown('', first.map(wineKey202)); guard.shown('', whole.map(wineKey202)); // la segunda acaba de llegar
    whole.slice(0, first.length).forEach((wine, place) => { const before = first[place], stays = whole.slice(0, place + 1).every((item, index) => wineKey202(item) === wineKey202(first[index])); if (stays) { assert.equal(guard.still(wineKey202(wine)), true, `${query}: ${wine.name}`); same += 1; if (wine.id !== before.id) other.push(`${query}: ${before.vintage} → ${wine.vintage}`); } else if (wineKey202(wine) !== wineKey202(before)) { assert.equal(guard.still(wineKey202(wine)), false); moved += 1; } }); }
  assert.ok(same > 40 && other.includes('la mar: 2022 → 2023'), JSON.stringify([same, other])); const search = readFileSync(new URL('../src/components/NativeStoreSearch139.tsx', import.meta.url), 'utf8');
  assert.match(search, /phase: 'more', whole: previous\.whole,/); assert.match(search, /phase: 'ready', wines, whole: new Set\(wines\.map\(wine => wine\.id\)\)/); assert.match(search, /whole202 = shown198\.has\(wine\.id\) \|\| Boolean\(state\.whole\?\.has\(wine\.id\)\)/); assert.match(search, /\$\{whole202 \? '' : 'invisible'\}`\} data-testid="search-note172"/, 'su hueco se guarda: al escribirse no se mueve nada');
  assert.match(search, /\{mine202\?\.state \? <span className=\{`mt-1\.5 block \$\{whole202 \? '' : 'invisible'\}`\}><OwnChip202 own=\{mine202\} \/>/, 'y la nota propia, igual: el 95 que dio al 2018 no se cambia a la vista por el 40 del 2015');
  ok(`otra añada: ${same} vinos que siguen en su sitio se abren al momento (${other.length} con otra añada: ${other.join(', ')}); ${moved} sitios con otro vino esperan`); }

// 8. Lo guardado de Inicio, estropeado: tras el primer fallo la app se recarga y no vuelve a enseñar la otra copia de la misma lista.
{ const session = new Map<string, string>(); Object.assign(globalThis, { sessionStorage: { getItem: (k: string) => session.get(k) ?? null, setItem: (k: string, v: string) => { session.set(k, v); }, removeItem: (k: string) => { session.delete(k); } } });
  // `Object.keys(localStorage)` da en el teléfono los nombres guardados.
  const phone = globalThis.localStorage; Object.assign(globalThis, { localStorage: new Proxy(phone, { ownKeys: () => [...store.keys()], getOwnPropertyDescriptor: (_, name) => store.has(String(name)) ? { configurable: true, enumerable: true, value: store.get(String(name)) } : undefined }) });
  try { const { healed199, heal199 } = await import('../src/utils/heal199'), { readHome192, saveHome192 } = await import('../src/utils/homeSnapshot192'), { diskGet145, diskSet145 } = await import('../src/utils/storeDiskCache145'), KEY = 'matchrim.home_wines.v1';
    const me = '00000000-0000-4000-8000-000000000202', taste = { potente: 3, acidez: 3, dulce: 1, tanico: 3, afrutado: 3 }, broken = [{ name: 'Imperial', type: 7 }], now = Date.now(); store.clear(); store.set('matchrim.local_profile_owner.v1', me);
    const kept = () => { const week = diskGet145<{ wines: unknown[] }>(KEY, me); return week || healed199() ? week : readHome192(me); }; // lo que hace Inicio al abrirse
    diskSet145(KEY, me, { wines: broken, profile: taste }, 3); saveHome192({ owner: me, code: taste, active: taste, learning: null, wines: broken }); assert.equal(healed199(), false); assert.equal(kept()?.wines.length, 1);
    assert.equal(heal199(false, now), true, 'el primer fallo se cura con una recarga'); assert.ok(store.has('matchrim.home192.v1'), 'la copia para cuando no hay red sigue ahí'); assert.equal(healed199(), true); assert.equal(kept(), null, 'y no se enseña: se espera a la respuesta');
    diskSet145(KEY, me, { wines: [{ name: 'Imperial', type: 'Tinto' }], profile: taste }, 3); assert.equal(kept()?.wines.length, 1, 'con la respuesta guardada, como siempre'); session.clear(); store.delete(KEY); assert.equal(kept()?.wines.length, 1, 'al volver a abrir la app se vuelve a contar con ella');
    Object.assign(globalThis, { sessionStorage: { getItem: () => { throw new Error('SecurityError'); } } }); assert.equal(healed199(), false); }
  finally { Object.assign(globalThis, { localStorage: phone }); }
  ok('Inicio con lo guardado estropeado: se cura con una recarga, como en la 201'); }
console.log('ok 202: inicio y buscador');
