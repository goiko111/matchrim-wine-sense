// 203: una bodega de cientos de vinos se ordena por la nota propia, la añada o la bodega. Desde el repo: node --import tsx scripts/check-matchrim-203-bodega.ts
import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
import { DRAFT_PREFIXES198, dropCellar198 } from '../src/utils/privateDraft198'; import { opinion202, stateOfScore202 } from '../src/utils/ownScore202';
import { drawn203, harvest203, inOrder203, keepOrders203, ORDERS203, readOrders203, weight203 } from '../src/utils/cellarOrder203';
const kept = new Map<string, string>(); Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { getItem: (key: string) => kept.get(key) ?? null, setItem: (key: string, value: string) => { kept.set(key, value); }, removeItem: (key: string) => { kept.delete(key); } } });
let seed = 203; const rnd = (n: number) => { seed = (seed * 48271) % 2147483647; return seed % n; }, one = <X,>(list: readonly X[]): X => list[rnd(list.length)];
const ok = (text: string) => console.log(`  ok ${text}`), file = (path: string) => readFileSync(new URL(`../src/${path}`, import.meta.url), 'utf8');

// 1. Con datos al azar: están todos una vez, y cada orden es el que dice.
{ const wine = (id: number) => { const value = rnd(101), rated = rnd(3) > 0, state = stateOfScore202(value), rating = !rated ? null : state === 'liked' ? 'ok' : state, day = '2026-12-01T10:00:00.000Z', number = rated && rnd(2) === 0;
    return { id, name: one(['Reserva', 'Único', 'Órbita', 'Alión', 'viña real']), producer: one(['Muga', 'Bodegas Muga', 'CVNE', 'Ábaco', null, '']), vintage: one([null, 0, 1998, 2004, 2010, 2021]), rating,
      place_details: { matchrim_rating_at: day, matchrim_said_day202: day, ...(rated && state === 'liked' ? { matchrim_liked202: true } : {}), ...(number ? { matchrim_own_score202: { value, at: day, estimate: null } } : {}) } }; };
  for (let turn = 0; turn < 200; turn += 1) { const all = Array.from({ length: rnd(90) }, (_, id) => wine(id)), before = JSON.stringify(all), said = (row: typeof all[number]) => opinion202(row);
    for (const [order] of ORDERS203) { const now = inOrder203(all, order, said); assert.deepEqual(now.map(row => row.id).sort((a, b) => a - b), all.map(row => row.id), 'ni falta ni se repite un vino'); assert.equal(JSON.stringify(all), before);
      if (order === 'recent') assert.deepEqual(now, all, 'los últimos guardados, como estaban');
      for (let at = 1; at < now.length; at += 1) { const [a, b] = [now[at - 1], now[at]], [x, y] = [harvest203(a.vintage), harvest203(b.vintage)], [m, n] = [said(a), said(b)];
        if (order === 'old' || order === 'young') { assert.ok(y === null || x !== null, 'sin añada, al final'); if (x !== null && y !== null) assert.ok(order === 'old' ? x <= y : x >= y); }
        if (order === 'score') { assert.ok(weight203(m) >= weight203(n)); if (m.score && n.score) assert.ok(m.score.value >= n.score.value, 'los números, de más a menos'); assert.ok(m.state || !n.state, 'sin valorar, al final'); if (weight203(m) === weight203(n)) assert.ok(a.id < b.id, 'iguales: el último guardado antes'); } } } }
  const order = inOrder203([{ name: 'Z', producer: 'Muga', vintage: 2010 }, { name: 'A', producer: 'Bodegas Muga', vintage: 2010 }, { name: 'Ñ', producer: 'Ábaco', vintage: null }, { name: 'Lar', producer: null, vintage: 2001 }], 'house', () => null).map(row => row.name);
  assert.deepEqual(order, ['Ñ', 'Lar', 'A', 'Z'], '«Bodegas Muga» va en la M, con su otro nombre; sin bodega, por el del vino'); ok('200 bodegas al azar, en los cinco órdenes'); }

// 2. La nota de otra botella del mismo vino cuenta como se ve en la tarjeta, detrás de la misma dicha de esta.
assert.ok(weight203({ state: 'love', score: { value: 95, at: null, estimate: null } }) > weight203({ state: 'love', score: { value: 95, at: null, estimate: null }, year: 2017 }));
assert.ok(weight203({ state: 'love', score: { value: 95, at: null, estimate: null }, year: 2017 }) > weight203({ state: 'love', score: { value: 94, at: null, estimate: null } })); ok('la nota del mismo vino en otra botella');

