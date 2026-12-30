import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { confirmedMenuCatalogIdentity95 } from '../src/utils/confirmedCatalogIdentity95';
import { checkLine198, lineDraft198 } from '../src/utils/menuLineFix198';
import { toldByHand211, updateMenuWineEvidence } from '../src/utils/scanWineEvidence';
import { dropShared211, readShared211, takeShared211, usedTaste211, type SharedListTransport211 } from '../src/utils/sharedList211';
import { listed211, waiterCard211 } from '../src/utils/waiterCard211';
import type { MenuScanWine } from '../src/utils/wineMenuScan';

let n = 0; const check = (what: string, run: () => void) => { run(); n += 1; console.log(`  ok ${what}`); };
const wine = (over: Partial<MenuScanWine> = {}) => ({ nombre: 'Roda Reserva', productor: 'Bodegas Roda', anada: 2019, precio: 38, moneda: 'EUR', precios: { copa: null, botella: 38, llevar: null }, servicio: 'botella', formato: null, texto_fuente: 'Roda Reserva 2019 ........ 38,00 €', campos_inferidos: [], ...over }) as unknown as MenuScanWine;
const real: NonNullable<MenuScanWine['originalSheet']> = { id: '278688', name: 'Roda Reserva Selección Especial', producer: 'Bodegas Roda', vintage: '2020', region: 'Rioja', country: 'España', grapes: ['Tempranillo'], url: 'https://web.winerim.com/the-library/wines/278688/Roda-Reserva', detailVerified: true, type: 'Tinto', sensoryAttributes: { power: 4, acidity: 3, sweetness: 0.5, tannin: 3, fruity: 3 } };

check('what the list says: name, winery, year and price', () => assert.deepEqual(waiterCard211(wine(), 'Botella 38,00 €'), { name: 'Roda Reserva', more: 'Bodegas Roda · 2019', size: '', price: 'Botella 38,00 €', line: '' }));
check('nothing is said twice: neither the winery nor the year the name already says', () => {
  assert.equal(waiterCard211(wine({ nombre: 'Bodegas Roda Reserva 2019' }), '')!.more, ''); assert.equal(waiterCard211(wine({ nombre: 'Muga', productor: 'MUGA', anada: null }), '')!.more, ''); });
// The same path as in the app: the shop's name, winery and year go to the row, and saving it makes it plain text.
const choose = (row: MenuScanWine, over: Record<string, unknown> = {}) => { const next = confirmedMenuCatalogIdentity95(row, { ...real, ...over } as never, null); assert.ok(next, 'the sheet is taken'); return next!; };
const saved = (row: MenuScanWine) => JSON.parse(JSON.stringify(row)) as MenuScanWine, told = (row: MenuScanWine) => { const card = waiterCard211(row, 'Botella 38,00 €')!; return [card.name, card.more, card.line]; };
check('after saying which wine of Winerim it is, the wine is asked for by the name it has in the list, also in a list opened again', () => {
  const next = choose(wine()); assert.equal(next.nombre, real.name); assert.deepEqual(told(next), ['Roda Reserva', 'Bodegas Roda · 2019', '']); assert.deepEqual(told(saved(next)), ['Roda Reserva', 'Bodegas Roda · 2019', '']);
  assert.deepEqual(told(choose(next, { name: 'Roda I' })), ['Roda Reserva', 'Bodegas Roda · 2019', ''], 'chosen twice');
  assert.deepEqual(told(saved(choose(wine({ nombre: 'Muga Selección Especial', productor: null, anada: null, texto_fuente: 'Muga Selección Especial 42 €' }), { name: 'Muga' }))), ['Muga Selección Especial', '', '']); });
