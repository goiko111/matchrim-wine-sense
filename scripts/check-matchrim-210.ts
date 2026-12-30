import assert from 'node:assert/strict';
import { parseRestaurantRequest91 } from '../supabase/functions/_shared/matchrim-restaurant91';
import { layTable210, readTable210, served210, tableFit210, tableState210, type Table210, taste210 } from '../src/utils/listToTable210';
import { menuChips210, wineFacts210, type SummaryLine210 } from '../src/utils/menuSummary210';
import { activeRestaurantRows91, createRestaurantSession91, editRestaurantRow91, restaurantRowForRequest91 } from '../src/utils/restaurantSession91';
import { planRestaurantRanking91 } from '../src/utils/restaurantRanking91';

let done = 0; const check = (name: string, run: () => void) => { try { run(); done++; } catch (error) { console.error('MAL', name); throw error; } };
let last = 0; const id = () => `n${++last}`;
const line = (over: Partial<SummaryLine210> = {}): SummaryLine210 => ({ score: 60, type: 'Tinto', glass: false, good: false, ...over });
const labels = (lines: SummaryLine210[]) => menuChips210(lines).map(chip => `${chip.count} ${chip.label}`);

check('a short list has no summary', () => assert.deepEqual(labels([line({ score: 90 }), line({ type: 'Blanco' }), line(), line(), line()]), []));
check('what a list has, in order', () => assert.deepEqual(labels([line({ score: 90 }), line({ score: 80, type: 'Blanco', glass: true }), line({ score: 79, good: true }), line({ type: 'blanco' }), line({ score: null }), line(), line({ type: 'Espumoso', glass: true })]),
  ['2 muy de tu estilo', '1 a buen precio', '2 por copas', '4 tintos', '2 blancos', '1 espumoso']));
check('what all of them are is not said', () => assert.deepEqual(labels(Array.from({ length: 8 }, () => line({ glass: true, score: 85 }))), []));
check('a type that is not known has no figure', () => assert.deepEqual(labels([...Array.from({ length: 6 }, () => line()), line({ type: 'Sin tipo' })]), ['6 tintos']));
check('each figure carries what its filter takes', () => assert.deepEqual(menuChips210([...Array.from({ length: 6 }, () => line()), line({ type: 'Blanco', score: 88, glass: true, good: true })]).map(chip => [chip.key, chip.value]), [['style', '80'], ['good', 'good'], ['glass', 'copa'], ['type', 'tinto'], ['type', 'blanco']]));

const facts = (wine: Parameters<typeof wineFacts210>[0]) => wineFacts210(wine).map(({ label, value }) => `${label}: ${value}`);
check('the facts of a wine', () => assert.deepEqual(facts({ title: 'Viña Ardanza Reserva', name: 'Viña Ardanza Reserva', winery: 'La Rioja Alta', region: 'Rioja', country: 'España', grapes: ['Tempranillo', 'Garnacha'], vintage: 2017, type: 'Tinto' }), ['Bodega: La Rioja Alta', 'Tipo: Tinto', 'Zona: Rioja', 'Uvas: Tempranillo, Garnacha', 'Añada: 2017']));
check('the name of Winerim only when the list says another', () => assert.deepEqual(facts({ title: 'MUGA CRZA', name: 'Muga Crianza', winery: 'Muga', region: 'Rioja', country: 'ES' }), ['Vino: Muga Crianza', 'Bodega: Muga', 'Zona: Rioja']));
check('the country abroad, and only what is known', () => assert.deepEqual(facts({ title: 'Barolo', winery: 'BAROLO', region: 'Piamonte', country: 'it', grapes: [{ name: 'Nebbiolo' }] }), ['Zona: Piamonte, Italia', 'Uva: Nebbiolo']));
check('a country with no region, once', () => assert.deepEqual([facts({ title: 'X', region: null, country: 'fr' }), facts({ title: 'X', region: 'Portugal', country: 'pt' })], [['Zona: Francia'], ['Zona: Portugal']]));
check('nothing known, nothing said', () => assert.deepEqual(facts({ title: 'X' }), []));
check('a long blend is cut', () => assert.deepEqual(facts({ title: 'X', grapes: ['A', 'B', 'C', 'D', 'E'] }), ['Uvas: A, B, C, D y otras']));

const table = (over: Partial<Table210> = {}): Table210 => ({ ownerId: 'yo', restaurant: '', dish: '', lines: [{ name: 'Muga Blanco', bottle: 26, currency: 'EUR', source: 'Muga Blanco 26,00 €' }, { name: 'Protos Roble', glass: 4.5, bottle: 19, currency: 'EUR', source: 'Protos Roble 4,50 19,00' },
  { name: 'Pago de Carraovejas', producer: 'Pago de Carraovejas', vintage: '2021', price: 55, currency: 'EUR' }, { name: 'Manzanilla', glass: 3, currency: 'EUR' }, { name: 'Godello de la casa' }], ...over });
