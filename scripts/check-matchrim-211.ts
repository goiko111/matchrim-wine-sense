import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { tagRows202 } from '../src/utils/menuLive202';
import { dropShared211, readShared211, takeShared211, type SharedListTransport211 } from '../src/utils/sharedList211';
import { waiterCard211 } from '../src/utils/waiterCard211';
import type { MenuScanWine } from '../src/utils/wineMenuScan';

let n = 0; const check = (what: string, run: () => void) => { run(); n += 1; console.log(`  ok ${what}`); };
const wine = (over: Partial<MenuScanWine> = {}) => ({ nombre: 'Roda Reserva', productor: 'Bodegas Roda', anada: 2019, precio: 38, moneda: 'EUR', precios: { copa: null, botella: 38, llevar: null }, servicio: 'botella', formato: null, texto_fuente: 'Roda Reserva 2019 ........ 38,00 €', campos_inferidos: [], ...over }) as unknown as MenuScanWine;
const sheet = { id: 'w1', name: 'Roda Reserva Selección Especial', producer: 'Bodegas Roda S.A.', vintage: '2020' } as unknown as NonNullable<MenuScanWine['originalSheet']>;

check('what the list says: name, winery, year and price', () => assert.deepEqual(waiterCard211(wine(), 'Botella 38,00 €'), { name: 'Roda Reserva', more: 'Bodegas Roda · 2019', size: '', price: 'Botella 38,00 €', line: '' }));
check('nothing is said twice: neither the winery nor the year the name already says', () => {
  assert.equal(waiterCard211(wine({ nombre: 'Bodegas Roda Reserva 2019' }), '')!.more, ''); assert.equal(waiterCard211(wine({ nombre: 'Muga', productor: 'MUGA', anada: null }), '')!.more, ''); });
check('after saying which wine of Winerim it is, the name is still the one of the list', () => {
  const [read] = tagRows202([wine()], 0), swapped = { ...read, nombre: sheet.name, productor: sheet.producer, anada: 2020, originalSheet: sheet } as MenuScanWine, card = waiterCard211(swapped, 'Botella 38,00 €')!;
  assert.deepEqual([card.name, card.more, card.line], ['Roda Reserva', 'Bodegas Roda · 2019', '']); });
check('in a list opened again, which no longer has the row as it was read, the line of the list goes below, and neither the winery nor the year of the shop', () => {
  const card = waiterCard211(wine({ nombre: sheet.name, productor: sheet.producer, anada: 2020, originalSheet: sheet }), 'Botella 38,00 €')!; assert.deepEqual([card.name, card.more, card.line], [sheet.name, '', 'Roda Reserva 2019']);
  assert.equal(waiterCard211(wine({ originalSheet: { ...sheet, name: 'Roda Reserva' } }), '')!.line, ''); });
check('a name corrected by hand is the one shown: it mends a misreading', () => { const [read] = tagRows202([wine({ nombre: 'Rcda Reserva' })], 0); assert.equal(waiterCard211({ ...read, nombre: 'Roda Reserva', originalSheet: null } as MenuScanWine, '')!.name, 'Roda Reserva'); });
check('a price typed here, waiting or guessed is not shown to the waiter', () => {
  for (const over of [{ precio_origen: 'manual' }, { precio_manual_pendiente: true }, { precio_manual_asignacion: { currency: 'EUR', prices: { copa: null, botella: 30 } } }, { campos_inferidos: ['precio'] }, { campos_inferidos: ['moneda'] }] as Partial<MenuScanWine>[]) assert.equal(waiterCard211(wine(over), 'Botella 30,00 €')!.price, '');
  for (const none of ['', 'Sin precio', 'Precio pendiente']) assert.equal(waiterCard211(wine(), none)!.price, ''); assert.equal(waiterCard211(wine(), '38 · sin moneda en la carta')!.price, '38'); });
check('a guessed winery or year is not said either', () => { assert.equal(waiterCard211(wine({ campos_inferidos: ['productor'] }), '')!.more, '2019'); assert.equal(waiterCard211(wine({ campos_inferidos: ['anada', 'bodega'] }), '')!.more, ''); });
check('a size of the line is shown once, or the waiter brings another bottle', () => {
  assert.equal(waiterCard211(wine({ formato: 'Magnum', texto_fuente: 'Roda Reserva 2019 Magnum 90 €' }), '')!.size, 'Magnum');
  assert.equal(waiterCard211(wine({ nombre: 'Roda Reserva (Magnum)', formato: 'Magnum', texto_fuente: 'Roda Reserva (Magnum)' }), '')!.size, '');
  assert.equal(waiterCard211(wine({ formato: 'Magnum' }), '')!.size, '', 'the list does not say it'); assert.equal(waiterCard211(wine({ formato: 'Magnum', texto_fuente: 'Roda Magnum', campos_inferidos: ['formato'] }), '')!.size, ''); assert.equal(waiterCard211(wine({ formato: 'botella', texto_fuente: 'Roda botella 38' }), '')!.size, ''); });
