// 204: what using the 203 by hand in the simulator showed (places of a restaurant, zones of the map, a list left in its first seconds).
import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
import { namedInAnswer204, type OwnWine197 } from '../src/utils/ownWines197'; import { otherYears203 } from '../src/utils/yearApart203'; import { kindWord204 } from '../src/utils/wineFormatters'; import { plainContext178 } from '../src/utils/aiRimGrounding';
import { nativeFoodScanFailure } from '../src/utils/foodScanRecovery95'; import { GIFT_NOT_ASKED204, giftLevel204, isCompleteSpecialMoment, SPECIAL_MOMENT_OPTIONS } from '../src/utils/specialMomentsRequest'; import { savedSaid198 } from '../src/utils/beforeSaving198';
import { STYLE_WORDS204, styleExamples204, styleFoods204 } from '../src/utils/styleFacts175'; import { STYLE_RANGES, type PublicWineStyle } from '../src/lib/winerimClassifier'; import { buildWineComparisonDecision, type ComparableWine } from '../src/utils/wineComparison';
import { canBe204 } from '../src/utils/places162'; import { waitingMenuWords204 } from '../src/utils/halfMenu203'; import { picksFor172, rememberPicks172 } from '../src/utils/airimPicks172'; import { matchRegion164, type Region164 } from '../src/utils/wineMap164';
let done = 0; const ok = (value: unknown, what: string) => { assert.ok(value, what); done += 1; };
// What Apple's maps answered on 28-dec-2026, and what a person types.
const places: [string, string, string, boolean][] = [
  ['Bar Nestor San Sebastian', "Qionghai Bo'ao Airport", 'China', false], ['Asador de prueba', 'El Asador De Panfilo', 'Huamantla, México', false], ['Asador de prueba', 'El Asador', 'Heroica Puebla de Zaragoza, México', false],
  ['Bar Nestor San Sebastian', 'Bar Néstor', 'Donostia, España', true], ['Asador Etxebarri', 'Asador Etxebarri', 'Atxondo, España', true], ['asador etxebari', 'Asador Etxebarri', 'Atxondo, España', true], ['Rausell Valencia', 'Rausell', 'València, España', true],
  ['Nerua Bilbao', 'Nerua Guggenheim', 'Bilbao, España', true], ['bilbao nerua', 'Nerua Guggenheim', 'Bilbao, España', true], ['La Tasquita Malaga', 'La Tasquita', 'Málaga, España', true], ['casalucio', 'Casa Lucio', 'Madrid, España', true], ['Etxe', 'Asador Etxebarri', 'Atxondo', true],
  ['mercado de la boqueria', 'Mercat de la Boqueria', 'Barcelona', true], ['restaurantes bilbao', 'Bascook', 'Bilbao, España', true], ['El Bar', 'El Bar', 'Madrid', true], ['Can Roca', 'El Celler de Can Roca', 'Girona', true], ['99 ko', '99 KŌ sushi bar', 'Madrid', true], ['San Telmo', 'San Telmo Museoa', 'Donostia', true]];
