import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Capacitor } from '@capacitor/core';
import type { RatedWine157 } from '../src/utils/history157';
import { calculateLearnedMatchrimProfile as onPhone, type TrainableWine } from '../src/utils/matchrimLearningPlatform';
import { OWN_SCORE202 } from '../src/utils/ownScore202';
import { maybeGood209 } from '../src/utils/fairPrice209';
import { matchListing139, parseBatch160 } from '../src/utils/storeListing139';
import { canPull214, changes214, ends214, firsts214, heaviest214, kindsText214, pullOf214, span214, tally214, tasteWay214, towards214, tried214, year214, yearText214 } from '../src/utils/tasteStory214';

// 214: Perfil › Evolución. The way of their tastes from the test to today, the kinds of wine they try, the wines that weigh the most, and the year.
let count = 0; const same = (label: string, one: unknown, two: unknown) => { count += 1; assert.deepEqual(one, two, label); }, sure = (label: string, value: unknown) => { count += 1; assert.ok(value, label); };
Capacitor.isNativePlatform = () => true;
const at = (month: number, date = 10, hour = 20, year = 2026) => new Date(year, month - 1, date, hour).toISOString();
type Row = TrainableWine & RatedWine157 & { id: string; name: string };
const V = { tinto: [4.4, 2.8, 0.8, 4, 3.4], blanco: [2, 4.2, 1.2, 0.4, 3.8], espumoso: [2.4, 4.2, 0.8, 0.3, 2.6], generoso: [2.6, 3, 0.2, 0.3, 1] } as const;
const wine = (id: string, kind: keyof typeof V, day: string | null, score: number | null, more: Partial<Row> = {}): Row => { const [potencia, acidez, dulzura, taninos, afrutado] = V[kind], rating = score === null ? 'ok' as const : score >= 85 ? 'love' as const : score >= 50 ? 'ok' as const : 'not_for_me' as const;
  return { id, name: `Vino ${id}`, producer: 'Casa', vintage: 2020, region: `Zona ${id.length}`, grape_varieties: ['Uva'], rating, use_for_profile_training: true, created_at: day, updated_at: day, consumption_date: null, sensory_attributes: { scale: 'winerim-0-5', potencia, acidez, dulzura, taninos, afrutado },
    place_details: { wine_type: kind, ...(day ? { matchrim_rating_at: day } : {}), ...(score === null || !day ? {} : { [OWN_SCORE202]: { value: score, at: day, estimate: null } }) }, ...more } as Row; };
const test = (day: string | null, [potente, acidez, dulce, tanico, afrutado] = [4, 3, 1, 4, 3]) => ({ potente, acidez, dulce, tanico, afrutado, created_at: day });
const five = ({ potente, acidez, dulce, tanico, afrutado }: ReturnType<typeof onPhone>['profile']) => ({ potente, acidez, dulce, tanico, afrutado });
const month = (index: number, n: number) => at(1 + Math.floor(index * 10 / n), 1 + (index * 7) % 27);
const white = Array.from({ length: 24 }, (_, index) => wine(`w${index}`, index < 10 ? 'tinto' : 'blanco', month(index, 24), index < 10 ? 72 : 92)), first = test(at(1, 1, 8)), today = onPhone(first, white);

// 1. The way: from the test to what Perfil shows, with the sum of each day.
{ const way = tasteWay214([first], white, today)!; same('nueve paradas: el test y ocho más', [way.length, way[0].kind, way[0].label, way[way.length - 1].wines], [9, 'test', 'Tu test', 24]);
  same('la primera es el test, y la última lo que enseña Perfil', [way[0].taste, way[way.length - 1].taste], [{ potente: 4, acidez: 3, dulce: 1, tanico: 4, afrutado: 3 }, five(today.profile)]);
  same('en medio, lo aprendido hasta ese día y nada de después', way[4].taste, five(onPhone(first, white.slice(0, way[4].wines)).profile)); same('con el día del último vino', way[4].at, Date.parse(white[way[4].wines - 1].created_at!));
  same('da igual en qué orden lleguen', tasteWay214([first], [...white].reverse(), today), way); same('con dos vinos no hay camino', tasteWay214([first], white.slice(0, 2), onPhone(first, white.slice(0, 2))), null); same('ni sin test', tasteWay214([], white, today), null);
  same('dice hacia dónde', towards214(way[0].taste, way[8].taste), 'hacia vinos con menos tanino, más ligeros y más frescos');
  const months = tasteWay214([first], white, today, undefined, 'time')!; same('por fechas, una parada por mes', [months.length, months[1].label, months[months.length - 1].label], [11, 'enero de 2026', 'octubre de 2026']); same('que llega al mismo sitio', months[months.length - 1].taste, five(today.profile)); }
