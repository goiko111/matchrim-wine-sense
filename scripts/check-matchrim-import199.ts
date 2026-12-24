// 199: the wines of another app, read from its file.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { winesCsv191 } from '../src/utils/exportWines191';
import { import199, setImport199 } from '../src/utils/importState199';
import { findMine199, mineLine199, type Found199 } from '../src/utils/mineSearch199';
import { mergePatch191 } from '../src/utils/twinWines191';
import { columns199, decode199, drafts199, fresh199, merge199, readFiles199, row199, scale199, table199, winesIn199 } from '../src/utils/importWines199';

let done = 0; const ok = (label: string, pass: unknown) => { assert.ok(pass, label); done += 1; }; const same = (label: string, one: unknown, other: unknown) => { assert.deepEqual(one, other, label); done += 1; };
const NOW = 2026, read = (file: string, text: string) => { const table = table199(file, text)!; return drafts199(table, columns199(table), NOW); }, file = (name: string, body: string | Uint8Array) => { const bytes = typeof body === 'string' ? new TextEncoder().encode(body) : body; return { name, size: bytes.length, arrayBuffer: async () => bytes.slice().buffer as ArrayBuffer }; };

// Vivino: what was rated, what is at home and what is wished, each in its file.
const rated = `Winery,Wine name,Vintage,Region,Country,Regional wine style,Average rating,Scan date,Scan/Review Location,Your rating,Your review,Personal Note,Wine type,Drinking Window,Link to wine,Label image
CVNE (Cune),Imperial Reserva,2018,Rioja,Spain,Spanish Rioja Red,4.1,2023-05-14 20:11:32,"Madrid, Spain",4.5,"Fruta negra, vainilla.
Muy largo.",,Red Wine,,https://www.vivino.com/x,https://images.vivino.com/x.jpg
Bodegas Gutiérrez de la Vega,Casta Diva,,Alicante,Spain,,4.0,2021-12-31 23:59:00,,3.0,,"Con ""postre""",Dessert wine,,,
Domaine Vacheron,Sancerre,U.V.,Sancerre,France,,3.9,2020-02-01 10:00:00,,,,,White wine,,,
Bodega X,Peñón,2019,Jumilla,Spain,,3.2,2022-02-01 10:00:00,,2.5,,,Red Wine,,,`;
{ const table = table199('full_wine_list.csv', rated)!, columns = columns199(table), list = drafts199(table, columns, NOW);
  same('vivino: the rating of the others is not mine', [table.headers[columns.rating![0]], columns.note!.map(index => table.headers[index]), scale199(table, columns)], ['Your rating', ['Your review', 'Personal Note'], 5]);
  same('vivino: a rated wine', list[0], { name: 'Imperial Reserva', producer: 'CVNE (Cune)', vintage: 2018, rating: 'love', note: 'Fruta negra, vainilla.\nMuy largo.', quantity: null, region: 'Rioja', country: 'ES', grapes: [], type: 'tinto', date: '2023-05-14T00:00:00.000Z', place: null, price: null, where: 'tasted', favorite: false });
  same('vivino: quotes, kinds and no vintage', [list[1].note, list[1].type, list[1].vintage, list[1].rating, list[2].vintage, list[2].country, list[2].where, list[2].date, list[3].rating], ['Con "postre"', 'dulce', null, 'ok', null, 'FR', null, null, 'not_for_me']); }
const home = 'Winery,Wine name,Vintage,Region,Country,Wine type,Link to wine,User cellar count\nCVNE,Imperial Reserva,2018,Rioja,Spain,Red Wine,,6\nVega Sicilia,Único,2010,Ribera del Duero,Spain,Red Wine,,1\n', wished = 'Winery,Wine name,Vintage,Region,Country,Wine type,Link to wine,Your rating,Wishlisted date\nKrug,Grande Cuvée,,Champagne,France,Sparkling,,,2024-01-05\n';
{ const all = merge199([read('full_wine_list.csv', rated), read('cellar.csv', home), read('wishlisted.csv', wished)]);
  same('vivino: the three together', all.map(wine => [wine.name, wine.where, wine.quantity, wine.rating]), [['Imperial Reserva', 'collection', 6, 'love'], ['Casta Diva', 'tasted', null, 'ok'], ['Sancerre', null, null, null], ['Peñón', 'tasted', null, 'not_for_me'], ['Único', 'collection', 1, null], ['Grande Cuvée', 'wishlist', null, null]]); }