check('what is corrected by hand holds, before and after choosing the wine; the type or the zone do not bring the shop\'s name', () => {
  const mended = updateMenuWineEvidence(wine({ nombre: 'Rcda Reserva', anada: 2010 }), { nombre: 'Roda Reserva', anada: 2019 }); assert.deepEqual(told(choose(mended)), ['Roda Reserva', 'Bodegas Roda · 2019', '']);
  const next = choose(wine()); assert.deepEqual(told(updateMenuWineEvidence(next, { tipo: 'Tinto' })), ['Roda Reserva', 'Bodegas Roda · 2019', '']); assert.deepEqual(told(updateMenuWineEvidence(next, { anada: 2018 })), ['Roda Reserva', 'Bodegas Roda · 2018', '']); assert.deepEqual(told(updateMenuWineEvidence(next, { nombre: 'Roda I' })), ['Roda I', 'Bodegas Roda · 2019', '']);
  assert.equal(updateMenuWineEvidence(wine(), { nombre: 'Otro' }).lista211, undefined); });
check('a list of Winerim opened by its link keeps its magnum', () => { const magnum = wine({ nombre: 'Roda Reserva (Magnum)', formato: 'Magnum', texto_fuente: null }); assert.equal(waiterCard211(choose(magnum), '')!.name, 'Roda Reserva (Magnum)'); assert.equal(waiterCard211(wine({ formato: 'Magnum', texto_fuente: null }), '')!.size, 'Magnum'); });
check('a list saved by an earlier app, where the row already has the shop\'s data: only what its line has, and the line', () => {
  const old = saved(choose(wine())); delete old.lista211; assert.deepEqual(told(old), [real.name, '', 'Roda Reserva 2019']); assert.deepEqual(told({ ...old, nombre: 'Roda Reserva', texto_fuente: 'Roda Reserva 38 €', productor: 'Bodegas Roda', anada: 2020 }), ['Roda Reserva', '', '']); });
check('a wine called only by its grape says the rest of its line, as the list does', () => { assert.equal(waiterCard211(wine({ nombre: 'Cabernet Sauvignon', productor: null, anada: null, texto_fuente: 'Cabernet Sauvignon, 815, Joel Gott 24 €' }), '')!.name, 'Cabernet Sauvignon, 815, Joel Gott'); });
check('a price typed here, waiting or guessed is not shown to the waiter', () => {
  for (const over of [{ precio_origen: 'manual' }, { precio_manual_pendiente: true }, { precio_manual_asignacion: { currency: 'EUR', prices: { copa: null, botella: 30 } } }, { campos_inferidos: ['precio'] }, { campos_inferidos: ['moneda'] }, { campos_inferidos: ['precios.botella'] }, { campos_inferidos: ['precios.copa'] }] as Partial<MenuScanWine>[]) assert.equal(waiterCard211(wine(over), 'Botella 30,00 €')!.price, '');
  assert.equal(waiterCard211(wine({ campos_inferidos: ['precios.llevar'] }), 'Botella 30,00 €')!.price, 'Botella 30,00 €', 'the one to take away is not in the card');
  for (const none of ['', 'Sin precio', 'Precio pendiente']) assert.equal(waiterCard211(wine(), none)!.price, ''); assert.equal(waiterCard211(wine(), '38 · sin moneda en la carta')!.price, '38'); });
check('a guessed winery or year is not said either', () => { assert.equal(waiterCard211(wine({ campos_inferidos: ['productor'] }), '')!.more, '2019'); assert.equal(waiterCard211(wine({ campos_inferidos: ['anada', 'bodega'] }), '')!.more, ''); });
check('a size of the line is shown once, or the waiter brings another bottle', () => {
  assert.equal(waiterCard211(wine({ formato: 'Magnum', texto_fuente: 'Roda Reserva 2019 Magnum 90 €' }), '')!.size, 'Magnum');
  assert.equal(waiterCard211(wine({ nombre: 'Roda Reserva (Magnum)', formato: 'Magnum', texto_fuente: 'Roda Reserva (Magnum)' }), '')!.size, '');
  assert.equal(waiterCard211(wine({ formato: 'Magnum' }), '')!.size, '', 'the list does not say it'); assert.equal(waiterCard211(wine({ formato: 'Magnum', texto_fuente: 'Roda', campos_inferidos: ['formato'] }), '')!.size, ''); assert.equal(waiterCard211(wine({ formato: 'botella', texto_fuente: 'Roda botella 38' }), '')!.size, ''); });