check('the line loses its prices and its dots, not its year nor its numbers', () => {
  const line = (texto_fuente: string, precios: MenuScanWine['precios'] = null, precio: number | null = null) => waiterCard211(wine({ nombre: sheet.name, originalSheet: sheet, texto_fuente, precios, precio }), '')!.line;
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
check('a friend\'s message with their tastes is not a list', () => assert.equal(left({ kind: 'link', links: ['https://matchrim.wine/usar-matchrim?v=34213&g=30-41-22-13-35'] })?.kind, 'taste'));
check('a PDF comes with its place on the phone and nothing else is taken for one', () => {
  assert.deepEqual(left({ kind: 'pdf', path: '/a/b/shared-list211.pdf', name: ' Carta   de vinos ' }), { id, kind: 'pdf', path: '/a/b/shared-list211.pdf', name: 'Carta de vinos' }); assert.equal(left({ kind: 'pdf', path: 'https://x.es/a.pdf' }), null); assert.equal(left({ kind: 'pdf' }), null);
  for (const raw of [null, {}, { status: 'empty' }, { status: 'waiting', id: 'x', kind: 'link', links: [] }, { status: 'waiting', id, kind: 'video' }]) assert.equal(readShared211(raw), null); });
{ const kept = new Map<string, string>(); (globalThis as { localStorage?: unknown }).localStorage = { getItem: (key: string) => kept.get(key) ?? null, setItem: (key: string, value: string) => { kept.set(key, value); } };
  let said: unknown = { status: 'waiting', id, kind: 'link', links: ['https://web.winerim.com/ikili'] }; const dropped: string[] = [], transport: SharedListTransport211 = { takeSharedList: async () => said, dropSharedList: async ({ id: gone }) => { dropped.push(gone); } };
  const first = await takeShared211(transport), again = await takeShared211(transport); check('it takes the person there once; afterwards it waits where it is', () => { assert.deepEqual([first, again], ['/escanear/carta-vinos', null]); assert.deepEqual(dropped, []); });
  dropShared211(id, transport); said = { status: 'waiting', id: id.replace('0f', '1f'), kind: 'link', links: ['https://matchrim.wine/usar-matchrim?v=34213'] }; const friend = await takeShared211(transport); check('opened or taken away, it leaves the phone; the tastes of a friend go to Perfil', () => { assert.deepEqual(dropped, [id, id.replace('0f', '1f')]); assert.equal(friend, '/profile'); });
  const broken = await takeShared211({ takeSharedList: async () => { throw new Error('UNIMPLEMENTED'); }, dropSharedList: async () => undefined }); check('an older app has none of this and nothing happens', () => assert.equal(broken, null)); }
check('the extension and the app agree on the files, and the extension sends nothing anywhere', () => {
  const ext = readFileSync('ios/App/ShareExtension/ShareViewController.swift', 'utf8'), plugin = readFileSync('ios/App/App/MatchrimOCRPlugin106.swift', 'utf8'), rule = readFileSync('ios/App/ShareExtension/Info.plist', 'utf8');
  for (const name of ['shared-list211.json', 'shared-list211.pdf']) for (const source of [ext, plugin]) assert.ok(source.includes(`"${name}"`)); assert.doesNotMatch(ext, /URLSession|http/); assert.doesNotMatch(rule, /TRUEPREDICATE/); assert.match(rule, /UTI-EQUALS "public\.url"/);
  for (const method of ['takeSharedList', 'dropSharedList']) assert.ok(plugin.includes(`CAPPluginMethod(name: "${method}"`) && plugin.includes(`@objc func ${method}(`)); });
check('nothing is read of what was shared without a touch, and what it does is said in one place', () => {
  const menu = readFileSync('src/components/wine-import/WineMenuScanner.tsx', 'utf8'); assert.equal((menu.match(/openShared211\(\)/g) ?? []).length, 0); assert.match(menu, /onOpen=\{openShared211\}/); assert.match(menu, /<ListLinkForm210 link=\{link210\} quiet=\{sharing211\}/); assert.match(menu, /<PhotoCode210 [^>]*quiet=\{sharing211\}/); });
console.log(`matchrim-211: ${n} comprobaciones`);