// The download itself, as it comes: a .zip with folders and things that are not wines.
{ const at = mkdtempSync(join(tmpdir(), 'zip199-')); writeFileSync(join(at, 'full_wine_list.csv'), rated); writeFileSync(join(at, 'cellar.csv'), home); writeFileSync(join(at, 'user_prices.csv'), 'Currency,Amount\nEUR,3\n'); writeFileSync(join(at, 'foto.jpg'), 'x'.repeat(500));
  execFileSync('zip', ['-q', '-r', 'vivino.zip', '.'], { cwd: at }); execFileSync('zip', ['-q', '-0', 'plano.zip', 'cellar.csv'], { cwd: at });
  const result = await readFiles199([file('vivino.zip', new Uint8Array(readFileSync(join(at, 'vivino.zip'))))]); assert.ok(result.ok); same('zip: the lists of wines and nothing else', winesIn199(result.tables).map(table => table.file).sort(), ['cellar.csv', 'full_wine_list.csv']);
  const flat = await readFiles199([file('plano.zip', new Uint8Array(readFileSync(join(at, 'plano.zip'))))]); ok('zip: without compression too', flat.ok && flat.tables[0].rows.length === 2);
  same('zip: a broken one is said', await readFiles199([file('roto.zip', new Uint8Array([0x50, 0x4b, 3, 4, 9, 9, 9]))]), { ok: false, why: 'zip' }); }
same('excel is said', [await readFiles199([file('vinos.xlsx', 'PK..')]), await readFiles199([file('vinos.xls', new Uint8Array([0xd0, 0xcf, 0x11, 0xe0]))]), await readFiles199([file('a.csv', '')]), await readFiles199([{ name: 'a.csv', size: 30_000_000, arrayBuffer: async () => new ArrayBuffer(0) }])], [{ ok: false, why: 'excel' }, { ok: false, why: 'excel' }, { ok: false, why: 'empty' }, { ok: false, why: 'big' }]);

// CellarTracker: old Western letters, American days, points out of a hundred, bottle by bottle.
{ const latin = (text: string) => Uint8Array.from(text, char => char.charCodeAt(0) & 0xff), text = decode199(latin('"iWine","Type","Color","Quantity","Price","Currency","Vintage","Wine","Locale","Producer","Varietal","Country","Region","Appellation","MY"\r\n"1","Red","Red","3","45","USD","2016","Château Figeac","France, Bordeaux","Château Figeac","Red Bordeaux Blend","France","Bordeaux","Saint-Émilion Grand Cru","94"\r\n"2","White - Sparkling","White","1","","USD","1001","Krug Champagne Brut","x","Krug","Champagne Blend","France","Champagne","Unknown",""\r\n'));
  const list = read('ct.csv', text); same('cellartracker: my points', list[0].rating, 'love'); same('cellartracker', [list[0].name, list[0].region, list[0].country, list[0].quantity, list[0].price, list[0].where, list[0].grapes], ['Château Figeac', 'Saint-Émilion Grand Cru', 'FR', 3, null, 'collection', ['Red Bordeaux']]); same('cellartracker: no vintage, no zone, sparkling', [list[1].vintage, list[1].region, list[1].type], [null, null, 'espumoso']);
  const drunk = read('consumed.csv', 'iWine,Consumed,Vintage,Wine,Producer,Country,MyScore,ConsumptionNote\n1,3/25/2024,2015,Barolo,Vietti,Italy,,Great\n2,4/2/2024,2012,Barolo,Vietti,Italy,,\n'); same('cellartracker: what was drunk, month first', drunk.map(wine => [wine.where, wine.date, wine.note]), [['tasted', '2024-03-25T00:00:00.000Z', 'Great'], ['tasted', '2024-04-02T00:00:00.000Z', null]]);
  const bottles = merge199([read('bottles.csv', 'iWine,Barcode,Vintage,Wine,Producer\n1,a,2015,Barolo,Vietti\n1,b,2015,Barolo,Vietti\n2,c,2016,Barolo,Vietti\n')]); same('cellartracker: one line per bottle', bottles.map(wine => [wine.vintage, wine.quantity]), [[2015, 2], [2016, 1]]); }

