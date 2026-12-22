// 191: a real list («Asia vinos», read on the owner's iPhone on 22-dec-2026) had 18 of 24 wines «no lo hemos encontrado».
// Offline: the store's answers are the ones it gave that day. Run: npx tsx scripts/check-matchrim-carta191.ts
import assert from 'node:assert/strict';
const store = new Map<string, string>();
(globalThis as Record<string, unknown>).localStorage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => { store.set(k, v); }, removeItem: (k: string) => { store.delete(k); } };
const wine = (id: number, name: string, winery: string, type: string, grapes: string[] = []) => ({ id, name, winery, slugname: `${name}_2020`, vintage: 2020, type, region: 'X', country: 'ES', grapes,
  tastingAttributes: { power: 3, acidity: 4, sweetness: 1, tannin: type === 'tinto' ? 3 : 0, fruity: 3 }, typicalPrice: 30 });
const muga = [wine(1, 'Prado Enea Gran Reserva', 'Muga', 'tinto', ['Tempranillo']), wine(2, 'Muga Selección Especial Reserva', 'Muga', 'tinto', ['Tempranillo']), wine(3, 'Muga Reserva', 'Muga', 'tinto', ['Tempranillo'])];
const known: Record<string, unknown[]> = {
  'santiago ruiz': [wine(10, 'Santiago Ruiz Blanco', 'Santiago Ruiz', 'blanco', ['Albariño']), wine(11, 'Santiago Ruiz Loureiro', 'Santiago Ruiz', 'blanco', ['Loureiro']), wine(12, 'Rosa Ruiz', 'Santiago Ruiz', 'blanco', ['Albariño'])],
  'muga reserva': muga, 'reserva muga': muga, 'kistler les noisetiers': [wine(20, 'Kistler Les Noisetiers', 'Kistler', 'blanco', ['Chardonnay'])],
  'marques de casa concha chardonnay': [wine(30, 'Marqués de Casa Concha Chardonnay', 'Marques de Casa Concha', 'blanco', ['Chardonnay'])],
  'extra dry prosecco': [wine(40, 'Prosecco Extra Dry', "Ca' del Doge", 'espumoso', ['Glera'])], zorzettig: [wine(50, 'Zorzettig Ribolla Gialla', 'Zorzettig Vini', 'blanco', ['Ribolla Gialla']), wine(52, 'MYÒ Malvasia', 'Zorzettig Vini', 'blanco'), wine(51, 'Zorzettig Sauvignon', 'Zorzettig Vini', 'blanco', ['Sauvignon Blanc'])],
  'whispering angel': [wine(60, 'Whispering Angel Rosé', "Château d'Esclans", 'rosado'), wine(61, 'Whispering Angel Rosé Case of 6', "Château d'Esclans", 'rosado')],
  'roda i': [wine(70, 'Roda I', 'Bodegas Roda', 'tinto')] };
const fold = (value: string) => value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
let calls = 0;
(globalThis as Record<string, unknown>).fetch = async (_url: string, init?: { body?: string }) => { calls += 1; const texts = init?.body ? (JSON.parse(init.body) as { texts: Array<string | { text: string }> }).texts : [];
  return { ok: true, status: 200, json: async () => ({ results: texts.map(item => ({ wines: known[fold(typeof item === 'string' ? item : item.text)] ?? [] })) }) }; };
const { estimateListing139 } = await import('../src/utils/storeListing139');
const { commaReadings191, onlyGrapes191 } = await import('../src/utils/listGrapes191');
const { menuVerdict139 } = await import('../src/utils/menuEstimates139');
const { keepWines191, quickMenuLines145 } = await import('../src/utils/quickMenu145');
const { plainPrice191, withoutCurrency191, kindOfWine191, choiceAmong191 } = await import('../src/utils/menuWords191');
const names = async (name: string, type?: string) => { const match = await estimateListing139({ name, type }); return !match ? [] : (match.kind === 'exact' ? [match.estimate] : match.options).map(item => item.row.name); };

