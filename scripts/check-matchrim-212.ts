// 212: what the 211 showed on the owner's iPhone: a wine asked for from a list opened by its link did not keep where, the price with glass and bottle said it had no format,
// the year twice, and the tab «Mis vinos» forgot the section.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { yearAfter212 } from '../src/utils/yearAfter212.ts';
import { keepSection212, sectionLeft212 } from '../src/utils/cellarSection212.ts';
import { menuPriceSnapshot, readMenuPrice } from '../src/utils/menuWineSave.ts';
import { winerimLine210 } from '../src/utils/winerimList210.ts';

let n = 0; const ok = (label: string, run: () => void) => { run(); n += 1; console.log(`✓ ${label}`); };
const src = (path: string) => fs.readFileSync(new URL(`../src/${path}`, import.meta.url), 'utf8');

ok('the year goes after the name', () => { assert.equal(yearAfter212('Remelluri Blanco', 2020), ' 2020'); assert.equal(yearAfter212('Remelluri Blanco', '2020'), ' 2020'); });
ok('not when the name already says it', () => { assert.equal(yearAfter212('As Sortes 1,5 Litros (Magnum) Magnum 2022', 2022), ''); assert.equal(yearAfter212('Muga La estación, 2020', 2020), ''); assert.equal(yearAfter212('Único Reserva Especial (2010-2012)', 2010), ''); });
ok('another year, or another number, is not it', () => { assert.equal(yearAfter212('Cosecha 1921', 2021), ' 2021'); assert.equal(yearAfter212('Lote 120201', 2020), ' 2020'); });
ok('without a year, nothing', () => { for (const none of [null, undefined, '', 0 as unknown as null]) assert.equal(yearAfter212('PSI', none === (0 as unknown as null) ? null : none), ''); });

ok('the tab comes back to the section, for the same person', () => { keepSection212('a', '/my-wines/tasted', 1000); assert.equal(sectionLeft212('a', 2000), '/my-wines/tasted'); assert.equal(sectionLeft212('b', 2000), null); });
ok('«En bodega» too, and the one of not again', () => { keepSection212('a', '/my-wines', 1000); assert.equal(sectionLeft212('a', 1001), '/my-wines'); keepSection212('a', '/my-wines/no-repetir', 1000); assert.equal(sectionLeft212('a', 1001), '/my-wines/no-repetir'); });
ok('adding a wine by hand is not a section, nor is any other screen', () => { keepSection212('a', '/my-wines/tasted', 1000); keepSection212('a', '/my-wines/add', 1500); keepSection212('a', '/profile', 1600); assert.equal(sectionLeft212('a', 1700), '/my-wines/tasted'); });
ok('half an hour later, or with the clock put back, it starts again', () => { keepSection212('a', '/my-wines/tasted', 10_000); assert.equal(sectionLeft212('a', 10_000 + 30 * 60_000), null); assert.equal(sectionLeft212('a', 9_000), null); });

const line = winerimLine210({ id: 7, name: 'Reditus Clarete', winery: 'Reditus', type: 'rosado', vintage: 2024, country: 'España', prices: [{ variant: 'copa', price: 5, currency: { name: 'euro', symbol: '€' } }, { variant: 'botella', price: 27, currency: { name: 'euro', symbol: '€' } }] })!;
const kept = (wine: typeof line) => ({ source: 'menu_scanner', menu_price_snapshot: JSON.parse(JSON.stringify(menuPriceSnapshot(wine))) });
ok('a wine with its glass and its bottle: the two prices and nothing pending', () => { const read = readMenuPrice(kept(line), null, true)!; assert.deepEqual(read.lines.map(said => said.replace(/\s/g, ' ')), ['Copa: 5,00 €', 'Botella: 27,00 €']); assert.equal(read.state, 'current'); assert.equal(read.price, null); });
ok('the published web says what it said', () => { const read = readMenuPrice(kept(line), null)!; assert.ok(read.lines.includes('Importe general pendiente de asignar a un formato')); assert.equal(read.state, 'pending'); });
ok('an amount that is neither of the two is still told', () => { const read = readMenuPrice(kept({ ...line, precio: 31 }), null, true)!; assert.ok(read.lines.includes('Importe general pendiente de asignar a un formato')); assert.equal(read.state, 'pending'); });
ok('nor with only one of the two read', () => { const read = readMenuPrice(kept({ ...line, precios: { ...line.precios, copa: null } }), null, true)!; assert.equal(read.state, 'pending'); });
ok('only the bottle: as before', () => { const one = { ...line, servicio: 'botella' as const, precios: { ...line.precios, copa: null } }; assert.deepEqual(readMenuPrice(kept(one), 27, true), readMenuPrice(kept(one), 27)); });

ok('from a list opened by its link, the wine keeps the restaurant', () => { const text = src('components/wine-import/WineMenuScanner.tsx');
  assert.match(text, /const place212 = restaurantName \|\| menu198\?\.place\.name \|\| from210\?\.name \|\| null;/); assert.match(text, /place: place212, price: menuFinancialPrice\(snapshot\)/); assert.match(text, /consumption_place: \(isNative \? place212 : restaurantName\) \|\| null/); });
ok('only on the phone', () => { assert.match(src('components/MobileBottomNav.tsx'), /if \(isNative && user && link\.path === '\/my-wines' && !location\.pathname\.startsWith\('\/my-wines'\)\)/); assert.match(src('pages/MyWines.tsx'), /readMenuPrice\(wine\.place_details, wine\.price, Capacitor\.isNativePlatform\(\)\)/); });
console.log(`212: ${n} OK`);