for (const n of [3, 4, 7, 9, 16, 17, 23, 39, 40, 41, 81, 200, 1001]) { const rows = Array.from({ length: n }, (_, index) => wine(`n${index}`, index % 3 ? 'tinto' : 'blanco', new Date(Date.UTC(2023, 0, 1) + index * 86_400_000).toISOString(), 80)), stops = n > 300 ? null : tasteWay214([test(at(1, 1, 8, 2022))], rows, onPhone(first, rows));
  if (stops) { const wines = stops.map(stop => stop.wines); sure(`con ${n} vinos, de 3 a 11 paradas que crecen y acaban en ${n}`, wines.length >= 3 && wines.length <= 11 && wines.every((value, index) => index === 0 || value > wines[index - 1]) && wines[wines.length - 1] === n); } }
// 2. Wines that came together, and wines with no day.
{ const file = Array.from({ length: 30 }, (_, index) => wine(`f${index}`, 'tinto', null, null, { created_at: at(5) })), stops = (rows: Row[]) => tasteWay214([first], rows, onPhone(first, rows), row => Date.parse((row as Row).created_at ?? ''))!.map(({ wines }) => wines);
  same('de una importación sin fechas no se inventa el orden', stops(file), [0, 30]); same('y lo de después sí se cuenta', stops([...file, ...Array.from({ length: 10 }, (_, index) => wine(`a${index}`, 'blanco', at(6, 1 + index), 90))]), [0, 30, 35, 40]);
  const undated = white.map((row, index) => index < 4 ? { ...row, created_at: null, updated_at: null, place_details: { wine_type: 'tinto' } } : row); same('los de día desconocido, al principio', tasteWay214([first], undated, onPhone(first, undated))![1].wines >= 4, true);
  same('por fechas solo si hay tres tramos', [span214([Date.parse(at(1)), Date.parse(at(1, 20))]), span214([Date.parse(at(1)), Date.parse(at(2)), Date.parse(at(3))]), span214([Date.parse(at(1, 1, 1, 2024)), Date.parse(at(1, 1, 1, 2025)), Date.parse(at(12))]), span214([null, null])], [null, 1, 3, null]); }
// 3. More than one test.
{ const again = test(at(6, 20), [2, 4, 1, 1, 4]), rows = white, now = onPhone(again, rows), way = tasteWay214([again, first], rows, now)!, where = way.findIndex(({ kind }) => kind === 'retest'), upto = rows.filter(row => Date.parse(row.created_at!) <= Date.parse(again.created_at!)).length;
  same('repetir el test es una parada, con los vinos de entonces', [where > 0, way[where].wines, way[where].taste], [true, upto, five(onPhone(again, rows.slice(0, upto)).profile)]); same('antes de repetirlo cuenta el primero', way[1].taste, five(onPhone(first, rows.slice(0, way[1].wines)).profile)); same('y al final, lo de Perfil', way[way.length - 1].taste, five(now.profile));
  const late = test(at(12, 30), [2, 4, 1, 1, 4]), end = tasteWay214([late, first], rows, onPhone(late, rows))!; same('repetido después de todos los vinos: antes y después', end.slice(-2).map(({ kind, wines }) => [kind, wines]), [['wines', 24], ['retest', 24]]);
  const twice = tasteWay214([again, test(at(1, 1, 9), [3, 3, 3, 3, 3]), first], rows, now)!; same('dos tests antes del primer vino: vale el segundo', [twice[0].taste.dulce, twice.filter(({ kind }) => kind === 'retest').length], [3, 1]);
  const early = tasteWay214([test(at(5))], rows, onPhone(test(at(5)), rows))!; same('con vinos de antes del test, el test no lleva fecha', [early[0].at, early.every(({ kind }, index) => index === 0 || kind === 'wines')], [null, true]); }
