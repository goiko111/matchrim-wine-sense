// 209: «Buen precio» en la carta, y solo si es bueno. El cálculo, a qué vino se le aplica, y que la app no diga nunca que un vino es caro.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { comparable209, goodPrice209, inSpain209, maybeGood209, otherSize209, PLACES209, sameWine209, usualPrice209 } from '../src/utils/fairPrice209';
import { placePrices209, priceQuery209, usualPriceId209 } from '../src/utils/storeListing139';

let n = 0; const ok = (label: string, pass: unknown, seen?: unknown) => { assert(pass, `${label} ${JSON.stringify(seen) ?? ''}`); n += 1; };
const of = (...prices: number[]) => prices.map(price => ({ price, year: '' }));
const muga = usualPrice209(of(28, 29, 30, 30, 31, 32, 32, 33, 34, 35, 36, 38))!;
ok('lo habitual es el del medio, y lo bajo el de uno de cada cuatro', muga.usual === 32 && muga.low === 30 && muga.places === 12, muga);
ok('24 € es buen precio, y se dice el habitual', goodPrice209(24, muga) === 32);
ok('29,50 € no: cuesta menos, pero no lo bastante', goodPrice209(29.5, muga) === null); ok('32 € y 60 €, nada', goodPrice209(32, muga) === null && goodPrice209(60, muga) === null);
ok('15 € tampoco: será media botella, una copa u otro vino', goodPrice209(15, muga) === null); ok('sin precio, nada', goodPrice209(null, muga) === null && goodPrice209(undefined, muga) === null);
ok('en un vino de 12 €, un euro no es noticia', goodPrice209(10.5, usualPrice209(of(11, 11, 12, 12, 12, 12, 13, 13))) === null);
ok(`con menos de ${PLACES209} restaurantes no se compara`, usualPrice209(of(28, 29, 30, 31, 32, 33, 34)) === null);
ok('una magnum o una copa coladas no mueven lo habitual', usualPrice209([...of(30, 31, 32, 32, 33, 34, 35, 36), ...of(5, 9, 140, 2000)])?.places === 8);
{ const old = usualPrice209([...of(30, 31, 32, 33, 34, 35), ...[24, 25, 25, 26, 27].map(price => ({ price, year: '2023' }))])!; ok('si esa añada suele costar menos, se compara con ella', goodPrice209(24, old, 2023) === null && goodPrice209(24, old, 2019) !== null, old); }
ok('solo se pregunta por los que pueden estar bien', maybeGood209(24, 33) && !maybeGood209(33, 33) && !maybeGood209(35, 95) && maybeGood209(24, null) && !maybeGood209(null, 33) && !maybeGood209(4, null));
ok('solo en España', inSpain209('Europe/Madrid') && inSpain209('Atlantic/Canary') && !inSpain209('Asia/Bangkok') && !inSpain209('Europe/Lisbon') && !inSpain209(''));
{ const home = comparable209(['España', 'España', 'Italia']), away = comparable209(['Italia', 'Italia', 'España', null]); ok('una carta de fuera abierta en casa solo compara los españoles', home('Italia') && !away('Italia') && away('España')); }
ok('una magnum o media botella no se compara', ['Muga Crianza magnum', 'Muga (Mágnum)', 'Protos 37,5 cl', '1/2 Muga Crianza', 'Media botella de Protos', 'Muga 1,5 L'].every(otherSize209) && !['Muga Crianza 2019', 'Enate 234', 'Irache 1891', 'Marqués de Riscal Reserva 38 €'].some(otherSize209));
for (const [name, section, own, winery, same] of [['Mar de Frades Albariño', 'BLANCOS', 'Mar de Frades Albariño Finca Valiñas', 'Mar de Frades', false], ['Muga Crianza', 'TINTOS', 'Muga Crianza', 'Muga', true], ['LUIS CAÑAS - Tempranillo', 'RIOJA', 'Luis Cañas', 'Luis Cañas', true], ['Luis Cañas', 'RIOJA RESERVAS', 'Luis Cañas', 'Luis Cañas', false],
  ['Viña Ardanza', null, 'Viña Ardanza Reserva', 'La Rioja Alta', false], ['Viña Ardanza Reserva', 'CRIANZAS Y RESERVAS', 'Viña Ardanza Reserva', 'La Rioja Alta', true], ['Katxiña', 'BLANCOS', 'Katxiña Blanco', 'Katxiña', true], ['Muga Selección Especial', null, 'Muga', 'Muga', false]] as const)
  ok(`${name} ${same ? 'es' : 'no tiene por qué ser'} ${own}`, sameWine209({ name, section }, { name: own, winery }) === same);
// Las filas de la tienda: una por restaurante
const bottle = (price: number, more = {}) => ({ variant: 'botella', capacity: '750ml', price, currency: { name: 'euro' }, ...more }), row = (price: number, more = {}) => ({ name: 'Muga Crianza', winery: 'Bodegas Muga', type: 'tinto', showPrices: true, prices: [bottle(price)], ...more }), wine = { name: 'Muga Crianza', winery: 'Muga', type: 'tinto' };
ok('cuenta cada restaurante, con la bodega escrita de una u otra forma', placePrices209(wine, [row(30), row(31, { winery: 'Muga' })]).length === 2);
ok('no cuenta copas, magnums, otras monedas, cajas, otro color, otro vino ni a quien no enseña sus precios', placePrices209(wine, [row(1, { prices: [bottle(5, { variant: 'copa' })] }), row(1, { prices: [bottle(70, { variant: 'magnum', capacity: '1500ml' })] }), row(1, { prices: [bottle(30, { currency: { name: 'dolar' } })] }), row(1, { subname: 'caja de 6' }), row(26, { type: 'blanco' }), row(40, { name: 'Muga Reserva' }), row(30, { showPrices: false }), row(30, { winery: 'Otra Casa' }), null, 'x', {}]).length === 0);
ok('la añada va con el precio', placePrices209(wine, [row(30, { vintage: '2021' })])[0].year === '2021'); ok('se busca por vino y bodega, sin añada', priceQuery209({ name: 'Viña Ardanza Reserva 2017', winery: 'La Rioja Alta' }) === 'Viña Ardanza Reserva La Rioja Alta' && priceQuery209(wine) === 'Muga Crianza', priceQuery209(wine));
ok('blanco y tinto del mismo nombre son dos vinos', usualPriceId209({ ...wine, type: 'blanco' }) !== usualPriceId209(wine));
// Lo que se lee en la pantalla
const text = (file: string) => fs.readFileSync(new URL(`../src/${file}`, import.meta.url), 'utf8'), menu = text('components/wine-import/WineMenuScanner.tsx'), tag = text('components/GoodPrice209.tsx');
ok('ni la carta ni la ficha dicen que un vino es caro', ![menu, tag].some(code => />[^<{]*\b(?:caro|cara|sobreprecio|por encima de lo habitual|mal precio)\b/i.test(code)));
ok('ni cuántos restaurantes hay detrás', !/places/.test(tag)); ok('al elegir entre vinos de una bodega, el precio habitual solo sale si no es más bajo que el de la carta', /option\.estimate\.typicalPrice >= \(menuBottlePrice140\(wine\) \?\? 0\) && <span[^>]*>Suele costar unos/.test(menu));
ok('en la web no hay nada de esto', /const lines209 = useMemo\(\(\): PricedLine209\[\] => !isNative \? \[\]/.test(menu)); ok('dos consultas a la vez, no más', (tag.match(/void work\(\)/g) ?? []).length === 2);
console.log(`check-matchrim-209: ${n} bien`);
