// 209: «Buen precio» en la carta, y solo si es bueno. El cálculo, a qué vino se le aplica, y que la app no diga nunca que un vino es caro.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { goodPrice209, homeList209, inSpain209, maybeGood209, otherSize209, otherWay209, PLACES209, sameWine209, usualPrice209 } from '../src/utils/fairPrice209';
import { pricedLine209 } from '../src/utils/goodPriceLine209';
import { askUsualPrice209, placePrices209, priceQuery209, rivalPrice209, usualPriceId209 } from '../src/utils/storeListing139';
import type { MenuVerdict139 } from '../src/utils/menuEstimates139';
import type { MenuScanWine } from '../src/utils/wineMenuScan';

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
ok('una carta de fuera abierta en casa no se compara', homeList209(['España', 'ES', 'Italia']) && !homeList209(['Italia', 'Italia', 'España', null]) && !homeList209([null]));
{ const other = ['Muga Crianza magnum', 'Muga (Mágnum)', 'Protos 37,5 cl', 'Protos 37,5cl', 'Protos 37.5cl', 'Protos 375ml', '1/2 Muga Crianza', 'Emilio Moro (1/2)', 'Emilio Moro 1/2b', 'Muga ½', 'Muga 3/8', 'Muga 0,50', 'Muga 0,5 L', 'Media botella de Protos', 'Protos media', 'MEDIAS BOTELLAS', 'BLANCOS 50 CL', 'demi', 'mitja ampolla', 'Muga 1,5 L', 'Muga 1.5L', '3 litros'];
  const whole = ['Muga Crianza 2019', 'Enate 234', 'Irache 1891', 'Marqués de Riscal Reserva 38 €', 'Muga 75 cl', 'Muga 0,75 l', 'Muga 750ml', 'Protos ..... 20,50 €', 'Protos ..... 37,50 €', 'Protos 37,5 €', 'Lallier R.020', 'La Montesa'];
  ok('ninguna botella que no sea de 75 cl', other.every(otherSize209), other.filter(x => !otherSize209(x))); ok('y las de 75 sí', !whole.some(otherSize209), whole.filter(otherSize209)); }
for (const [name, section, own, winery, same] of [['Mar de Frades Albariño', 'BLANCOS', 'Mar de Frades Albariño Finca Valiñas', 'Mar de Frades', false], ['Muga Crianza', 'TINTOS', 'Muga Crianza', 'Muga', true], ['LUIS CAÑAS - Tempranillo', 'RIOJA', 'Luis Cañas', 'Luis Cañas', true], ['Luis Cañas', 'RIOJA RESERVAS', 'Luis Cañas', 'Luis Cañas', false],
  ['Viña Ardanza', null, 'Viña Ardanza Reserva', 'La Rioja Alta', false], ['Viña Ardanza Reserva', 'CRIANZAS Y RESERVAS', 'Viña Ardanza Reserva', 'La Rioja Alta', true], ['Katxiña', 'BLANCOS', 'Katxiña Blanco', 'Katxiña', true], ['Muga Selección Especial', null, 'Muga', 'Muga', false], ['Emilio Moro – Finca Resalso', null, 'Emilio Moro', 'Emilio Moro', false], ['Ramón Bilbao – Verdejo', null, 'Ramón Bilbao', 'Ramón Bilbao', false], ['Protos – 9 meses', null, 'Protos', 'Protos', false], ['Emilio Moro, D.O. Ribera del Duero', null, 'Emilio Moro', 'Emilio Moro', true], ['Bodegas Emilio Moro 2021', null, 'Emilio Moro', 'Emilio Moro', true]] as const)
  ok(`${name} ${same ? 'es' : 'no tiene por qué ser'} ${own}`, sameWine209({ name, section }, { name: own, winery, region: 'Ribera del Duero', grapes: ['Tempranillo'] }) === same);