check('no reader gives the size apart: it is in the line or over it, and only when it is one', () => {
  const size = (texto_fuente: string | null, seccion: string | null = null, over: Partial<MenuScanWine> = {}) => waiterCard211(wine({ texto_fuente, seccion, ...over } as Partial<MenuScanWine>), 'Botella 90,00 €')!.size;
  assert.equal(size('Roda Reserva 2019 Mágnum 90 €'), 'Magnum'); assert.equal(size('Roda Reserva 14 €', 'MEDIAS BOTELLAS'), 'Media botella'); assert.equal(size('Roda Reserva 14 €', 'Medias botellas (37,5 cl)', { nombre: 'Roda Reserva 37,5 cl' }), ''); assert.equal(size('Roda Reserva 1,5 l 90'), '1,5 l'); assert.equal(size('Roda Reserva 1/2 bot. 14'), 'Media botella'); assert.equal(size('Roda 50cl 20'), '50cl'); assert.equal(size('Roda Doble Magnum 200'), 'Doble magnum');
  for (const [line, over] of [['Roda Reserva 38 € Magnum 90 €', null], ['Roda Reserva 38', 'Vinos por copas (12 cl)'], ['Roda Reserva 75 cl 38', null], ['Roda Demi-Sec 38', 'Pequeñas bodegas'], ['Roda 38', 'Tintos'], [null, null], ['Bodega 200 Monges 45', 'Magnumental']] as const) assert.equal(size(line, over), '', String(line));
  assert.equal(size('Roda 38', 'Medias botellas', { campos_inferidos: ['seccion'] }), '');
  assert.equal(waiterCard211(wine({ texto_fuente: 'Roda Reserva Magnum 90 €' }), 'Botella 90,00 €')!.price, '90,00 €', 'a magnum is not «Botella»'); assert.equal(waiterCard211(wine(), 'Copa 5,00 € · Botella 38,00 €')!.price, 'Copa 5,00 € · Botella 38,00 €'); });
check('a wine chosen in the shop is corrected against what the list says, and the shop\'s name never goes into it', () => {
  const next = choose(wine({ nombre: 'Rcda Reserva', anada: 2010, campos_inferidos: ['anada'] })), seen = listed211(next); assert.deepEqual([seen.nombre, seen.anada, seen.tipo], ['Rcda Reserva', 2010, next.tipo]); assert.equal(listed211(wine()).nombre, 'Roda Reserva');
  const draft = lineDraft198(seen as never), only = checkLine198(seen as never, { ...draft, region: 'Rioja Alta' }); assert.deepEqual(only.ok && only.fix, { region: 'Rioja Alta' });
  const both = checkLine198(seen as never, { ...draft, name: 'Roda Reserva', vintage: '2019' }); assert.deepEqual(both.ok && both.fix, { nombre: 'Roda Reserva', anada: 2019 });
  const kept = updateMenuWineEvidence(next, { lista211: { ...next.lista211!, anada: 2020, campos_inferidos: [] } }); assert.equal(kept.originalSheet?.id, real.id, 'the row was right already'); assert.deepEqual(told(kept), ['Rcda Reserva', 'Bodegas Roda · 2020', '']); });
check('what is written by hand stops being a guess, whatever the reader called it', () => {
  assert.deepEqual(toldByHand211(['bodega', 'year', 'precio'], { productor: 'Roda' }), ['year', 'precio']); assert.deepEqual(toldByHand211(['tipo', 'añada'], { tipo: 'Tinto', anada: 2019 } as never), []); assert.deepEqual(toldByHand211(null, {}), []);
  const next = updateMenuWineEvidence(choose(wine({ campos_inferidos: ['productor', 'anada'] })), { anada: 2018 }); assert.deepEqual(told(next), ['Roda Reserva', '2018', '']); });