// This app's own file goes out and comes back the same.
{ const mine = [{ name: 'Pago de los Capellanes; Crianza', producer: 'Pago', vintage: 2020, region: 'Ribera del Duero', country: 'ES', grape_varieties: ['Tempranillo'], status: 'collection', quantity: 2, rating: 'love', personal_note: '=nota "rara"\ncon dos líneas', consumption_place: 'Casa', consumption_date: '2025-03-01T00:00:00.000Z', price: 24.5, is_favorite: true },
    { name: 'Otro', producer: null, vintage: null, region: null, country: null, grape_varieties: null, status: 'wishlist', quantity: null, rating: null, personal_note: null, consumption_place: null, consumption_date: null, price: null, is_favorite: false }];
  const [one, two] = read('mis-vinos.csv', winesCsv191(mine)); same('own file', one, { name: 'Pago de los Capellanes; Crianza', producer: 'Pago', vintage: 2020, rating: 'love', note: '=nota "rara"\ncon dos líneas', quantity: 2, region: 'Ribera del Duero', country: 'ES', grapes: ['Tempranillo'], type: null, date: '2025-03-01T00:00:00.000Z', place: 'Casa', price: 24.5, where: 'collection', favorite: true }); same('own file: to try', [two.where, two.quantity, two.rating], ['wishlist', null, null]); }

// Spreadsheets of any kind.
{ const sheet = read('hoja.csv', '\uFEFFsep=;\r\nVino;Bodega;Añada;Nota;Comentario;País\r\nAlfa;Uno;2019;8,5;Rico;España\r\nBeta;Dos;2031;6;;Marte\r\nGamma;Tres;2020;3;;\r\n;;;;;\r\n'); same('hoja: «Nota» with numbers is a score out of ten', sheet.map(wine => [wine.name, wine.vintage, wine.rating, wine.note, wine.country]), [['Alfa', 2019, 'love', 'Rico', 'ES'], ['Beta', null, 'ok', null, 'Marte'], ['Gamma', 2020, 'not_for_me', null, null]]);
  same('hoja: «Nota» with words is a comment', read('h.csv', 'Nombre\tNota\nAlfa\tMuy rico\nBeta\t9\n').map(wine => [wine.rating, wine.note, wine.where]), [[null, 'Muy rico', 'tasted'], [null, '9', 'tasted']]);
  same('hoja: only names', read('h.csv', 'Vino\nAlfa\nBeta\n').map(wine => [wine.name, wine.where]), [['Alfa', null], ['Beta', null]]); same('hoja: a hundred and twenty', [scale199(table199('a', 'Vino,Puntos\nA,17\nB,12')!, { rating: [1] }), scale199(table199('a', 'Vino,Puntos\nA,91\nB,85')!, { rating: [1] })], [20, 100]);
  same('hoja: day first', read('h.csv', 'Vino;Fecha;Valoración\nA;05/03/2024;Me encantó\nB;31/02/2024;no me gustó\n').map(wine => [wine.date, wine.rating]), [['2024-03-05T00:00:00.000Z', 'love'], [null, 'not_for_me']]);
  const wide = new Uint8Array(2 + 'Vino\tAñada\nPeñín\t2019'.length * 2); wide.set([0xff, 0xfe]); [...'Vino\tAñada\nPeñín\t2019'].forEach((char, index) => { wide[2 + index * 2] = char.charCodeAt(0) & 255; wide[3 + index * 2] = char.charCodeAt(0) >> 8; }); same('hoja: as Excel writes it', read('x.txt', decode199(wide)).map(wine => [wine.name, wine.vintage]), [['Peñín', 2019]]);
  const table = table199('raro.csv', 'Etiqueta principal,Casa\nAlfa,Uno\n')!; same('hoja: with no column known, the person says which', [columns199(table).name, drafts199(table, { name: [0], producer: [1] }, NOW).map(wine => [wine.name, wine.producer])], [undefined, [['Alfa', 'Uno']]]); }