ok('si el lector se come «Roble» pero está impreso, no se compara', !sameWine209({ name: 'Protos', source: 'Protos Roble ..... 19 €' }, { name: 'Protos', winery: 'Protos' }));
// Las filas de la tienda: una por restaurante
const bottle = (price: number, more = {}) => ({ variant: 'botella', capacity: '750ml', price, currency: { name: 'euro' }, ...more }), row = (price: number, more = {}) => ({ name: 'Muga Crianza', winery: 'Bodegas Muga', type: 'tinto', showPrices: true, prices: [bottle(price)], ...more }), wine = { name: 'Muga Crianza', winery: 'Muga', type: 'tinto' };
ok('cuenta cada restaurante, con la bodega escrita de una u otra forma', placePrices209(wine, [row(30), row(31, { winery: 'Muga' })]).length === 2);
ok('no cuenta copas, magnums, otras monedas, cajas, otro color, otro vino ni a quien no enseña sus precios', placePrices209(wine, [row(1, { prices: [bottle(5, { variant: 'copa' })] }), row(1, { prices: [bottle(70, { variant: 'magnum', capacity: '1500ml' })] }), row(1, { prices: [bottle(30, { currency: { name: 'dolar' } })] }), row(1, { subname: 'caja de 6' }), row(26, { type: 'blanco' }), row(40, { name: 'Muga Reserva' }), row(30, { showPrices: false }), row(30, { winery: 'Otra Casa' }), null, 'x', {}]).length === 0);
ok('ni una magnum grabada como botella', placePrices209({ ...wine, name: 'Muga Crianza' }, [row(52, { name: 'Muga Crianza MAGNUM' }), row(18, { name: 'Muga Crianza 37,5cl' })]).length === 0);
{ const protos = { name: 'Protos', winery: 'Protos', type: 'tinto' }, shop = [...Array(9)].map(() => row(30, { ...protos })).concat([...Array(6)].map(() => row(19.5, { ...protos, name: 'Protos Roble' })), [...Array(2)].map(() => row(9, { ...protos, name: 'Protos Joven' }))), rival = rivalPrice209(protos, shop);
  ok('«Protos» puede ser su Roble: se compara con el más barato de los dos', rival === 19.5 && goodPrice209(20, { ...usualPrice209(placePrices209(protos, shop))!, rival: rival! }) === null, rival); ok('y a la inversa no: «Protos Roble» es «Protos Roble»', rivalPrice209({ ...protos, name: 'Protos Roble' }, shop) === null); }