check('choosing again in a list saved by an earlier app does not make the shop\'s name the list\'s', () => { const old = saved(choose(wine())); delete old.lista211; const again = choose({ ...old, originalSheet: null } as MenuScanWine, { name: 'Roda I' }); assert.equal(again.lista211, undefined); assert.equal(told(again)[2], 'Roda Reserva 2019'); });
check('the line loses its prices and its dots, not its year nor its numbers', () => {
  const line = (texto_fuente: string, precios: MenuScanWine['precios'] = null, precio: number | null = null) => waiterCard211(wine({ nombre: 'Otro', dudas: ['Referencia de catálogo elegida por ti; revisa que corresponda a la carta.'], texto_fuente, precios, precio }), '')!.line;
  assert.equal(line('Roda Reserva 2019 ........ 38,00 €', null, 38), 'Roda Reserva 2019'); assert.equal(line('Roda Reserva 2019.....38€', null, 38), 'Roda Reserva 2019'); assert.equal(line('Viña Uno  5/24', { copa: 5, botella: 24, llevar: null }), 'Viña Uno');
  assert.equal(line('Bodega 200 Monges 2010   copa 6,50   botella 45', { copa: 6.5, botella: 45, llevar: null }), 'Bodega 200 Monges 2010'); assert.equal(line('Gran Reserva 904'), 'Gran Reserva 904'); assert.equal(line('Gran Reserva 904  95', null, 95), 'Gran Reserva 904'); });
