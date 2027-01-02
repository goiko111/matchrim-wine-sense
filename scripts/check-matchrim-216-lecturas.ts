// 216: el almacén del historial, con archivos de mentira en memoria. Cada cosa fotografiada conserva su lectura: ni otra carta, ni otra cuenta, ni la misma foto dos veces.
/* eslint-disable @typescript-eslint/no-explicit-any */
import assert from 'node:assert/strict';
const root = globalThis as any, store = new Map<string, string>(), drawers = { rows: new Map<string, any>(), bodies: new Map<string, any>() };
root.localStorage = { getItem: (key: string) => store.get(key) ?? null, setItem: (key: string, value: string) => { store.set(key, value); }, removeItem: (key: string) => { store.delete(key); }, key: (index: number) => [...store.keys()][index] ?? null, get length() { return store.size; } };
const kept198 = new Map<string, any>();
root.indexedDB = { open: (name: string) => { const opening: any = {}; setTimeout(() => { const db = { close: () => undefined, objectStoreNames: { contains: () => true }, transaction: () => { let open = 0; const going: any = { abort: () => undefined }, end = () => setTimeout(() => { if (!open) going.oncomplete?.(); }, 0);
  const ask = (work: () => unknown) => { const request: any = {}; open += 1; setTimeout(() => { open -= 1; request.result = work(); request.onsuccess?.(); end(); }, 0); return request; };
  going.objectStore = (it: 'rows' | 'bodies') => { const map = name === 'matchrim.readings216' ? drawers[it] : kept198; return { put: (value: any, key?: string) => ask(() => { map.set(key ?? value.id, value); }), get: (key: string) => ask(() => map.get(key)), delete: (key: string) => ask(() => { map.delete(key); }),
    index: () => ({ getAll: (owner: string) => ask(() => [...map.values()].filter(row => row.owner === owner)) }) }; }; end(); return going; } }; opening.result = db; opening.onsuccess?.(); }, 0); return opening; } };
// Una foto es su texto: la misma da siempre el mismo archivo, como en el iPhone.
root.Image = class { src = ''; naturalWidth = 800; naturalHeight = 600; async decode() { /* siempre se puede ver */ } };
root.document = { createElement: () => { const canvas: any = { width: 0, height: 0, seen: '', getContext: () => ({ drawImage: (image: { src: string }) => { canvas.seen = image.src; } }), toBlob: (give: (blob: Blob) => void) => give(new Blob([canvas.seen])), toDataURL: () => `mini:${canvas.seen}` }; return canvas; } };
const { adoptReadings216, changeReading216, dropReadings216, keepPhotos216, keepReading216, listReadings216, readReading216, removeReading216, shots216 } = await import('@/utils/readings216');
const { keepPendingMenu166, pendingOf216, readPendingMenu166 } = await import('@/utils/pendingMenu166'), { placeReading216, unplaceReading216 } = await import('@/utils/history216'), { keepPlace216 } = await import('@/utils/places216');
const { keepReading198 } = await import('@/utils/lastReading198'), { keptMenu203 } = await import('@/utils/halfMenu203'), { listSavedMenus162, saveMenu162 } = await import('@/utils/savedMenus162'), { dropFiles198, keepFiles198, readFiles198 } = await import('@/utils/keptFiles198');
const { addRestaurantDocument91, createRestaurantSession91, lateName216, menuRows216, removeRestaurantDocument91 } = await import('@/utils/restaurantSession91');
let checks = 0; const same = (label: string, one: unknown, two: unknown) => { assert.deepEqual(one, two, label); checks += 1; }, lines = (...names: string[]) => names.map(nombre => ({ nombre })), texts = async (id: string) => Promise.all((drawers.bodies.get(id)?.photos ?? []).map((photo: Blob) => photo.text()));
const note = (owner: string | null, id: string, names: string[], over = {}, at = 1000) => keepReading216(owner, { id, what: 'carta', title: '', count: names.length, lines: lines(...names), ...over }, at), photo = async (owner: string | null, id: string, src: string[], more = false) => keepPhotos216(owner, id, await shots216(src), more);

