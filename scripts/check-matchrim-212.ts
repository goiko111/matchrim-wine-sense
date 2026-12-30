// 212: what the 211 showed on the owner's iPhone: a wine asked for from a list opened by its link did not keep where, the price with glass and bottle said it had no format,
// the year twice, and the tab «Mis vinos» forgot the section.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { yearAfter212 } from '../src/utils/yearAfter212.ts';
import { keepSection212, savedIn212, sectionLeft212 } from '../src/utils/cellarSection212.ts';
import { menuPriceSnapshot, readMenuPrice } from '../src/utils/menuWineSave.ts';
import { mergePatch191 } from '../src/utils/twinWines191.ts';
import { winerimLine210 } from '../src/utils/winerimList210.ts';

let n = 0; const ok = (label: string, run: () => void) => { run(); n += 1; console.log(`✓ ${label}`); };
const src = (path: string) => fs.readFileSync(new URL(`../src/${path}`, import.meta.url), 'utf8');

ok('the year goes after the name', () => { assert.equal(yearAfter212('Remelluri Blanco', 2020), ' 2020'); assert.equal(yearAfter212('Remelluri Blanco', '2020'), ' 2020'); });
ok('not when the name already says it', () => { assert.equal(yearAfter212('As Sortes 1,5 Litros (Magnum) Magnum 2022', 2022), ''); assert.equal(yearAfter212('Muga La estación, 2020', 2020), ''); assert.equal(yearAfter212('Único Reserva Especial (2010-2012)', 2010), ''); });
ok('another year, or another number, is not it', () => { assert.equal(yearAfter212('Cosecha 1921', 2021), ' 2021'); assert.equal(yearAfter212('Lote 120201', 2020), ' 2020'); });
ok('without a year, nothing', () => { for (const none of [null, undefined, '', 0 as unknown as null]) assert.equal(yearAfter212('PSI', none === (0 as unknown as null) ? null : none), ''); });

const min = 60_000;
ok('the tab comes back to the section, for the same person', () => { keepSection212('a', '/my-wines/tasted')!(1000); assert.equal(sectionLeft212('a', 2000), '/my-wines/tasted'); assert.equal(sectionLeft212('b', 2000), null); });
ok('«En bodega» too, and the one of not again', () => { keepSection212('a', '/my-wines')!(1000); assert.equal(sectionLeft212('a', 1001), '/my-wines'); keepSection212('a', '/my-wines/no-repetir')!(1000); assert.equal(sectionLeft212('a', 1001), '/my-wines/no-repetir'); });
ok('adding a wine by hand is not a section, nor is any other screen', () => { keepSection212('a', '/my-wines/tasted')!(1000); assert.equal(keepSection212('a', '/my-wines/add'), undefined); assert.equal(keepSection212('a', '/profile'), undefined); assert.equal(sectionLeft212('a', 1700), '/my-wines/tasted'); });
ok('half an hour after leaving, or with the clock put back, it starts again', () => { keepSection212('a', '/my-wines/tasted')!(10_000); assert.equal(sectionLeft212('a', 10_000 + 30 * min - 1), '/my-wines/tasted'); assert.equal(sectionLeft212('a', 10_000 + 30 * min), null); assert.equal(sectionLeft212('a', 9_000), null); });
ok('an hour looking at the list does not make it forget: it counts from leaving', () => { const left = keepSection212('a', '/my-wines/tasted')!; assert.equal(sectionLeft212('a', 60 * min), '/my-wines/tasted'); left(60 * min); assert.equal(sectionLeft212('a', 61 * min), '/my-wines/tasted'); });
ok('leaving one section for another, the last one stays', () => { const one = keepSection212('a', '/my-wines/tasted')!; one(1000); const two = keepSection212('a', '/my-wines/wishlist')!; one(1500); two(2000); assert.equal(sectionLeft212('a', 2001), '/my-wines/wishlist'); });
ok('a bottle saved from the camera is where the tab goes', () => { keepSection212('a', '/my-wines/tasted')!(1000); savedIn212('a', 'collection', 2000); assert.equal(sectionLeft212('a', 3000), '/my-wines'); savedIn212('a', 'wishlist', 4000); assert.equal(sectionLeft212('a', 5000), '/my-wines/wishlist'); });
ok('saving something without leaving Mis vinos does not move them', () => { const left = keepSection212('a', '/my-wines/tasted')!; savedIn212('a', 'collection', 1000); assert.equal(sectionLeft212('a', 2000), '/my-wines/tasted'); left(3000); });