const wines = (state = layTable210(createRestaurantSession91(), table(), id)) => activeRestaurantRows91(state).filter(row => row.kind === 'wine');
const ask = (rows: ReturnType<typeof wines>) => parseRestaurantRequest91({ operation: 'rank', foods: [{ id: 'f', kind: 'food', name: 'Merluza', sourceText: 'Merluza', manual: true }], wines: rows.map(restaurantRowForRequest91) }) as { wines: Array<{ price?: number; service?: string }> };
check('it travels and comes back', () => assert.deepEqual(readTable210(JSON.parse(JSON.stringify(tableState210(table()))), 'yo')?.lines.map(item => item.name), table().lines.map(item => item.name)));
check('a list of another account is not read', () => assert.equal(readTable210(tableState210(table()), 'otra'), null));
const taste = { scale: 'winerim-0-5' as const, power: 3, acidity: 2, sweetness: 0, tannin: 3, fruity: 4 };
check('how it tastes goes with it, whole or not at all', () => { const back = readTable210(tableState210(table({ lines: [{ name: 'A', taste }, { name: 'B', taste: { ...taste, power: 9 } }, { name: 'C', taste: { ...taste, scale: undefined } as never }] })), 'yo')!; assert.deepEqual(back.lines.map(item => item.taste), [taste, undefined, undefined]); assert.deepEqual(wines(layTable210(createRestaurantSession91(), back, id)).map(row => row.taste210), [taste, undefined, undefined]); });
check('it is not sent', () => assert.ok(!JSON.stringify(wines(layTable210(createRestaurantSession91(), table({ lines: [{ name: 'A', taste }] }), id)).map(restaurantRowForRequest91)).includes('210')));
const two = table({ lines: [{ name: 'A', bottle: 20, currency: 'EUR', taste }, { name: 'B', bottle: 30, currency: 'EUR' }] }), again = table({ lines: [...two.lines, { name: 'C' }] });
const corrected = (() => { const laid = layTable210(createRestaurantSession91(), two, id); return { ...laid, rows: laid.rows.map(row => row.name === 'A' ? { ...row, price: 18, priceByUser: true, correction: { name: 'A', price: 18, priceByUser: true } } : row) }; })();
check('what was corrected there stays when the list comes again', () => { const row = wines(layTable210(corrected, again, id)).find(item => item.name === 'A')!; assert.deepEqual([row.price, row.priceByUser, row.id], [18, true, corrected.rows[0].id]); });
check('what was taken off there stays off, and can come back', () => { const gone = { ...corrected, rows: corrected.rows.filter(row => row.name !== 'B'), removed198: corrected.rows.filter(row => row.name === 'B') }, next = layTable210(gone, again, id);
  assert.deepEqual(wines(next).map(row => row.name), ['A', 'C']); assert.deepEqual(next.removed198?.map(row => row.name), ['B']); });
check('two lines alike keep one correction each', () => { const twice = table({ lines: [{ name: 'A' }, { name: 'A' }] }), laid = layTable210(createRestaurantSession91(), twice, id), first = { ...laid, rows: laid.rows.map((row, index) => index ? row : { ...row, correction: { description: 'x' }, description: 'x' }) };
  assert.deepEqual(wines(layTable210(first, table({ lines: [...twice.lines, { name: 'Z' }] }), id)).map(row => row.description), ['x', undefined, undefined]); });
check('a figure found later reaches the list that was already there, and the pairings stay', () => { const early = layTable210(createRestaurantSession91(), table({ lines: [{ name: 'A' }] }), id), late = layTable210({ ...early, pairs: [{} as never] }, table({ lines: [{ name: 'A', taste, known: 'A de Winerim' }] }), id);
  assert.deepEqual([wines(late)[0].taste210, wines(late)[0].known210, late.pairs.length, late.revision], [taste, 'A de Winerim', 1, early.revision]); });
