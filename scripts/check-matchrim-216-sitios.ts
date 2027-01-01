// 216: sitios sin vino, historial de lo subido y de qué son los precios.
import assert from 'node:assert/strict';
const store = new Map<string, string>(), box = { getItem: (key: string) => store.get(key) ?? null, setItem: (key: string, value: string) => { store.set(key, value); }, removeItem: (key: string) => { store.delete(key); }, clear: () => store.clear(), key: (index: number) => [...store.keys()][index] ?? null, get length() { return store.size; } };
Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: box });
const { adoptPlaces216, changePlace216, findPlace216, keepPlace216, kindOfMap216, kindOfName216, KINDS216, listPlaces216, markSince216, proposedKind216, removePlace216, samePlace216, since216, soldBy216 } = await import('@/utils/places216');
const { linePrice216, readingDetail216, readingTitle216, soldOf216, spotHas216, spots216, spotWhere216 } = await import('@/utils/history216');
const { bare216, metresWords216, nearWords216 } = await import('@/utils/near216');
const { nearDay216 } = await import('@/utils/day199');
const { listSavedMenus162, saveMenu162 } = await import('@/utils/savedMenus162');
const { keptMenuWords203 } = await import('@/utils/halfMenu203');
type Row = Parameters<typeof spots216>[1][number]; type Wine = Parameters<typeof spots216>[3][number];
let checks = 0; const same = (label: string, one: unknown, two: unknown) => { assert.deepEqual(one, two, label); checks += 1; };
const goya = { name: 'Bar Goya', address: 'Calle Mayor 3, Burgos, España', lat: 42.3409, lng: -3.6997 }, typed = (name: string, address = '') => ({ name, address, lat: null, lng: null });

same('los siete tipos que pidió y los que hacían falta', KINDS216.map(([, word]) => word), ['Restaurante', 'Bar', 'Cafetería', 'Wine bar', 'Vinoteca', 'Tienda especializada', 'Supermercado', 'Hotel', 'Bodega', 'Tienda online', 'Otro']);
same('el nombre lo dice antes que el mapa', [['Bar Goya', 'MKPOICategoryRestaurant'], ['Vinoteca del Sur', 'MKPOICategoryStore'], ['Mercadona', 'MKPOICategoryFoodMarket'], ['Casa Lucas', 'MKPOICategoryRestaurant'], ['El Corte Inglés', 'MKPOICategoryStore'], ['Barbería Paco', 'MKPOICategoryStore'], ['Hotel Plaza', ''], ['Bodegas Muga', 'MKPOICategoryWinery'], ['La Tasca', '']].map(([name, category]) => proposedKind216({ name, category })), ['bar', 'vinoteca', 'supermercado', 'restaurante', null, null, 'hotel', 'bodega', null]);
same('lo que el mapa no sabe decir, se pregunta', [kindOfMap216('MKPOICategoryStore'), kindOfMap216(''), kindOfMap216(null), kindOfName216('Wine Bar Carlos')], [null, null, null, 'wine-bar']);
same('solo donde no hay duda se sabe de qué son los precios', KINDS216.map(([kind]) => soldBy216(kind)), ['aqui', 'aqui', 'aqui', null, null, null, 'llevar', null, null, 'llevar', null]);

