// 166: an hour as someone who knows nothing about wine. Run: npx tsx scripts/check-matchrim-ux166.ts
import assert from 'node:assert/strict';
import fs from 'node:fs';
let calls = 0;
globalThis.fetch = (async () => { calls += 1; return new Response(JSON.stringify({ count: 0, results: [] }), { status: 200 }); }) as typeof fetch;
const { quickMenuLines145 } = await import('../src/utils/quickMenu145');
const { evolutionFor166, evolutionAdvice164, EVOLUTION_KEY164 } = await import('../src/utils/evolution164');
const { searchStore139 } = await import('../src/utils/storeListing139');
let n = 0; const test = async (label: string, fn: () => void | Promise<void>) => { await fn(); n += 1; console.log(`  ok ${label}`); };
const line = (text: string, x: number, y: number, width: number) => ({ text, confidence: 0.9, box: { x, y, width, height: 0.02 } });
await test('the preview knows the section each line sits under, on a one-column page only', () => {
  const page = [line('BLANCOS', 0.1, 0.1, 0.2), line('OSTATU 20,00 €', 0.1, 0.14, 0.6), line('MUGA 22,00 €', 0.1, 0.18, 0.6), line('TINTOS', 0.1, 0.3, 0.2), line('MUGA CRIANZA 28,00 €', 0.1, 0.34, 0.6),
    line('VINOS POR COPAS', 0.1, 0.5, 0.3), line('VERMUT ROJO 4,00 €', 0.1, 0.54, 0.5), line('CAVAS, CHAMPAGNES Y ESPUMOSOS', 0.1, 0.6, 0.5), line('LALIER R-20 50,00 €', 0.1, 0.64, 0.5)];
  assert.deepEqual(quickMenuLines145(page as never).map(item => [item.text, item.section ?? null]),
    [['OSTATU', 'blanco'], ['MUGA', 'blanco'], ['MUGA CRIANZA', 'tinto'], ['VERMUT ROJO', null], ['LALIER R-20', 'espumoso']]);
  const two = [line('BLANCOS', 0.05, 0.1, 0.2), line('TINTOS', 0.55, 0.1, 0.2), line('OSTATU 20,00 €', 0.05, 0.14, 0.4), line('MUGA CRIANZA 28,00 €', 0.55, 0.14, 0.4), line('NOSSO 31,00 €', 0.05, 0.18, 0.4)];
  assert.ok(quickMenuLines145(two as never).every(item => !item.section));
});
await test('«dale tiempo» is found by name and winery, whatever the year, only when the notes agree', () => {
  const noted = (name: string, producer: string | null, evolution: string, rating: string | null = 'love') => ({ name, producer, rating, place_details: { [EVOLUTION_KEY164]: evolution } });
  const rows = [noted('Viña Ardanza Reserva 2016', 'La Rioja Alta', 'better'), noted('Imperial Reserva', 'CVNE', 'worse'), noted('Muga', 'Muga', 'better'), noted('Muga', 'Bodegas Muga', 'worse'), noted('Protos', 'Protos', 'better', null)];
  assert.equal(evolutionFor166(rows, { name: 'Viña Ardanza Reserva', producer: 'Bodegas La Rioja Alta' }), 'better');
  assert.equal(evolutionFor166(rows, { name: 'VIÑA ARDANZA RESERVA 2019', producer: null }), 'better');
  assert.equal(evolutionFor166(rows, { name: 'Imperial Reserva', producer: 'CVNE' }), 'worse');
  assert.equal(evolutionFor166(rows, { name: 'Imperial Gran Reserva', producer: 'CVNE' }), null);
  assert.equal(evolutionFor166(rows, { name: 'Viña Ardanza Reserva', producer: 'Otra Bodega' }), null);
  assert.equal(evolutionFor166(rows, { name: 'Muga', producer: 'Muga' }), null);
  assert.equal(evolutionFor166(rows, { name: 'Protos', producer: 'Protos' }), null);
  assert.match(evolutionAdvice164('better') ?? '', /dale tiempo/);
});
await test('the hand search asks the store once', async () => {
  calls = 0; await searchStore139('ondare milenium'); assert.equal(calls, 1);
  const source = fs.readFileSync(new URL('../src/components/NativeStoreSearch139.tsx', import.meta.url), 'utf8');
  assert.ok(source.includes('searchWines193(trimmed') /* 193: the store once, completed by the lists' search */ && !source.includes('Tolerant'));
});
await test('without the test: said once, before the photo and after, with the way to do it', () => {
  const menu = fs.readFileSync(new URL('../src/components/wine-import/WineMenuScanner.tsx', import.meta.url), 'utf8');
  assert.ok(menu.includes('menu-quiz-first166') && menu.includes('menu-no-quiz166'));
  assert.ok(!menu.includes('Haz el test de paladar para saber si te gustará'));
  assert.equal(menu.split('Hacer el test · 2 min').length - 1, 2);
});
await test('the list read before the test comes back after it: kept six hours for that account, removed when opened', async () => {
  const store = new Map<string, string>();
  (globalThis as { localStorage?: unknown }).localStorage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => { store.set(k, v); }, removeItem: (k: string) => { store.delete(k); } };
  const { keepPendingMenu166, readPendingMenu166, clearPendingMenu166, PENDING_MENU_RETURN166 } = await import('../src/utils/pendingMenu166');
  const { getSafeRedirectPath } = await import('../src/utils/navigation');
  assert.equal(keepPendingMenu166('u1', []), false);
  assert.equal(keepPendingMenu166('u1', [{ nombre: 'Muga' }, { nombre: 'Ostatu' }], 1000), true);
  assert.equal(readPendingMenu166('u1', 2000)?.length, 2);
  assert.equal(readPendingMenu166('u2', 2000), null);
  assert.equal(readPendingMenu166('u1', 1000 + 7 * 3_600_000), null);
  clearPendingMenu166('u1'); assert.equal(readPendingMenu166('u1', 2000), null);
  assert.equal(getSafeRedirectPath(PENDING_MENU_RETURN166, ''), '/escanear/carta?carta=pendiente166');
  const menu = fs.readFileSync(new URL('../src/components/wine-import/WineMenuScanner.tsx', import.meta.url), 'utf8');
  assert.ok(menu.includes('keepPendingMenu166(') && menu.includes('readPendingMenu166(') && !menu.includes('Guarda antes la carta'));
  assert.ok(fs.readFileSync(new URL('../src/components/NativeQuizResults240.tsx', import.meta.url), 'utf8').includes('Ver mi carta con sus notas'));
});
await test('largest text: the bar of the search sheet is the arrow alone, in fixed points', () => {
  const sheet = fs.readFileSync(new URL('../src/components/NativeSearchWine138.tsx', import.meta.url), 'utf8');
  assert.ok(sheet.includes('search-wine-bar166') && sheet.split('[html.matchrim-accessibility-text_&]:sr-only').length - 1 === 2 && sheet.includes('[html.matchrim-accessibility-text_&]:min-h-[44px]'));
});
await test('real iPhone, 30-nov: a misread label still finds its wine; abbreviations, style colour, headings in capitals', async () => {
  const { ocrNear166 } = await import('../src/utils/ocrNear166');
  const { labelFit157 } = await import('../src/utils/labelFit157');
  const { looseMatch162, readListingLine139 } = await import('../src/utils/storeListing139');
  assert.ok(ocrNear166('remellor', 'remelluri') && !ocrNear166('minervois', 'minervoise') && !ocrNear166('muga', 'mugo') && !ocrNear166('ribera', 'rivera'));
  assert.ok(labelFit157(['REMELLOR', 'RESERVA', '2017', 'RIOJA'], 'Remelluri Reserva', 'Remelluri'));
  assert.ok(!labelFit157(['LA NINE', 'MINERVOIS'], 'Château Minervoise', 'Otra'));
  let id = 0; const row = (name: string, winery: string) => ({ id: ++id, name, winery, slugname: '_', vintage: '2017', subname: null, type: 'tinto', region: 'Rioja', country: null, photo: null, grapes: [],
    tastingAttributes: { power: 4, acidity: 3, sweetness: 1, tannin: 3, fruity: 3 }, bottlePrice: 40 });
  const found = looseMatch162({ name: 'Remellor', vintage: 2017 }, [row('Remelluri Reserva', 'Remelluri'), row('T92-Remelluri Reserva D.O Rioja', 'Remelluri'), row('Remelluri Reserva N269 **', 'Remelluri')] as never);
  assert.equal(found?.kind === 'exact' ? found.estimate.row.name : found?.kind, 'Remelluri Reserva');
  assert.equal(looseMatch162({ name: 'Remellor' }, [row('Remelluri Reserva', 'Remelluri'), row('Remelloso Tinto', 'Otra Bodega')] as never), null);
  assert.equal(readListingLine139({ name: 'Viña Alberdi CR' }).query, 'Viña Alberdi Crianza');
  assert.equal(readListingLine139({ name: 'Lopez de Haro RVA.' }).query, 'Lopez de Haro Reserva');
  assert.equal(readListingLine139({ name: 'Faustino I G.R.' }).query, 'Faustino I Gran Reserva');
  assert.equal(readListingLine139({ name: 'Marqués de Cáceres' }).query, 'Marqués de Cáceres');
  assert.ok(fs.readFileSync(new URL('../src/utils/styleWord164.ts', import.meta.url), 'utf8').includes("/brut|espumos|burbuj|cava|champ|sparkl/i.test(text ?? '') ? 'espumoso'"));
  const real = [line('VINOS POR COPAS', 0.1, 0.05, 0.5), line('BURBUJAS', 0.1, 0.1, 0.2), line('- Muntanya de Pepe 4,90 €', 0.1, 0.13, 0.6), line('• Marina Espumant 2,50 €', 0.1, 0.16, 0.6), line('TINTOS RIOJA', 0.1, 0.2, 0.3),
    line('- Viña Alberdi CR. 3,60 €', 0.1, 0.23, 0.6), line('- Caecus Cosecha 2,40 €', 0.1, 0.26, 0.6), line('- Lopez de Haro RVA. 3,30 €', 0.1, 0.29, 0.6), line('- Viña Cubillo CR. 5,00 €', 0.1, 0.32, 0.6)];
  assert.deepEqual(quickMenuLines145(real as never).map(item => item.text), ['Muntanya de Pepe', 'Marina Espumant', 'Viña Alberdi CR.', 'Caecus Cosecha', 'Lopez de Haro RVA.', 'Viña Cubillo CR.']);
  const caps = [line('OSTATU', 0.1, 0.1, 0.3), line('MUGA', 0.1, 0.14, 0.3), line('NOSSO', 0.1, 0.18, 0.3), line('OSSIAN', 0.1, 0.22, 0.3), line('MIRANDA', 0.1, 0.26, 0.3), line('LA JEFA', 0.1, 0.3, 0.3)];
  assert.equal(quickMenuLines145(caps as never).length, 6);
});
console.log(`check-matchrim-ux166: ${n}/${n} groups passed`);