check('a price corrected keeps the figure; another wine does not', () => { const row = wines(layTable210(createRestaurantSession91(), two, id))[0]; assert.deepEqual([taste210({ ...row, price: 9 }), taste210({ ...row, name: 'Otro' }), taste210({ ...row, vintage: '2019' })], [taste, undefined, undefined]); });
check('rubbish is not read', () => { for (const state of [null, {}, { table210: 1 }, { table210: { ownerId: 'yo' } }, { table210: { ownerId: 'yo', lines: [null, { name: 7 }] } }]) assert.equal(readTable210(state, 'yo'), null); });
check('all the wines, with their prices', () => assert.deepEqual(wines().map(row => [row.name, row.price, row.service, row.glass210]), [['Muga Blanco', 26, 'bottle', undefined], ['Protos Roble', 19, 'bottle', 4.5], ['Pago de Carraovejas', 55, 'unknown', undefined], ['Manzanilla', 3, 'glass', undefined], ['Godello de la casa', undefined, undefined, undefined]]));
check('the server accepts them with their prices', () => assert.deepEqual(ask(wines()).wines.map(row => row.price), [26, 19, 55, 3, undefined]));
check('to the server they are lines of the list, and not written by hand', () => { const sent = wines().map(restaurantRowForRequest91); assert.ok(sent.every(row => !row.manual && !row.reviewed && !row.priceByUser)); });
check('one corrected by the person says so', () => { const state = layTable210(createRestaurantSession91(), table(), id), row = wines(state)[0], edited = wines(editRestaurantRow91(state, row.id, { name: 'Muga Blanco Selección' })).find(item => item.id === row.id)!; assert.equal(restaurantRowForRequest91(edited).reviewed, true); assert.doesNotThrow(() => ask([edited])); });
check('by the glass, the price of the glass', () => { const rows = wines().map(row => served210(row, 'glass'));
  assert.deepEqual(rows.map(row => [row.price, row.service]), [[26, 'bottle'], [4.5, 'glass'], [55, 'unknown'], [3, 'glass'], [undefined, undefined]]); assert.equal(ask(rows).wines[1].price, 4.5); });
check('a price typed by hand is not changed', () => { const state = layTable210(createRestaurantSession91(), table(), id), row = wines(state)[1], edited = wines(editRestaurantRow91(state, row.id, { price: 21, currency: 'EUR', service: 'bottle' })).find(item => item.id === row.id)!;
  assert.equal(served210(edited, 'glass').price, 21); assert.doesNotThrow(() => ask([edited])); });
check('a line the server would not take loses its price, not the question', () => { const rows = wines(layTable210(createRestaurantSession91(), table({ lines: [{ name: 'Verdejo', price: 14, currency: 'EUR', source: 'Verdejo copa 3 botella 14' }, { name: 'Cava', price: 20, currency: 'JPY' }] }), id)); assert.doesNotThrow(() => ask(rows)); assert.equal(rows.length, 2); });
check('eighty wines are one question', () => { const rows = wines(layTable210(createRestaurantSession91(), table({ lines: Array.from({ length: 80 }, (_, index) => ({ name: `Vino ${index}`, bottle: 20 + index, currency: 'EUR' })) }), id));
  assert.equal(planRestaurantRanking91([{ id: 'f', kind: 'food', name: 'Merluza', sourceText: 'Merluza', manual: true }], rows.map(restaurantRowForRequest91), {}).length, 1); });

const empty = createRestaurantSession91(), laid = layTable210(empty, table(), id), food = { id: 'manual-1', kind: 'food' as const, name: 'Cordero', sourceText: 'Cordero', pageIds: [], reviewed: false, manual: true };
check('an empty table takes it', () => assert.equal(tableFit210(empty, table()), 'ready'));
check('coming back does not lay it twice, nor undo what was taken off', () => { const less = { ...laid, rows: laid.rows.slice(1) }; assert.equal(tableFit210(less, table()), 'kept'); assert.equal(layTable210(less, table(), id), less); });
check('the same list corrected takes the place of the first, with the dishes', () => { const again = table({ lines: table().lines.map((item, index) => index ? item : { ...item, name: 'Muga Blanco Fermentado' }) }), with1 = { ...laid, rows: [food, ...laid.rows] }; assert.equal(tableFit210(with1, again), 'ready');
  const next = layTable210(with1, again, id); assert.deepEqual(activeRestaurantRows91(next).map(row => row.name).sort(), ['Cordero', ...again.lines.map(item => item.name)].sort()); });
check('another list is asked about', () => assert.equal(tableFit210(laid, table({ lines: [{ name: 'Otro' }, { name: 'Y otro' }] })), 'other'));
check('another restaurant is asked about', () => assert.equal(tableFit210({ ...laid, restaurant: 'Uno' }, table({ restaurant: 'Dos', lines: [...table().lines, { name: 'Nuevo' }] })), 'other'));
check('dishes on their own are asked about', () => assert.equal(tableFit210({ ...empty, rows: [food] }, table()), 'dishes'));
check('wines photographed there are asked about', () => assert.equal(tableFit210({ ...empty, documents: [{ id: 'd', kind: 'wine', name: 'a.jpg', digest: 'x', pageCount: 1 }] as never }, table()), 'other'));
check('the dish one came with is on the table once', () => { const one = layTable210(empty, table({ dish: 'Cordero' }), id), two = layTable210(one, table({ dish: 'cordero ' }), id); assert.deepEqual([one, two].map(state => state.rows.filter(row => row.kind === 'food').length), [1, 1]); });
check('a new dish clears the pairings', () => { const next = layTable210({ ...laid, pairs: [{} as never] }, table({ dish: 'Cordero' }), id); assert.equal(next.pairs.length, 0); assert.equal(next.rows.length, laid.rows.length + 1); });
console.log(`matchrim-210: ${done} comprobaciones`);