const line = winerimLine210({ id: 7, name: 'Reditus Clarete', winery: 'Reditus', type: 'rosado', vintage: 2024, country: 'España', prices: [{ variant: 'copa', price: 5, currency: { name: 'euro', symbol: '€' } }, { variant: 'botella', price: 27, currency: { name: 'euro', symbol: '€' } }] })!;
const kept = (wine: typeof line) => ({ source: 'menu_scanner', menu_price_snapshot: JSON.parse(JSON.stringify(menuPriceSnapshot(wine))) });
ok('a wine with its glass and its bottle: the two prices and nothing pending', () => { const read = readMenuPrice(kept(line), null, true)!; assert.deepEqual(read.lines.map(said => said.replace(/\s/g, ' ')), ['Copa: 5,00 €', 'Botella: 27,00 €']); assert.equal(read.state, 'current'); assert.equal(read.price, null); });
ok('the published web says what it said', () => { const read = readMenuPrice(kept(line), null)!; assert.ok(read.lines.includes('Importe general pendiente de asignar a un formato')); assert.equal(read.state, 'pending'); });
ok('an amount that is neither of the two is still told', () => { const read = readMenuPrice(kept({ ...line, precio: 31 }), null, true)!; assert.ok(read.lines.includes('Importe general pendiente de asignar a un formato')); assert.equal(read.state, 'pending'); });
ok('nor with only one of the two read', () => { const read = readMenuPrice(kept({ ...line, precios: { ...line.precios, copa: null } }), null, true)!; assert.equal(read.state, 'pending'); });
ok('only the bottle: as before', () => { const one = { ...line, servicio: 'botella' as const, precios: { ...line.precios, copa: null } }; assert.deepEqual(readMenuPrice(kept(one), 27, true), readMenuPrice(kept(one), 27)); });

const both = kept(line), bottle = kept({ ...line, servicio: 'botella' as const, precio: 27, precios: { ...line.precios, copa: null } });
ok('a price written by hand stays, and nothing calls it wrong', () => { for (const paid of [5, 27, 31.5]) { const read = readMenuPrice(both, paid, true)!; assert.equal(read.price, paid); assert.equal(read.state, 'current'); assert.ok(!read.lines.join().includes('incoherente')); assert.equal(read.lines.length, 2); }
  const read = readMenuPrice(bottle, 22, true)!; assert.equal(read.price, 22); assert.match(read.lines[0], /27,00/); assert.equal(readMenuPrice(bottle, null, true)!.price, null); });
ok('read again, it is the same', () => { const once = readMenuPrice(both, 5, true)!; assert.deepEqual(readMenuPrice(both, once.price, true), once); });
ok('on the published web, as before', () => { const read = readMenuPrice(both, 5)!; assert.equal(read.price, null); assert.ok(read.lines.includes('Precio guardado incoherente, sin confirmar')); });
ok('in the oldest ones, only what is surely by hand', () => { const old = { source: 'menu_scanner', scanned_price: 30, scanned_currency: 'EUR' }; assert.equal(readMenuPrice(old, 25, true)!.price, 25); assert.equal(readMenuPrice(old, 30, true)!.price, null); assert.equal(readMenuPrice({ source: 'menu_scanner' }, 25, true)!.price, null); assert.equal(readMenuPrice(old, 25)!.price, null); });