// What the person already has stays as it is.
{ const list = read('v.csv', 'Winery,Wine name,Vintage\nCVNE (Compañía Vinícola del Norte de España),Imperial Reserva,2018\nCVNE,Imperial Reserva,2019\nOtra Casa,Imperial Reserva,2018\n,Alfa,\n'), mine = [{ name: 'Imperial reserva', producer: 'CVNE', vintage: 2018 }, { name: 'Alfa', producer: 'Uno', vintage: null }];
  const { fresh, had } = fresh199(list, mine); same('had', [fresh.map(wine => `${wine.producer} ${wine.vintage}`), had], [['CVNE 2019', 'Otra Casa 2018'], 2]);
  const row = row199(read('full_wine_list.csv', rated)[0], 'u', 'tasted', '2026-12-23T12:00:00.000Z', 'vez-1'); same('row: it teaches nothing by itself and keeps its day', [row.use_for_profile_training, row.sensory_attributes, row.created_at, row.place_details, row.quantity], [false, null, '2023-05-14T00:00:00.000Z', { source: 'file_import199', import199: 'vez-1', wine_type: 'tinto' }, null]); }

// What the independent reader found (23-dec): tastings are not bottles at home, titles, totals, short years.
{ const notes = read('notes.csv', 'iNote,iWine,Vintage,Wine,Producer,TastingDate,Rating,TastingNotes\n1,1,2015,Barolo,Vietti,3/25/2024,92,Great\n2,1,2015,Barolo,Vietti,4/28/2023,90,\n3,2,2012,Rioja,CVNE,1/2/2024,,\n'); same('cellartracker: tastings are not bottles at home', merge199([notes]).map(wine => [wine.name, wine.where, wine.quantity, wine.rating]), [['Barolo', 'tasted', null, 'love'], ['Rioja', 'tasted', null, null]]);
  const past = read('consumed.csv', 'iWine,Consumed,Quantity,Vintage,Wine,Producer\n1,3/25/2024,1,2015,Barolo,Vietti\n2,,2,2016,Barolo,Vietti\n'); same('what was drunk is not at home, whatever it counts; what has no day still is', past.map(wine => [wine.where, wine.quantity]), [['tasted', null], ['collection', 2]]);
  for (const [label, text] of [['alone', 'Mi bodega\nVino;Bodega;Añada\nAlfa;Uno;2019\nBeta;Dos;2020\n'], ['with its empty cells', 'Mi bodega;;\n;;\nVino;Bodega;Añada\nAlfa;Uno;2019\nBeta;Dos;2020\n']] as const) same(`hoja: a title above, ${label}`, read('n.csv', text).map(wine => [wine.name, wine.producer, wine.vintage]), [['Alfa', 'Uno', 2019], ['Beta', 'Dos', 2020]]);
  same('hoja: a title above and columns nobody knows', table199('n.csv', 'Mi bodega;;\nCosa;Casa;Cuando\nAlfa;Uno;x\n')!.headers, ['Cosa', 'Casa', 'Cuando']);
  same('hoja: the total is not a wine', read('n.csv', 'Vino;Bodega;Botellas;Precio\nAlfa;Uno;2;10\nTotal Tinto;Dos;1;8\nTOTAL;;5;18\n;Total;5;50\nTotal botellas;;5;\n').map(wine => wine.name), ['Alfa', 'Total Tinto']);
  same('days written in other ways', ['3/5/21', '03-may-21', '3 de mayo de 2021', 'May 3, 2021', '2021/05/03', '3.5.2021', '14/7/98', '3/5/2'].map(day => read('n.csv', `Vino;Fecha;Valoración\nA;${day};Me encantó\n`)[0].date?.slice(0, 10) ?? null), ['2021-05-03', '2021-05-03', '2021-05-03', '2021-05-03', '2021-05-03', '2021-05-03', '1998-07-14', null]);
  same('scores written in other ways', read('n.csv', 'Vino;Puntos\nA;92-94\nB;88+\nC;79\n').map(wine => wine.rating), ['love', 'ok', 'not_for_me']); same('years written in other ways', read('n.csv', 'Vino;Añada\nA;2018.0\nB;Cosecha 2017\nC;NV\nD;20181\n').map(wine => wine.vintage), [2018, 2017, null, null]);
  const many = Array.from({ length: 5000 }, (_, index) => `Vino ${index};Casa ${index % 700};${1990 + index % 30}`), at = Date.now(), all = merge199([read('n.csv', `Vino;Bodega;Añada\n${many.join('\n')}`)]); fresh199(all, all); ok('five thousand lines at once', all.length === 5000 && Date.now() - at < 2500); }