ok('la añada va con el precio', placePrices209(wine, [row(30, { vintage: '2021' })])[0].year === '2021'); ok('se busca por vino y bodega, sin añada', priceQuery209({ name: 'Viña Ardanza Reserva 2017', winery: 'La Rioja Alta' }) === 'Viña Ardanza Reserva La Rioja Alta' && priceQuery209(wine) === 'Muga Crianza', priceQuery209(wine));
ok('blanco y tinto del mismo nombre son dos vinos', usualPriceId209({ ...wine, type: 'blanco' }) !== usualPriceId209(wine));
// La línea entera, como la entrega el lector
const line = (more: object = {}): MenuScanWine => ({ nombre: 'Muga Crianza', productor: null, tipo: 'tinto', precio: 24, moneda: 'EUR', precios: { copa: null, botella: 24, llevar: null }, texto_fuente: 'Muga Crianza ..... 24,00 €', seccion: 'TINTOS', campos_inferidos: ['atributos'], ...more }) as unknown as MenuScanWine;
const says = (more: object = {}, extra: object = {}) => ({ kind: 'estimate', score: 70, estimate: { row: { id: 1, name: 'Muga Crianza', winery: 'Muga', type: 'tinto', region: 'Rioja', country: 'ES', grapes: ['Tempranillo'], ...more }, attributes: {}, typicalPrice: 33 }, ...extra }) as unknown as MenuVerdict139;
const fair = (more: object = {}, verdict = says()) => pricedLine209(line(more), verdict, 24).wine !== null;
ok('una línea normal se compara', fair() && fair({ precios: null }) && fair({ servicio: 'botella', campos_inferidos: ['servicio'] })); ok('ni en «MEDIAS BOTELLAS», ni en «50 CL», ni con el formato aparte', !fair({ seccion: 'MEDIAS BOTELLAS' }) && !fair({ seccion: 'BLANCOS 50 CL' }) && !fair({ formato: '37,5 cl' }));
ok('ni leída con otro color, o sin él', !fair({ tipo: 'blanco' }) && !fair({ tipo: null }) && !fair({ tipo: 'blanco' }, says({}, { chosen: true }))); ok('ni si se eligió a mano una media botella', !fair({}, says({ name: 'Muga Crianza 37,5cl' }, { chosen: true })) && !fair({}, says({ name: 'Muga Crianza', subname: 'Media botella' }, { chosen: true })));
ok('un vino elegido a mano sí, aunque la línea diga menos', fair({ nombre: 'Muga', texto_fuente: 'Muga ..... 24 €' }, says({}, { chosen: true })) && !fair({ nombre: 'Muga', texto_fuente: 'Muga ..... 24 €' })); ok('ni con el precio o el nombre supuestos', !fair({ campos_inferidos: ['precio'] }) && !fair({ campos_inferidos: ['nombre'] }) && !fair({ campos_inferidos: ['moneda'] }));
ok('ni el precio de una copa o para llevar', !fair({ precios: null, servicio: 'copa' }) && !fair({ precios: { copa: null, botella: null, llevar: 24 } }) && !fair({ precios: null, seccion: 'VINOS POR COPAS' }) && otherWay209('Para llevar')); ok('ni el vino que se eligió por su precio', !fair({}, { ...says(), kind: 'likely', options: [] } as unknown as MenuVerdict139));
// Dos a la vez, lo pida quien lo pida
let now = 0, most = 0, asked = 0; globalThis.fetch = (async () => { asked += 1; now += 1; most = Math.max(most, now); await new Promise(go => setTimeout(go, 5)); now -= 1; return new Response(JSON.stringify({ results: [...Array(9)].map(() => row(30)) })); }) as typeof fetch;
const check = async () => { const wines = [...Array(9)].map((_, i) => ({ ...wine, name: i ? `Muga Crianza ${'abcdefghi'[i]}` : 'Muga Crianza' })); const all = await Promise.all([...wines, ...wines].map(askUsualPrice209)); ok('dos consultas a la vez, y cada vino una sola', most === 2 && asked === 9 && all[0]?.usual === 30 && all[1] === null, { most, asked });
// Lo que se lee en la pantalla
const text = (file: string) => fs.readFileSync(new URL(`../src/${file}`, import.meta.url), 'utf8'), menu = text('components/wine-import/WineMenuScanner.tsx'), tag = text('components/GoodPrice209.tsx');
ok('ni la carta ni la ficha dicen que un vino es caro', ![menu, tag].some(code => />[^<{]*\b(?:caro|cara|sobreprecio|por encima de lo habitual|mal precio)\b/i.test(code)));
ok('ni cuántos restaurantes hay detrás', !/places/.test(tag)); ok('al elegir entre vinos de una bodega, el precio habitual solo sale si no es más bajo que el de la carta', /option\.estimate\.typicalPrice >= \(menuBottlePrice140\(wine\) \?\? 0\) && <span[^>]*>Suele costar unos/.test(menu));
ok('en la web no hay nada de esto', /const lines209 = useMemo\(\(\) => isNative \? /.test(menu)); ok('no dice que sean los únicos bien de precio', /vinos a buen precio/.test(menu) && !/\blos \$\{[^}]*\} a buen precio|el que está a buen precio/i.test(menu)); ok('con los precios de la copa a la vista no sale la etiqueta de la botella', /listPriceFormat === 'glass' \? new Map\(\) : good209/.test(menu));
ok('otra carta empieza sin el filtro', (menu.match(/setOnlyGood209\(false\)/g) ?? []).length === 4);
console.log(`check-matchrim-209: ${n} bien`); };
void check();