check('without a name there is no card', () => assert.equal(waiterCard211(wine({ nombre: '  ' }), ''), null));
check('the card says nothing of the person, is only of the phone, and is out of the sheet', () => {
  const card = readFileSync('src/components/WaiterCard211.tsx', 'utf8'), menu = readFileSync('src/components/wine-import/WineMenuScanner.tsx', 'utf8');
  assert.doesNotMatch(card, /score|afinidad|encaja|\/100|≈|para ti|contigo/i); assert.match(menu, /\{isNative && <WaiterCard211 card=\{waiter211\}/); assert.ok(menu.indexOf('<WaiterCard211') < menu.indexOf('<Drawer autoFocus')); assert.match(menu, /!live202 && !partial204 && <ShowWaiter211 dark/); assert.match(menu, /\{isNative && scannedWines\[selectedPinIndex\] && <ShowWaiter211/); });
const id = '0f8fad5b-d9cb-469f-a165-70867728950e', left = (over: Record<string, unknown>) => readShared211({ status: 'waiting', id, ...over });
check('of what is shared, the address of the list, whatever comes with it', () => {
  assert.deepEqual(left({ kind: 'link', links: ['https://web.winerim.com/ikili'] }), { id, kind: 'link', link: { kind: 'winerim', slug: 'ikili', url: 'https://web.winerim.com/ikili' } });
  assert.equal((left({ kind: 'link', links: ['https://maps.app.goo.gl/x', 'https://www.bar.es/vinos'] }) as { link: { host: string } }).link.host, 'bar.es'); assert.deepEqual(left({ kind: 'link', links: ['https://www.instagram.com/x', 'mailto:a@b.es', 7] }), { id, kind: 'other' }); });
check('an address given by the system is whole, also with an apostrophe or a bracket at its end', () => {
  const url = (link: string) => (left({ kind: 'link', links: [link] }) as { link: { url: string } }).link.url; assert.equal(url('https://www.restaurant.cat/carta-d\'estiu.pdf'), 'https://www.restaurant.cat/carta-d%27estiu.pdf'); assert.equal(url('https://www.restaurant.cat/carta-(2026)'), 'https://www.restaurant.cat/carta-(2026%29'); });
check('a friend\'s message with their tastes is not a list', () => assert.equal(left({ kind: 'link', links: ['https://matchrim.wine/usar-matchrim?v=34213&g=30-41-22-13-35'] })?.kind, 'taste'));
check('a PDF comes with its place on the phone and nothing else is taken for one', () => {
  assert.deepEqual(left({ kind: 'pdf', path: '/a/b/shared-list211.pdf', name: ' Carta   de vinos ' }), { id, kind: 'pdf', path: '/a/b/shared-list211.pdf', name: 'Carta de vinos' }); assert.equal(left({ kind: 'pdf', path: 'https://x.es/a.pdf' }), null); assert.equal(left({ kind: 'pdf' }), null);
  for (const raw of [null, {}, { status: 'empty' }, { status: 'waiting', id: 'x', kind: 'link', links: [] }, { status: 'waiting', id, kind: 'video' }]) assert.equal(readShared211(raw), null); });
{ const kept = new Map<string, string>(); (globalThis as { localStorage?: unknown }).localStorage = { getItem: (key: string) => kept.get(key) ?? null, setItem: (key: string, value: string) => { kept.set(key, value); } };
  let said: unknown = { status: 'waiting', id, kind: 'link', links: ['https://web.winerim.com/ikili'] }; const dropped: string[] = [], transport: SharedListTransport211 = { takeSharedList: async () => said, dropSharedList: async ({ id: gone }) => { dropped.push(gone); } };
  const first = await takeShared211(transport), again = await takeShared211(transport); check('it takes the person there once; afterwards it waits where it is', () => { assert.deepEqual([first, again], ['/escanear/carta-vinos', null]); assert.deepEqual(dropped, []); });
  dropShared211(id, transport); said = { status: 'waiting', id: id.replace('0f', '1f'), kind: 'link', links: ['https://matchrim.wine/usar-matchrim?v=34213'] }; const friend = await takeShared211(transport); check('opened or taken away, it leaves the phone; the tastes of a friend go to Perfil', () => { assert.deepEqual(dropped, [id]); assert.equal(friend, '/profile'); usedTaste211(transport); usedTaste211(transport); assert.deepEqual(dropped, [id, id.replace('0f', '1f')], 'they leave when their form is closed, once'); });
  const broken = await takeShared211({ takeSharedList: async () => { throw new Error('UNIMPLEMENTED'); }, dropSharedList: async () => undefined }); check('an older app has none of this and nothing happens', () => assert.equal(broken, null)); }
check('the extension and the app agree on the files, and the extension sends nothing anywhere', () => {
  const ext = readFileSync('ios/App/ShareExtension/ShareViewController.swift', 'utf8'), plugin = readFileSync('ios/App/App/MatchrimOCRPlugin106.swift', 'utf8'), rule = readFileSync('ios/App/ShareExtension/Info.plist', 'utf8');
  for (const name of ['shared-list211.json', 'shared-list211.pdf']) for (const source of [ext, plugin]) assert.ok(source.includes(`"${name}"`)); assert.doesNotMatch(ext, /URLSession|http/); assert.doesNotMatch(rule, /TRUEPREDICATE/); assert.match(rule, /UTI-EQUALS "public\.url"/); assert.doesNotMatch(plugin, /modificationDate|creationDate/, 'the dates of files are declared to Apple, and there is no need of them');
  for (const method of ['takeSharedList', 'dropSharedList']) assert.ok(plugin.includes(`CAPPluginMethod(name: "${method}"`) && plugin.includes(`@objc func ${method}(`)); });
check('nothing is read of what was shared without a touch, and what it does is said in one place', () => {
  const menu = readFileSync('src/components/wine-import/WineMenuScanner.tsx', 'utf8'); assert.equal((menu.match(/openShared211\(\)/g) ?? []).length, 0); assert.match(menu, /onOpen=\{openShared211\}/); assert.match(menu, /<ListLinkForm210 link=\{link210\} quiet=\{sharing211 !== null\}/); assert.match(menu, /<PhotoCode210 [^>]*quiet=\{sharing211 !== null\}/); assert.match(menu, /link=\{sharing211 === shared211\.id \? opening210 : null\}/); });
console.log(`matchrim-211: ${n} comprobaciones`);