// 4. The words of each taste.
{ const from = { potente: 3, acidez: 3, dulce: 1, tanico: 3, afrutado: 3 }; same('los pasos', changes214(from, { potente: 3.2, acidez: 3.3, dulce: 2, tanico: 2.7, afrutado: 1.9 }).map(({ step }) => step), [0, 1, 2, -1, -2]);
  same('si casi nada cambia, nada se dice', towards214(from, { ...from, potente: 3.2, tanico: 2.8 }), null); same('uno solo', towards214(from, { ...from, dulce: 1.4 }), 'hacia vinos más dulces'); same('lo pequeño junto a lo grande no', towards214(from, { ...from, tanico: 1, acidez: 3.3 }), 'hacia vinos con menos tanino'); }
// 5. The wines that weigh the most.
{ const rows = [wine('a', 'tinto', at(1), 72), wine('b', 'tinto', at(2), 74), wine('c', 'blanco', at(3), 97)], now = onPhone(first, rows), pulls = heaviest214(rows.map(row => pullOf214(first, rows, now.profile, row)));
  same('el que más pesa, con lo que dijo', [pulls[0].name, pulls[0].said, pulls[0].towards.startsWith('hacia vinos ')], ['Vino c', 'tu nota: 97', true]); sure('de más a menos', pulls.every((pull, index) => index === 0 || pull.size <= pulls[index - 1].size)); same('desde tres y hasta sesenta', [2, 3, 60, 61].map(n => canPull214(Array.from({ length: n }, () => rows[0]))), [false, true, true, false]); }
// 6. The kinds.
{ const tried = tried214(white), ends = ends214(tried)!; same('diez y diez, sin repetir ninguno', [ends.size, new Set([...ends.first, ...ends.last].map(({ id }) => id)).size], [10, 20]); same('lo que cambia, con sus cuentas', [ends.kinds, ends.liked], ['Más blancos que al principio: ninguno en tus 10 primeros vinos y 10 en los 10 últimos.', 'Te gustaron todos: los 10 primeros y los 10 últimos.']);
  same('las cuentas suman', kindsText214([...tried, ...tried214([wine('x', 'tinto', at(12), 90, { name: 'Zzz', grape_varieties: [], place_details: { matchrim_rating_at: at(12) } })])]), '14 blancos, 10 tintos y 1 sin tipo');
  same('con cinco no se compara', ends214(tried.slice(0, 5)), null); same('ni entre los que llegaron juntos', ends214(tried214(Array.from({ length: 30 }, (_, index) => wine(`f${index}`, 'tinto', null, null, { created_at: at(5) })))), null);
  const stay = ends214(tried214(Array.from({ length: 12 }, (_, index) => wine(`s${index}`, 'tinto', month(index, 12), index < 6 ? 60 : 90))))!; same('fiel a los suyos, y acertando más', [stay.kinds, stay.liked], ['Sigues con los tintos: 6 de tus 6 primeros vinos y 6 de los 6 últimos.', 'Aciertas más que al principio: te gustaron 0 de los 6 primeros y 6 de los 6 últimos.']);
  same('un solo tipo, una sola uva', tally214([wine('a', 'tinto', at(1), 80)]), '1 vino'); same('zonas y uvas', tally214([wine('a', 'tinto', at(1), 80), wine('bb', 'tinto', at(1), 80, { grape_varieties: ['Mencía'] })]), '2 vinos, de 2 zonas y 2 uvas'); }
// 7. What they have been finding out.
{ const told = (rows: Row[]) => firsts214(tried214(rows), rows).map(({ name, titles }) => `${name}: ${titles.join(' + ')}`);
  same('primeros, cuántos van y la nota más alta', told([...white, wine('gen', 'generoso', at(11), 97)]), ['Vino w0: Tu primer vino', 'Vino w9: Tu vino número 10', 'Vino w10: Tu primer blanco + El primero que te encantó', 'Vino gen: Tu primer generoso + Tu vino número 25 + Tu nota más alta: 97']);
  same('de los que llegaron juntos no se dice cuál fue el primero', told(Array.from({ length: 12 }, (_, index) => wine(`f${index}`, 'tinto', null, null, { created_at: at(5) }))), []); same('pero sí el único de su tipo', told([...Array.from({ length: 12 }, (_, index) => wine(`f${index}`, 'tinto', null, null, { created_at: at(5) })), wine('b', 'blanco', null, null, { created_at: at(5) })]), ['Vino b: Tu primer blanco']);
  same('dos con la misma nota: ninguna es la más alta', told([wine('a', 'tinto', at(1), 90), wine('b', 'tinto', at(2), 90), wine('c', 'tinto', at(3), 60)]).some(line => /más alta/.test(line)), false); }