const first = keepPlace216('ana', { ...goya, category: 'MKPOICategoryRestaurant' }, undefined, 1000)!;
same('se guarda sin ningún vino, con su tipo propuesto', [first.name, first.kind, first.by, first.at, Object.keys(first).includes('category')], ['Bar Goya', 'bar', 'mapa', 1000, false]);
same('cada cuenta tiene los suyos', [listPlaces216('ana').length, listPlaces216('eva').length, listPlaces216(null).length], [1, 0, 0]);
const said = keepPlace216('ana', goya, 'wine-bar', 2000)!; same('otra vez el mismo: uno solo, con lo que dice la persona', [listPlaces216('ana').length, said.id === first.id, said.kind, said.by], [1, true, 'wine-bar', 'persona']);
same('y el mapa no se lo cambia', [keepPlace216('ana', { ...goya, category: 'MKPOICategoryRestaurant' })!.kind, listPlaces216('ana')[0].by], ['wine-bar', 'persona']);
same('la misma cadena en otra calle es otro sitio', [samePlace216({ name: 'Mercadona', address: 'Calle A', lat: 42.59, lng: -5.56 }, { name: 'Mercadona', address: 'Calle B', lat: 42.61, lng: -5.56 }), samePlace216(goya, { ...goya, address: '', lat: 42.3411 })], [false, true]);
same('un nombre escrito a mano es el que ya está, si solo puede ser uno', [findPlace216(listPlaces216('ana'), typed('bar goya'))?.id === first.id, findPlace216([{ ...goya, id: '1' }, { ...goya, address: 'Otra, Gijón', lat: 43.5, lng: -5.6, id: '2' }], typed('Bar Goya'))], [true, null]);
const renamed = changePlace216('ana', first.id, { name: 'Bar Goya de Burgos' })!; same('corregido, lo de antes sigue siendo suyo', [renamed.name, findPlace216(listPlaces216('ana'), typed('Bar Goya', 'Calle Mayor 3, Burgos, España'))?.id === first.id], ['Bar Goya de Burgos', true]);
same('sin nombre no hay sitio', keepPlace216('ana', typed('   ')), null);
markSince216('ana', 5); markSince216('ana', 9); same('desde cuándo se guarda lo que se sube', [since216('ana'), since216('eva')], [5, null]);
const loose = keepPlace216(null, goya, 'bar', 3000)!, alone = keepPlace216(null, typed('Casa Lucas'), undefined, 3001)!; markSince216(null, 1); const moved = adoptPlaces216('ana');
same('lo guardado sin cuenta se va con quien entra, sin repetirse', [moved.get(loose.id) === first.id, moved.get(alone.id) === alone.id, listPlaces216('ana').length, listPlaces216(null).length, since216('ana')], [true, true, 2, 0, 5]);
keepPlace216(null, typed('Otro')); markSince216(null, 1); adoptPlaces216('eva'); same('y lo que tenía esa cuenta de antes aún puede entrar', [listPlaces216('eva').length, since216('eva')], [1, null]);
removePlace216('ana', alone.id); same('se quita', listPlaces216('ana').map(place => place.name), ['Bar Goya de Burgos']);
store.set('matchrim.places216.roto', '{"places":[{"id":1},{"id":"x","name":"Bien","kind":"nave","lat":"9"},null]}'); same('lo que está mal escrito no rompe la lista', listPlaces216('roto'), [{ id: 'x', name: 'Bien', address: '', lat: null, lng: null, kind: null, by: null, at: 0 }]);

