// 204: what using the 203 by hand in the simulator showed (places of a restaurant, zones of the map, a list left in its first seconds).
import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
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
console.log(`204 mirar: ${done} bien`);
