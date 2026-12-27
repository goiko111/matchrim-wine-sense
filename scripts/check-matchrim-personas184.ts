// 184: five people with different tastes went through the same Home, wine sheets, restaurant carta and aiRIM question.
// What they found that was plainly wrong, and stays fixed:
//  · a wine the person rated came back as an estimate («probablemente te guste» for one they did not like);
//  · the second and third Home cards said nothing, or only a caution under «Muy de tu estilo»;
//  · without the taste test, every pairing card said «haz el test» and none led to it.
import { order202 } from '../src/utils/ownShow202';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { ownRating184, ownRatingText184 } from '../src/utils/ownRating184';
import { buildConsumerAffinity } from '../src/utils/consumerAffinity95';

let n = 0; const ok = (text: string) => { n += 1; console.log(`ok ${n} - ${text}`); };
const src = (file: string) => fs.readFileSync(new URL(`../src/${file}`, import.meta.url), 'utf8');

const rated = [{ name: 'Viña Ardanza Reserva', producer: 'La Rioja Alta', rating: 'not_for_me' }, { name: 'Pazo Señorans Albariño', producer: 'Pazo de Señorans', rating: 'love' },
  { name: 'Imperial Reserva', producer: 'CVNE', rating: 'ok' }, { name: 'Sin valorar', producer: 'Nadie', rating: null }];
assert.equal(ownRating184(rated, { name: 'Viña Ardanza Reserva', producer: 'La Rioja Alta' }), 'not_for_me'); ok('the same wine and winery is the person\'s own rating');
assert.equal(ownRating184(rated, { name: 'Viña Ardanza Reserva 2016' }), 'not_for_me'); ok('a carta that writes the year after the name is still the same wine');
assert.equal(ownRating184(rated, { name: 'Pazo Señorans Albariño 2022', producer: null }), 'love'); ok('…and so is a loved one');
assert.equal(ownRating184(rated, { name: 'Imperial Reserva', producer: 'Bodegas Otra' }), null); ok('another winery\'s wine of the same name is not');
assert.equal(ownRating184(rated, { name: 'Viña Ardanza Gran Reserva 2016' }), null); ok('a different wine of the same house is not');
assert.equal(ownRating184(rated, { name: 'Sin valorar' }), null); assert.equal(ownRating184(rated, { name: '2016' }), null); ok('unrated rows and a bare year say nothing');
assert.match(ownRatingText184('not_for_me'), /no te gustó/); assert.match(ownRatingText184('love'), /te encantó/); assert.match(ownRatingText184('ok'), /correcto/); ok('each rating has its sentence');

const profile = { potente: 2, acidez: 5, dulce: 1, tanico: 1, afrutado: 4 };
const result = buildConsumerAffinity({ profile, attributes: { scale: 'winerim-0-5', power: 2, acidity: 5, sweetness: 1, tannin: 0, fruity: 4 }, score: 90, catalogIdentityLinked: true, sensorySource: 'catalog' } as never);
assert.equal(result.state, 'ready');
if (result.state === 'ready') { assert.ok(result.allMatches.length > result.matches.length, 'a close wine fits on more than two traits');
  assert.deepEqual(result.allMatches.slice(0, 2), result.matches); assert.equal(new Set(result.allMatches).size, result.allMatches.length); }
ok('the affinity keeps every fitting trait, the first two as before');

const home = src('components/NativeHome98.tsx');
assert.match(home, /result\.allMatches\.filter\(text => !said\.has\(text\)\)\.slice\(0, 2\)/); ok('each Home card takes its next unsaid reasons');
assert.match(home, /fresh\.length \? fresh\.map\(said189\)\.join\(' '\) : result\.allMatches\.length >= 2 \? 'Encaja contigo en lo mismo que los de arriba\.'/); ok('…and with nothing new left, says it fits for the same reasons as the ones above');
assert.match(home, /own182 \|\| \(result\.score < 80 \? said189\(result\.caution\) : ''\)/); ok('«Muy de tu estilo» is never followed by a caution alone');

const restaurant = src('pages/Restaurant.tsx');
assert.match(restaurant, /if \(own\) return <p[^>]+data-own184=\{own\.state\}>Para ti: \{ownText202\(own, scoreOf202\(wine\.id\)\)\}\.<\/p>/); ok('a pairing with a rated wine says what the person said, not an estimate');
assert.match(restaurant, /const personalScore138 = \(wineId: string\) => order202\(own184\(wineId\), scoreOf202\(wineId\)\);/); // 202: the same order as everywhere else, with their number
assert(order202({ state: 'love', score: null }, 10) > 100 && order202({ state: 'not_for_me', score: null }, 99) < -1); ok('within a band, loved wines go first and disliked ones last');
assert.match(restaurant, /data-testid="restaurant-test184"[\s\S]{0,400}<Link to="\/matchrim"[^>]*>Hacer el test · 2 min<\/Link>/); ok('without the taste test the pairings offer it once, with a button');
assert.doesNotMatch(restaurant, /haz el test de gustos y te diremos/); ok('…and the cards no longer repeat an instruction with no way to follow it');
assert.match(src('components/WineSheet142.tsx'), /own184 && <p[^>]+data-testid="sheet-own184"/); ok('the wine sheet says the person has already rated it');
assert.match(src('components/wine-import/WineMenuScanner.tsx'), /data-testid="native-menu-own184">\{saidLine\}/); ok('…and so does its row on a wine list');
console.log(`\n${n} checks passed`);