const twin = (row: object) => ({ id: '1', name: 'Pintia', producer: null, vintage: 2019, status: 'tasted', rating: null, quantity: null, is_favorite: false, use_for_profile_training: false, sensory_attributes: null, ...row }) as unknown as Parameters<typeof mergePatch191>[0];
const flavour = { potencia: 4, acidez: 3, dulzura: 1, taninos: 4, afrutado: 3 };
ok('joined with the one of a list, a wine brought from a file keeps the price its owner wrote', () => { for (const source of ['file_import199', 'label_only']) { const mine = twin({ rating: 'love', price: 45, consumption_place: 'Tienda Luis', sensory_attributes: flavour, use_for_profile_training: true, place_details: { source } });
  const patch = mergePatch191(mine, twin({ id: '2', producer: 'Pintia', status: 'wishlist', consumption_place: 'Ikili', place_details: both })), whole = { ...mine, ...patch }, read = readMenuPrice(whole.place_details, whole.price, true); assert.equal(read ? read.price : whole.price, 45, source); } });
ok('and one with nothing of its own still takes what the list said', () => { const patch = mergePatch191(twin({ place_details: { source: 'label_only' } }), twin({ id: '2', consumption_place: 'Ikili', price: 27, place_details: bottle })); assert.equal(patch.consumption_place, 'Ikili'); assert.equal(readMenuPrice(patch.place_details, patch.price, true)!.price, 27); });
ok('the price of a restaurant is not shown under another', () => { const patch = mergePatch191(twin({ consumption_place: 'Bar A', place_details: both }), twin({ id: '2', consumption_place: 'Bar B', price: 60, place_details: bottle })); assert.equal(patch.price, undefined);
  assert.equal(mergePatch191(twin({ consumption_place: 'Bar A', place_details: both }), twin({ id: '2', consumption_place: 'Bar A', price: 60, place_details: bottle })).price, 60); });

const menu = src('components/wine-import/WineMenuScanner.tsx');
ok('from a list opened by its link, the wine keeps the restaurant', () => { assert.match(menu, /const place212 = restaurantName \|\| menu198\?\.place\.name \|\| from210\?\.name \|\| null;/); assert.match(menu, /place: place212, price: menuFinancialPrice\(snapshot\)/); });
ok('«Lo he probado» does not say that it was there', () => { assert.match(menu, /const seen212 = \(isNative && status === 'wishlist' \? place212 : restaurantName\) \|\| null;/); assert.match(menu, /consumption_place: seen212,\n\s+consumption_place_type: seen212 \? "restaurant" : null,/); });
ok('the list of another restaurant does not change where a wine was asked for', () => { assert.match(menu, /if \(!restaurantName && !menu198\?\.place\.name && from210\?\.name && order\.place && order\.place !== from210\.name\) continue;/); });
ok('a photo read again is not of the list of the link', () => { assert.match(menu, /if \(!append\) \{ setScannedWines\(\[\]\);[^}]*setFrom210\(null\);/); });
ok('everything saved from another screen tells the tab', () => { for (const file of ['components/NativeSaveChoice142.tsx', 'components/NativeHome98.tsx', 'components/Ordered207.tsx', 'components/wine-import/WineMenuScanner.tsx', 'components/wine-import/MultiWineLabelScanner.tsx', 'components/wine-import/FoodPairingScanner.tsx']) assert.match(src(file), /savedIn212\(/, file); });
ok('only on the phone', () => { assert.match(src('components/MobileBottomNav.tsx'), /if \(isNative && user && link\.path === '\/my-wines' && !location\.pathname\.startsWith\('\/my-wines'\)\) return left212 \?\? link\.path;/); assert.match(src('components/MobileBottomNav.tsx'), /useSectionLeft212\(isNative && user \? user\.id : null\)/); assert.match(src('pages/MyWines.tsx'), /readMenuPrice\(wine\.place_details, wine\.price, Capacitor\.isNativePlatform\(\)\)/); });
console.log(`212: ${n} OK`);