// La misma foto, otra vez.
await note('ana', 'r1', ['A1', 'A2']); await photo('ana', 'r1', ['foto A']); same('la misma foto abierta otra vez no se pone dos veces', [await photo('ana', 'r1', ['foto A'], true), await texts('r1')], [false, ['foto A']]);
await photo('ana', 'r1', ['foto A', 'página dos'], true); same('una página añadida, sí', [await texts('r1'), (await listReadings216('ana'))![0].thumb], [['foto A', 'página dos'], 'mini:foto A']);
await photo('ana', 'r1', ['foto A']); same('y leída de nuevo entera, queda la que se ha leído', await texts('r1'), ['foto A']);

// La misma botella con dos cuentas.
await note('ana', 'pX', ['Muga'], { what: 'botella', title: 'Muga' }, 2000); await photo('ana', 'pX', ['botella']); await changeReading216('ana', 'pX', { place: 'bar' });
await note('eva', 'pX', ['Muga'], { what: 'botella', title: 'Muga' }, 3000); await photo('eva', 'pX', ['botella']); await changeReading216('eva', 'pX', { place: 'otro' });
const of = async (owner: string) => (await listReadings216(owner))!.filter(row => row.what === 'botella').map(row => [row.id, row.at, row.place, row.thumb]);
same('cada cuenta conserva la suya, con su día, su sitio y su foto', [await of('ana'), await of('eva')], [[['pX', 2000, 'bar', 'mini:botella']], [['pX-eva', 3000, 'otro', 'mini:botella']]]);
await note('eva', 'pX', ['Muga Reserva'], { what: 'botella', title: 'Muga Reserva' }, 4000); same('y corregida después, sigue siendo una', [(await of('eva')).length, (await readReading216('eva', 'pX-eva'))?.row.title, (await readReading216('ana', 'pX'))?.row.title], [1, 'Muga Reserva', 'Muga']);
await note(null, 'pZ', ['Protos'], { what: 'botella', title: 'Protos' }, 5000); await adoptReadings216('ana', new Map()); await note('ana', 'pZ', ['Protos'], { what: 'botella', title: 'Protos' }, 6000); same('leída sin cuenta y abierta otra vez al entrar, es la misma', (await of('ana')).map(([id, at]) => [id, at]), [['pZ', 5000], ['pX', 2000]]);

// Empezar de cero, con lo que se unió a la cuenta después de pedirlo.
await dropReadings216('ana', 4000); same('se quita lo de antes y queda lo de después; lo de otra cuenta no se toca', [(await listReadings216('ana'))!.map(row => row.id), drawers.bodies.has('r1'), (await listReadings216('eva'))!.length], [['pZ'], false, 1]); await dropReadings216('ana'); same('sin decir desde cuándo, todo', await listReadings216('ana'), []);
await keepFiles198('menu-photos', 'ana', [new Blob(['x'])], Date.now()); await dropFiles198('menu-photos', 'ana', Date.now() - 1000); const any = () => true; same('las fotos sin leer, igual', [Boolean(await readFiles198('menu-photos', 'ana', any)), (await dropFiles198('menu-photos', 'ana', Date.now() + 1000), await readFiles198('menu-photos', 'ana', any))], [true, null]);

// La carta que espera al test dice cuál es.
const now = Date.now(); keepPendingMenu166('ana', lines('B1'), now, { reading: 'rB', menu: 'mB', past: { at: 7, name: 'Bar B' } }); same('la carta que espera al test sabe cuál es', [pendingOf216('ana'), readPendingMenu166('ana')!.map(wine => wine.nombre)], [{ reading: 'rB', menu: 'mB', past: { at: 7, name: 'Bar B' } }, ['B1']]);
keepPendingMenu166('ana', lines('B1'), now); same('la de una versión anterior no lo dice, y vuelve igual', [pendingOf216('ana'), readPendingMenu166('ana')!.length], [{ reading: null, menu: null, past: null }, 1]); store.set('matchrim.pending_menu166.ana', '{"at":1,"of":{"reading":3,"past":{"at":"x"}}}'); same('ni lo mal escrito la rompe', pendingOf216('ana'), { reading: null, menu: null, past: null });