// 8. The year, in December and January.
{ const rows = [...white, wine('viejo', 'tinto', at(3, 1, 20, 2025), 99, { region: 'Zona 3' })], ask = (now: Date) => year214(rows, 0, now), year = ask(new Date(2026, 11, 31))!;
  same('el año que acaba', [year.year, year.wines, year.loved, year.top?.score, year.kind, year.zones], [2026, 24, 14, 92, 'blancos', 1]); same('en enero, el que acabó', ask(new Date(2027, 0, 20))?.year, 2026); same('el resto del año, nada', [1, 5, 10].map(index => ask(new Date(2026, index, 15))), [null, null, null]); same('ni con cuatro vinos', year214(white.slice(0, 4), 0, new Date(2026, 11, 31)), null);
  same('lo que se envía no lleva más que los vinos', yearText214(year), `Mi 2026 en vinos: 24 valorados y 14 que me encantaron. Mi favorito: ${year.top!.name} (92). Lo que más he probado: blancos. Zonas nuevas: 1.`); }
// 9. The screen.
{ const read = (file: string) => readFileSync(new URL(`../src/${file}`, import.meta.url), 'utf8'), profile = read('pages/Profile.tsx'); same('en la web sigue el historial de antes', [profile.includes("{isNative ? 'Evolución' : 'Historial'}"), profile.includes('{isNative && <div className="mb-8"><TasteStory214')], [true, true]); }
// 10. «Buen precio»: which wines are worth asking about, with what the batch tells since 31-dec-2026.
{ const spread = { low: 30, places: 230 }, ask = (price: number, more: object = {}) => maybeGood209(price, 33, { ...spread, ...more }); same('Muga Crianza: a 28 € sí, y con la holgura; a 31 € ya no', [ask(28), ask(30.5), ask(31)], [true, true, false]); same('sin bastantes restaurantes, no se pregunta', [ask(24, { places: 5, low: null }), ask(24, { places: 6 }), ask(24, { places: 40, low: null })], [false, true, false]);
  same('sin esos datos, como hasta ahora', [maybeGood209(31, 33), maybeGood209(32, 33), maybeGood209(24, null)], [true, false, true]);
  const sent = { id: 7, name: 'Muga Crianza', winery: 'Muga', type: 'tinto', region: 'Rioja', country: 'ES', grapes: ['Tempranillo'], tastingAttributes: { power: 3.4, acidity: 3.2, sweetness: .6, tannin: 3.1, fruity: 2.9 }, typicalPrice: 33, lowPrice: 30, priceCount: 230 }, rows = (list: object[]) => parseBatch160({ results: [list] }, 1)![0];
  same('se leen del lote', rows([sent])[0].spread214, spread); same('un número que no lo es no cuenta', [rows([{ ...sent, priceCount: '230' }])[0].spread214, rows([{ ...sent, lowPrice: 'x' }])[0].spread214], [undefined, { low: null, places: 230 }]);
  const match = matchListing139({ name: 'Muga Crianza' }, rows([sent, { ...sent, id: 8, lowPrice: 31, priceCount: 9 }])); same('llegan a la línea de la carta, juntando el vino repetido', match?.kind === 'exact' ? match.estimate.spread214 : match, { low: 31, places: 239 }); }
{ const many = Array.from({ length: 200 }, (_, index) => wine(`m${index}`, index % 2 ? 'tinto' : 'blanco', new Date(Date.UTC(2025, 0, 1) + index * 3 * 86_400_000).toISOString(), 60 + index % 40)), now = onPhone(first, many), from = performance.now(); tasteWay214([first], many, now); const took = Math.round(performance.now() - from); sure(`con 200 vinos, ${took} ms`, took < 400);
  console.log(JSON.stringify({ result: 'PASS', checks: count, con200: `${took} ms` })); }