// 3. Se recuerda en este teléfono, por cuenta, se va con ella y aguanta estropearse.
{ keepOrders203('u1', { collection: 'old', tasted: 'score' }); assert.deepEqual(readOrders203('u1'), { collection: 'old', tasted: 'score' }); assert.deepEqual(readOrders203('u2'), {}); const key = [...kept.keys()][0]; assert.ok(DRAFT_PREFIXES198.some(prefix => key.startsWith(prefix)) && key.includes('.u1'));
  dropCellar198('u1'); assert.equal(readOrders203('u1').collection, 'old', 'cambiar un vino no lo borra');
  for (const bad of ['', '{', 'null', '7', '[]', '"old"', '{"collection":"otro"}', '{"collection":3}']) { kept.set(key, bad); assert.deepEqual(readOrders203('u1'), {}); } ok('se recuerda por cuenta'); }

// 4. En la pantalla: solo en el iPhone, con ocho vinos o más; y «¿Qué botella abro antes?» no vuelve siempre a las mismas treinta.
{ const page = file('pages/MyWines.tsx'), soon = file('components/CellarOpenSoon191.tsx');
  assert.ok(page.includes('{isNative && user && filteredWines.length >= 8 && <CellarOrder203')); assert.ok(page.includes("isNative ? orders203[statusFilter] ?? 'recent' : 'recent'"), 'la web, como estaba');
  assert.ok(soon.includes('.sort((a, b) => Number(a.vintage) - Number(b.vintage))') && soon.includes('waiting = dated.filter(wine => !seen.has(key203(wine)))'), 'primero las añadas más antiguas, y las que no se han mirado'); assert.ok(page.includes('onOpen={wine => openMine199('));
  assert.ok(page.includes('if (loading && !waiting203 &&') && page.includes('{waiting203 ? <div role="status"'), 'al ir a otra pestaña espera la lista, no la cabecera ni la búsqueda'); ok('la pantalla'); }

// 5. El vino que se abre se pinta, él solo aunque esté abajo del todo; y al volver a la pantalla, el sitio es el de esa lista y solo si no se ha guardado nada.
{ const list = Array.from({ length: 700 }, (_, id) => id); assert.deepEqual(drawn203(list, 24, 0), list.slice(0, 24)); assert.deepEqual(drawn203(list, 24, 24), list.slice(0, 24)); assert.deepEqual(drawn203(list, 24, 25), list.slice(0, 25)); assert.deepEqual(drawn203(list, 24, 700), [...list.slice(0, 24), 699]);
  const events = new EventTarget(), node = (id: string, top: number) => ({ dataset: { wine203: id }, getBoundingClientRect: () => ({ top, bottom: top + 130 }) });
  Object.defineProperty(globalThis, 'window', { configurable: true, value: Object.assign(events, { scrollY: 9000 }) }); Object.defineProperty(globalThis, 'document', { configurable: true, value: { querySelectorAll: () => [node('a', -900), node('b', -100), node('c', 40)] } });
  const { leavePlace203, placeLeft203 } = await import('../src/utils/cellarPlace203'), now = 1_000_000;
  leavePlace203('u1:collection', 184, now); assert.deepEqual(placeLeft203('u1:collection', now + 60_000), { key: 'u1:collection', id: 'c', top: 40, shown: 184, at: now }); assert.equal(placeLeft203('u1:tasted', now), null); assert.equal(placeLeft203('u2:collection', now), null); assert.equal(placeLeft203('u1:collection', now + 31 * 60_000), null);
  events.dispatchEvent(new Event('matchrim:written199')); assert.equal(placeLeft203('u1:collection', now), null, 'con un vino recién guardado se vuelve arriba, que es donde está');
  leavePlace203('u1:collection', 600, now); assert.equal(placeLeft203('u1:collection', now), null, 'ni con más vinos de los que se pintan deprisa'); (window as unknown as { scrollY: number }).scrollY = 300; leavePlace203('u1:collection', 24, now); assert.equal(placeLeft203('u1:collection', now), null); ok('el sitio de la lista'); }
console.log('Bodega 203: todo bien');