for (const [query, name, address, wanted] of places) ok(canBe204(query, { name, address }) === wanted, `${query} → ${name}`);
const regions = (JSON.parse(readFileSync(new URL('../src/assets/map164/regions164.json', import.meta.url), 'utf8')) as [string, string, string, 0 | 1 | 2, string, number, number, number][]).map(([name, country, deeplink, tier, parent, lon, lat, extent]): Region164 => ({ name, country, deeplink, tier, parent, lon, lat, extent }));
for (const [text, country, wanted] of [['Priorat', 'España', 'priorat'], ['D.O.Ca. Priorat', 'España', 'priorat'], ['Jerez', 'España', 'jerez'], ['Jerez', null, 'jerez'], ['Txakoli de Getaria', 'España', 'getaria'], ['Getariako Txakolina', 'España', 'getaria'], ['Burdeos', 'Francia', 'bordeaux'], ['Borgoña', 'Francia', 'bourgogne'], ['Rioja', 'España', 'rioja'], ['Madrid', 'España', 'madrid']] as const) ok(matchRegion164(regions, text, country)?.deeplink.includes(wanted), `zona: ${text}`);
ok(matchRegion164(regions, 'Borgoña', 'España') === null, 'una zona francesa no se inventa en España');
rememberPicks172('yo', [['Fino', 'Fortificado'], ['Crianza', 'Tinto'], ['Verdejo', 'Blanco']].map(([name, type], index) => ({ id: String(index), name, winery: name, type, region: '', score: 93 })));
const under = (question: string, answer = '') => picksFor172('yo', question, answer).map(pick => pick.name).join(',');
ok(under('¿Qué vino pido con un entrecot?', 'Un Ribera del Duero crianza.') === '', 'con un plato y sin color sabido, ningún vino al azar'); ok(under('¿Qué vino pido con un entrecot?', 'Un tinto de Ribera.') === 'Crianza', 'con el color en la respuesta, los de ese color');
ok(under('¿Qué vino llevo a una cena con amigos?').split(',').length === 3 && under('¿Qué vino me recomiendas?').split(',').length === 3, 'sin plato, los que más encajan');
const now = Date.now(); ok(waitingMenuWords204(1, now).title === 'Leer la carta que fotografiaste' && /Hiciste la foto hace un momento y se quedó sin leer/.test(waitingMenuWords204(1, now).detail) && /Leer las 3 fotos/.test(waitingMenuWords204(3, now).title), 'la carta que espera');
// 204: what the five reviewers of the 203 saw (scanner, search, aiRIM, restaurant and styles).
const bottle = (id: string, name: string, producer: string): OwnWine197 => ({ id, name, producer, vintage: 2020, region: null, grape_varieties: null, status: 'collection', quantity: 1, rating: null }) as unknown as OwnWine197;
const cellar = [bottle('1', 'Torre Muga', 'Muga'), bottle('2', 'Reserva', 'Muga'), bottle('3', 'Crianza', 'Tinto Pesquera'), bottle('4', 'Mencía', 'Guímaro'), bottle('5', 'Do Ferreiro', 'Gerardo Méndez')];
const named = (answer: string) => namedInAnswer204(cellar, answer).map(wine => wine.id).join('');
ok(named('Abre el Torre Muga 2017: es un reserva con mucho cuerpo y una buena crianza.') === '1', 'un reserva cualquiera no es «Reserva» de Muga'); ok(named('Abre el Do Ferreiro. Si no, una mencía ligera también va bien.') === '5', 'una mencía cualquiera no es la suya');
ok(named('Un tempranillo con crianza.') === '' && named('Abre el Crianza de Pesquera.') === '3' && named('El Muga Reserva va mejor.') === '2' && named('La mencía de Guímaro, sin duda.') === '4', 'con su bodega al lado, sí');
ok(otherYears203('zarza px 1998', [{ name: 'Zarza PX' }]) === 'Este no dice su añada; no sabemos si es de 1998.' && otherYears203('imperial 2011', [{ name: 'Imperial', vintage: 2018 }]) === 'Este no es de 2011: es de otra añada.', 'un solo vino, en singular');
ok(/^Estos /.test(otherYears203('zarza 1998', [{ name: 'Zarza PX' }, { name: 'Zarza' }]) ?? ''), 'varios, en plural');
ok(kindWord204('postre') === 'Dulce' && kindWord204('tinto') === 'Tinto' && kindWord204(null) === '', '«postre» es un vino dulce');
const tastes = { state: 'base', ownerId: 'yo', samples: null }; ok(plainContext178(tastes) === 'Te responderé con tus gustos del test.' && plainContext178(tastes, true) === 'Te he respondido con tus gustos del test.' && /te he dado una idea general/.test(plainContext178({ ...tastes, state: 'general' }, true)), 'aiRIM, en un solo tiempo');
ok(/conexión/.test(nativeFoodScanFailure(new TypeError('Load failed'))), 'sin red en Safari: la conexión, no la foto');
const gift = { momentType: 'gift' as const, people: '', food: '', guestLevel: 'Principiantes', approach: 'Acertar seguro (clásico)', budget: 'Hasta 15 €' };
ok(isCompleteSpecialMoment(gift, GIFT_NOT_ASKED204) && !isCompleteSpecialMoment(gift) && !isCompleteSpecialMoment({ ...gift, budget: '' }, GIFT_NOT_ASKED204), 'un regalo se completa sin comensales ni comida, y nada más');
ok(SPECIAL_MOMENT_OPTIONS.guestLevel.every(option => giftLevel204(option) !== option), 'cada nivel de quien lo recibe tiene sus palabras');
// Each style says only what its own ranges allow.
for (const [style, words] of Object.entries(STYLE_WORDS204) as [PublicWineStyle, string][]) { const { P, D, T, Af } = STYLE_RANGES[style], says = (rule: RegExp) => rule.test(words);
  ok(words.length < 90 && !says(/tanino|acidez|tensión|matiz|gastronómic|percepción/i), `${style}: sin jerga`);
  ok((!says(/mucho cuerpo/) || P[0] >= 4) && (!says(/poco cuerpo/) || P[1] <= 2) && (!says(/sec[oa] y|seco /) || D[1] <= 2) && (!says(/punto dulce/) || D[0] >= 2) && (!says(/[Vv]ino dulce/) || D[0] >= 4) && (!says(/secan? la boca/) || T[0] >= 4) && (!says(/afrutado|mucha fruta/) || Af[0] >= 3), `${style}: lo que dicen sus datos`); }