const row = (over: Partial<Row>): Row => ({ id: 'r1', owner: 'ana', at: Date.parse('2027-01-01T19:00'), what: 'carta', title: '', count: 6, place: null, from: 'foto', ...over });
const wine = (over: Partial<Wine>): Wine => ({ id: 'w1', name: 'Viña Ardanza', producer: null, vintage: null, status: 'tasted', rating: null, consumption_place: null, consumption_place_type: null, consumption_date: null, ...over });
store.clear(); const bar = keepPlace216('ana', goya, 'bar', Date.parse('2027-01-01T18:00'))!, lines = [{ nombre: 'Muga Crianza', precio: 24 }, { nombre: 'Protos', precio: 19 }], menu = saveMenu162('ana', goya, lines, Date.parse('2026-12-20T14:00'))!;
const out = spots216(listPlaces216('ana'), [row({}), row({ id: 'r2', place: bar.id, what: 'estanteria', count: 3, at: Date.parse('2027-01-01T19:30') })], listSavedMenus162('ana'), [wine({ consumption_place: 'Bar Goya · Calle Mayor 3, Burgos, España', consumption_date: '2026-12-31' }), wine({ id: 'w2', consumption_place: 'Casa Lucas' }), wine({ id: 'w3', consumption_place: 'En casa', consumption_place_type: 'home' }), wine({ id: 'w4', consumption_place: 'bodeboca.com', consumption_place_type: 'online' })]);
same('un sitio, venga de donde venga', out.spots.map(spot => [spot.name, spot.kind, spot.kept, spotHas216(spot)]), [['Bar Goya', 'bar', true, '1 carta · 1 foto de botellas · 1 vino tuyo'], ['bodeboca.com', 'online', false, '1 vino tuyo'], ['Casa Lucas', null, false, '1 vino tuyo']]);
same('el historial, lo último primero, con lo que no dice dónde era', [out.readings.map(it => [it.id, it.spot?.name ?? null]), out.loose.map(it => it.id)], [[['r2', 'Bar Goya'], ['r1', null], [`menu:${menu.id}`, 'Bar Goya']], ['r1']]);
same('una carta guardada que está en el historial sale una sola vez', spots216(listPlaces216('ana'), [row({ menu: menu.id })], listSavedMenus162('ana'), []).readings.map(it => [it.id, it.count, it.spot?.name]), [['r1', 2, 'Bar Goya']]);
same('si la carta guardada se quitó, lo leído sigue', spots216([], [row({ menu: 'no-está' })], [], []).readings.map(it => [it.id, it.menu, it.spot]), [['r1', null, null]]);
const again = saveMenu162('ana', goya, [{ nombre: 'Otra', precio: 9 }], Date.parse('2027-01-01T14:00'))!; same('dos días en el mismo bar son dos cartas', [listSavedMenus162('ana').length, again.id === menu.id], [2, false]);
same('cómo se llama cada cosa', [readingTitle216(row({})), readingTitle216(row({ title: 'Casa Lucas' })), readingTitle216(row({ what: 'botella', title: 'Protos', count: 1 })), readingTitle216(row({ what: 'plato', title: 'Chuletón', count: 1 })), readingDetail216(row({ count: 1 })), readingDetail216(row({ what: 'botella', count: 1 })), readingDetail216(row({ what: 'plato', count: 1 })), readingDetail216(row({ what: 'platos', count: 12 }))], ['Carta de vinos', 'Carta de vinos de Casa Lucas', 'Protos', 'Chuletón', '1 vino', '', '', '12 platos']);
same('dónde es', [spotWhere216({ kind: 'bar', address: 'Calle Mayor 3' }), spotWhere216({ kind: null, address: '' }), spotWhere216({ kind: null, address: 'Calle A', wines: [wine({ consumption_place_type: 'store' })] })], ['Bar · Calle Mayor 3', '', 'Tienda · Calle A']);
same('de qué son los precios: manda la persona', [soldOf216(row({}), 'bar'), soldOf216(row({ sold: 'llevar' }), 'bar'), soldOf216(row({}), 'vinoteca'), soldOf216(row({ sold: 'ambos' }), 'vinoteca'), soldOf216(row({ what: 'platos' }), 'bar')], [{ sold: 'aqui', said: false }, { sold: 'llevar', said: true }, { sold: null, said: false }, { sold: 'ambos', said: true }, null]);
same('el precio de cada línea', [linePrice216({ nombre: 'a', precio: 24, moneda: 'EUR' }), linePrice216({ nombre: 'a', precios: { copa: 4.5, botella: 24 }, moneda: 'EUR' }), linePrice216({ nombre: 'a', precios: { botella: 24, llevar: 15 }, moneda: 'EUR' }), linePrice216({ nombre: 'a' }), linePrice216({ nombre: 'a', precio: 0 })].map(text => text.replace(/\s/g, ' ')), ['24,00 €', 'copa 4,50 € · botella 24,00 €', 'botella 24,00 € · para llevar 15,00 €', '', '']);
const noon = Date.parse('2027-01-01T12:00'); same('hoy y ayer', [nearDay216(Date.parse('2027-01-01T00:05'), noon), nearDay216(Date.parse('2026-12-31T23:59'), noon), /^30 dic\.? 2026$/.test(nearDay216(Date.parse('2026-12-30T10:00'), noon))], ['Hoy', 'Ayer', true]);
same('a cuánto está', [metresWords216(8), metresWords216(62), metresWords216(310)], ['aquí mismo', 'a 60 m', 'a 310 m']);
same('nunca se guarda lo que dijo el mapa de más', Object.keys(bare216({ ...goya, category: 'x', metres: 4 } as never)).sort(), ['address', 'lat', 'lng', 'name']);
for (const state of ['denied', 'restricted', 'reduced', 'off', 'timeout', 'offline', 'busy', 'empty'] as const) { const words = JSON.stringify(nearWords216(state)); assert(words.length > 20 && /nombre/i.test(words), `${state}: ${words}`); checks += 1; }
const kept = { at: noon, data: lines } as never; same('con cuenta, lo leído no se pierde a las 24 horas', [/No la has guardado/.test(keptMenuWords203(kept).detail), /Mis vinos › Sitios/.test(keptMenuWords203(kept, true).detail)], [true, true]);
console.log(`PASS 216 sitios: ${checks}`);