// Decir dónde era la última carta leída: «Escanear» deja de ofrecer la copia sin corregir.
const bar = keepPlace216('ana', { name: 'Bar Goya', address: 'Calle Mayor 3, Burgos', lat: null, lng: null }, 'bar', 1)!, place = async (half?: unknown) => { const at = Date.now(); drawers.rows.clear(); store.delete('matchrim.saved_menus.v1.ana'); await note('ana', 'rA', ['A1', 'A2 corregido'], { last: at }, at); keepReading198('wine-menu', 'ana', lines('A1', 'A2'), at, half);
  const row = (await listReadings216('ana'))![0]; await placeReading216('ana', row, drawers.bodies.get('rA').lines, bar); return listSavedMenus162('ana')[0]; };
const whole = await place(); same('la copia del día se va, y la guardada tiene lo corregido', [keptMenu203('ana'), whole.wines.map(wine => wine.nombre), (await listReadings216('ana'))![0].menu], [null, ['A1', 'A2 corregido'], whole.id]);
const half = await place({ left: 1, rows: [0, 0], touched: [] }), day = keptMenu203('ana'); same('a medias se queda, sabiendo cuál es', [day?.data.length, day?.half?.saved, day?.half?.rows], [2, half.id, [0, 0]]);
keepReading198('wine-menu', 'ana', lines('otra'), now - 5000); await unplaceReading216('ana', (await listReadings216('ana'))![0]); await placeReading216('ana', (await listReadings216('ana'))![0], lines('A1'), bar); same('y la de otra carta no se toca', keptMenu203('ana')?.data.map(wine => wine.nombre), ['otra']);

// Corregida en la guardada y después sin sitio: «Escanear» no vuelve a la copia sin corregir, y lo que faltaba por leer sigue estando.
const loosen = async (fixed: string[], half?: unknown) => { const list = await place(half), row = (await listReadings216('ana'))![0]; if (!half) keepReading198('wine-menu', 'ana', lines('A1', 'A2'), row.last!); saveMenu162('ana', list.place, lines(...fixed), list.at, list.id); await unplaceReading216('ana', (await listReadings216('ana'))![0]);
  const day = keptMenu203('ana'), left = (await listReadings216('ana'))![0]; return [day?.data.map(wine => wine.nombre), day?.half?.rows, day?.half?.saved, (await readReading216('ana', left.id))?.body?.lines.map(line => line.nombre), left.menu]; };
same('entera: la copia del día queda como la corregida', await loosen(['A1', 'A2 bis']), [['A1', 'A2 bis'], undefined, undefined, ['A1', 'A2 bis'], null]);
same('a medias, con lo que faltaba', await loosen(['A1', 'A2 bis'], { left: 1, rows: [0, 0], touched: [] }), [['A1', 'A2 bis'], [0, 0], undefined, ['A1', 'A2 bis'], null]);
same('a medias y con un vino menos: ya no se sabe de qué foto es cada uno, y nada se repite', await loosen(['A2'], { left: 1, rows: [0, 0], touched: [] }), [['A2'], [-1], undefined, ['A2'], null]);
await keepFiles198('menu-unread', 'ana', [new Blob(['otra página'])], Date.now()); const torn = await place(), tornDay = keptMenu203('ana'); same('con una foto sin leer, decir dónde era no la pierde', [tornDay?.half?.saved, tornDay?.half?.rows, tornDay?.half?.left], [torn.id, [-1, -1], 0]); await dropFiles198('menu-unread', 'ana');