ok(styleExamples204('Burbuja Fresca', [{ name: 'Cava Brut Nature', region: '', grape: '' }])[0].name === 'Cava semiseco' && styleExamples204('Brut Elegante', [{ name: 'Champagne Brut', region: 'x', grape: 'y' }])[0].region === 'x', 'el ejemplo cumple el estilo; los demás no se tocan');
ok(styleFoods204('Tinto Ligero', ['Pizza margherita', 'queso curado', 'cordero']).join() === 'Pizza margherita,queso tierno,pollo asado' && styleFoods204('Tinto Goloso', ['Pizza', 'cordero']).join() === 'Pizza,cordero', 'las comidas de un tinto ligero');
// The comparison says and orders the same as the list above it.
const wine = (id: string, affinity: number, place204: number, known204 = true): ComparableWine => ({ id, name: id, affinity, shown204: `≈${affinity}`, place204, known204 }) as ComparableWine;
const choice = buildWineComparisonDecision([wine('Contino', 77, 77), wine('Pazo', 82, 82)], { mode: 'personal', priority: 'affinity', budget: null, serviceFormat: 'any' }); ok(choice.primary?.wine.id === 'Pazo' && choice.ordered.map(item => item.wine.id).join() === 'Pazo,Contino', 'el comparador elige el primero de la lista');
ok(/Pedralonga/.test(savedSaid198([undefined], 1, 'Pedralonga Albariño')) && !/undefined|null/.test(savedSaid198([undefined], 1)), 'el aviso dice qué vino se ha guardado');
const source = (file: string) => readFileSync(new URL(`../src/${file}`, import.meta.url), 'utf8'), menu = source('components/wine-import/WineMenuScanner.tsx'), dinner = source('components/HomeDinner198.tsx');
ok(/data-testid="native-menu-unfilter204"/.test(menu) && /data-hold204/.test(source('components/wine-import/SteadyList202.tsx')) && /Esta carta quedó a medias/.test(menu), 'la carta: filtros que se quitan, ficha quieta y lo que falta, arriba');
ok(/\{!landed204 && waiting\}/.test(dinner) && /\{landed204 && waiting\}/.test(dinner) && /data-dish204=\{about\}/.test(dinner), 'en casa: se para en el plato pedido');
ok(/Math\.abs\(window\.scrollY - from204\) < 60/.test(source('pages/Restaurant.tsx')), 'en un restaurante: lo leído se enseña si la persona no se ha movido');
console.log(`204 mirar: ${done} bien`);