// One of the person's own, by its name.
{ const wine = (id: string, name: string, change: Partial<Found199> = {}): Found199 => ({ id, name, producer: null, vintage: null, region: null, grape_varieties: null, rating: null, status: 'tasted', quantity: null, ...change });
  const all = [wine('a', 'Viña Tondonia Reserva', { producer: 'López de Heredia', vintage: 2011, region: 'Rioja', rating: 'love' }), wine('b', 'Muga Reserva', { producer: 'Bodegas Muga', vintage: 2018, status: 'collection', quantity: 2, kind: 'tinto', region: 'Rioja' }), wine('c', 'Torre Muga', { producer: 'Bodegas Muga', vintage: 2016, rating: 'not_for_me' }), wine('d', 'Prado Enea', { producer: 'Muga', status: 'wishlist' }), wine('e', 'Muga Rosado', { producer: 'Bodegas Muga', status: 'collection', quantity: 0 })];
  same('by name, winery and year; the ones that begin like it first', [findMine199(all, 'muga').map(item => item.id), findMine199(all, 'muga 2018').map(item => item.id), findMine199(all, 'vina tondonia').map(item => item.id), findMine199(all, 'rioja tinto').map(item => item.id), findMine199(all, 'mug res').map(item => item.id)], [['b', 'e', 'c', 'd'], ['b'], ['a'], ['b'], ['b']]);
  same('nothing for a letter, for a word of every sentence or for one it does not have', [findMine199(all, 'm'), findMine199(all, 'vinos de la'), findMine199(all, 'garnacha')], [[], [], []]);
  same('what the person has to do with it', all.map(mineLine199), ['Te encantó', '2 botellas en casa', 'No te gustó', 'Por probar', 'Sin botellas en casa']); }

// Two entries of the same wine, one of them from a file: whatever is joined is the person's, and the file cannot take it away.
// (200: the rating that came with it still waits for the person to say that it counts.)
{ const waits = { matchrim_training_on_request200: true }, mark = { source: 'file_import199', import199: 'X' }, wine = { id: 'a', name: 'PSI', producer: 'Dominio de Pingus', vintage: 2023, rating: 'love' as const, status: 'tasted' as const, quantity: null }, details = (row: object) => (row as { place_details?: unknown }).place_details;
  same('their own does not take the mark', details(mergePatch191({ ...wine, place_details: null }, { ...wine, id: 'b', place_details: mark })), undefined);
  same('nor when it knows its page', details(mergePatch191({ ...wine, place_details: { source: 'winerim_store', store_id: '9' } }, { ...wine, id: 'b', place_details: { ...mark, wine_type: 'tinto' } })), { source: 'winerim_store', store_id: '9', wine_type: 'tinto' });
  same('the one of the file, joined with theirs, loses it', details(mergePatch191({ ...wine, place_details: mark }, { ...wine, rating: 'ok', id: 'b', place_details: { source: 'winerim_store', store_id: '9' } })), { source: 'winerim_store', store_id: '9', ...waits });
  same('also when the other says nothing', details(mergePatch191({ ...wine, place_details: mark }, { ...wine, rating: null, id: 'b', place_details: null })), { source: 'file_import199', ...waits });
  same('and if they had given it the same rating here, it is theirs and has a day', Object.entries(details(mergePatch191({ ...wine, place_details: mark }, { ...wine, id: 'b', place_details: { source: 'winerim_store', store_id: '9' } })) as object).map(([key, value]) => key === 'matchrim_rating_at' ? key : `${key}: ${value}`).sort(), ['matchrim_rating_at', 'source: winerim_store', 'store_id: 9']);
  same('two of the same file keep it', details(mergePatch191({ ...wine, place_details: mark }, { ...wine, id: 'b', place_details: mark })), undefined); }
// One account still saving does not touch the panel of whoever signs in next.
setImport199('A', { open: true, step: { at: 'saving', done: 0, total: 9 } }); setImport199('B', { open: true, step: { at: 'seen' } }); setImport199('A', { step: { at: 'cut', left: -1 } }); same('each account its own', [import199('A').step.at, import199('B').step.at, import199('B').open, import199('C').open], ['cut', 'seen', true, false]);
console.log(`import199: ${done} comprobaciones correctas`);