// El borrador de «Comida y vino»: cada tanda de fotos es una carta, y lo leído de una no lo toca la siguiente.
const MIN = 60_000, T = 1_700_000_000_000; type Draft = ReturnType<typeof createRestaurantSession91>;
const add = (state: Draft, id: string, at: number | null): Draft => { const next = addRestaurantDocument91(state, { id, kind: 'food', name: id, digest: id, pageCount: 1, ...(at === null ? {} : { at216: at }) }) as Draft; return { ...next, pages: next.pages.map(page => ({ ...page, status: 'read' as const })), rows: [...next.rows, { id: `${id}1`, kind: 'food', name: `Plato ${id}`, sourceText: id, pageIds: [`${id}-p1`], reviewed: true, origins: [{ pageId: `${id}-p1`, row: { id: `${id}1`, kind: 'food', name: `Plato ${id}`, sourceText: id } }] }] as Draft['rows'] }; };
const turnOf = (state: Draft) => state.turns216?.food ?? 0, plates = (state: Draft) => menuRows216(state, 'food').map(row => row.name), two = (gap: number) => add(add(createRestaurantSession91(), 'a', T), 'b', T + gap);
same('dos páginas seguidas son una carta', [turnOf(two(MIN)), plates(two(MIN))], [0, ['Plato a', 'Plato b']]); same('la de otro día es otra, y solo se apunta lo suyo', [turnOf(two(24 * 60 * MIN)), plates(two(24 * 60 * MIN))], [1, ['Plato b']]);
const first = two(24 * 60 * MIN); same('quitar la vieja no cambia nada', [turnOf(removeRestaurantDocument91(first, 'a', T + 24 * 60 * MIN)), plates(removeRestaurantDocument91(first, 'a', T + 24 * 60 * MIN) as Draft)], [1, ['Plato b']]);
same('una página de más, quitada en el momento, se corrige en su lectura', [turnOf(removeRestaurantDocument91(two(MIN), 'b', T + 2 * MIN)), plates(removeRestaurantDocument91(two(MIN), 'b', T + 2 * MIN) as Draft)], [0, ['Plato a']]);
same('quitada al recoger, lo leído se queda como estaba', [turnOf(removeRestaurantDocument91(two(MIN), 'a', T + 60 * MIN)), plates(removeRestaurantDocument91(two(MIN), 'a', T + 60 * MIN) as Draft)], [1, []]);
same('sin ninguna, lo que venga es otra', turnOf(add(removeRestaurantDocument91(add(createRestaurantSession91(), 'a', T), 'a', T + MIN) as Draft, 'b', T + 2 * MIN)), 1);
const old = add(add(createRestaurantSession91(), 'a', null), 'b', T); same('sobre un borrador de una versión anterior, también es otra', [turnOf(old), plates(old)], [1, ['Plato b']]); same('en la web nada cambia', [add(add(createRestaurantSession91(), 'a', null), 'b', null).turns216, removeRestaurantDocument91(add(add(createRestaurantSession91(), 'a', null), 'b', null), 'zz').turns216], [undefined, undefined]);
const unticked = two(MIN); same('una página sin marcar, o que se vuelve a leer, no sale de lo leído', plates({ ...unticked, pages: unticked.pages.map((page, index) => index ? { ...page, status: 'queued' } : { ...page, enabled: false }) }), ['Plato a', 'Plato b']);
same('el nombre escrito mucho después puede ser del siguiente', [lateName216(two(MIN), 'food', T + 5 * MIN), lateName216(two(MIN), 'food', T + 60 * MIN)], [false, true]);
const dishes = (title: string, late?: boolean, at = 1000) => note('ana', 'qf', ['Plato a'], { what: 'platos', title, late }, at), called = async () => (await readReading216('ana', 'qf'))?.row.title;
await dishes('', true); await dishes('Bar A', true); same('sin nombre todavía, se pone', await called(), 'Bar A'); await dishes('Bar B', true); same('con nombre y tarde, no se cambia', await called(), 'Bar A'); await dishes('Bar C', false); same('recién leída, es como se escribe', await called(), 'Bar C'); await dishes('', false); same('también si se borra', await called(), '');
await removeReading216('ana', 'qf'); same('quitada del historial, no vuelve al abrir el borrador', [await dishes('Bar A', true), await readReading216('ana', 'qf')], [false, null]); await note('ana', 'pV', ['Muga'], { what: 'botella', title: 'Muga' }); await removeReading216('ana', 'pV'); same('una botella fotografiada otra vez, sí', await note('ana', 'pV', ['Muga'], { what: 'botella', title: 'Muga' }), true);
console.log(`PASS 216 lecturas: ${checks}`);