// 1 · la uva, el vino y la bodega se separan
assert.equal(onlyGrapes191('Tempranillo-Garnacha Tinta'), true); assert.equal(onlyGrapes191('Santiago Ruiz'), false); assert.equal(onlyGrapes191('Chardonnay Reserva'), false);
assert.deepEqual(await names('Tempranillo-Garnacha Tinta, Reserva, Muga', 'tinto'), ['Muga Reserva']);
assert.deepEqual(await names('Chardonnay, Les Noisetiers, Kistler', 'blanco'), ['Kistler Les Noisetiers']);
assert.deepEqual(await names('Chardonnay, Marques De Casa, Concha Y Toro', 'blanco'), ['Marqués de Casa Concha Chardonnay']);
assert.deepEqual(await names('Albariño, Santiago Ruiz', 'blanco'), ['Santiago Ruiz Blanco', 'Rosa Ruiz'], 'el Loureiro de la casa no es el Albariño');
// 2 · la uva impresa manda, y otra bodega no vale
const profile = { potencia: 3, acidez: 3, frutalidad: 3, tanico: 3, dulzor: 1, cuerpo: 3 } as never;
const pinot = await estimateListing139({ name: 'Pinot Grigio, Zorzettig', type: 'blanco' });
assert.equal(menuVerdict139(null, pinot, profile, null, true, { name: 'Pinot Grigio, Zorzettig' }).kind, 'none');
assert.deepEqual(await names('Villa Cornaro, Prosecco, Extra Dry', 'espumoso'), [], 'el Prosecco de otra casa no es el Villa Cornaro');
assert.deepEqual(await names('Whispering Angel', 'rosado'), ['Whispering Angel Rosé'], 'una caja no es otro vino');
// 3 · una línea sin comas se busca como siempre, sin preguntas de más
calls = 0; await names('Un vino que no existe', 'tinto'); assert.equal(calls, 1); assert.deepEqual(commaReadings191('Roda I').readings, []);
// 4 · la vista rápida
const line = (text: string, price: number | null = null) => ({ text, price, y: 0 });
const page = ['guilty', 'You are the', 'Wine that I want', 'N.V. Villa Cornaro, Prosecco, Extra Dry, Italy', 'Sauvignon Blanc, Sileni, Marlborough, New Zealand', 'Malbec, La Mascota, Mendoza, Argentina', 'Chianti Classico, Bello Stento, La Madonnina,', 'Tuscany, Italy',
  'Albariño, Santiago Ruiz, Rías Baixas DO, Spain', 'Pinot Grigio, Zorzettig, Friuli DOC, Italy', 'Pouilly-Fumé, Éric Louis, Loire, France'].map(text => line(text));
assert.deepEqual(keepWines191(page).map(item => item.text.split(',')[0]), ['N.V. Villa Cornaro', 'Sauvignon Blanc', 'Malbec', 'Chianti Classico', 'Albariño', 'Pinot Grigio', 'Pouilly-Fumé']);
const plain = ['Roda I', 'Muga Reserva', 'Ostatu', 'La Mar', 'Remelluri', 'Contino', 'Imperial'].map(text => line(text));
assert.equal(keepWines191(plain).length, plain.length, 'una carta sin comas no pierde líneas');
const box = (y: number) => ({ x: 0.1, y, width: 0.4, height: 0.02 });
assert.deepEqual(quickMenuLines145([{ text: 'Glass Bottle', box: box(0.1) }, { text: 'Chablis,', box: box(0.2) }, { text: 'Copa de Oro', box: box(0.3) }] as never).map(item => item.text), ['Chablis', 'Copa de Oro']);
// 5 · palabras
assert.equal(plainPrice191('Copa 900,00 · sin moneda en la carta · Botella 4400,50 · sin moneda en la carta'), 'Copa 900 · Botella 4400,50');
assert.equal(plainPrice191('Botella 30,00 €'), 'Botella 30,00 €');
assert.equal(withoutCurrency191(['Copa 9,00 · sin moneda en la carta', 'Precio pendiente']), true); assert.equal(withoutCurrency191(['Botella 30,00 €', '9,00 · sin moneda en la carta']), false); assert.equal(withoutCurrency191(['Precio pendiente']), false);
assert.equal(kindOfWine191('espumoso', 'Champagne'), 'Espumoso · Champagne'); assert.equal(kindOfWine191(null, null), ''); assert.equal(kindOfWine191('TINTO', ''), 'Tinto');
assert.equal(choiceAmong191(6, 24, 0)?.title, 'El que más encaja contigo de los 6 que conocemos'); assert.match(choiceAmong191(6, 24, 0)!.rest, /otros 18/);
assert.equal(choiceAmong191(20, 22, 0), null); assert.equal(choiceAmong191(6, 24, 3), null); assert.equal(choiceAmong191(0, 24, 0), null);
console.log('carta191: 5/5');
