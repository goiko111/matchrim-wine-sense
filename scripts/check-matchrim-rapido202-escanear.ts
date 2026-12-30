// 202: the wine list on the iPhone shows its wines as each part of the photo is read, and Winerim's sheets come after.
// What this checks is what must not change: the final list, what the person has touched, and how much is asked for.
// Run: node --import tsx scripts/check-matchrim-rapido202-escanear.ts
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { formatScanPrice, moneyFormat202 } from '../src/utils/scanMoney';
import { formatMenuPriceAmount, isMenuCurrencyAmountValid } from '../src/utils/menuPriceReview';
import { lookupWinerimOriginalSheet, catalogWineFromVerifiedSheet } from '../src/utils/winerimOriginalSheet';
import { resolveMenuTileResults, type MenuScanTile, type MenuScanWine, type MenuTileResult } from '../src/utils/wineMenuScan';
import { planNativeMenuInitialRead96 } from '../src/utils/wineMenuExecution93';
import { applyMenuWineEvidence, updateMenuWineEvidence } from '../src/utils/scanWineEvidence';
import { changed202, createSheetQueue202, giveSheets202, knownSheets202, movedIndex202, placeRows202, readSoFar202, ROW202, rowKey202, rowPage202, rowRead202, sheetQuery202, steadyOrder202, tagRows202, unasked202, wantsSheet202, type LiveWine202 } from '../src/utils/menuLive202';

let done = 0; const ok = async (what: string, test: () => void | Promise<void>) => { await test(); done += 1; console.log(`  ok ${what}`); };
let seed = 202; const random = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const pick = <T,>(list: readonly T[]): T => list[Math.floor(random() * list.length)];
const plain = (value: unknown) => JSON.parse(JSON.stringify(value));
const MERGE = { preserveNumericReferences: true, preserveServingFormats: true, preserveReadingAlternatives: true };
const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Prices
await ok('one formatter per currency says exactly the same: EUR, JPY, KWD and one nobody knows', () => {
  for (const code of ['EUR', 'JPY', 'KWD', 'XTS', 'USD', 'CHF']) {
    const fresh = () => new Intl.NumberFormat('es-ES', { style: 'currency', currency: code });
    assert.equal(moneyFormat202(code).digits, fresh().resolvedOptions().maximumFractionDigits, code);
    for (let i = 0; i < 60; i += 1) { const amount = Math.round(random() * 1e6) / pick([1, 10, 100, 1000]); assert.equal(moneyFormat202(code).format.format(amount), fresh().format(amount)); }
  }
  assert.equal(moneyFormat202('EUR'), moneyFormat202('EUR')); assert.deepEqual(['JPY', 'KWD', 'EUR'].map(code => moneyFormat202(code).digits), [0, 3, 2]);
  assert.throws(() => moneyFormat202('12'), RangeError); assert.throws(() => moneyFormat202('12'), RangeError);
  for (const code of ['EUR', 'JPY', 'USD']) for (let i = 0; i < 60; i += 1) { const amount = Math.round(random() * 1e5) / 100;
    assert.equal(formatScanPrice(amount, code), new Intl.NumberFormat('es-ES', { style: 'currency', currency: code }).format(amount));
    assert.equal(isMenuCurrencyAmountValid(amount, code), code === 'JPY' ? Number.isInteger(amount) : true); }
  for (const unknown of ['KWD', 'ZZZ', null]) assert.equal(formatScanPrice(1234.5, unknown), '1234,50 · sin moneda en la carta');
  assert.equal(formatMenuPriceAmount(12.5, 'JPY'), '12.5 JPY · precisión pendiente');
});

// Who the Library is
const UUID = '0b1e7c1a-7a3d-4c55-9a51-71b2a2c0de01', real = globalThis.fetch;
const shelf = Array.from({ length: 12 }, (_, i) => ({ id: 900 + i, name: `Finca ${'ABCDEFGHIJKL'[i]}lba`, winery: `Bodega ${'ABCDEFGHIJKL'[i]}rte`, vintage: '2019', slugname: `finca-${i}`, region: 'Rioja', country: 'España', type: 'tinto', grapes: ['Tempranillo'], tastingAttributes: { power: 3, acidity: 3, sweetness: 1, tannin: 2, fruity: 4 } }));
const net = (rules: { who?: () => Promise<Response> | Response; search?: () => Response | null } = {}) => { const seen: string[] = [];
  const fetcher = (async (input: string, init?: RequestInit) => { const url = new URL(String(input)); seen.push(url.pathname.includes('whoami') ? 'who' : url.searchParams.has('text') ? 'search' : 'sheet'); await wait(5);
    if (init?.signal?.aborted) throw new DOMException('Aborted', 'AbortError');
    if (url.pathname.includes('whoami')) return await rules.who?.() ?? Response.json({ restaurant: UUID });
    const text = url.searchParams.get('text'); if (text !== null) { const results = shelf.filter(wine => wine.name === text); return rules.search?.() ?? Response.json({ page: 1, count: results.length, results }); }
    return Response.json(shelf.find(wine => url.pathname.includes(`/${wine.id}/`))); }) as unknown as typeof fetch;
  return { seen, fetcher, who: () => seen.filter(what => what === 'who').length }; };
const ask = (wine: (typeof shelf)[number], signal?: AbortSignal, fetcher?: typeof fetch) => lookupWinerimOriginalSheet({ name: wine.name, producer: wine.winery, vintage: wine.vintage }, signal, ...(fetcher ? [fetcher] as const : []));
await ok('the Library says who it is once, also to the lookups that start together', async () => {
  const one = net(); globalThis.fetch = one.fetcher;
  assert.ok((await Promise.all(shelf.map(wine => ask(wine)))).every(found => found.status === 'verified')); assert.equal(one.who(), 1);
  assert.equal((await ask(shelf[0])).status, 'verified'); assert.equal(one.who(), 1); assert.equal(one.seen.length, 1 + 13 * 2);
});
await ok('a failure is not kept, and a search that fails with it makes it be asked again', async () => {
  let down = true; const two = net({ who: () => down ? new Response('no', { status: 503 }) : Response.json({ restaurant: UUID }) }); globalThis.fetch = two.fetcher;
  assert.deepEqual((await Promise.all([ask(shelf[0]), ask(shelf[1])])).map(found => found.status), ['unavailable', 'unavailable']); assert.equal(two.who(), 3, 'the shared one and one of each');
  down = false; assert.equal((await ask(shelf[0])).status, 'verified'); assert.equal(two.who(), 4);
  let wrong = false; const three = net({ search: () => wrong ? new Response('gone', { status: 404 }) : null, who: () => Response.json({ restaurant: UUID }) }); globalThis.fetch = three.fetcher;
  assert.equal((await ask(shelf[0])).status, 'verified'); wrong = true; assert.equal((await ask(shelf[1])).status, 'unavailable'); wrong = false;
  assert.equal((await ask(shelf[1])).status, 'verified'); assert.equal(three.who(), 2);
  const bad = net({ who: () => Response.json({ restaurant: 'no es un identificador' }) }); globalThis.fetch = bad.fetcher;
  await ask(shelf[0]); await ask(shelf[0]); assert.equal(bad.who(), 4);
});
await ok('a lookup that is cancelled does not cancel it for the others; a fetcher of the caller asks anew', async () => {
  let open = () => {}; const gate = new Promise<void>(resolve => { open = resolve; });
  const four = net({ who: async () => { await gate; return Response.json({ restaurant: UUID }); } }); globalThis.fetch = four.fetcher;
  const stop = new AbortController(), first = ask(shelf[0], stop.signal).then(() => 'fin', error => error.name), second = ask(shelf[1]);
  await wait(10); stop.abort(); assert.equal(await first, 'AbortError'); open(); assert.equal((await second).status, 'verified'); assert.equal(four.who(), 1);
  const own = net(); await ask(shelf[0], undefined, own.fetcher); await ask(shelf[1], undefined, own.fetcher); assert.equal(own.who(), 2); assert.equal(four.who(), 1);
});
await ok('one bad answer about who the Library is, or one that never comes, leaves no wine without its sheet', async () => {
  const hung = (init?: RequestInit) => new Promise<Response>((_, no) => init?.signal?.addEventListener('abort', () => no(new DOMException('Aborted', 'AbortError'))));
  for (const what of ['503', 'cuelga'] as const) { let first = true;
    const line = net({ who: () => Response.json({ restaurant: UUID }) }), fetcher = (async (input: string, init?: RequestInit) => { if (first && String(input).includes('whoami')) { first = false; line.seen.push('who'); return what === '503' ? new Response('no', { status: 503 }) : hung(init); } return line.fetcher(input, init); }) as unknown as typeof fetch;
    globalThis.fetch = fetcher; const waiting = [...shelf, ...shelf], found: string[] = [], began = performance.now();
    // As the list asks: six at once, each with five seconds.
    await Promise.all(Array.from({ length: 6 }, async () => { for (let wine = waiting.shift(); wine; wine = waiting.shift()) { const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 5000); found.push(await ask(wine, stop.signal).then(result => result.status, error => error.name)); clearTimeout(timer); } }));
    assert.deepEqual(found, Array(24).fill('verified'), what); assert.ok(line.who() <= 7, `${line.who()} veces`); assert.ok(performance.now() - began < 3000); }
  // Whoever tries again while the first request still hangs does not hang on to it.
  let first = true; const slow = net(), again = (async (input: string, init?: RequestInit) => first && String(input).includes('whoami') ? (first = false, hung(init)) : slow.fetcher(input, init)) as unknown as typeof fetch; globalThis.fetch = again;
  const stop = new AbortController(), given = ask(shelf[0], stop.signal).then(() => 'fin', error => error.name); await wait(20); stop.abort(); assert.equal(await given, 'AbortError'); await wait(1600);
  const began = performance.now(); assert.equal((await ask(shelf[1])).status, 'verified'); assert.ok(performance.now() - began < 1000);
});
globalThis.fetch = real;

// Lists at random: every part of the photo sees its own rows, with the usual slips of a reading.
const HOUSES = ['Muga', 'Artadi', 'Pesquera', 'Mauro', 'Remelluri', 'Contino', 'Belondrade', 'Gramona', 'Recaredo', 'Raimat', 'Chivite', 'Ardanza'], KINDS = ['Reserva', 'Crianza', 'Gran Reserva', 'Selección', 'Verdejo', 'Garnacha'];
const listOf = (size: number): MenuScanWine[] => Array.from({ length: size }, (_, i) => { const house = `Bodegas ${HOUSES[i % 12]}`, name = `${pick(['Alto', 'Viña', 'Finca', 'Pago', 'Valle'])} ${pick(['Rubio', 'Norte', 'Encina', 'Molino', 'Sotillo', 'Robledo'])} ${pick(KINDS)}`, price = 12 + Math.floor(random() * 90), year = 2012 + Math.floor(random() * 10);
  return { nombre: name, productor: random() < 0.8 ? house : null, anada: random() < 0.6 ? year : null, region: pick(['Rioja', 'Rueda', 'Priorat', null]), pais: 'España', precio: price, moneda: 'EUR', precios: { copa: null, botella: price, llevar: null }, servicio: 'botella', formato: null,
    seccion: 'VINOS', confidence: 0.92, texto_fuente: `${name} ${year} · ${house} ..... ${price} €`, dudas: [], campos_inferidos: [], tipo: pick(['tinto', 'blanco']), uvas: ['Tempranillo'], descripcion: null, atributos: null, posicion: { x: 8, y: 3 + i * 94 / size, width: 60, height: 1.6, confidence: 0.92 } } as MenuScanWine; });
const slip = (wine: MenuScanWine): MenuScanWine => { const roll = random(); return roll < 0.1 ? { ...wine, nombre: wine.nombre.toUpperCase() } : roll < 0.18 ? { ...wine, productor: null } : roll < 0.24 ? { ...wine, precio: null, precios: null } : roll < 0.3 ? { ...wine, anada: null } : roll < 0.36 ? { ...wine, confidence: 0.6 } : wine; };
const partOf = (wines: MenuScanWine[], tile: MenuScanTile, complete: boolean): MenuTileResult => { const { x, y, width, height } = tile.box;
  const vinos = wines.filter(wine => { const at = wine.posicion!.y! + 0.8; return at >= y && at <= y + height && (tile.id !== 'right-focus' || random() < 0.3); })
    .map(wine => slip({ ...wine, posicion: { ...wine.posicion!, x: Math.max(0, (wine.posicion!.x! - x) * 100 / width), y: (wine.posicion!.y! - y) * 100 / height, width: 60, height: 1.6 * 100 / height } }));
  return { tile, response: { vinos, has_profile: true, scan_version: 'qa', moneda: 'EUR', layout: 'rows', coverage: { status: complete ? 'reported_complete' : 'partial', extracted_wines: vinos.length, estimated_visible_wines: vinos.length, notes: [] } } }; };
const orders = <T,>(items: readonly T[]): T[][] => items.length < 2 ? [[...items]] : items.flatMap((item, at) => orders([...items.slice(0, at), ...items.slice(at + 1)]).map(rest => [item, ...rest]));
const read = (results: MenuTileResult[]) => (resolveMenuTileResults(results, MERGE).vinos ?? []).map(wine => applyMenuWineEvidence(wine, null, null));
const none = new Map<number, Partial<MenuScanWine>>();

await ok('the parts asked for are the same four, once each', () => {
  assert.deepEqual(planNativeMenuInitialRead96(1800, 2400).map(tile => tile.id), ['full', 'top', 'bottom', 'right-focus']);
  const source = readFileSync(new URL('../src/components/wine-import/WineMenuScanner.tsx', import.meta.url), 'utf8');
  assert.equal(source.match(/invokeEdgeFunction<WineMenuScanResponse>\('scan-wine-menu'/g)?.length, 2); assert.equal(source.match(/await invokeScan\(|=> invokeScan\(|return invokeScan\(/g)?.length, 5);
});
await ok('in whatever order the parts arrive, the final list is the one it was: 60 lists, the 24 orders', () => {
  for (let round = 0; round < 60; round += 1) {
    const wines = listOf(4 + Math.floor(random() * 22)), whole = random() < 0.7, results = planNativeMenuInitialRead96(1800, 2400).map(tile => partOf(wines, tile, whole)), last = read(results), wanted = plain(last), seen = new Map<string, ReturnType<typeof readSoFar202>>();
    for (const order of orders(results.map((_, at) => at))) {
      const arrived = new Set<number>(); let rows: LiveWine202[] = [];
      for (const at of order.slice(0, -1)) { arrived.add(at); const set = [...arrived].sort().join(); if (!seen.has(set)) seen.set(set, readSoFar202(results.filter((_, index) => arrived.has(index)), MERGE)); const found = seen.get(set);
        if (!found) { assert.ok([...arrived].every(index => results[index].tile.id === 'right-focus')); continue; }
        rows = placeRows202(rows, tagRows202((found.vinos ?? []).map(wine => applyMenuWineEvidence(wine, null, null)), 0), { page: 0, append: false, touched: none, merge: MERGE });
        assert.equal(new Set(rows.map(rowKey202)).size, rows.length); }
      const final = placeRows202(rows, tagRows202(last, 0), { page: 0, append: false, touched: none, merge: MERGE });
      assert.deepEqual(plain(final), wanted); assert.equal(new Set(final.map(rowKey202)).size, final.length);
    }
  }
});
await ok('a part that fails changes nothing either: the list is that of the parts that were read', () => {
  for (let round = 0; round < 40; round += 1) { const wines = listOf(14), results = planNativeMenuInitialRead96(1800, 2400).map(tile => partOf(wines, tile, true)).filter(() => random() < 0.7); if (!results.length) continue;
    const rows = tagRows202((readSoFar202(results.slice(0, 1), MERGE)?.vinos ?? []), 0);
    assert.deepEqual(plain(placeRows202(rows, tagRows202(read(results), 0), { page: 0, append: false, touched: none, merge: MERGE })), plain(read(results))); }
});
await ok('what the person changed stays on its row, only that, and what was open stays open', () => {
  let followed = 0;
  for (let round = 0; round < 200; round += 1) {
    const wines = listOf(18), results = planNativeMenuInitialRead96(1800, 2400).map(tile => partOf(wines, tile, true)), top = results.filter(({ tile }) => tile.id === 'top');
    const before = tagRows202(read(top), 0), at = Math.floor(random() * before.length), fix = pick<Partial<MenuScanWine>>([{ nombre: 'Zeta Corregido' }, { productor: 'Bodega Corregida' }, { anada: 1999 }, { precio: 777 }]);
    const edited = updateMenuWineEvidence(before[at], fix) as LiveWine202, touched = new Map([[rowKey202(before[at])!, changed202(before[at], edited)]]), now = before.map((wine, index) => index === at ? edited : wine);
    const final = placeRows202(now, tagRows202(read(results), 0), { page: 0, append: false, touched, merge: MERGE }), clean = read(results);
    const place = movedIndex202(now.map(rowKey202), final.map(rowKey202), at); assert.notEqual(place, null, 'a corrected row never goes away');
    for (const [field, value] of Object.entries(fix)) assert.deepEqual(final[place!][field as keyof MenuScanWine], value);
    const others = final.filter((_, index) => index !== place); if (final.length === clean.length) { followed += 1; assert.deepEqual(plain(others), plain(clean.filter((_, index) => index !== place))); if ('precio' in fix) assert.equal(final[place!].nombre, clean[place!].nombre); }
    else { assert.equal(final.length, clean.length + 1); assert.deepEqual(plain(others), plain(clean)); }
  }
  assert.ok(followed > 180, `${followed} de 200`);
});
await ok('the pages before it are not touched, and a wine already in the list is not repeated', () => {
  const first = tagRows202(listOf(6), 0), second = listOf(8).map((wine, i) => ({ ...wine, nombre: `Página dos ${KINDS[i % 6]} ${i}` })), page = (wines: MenuScanWine[]) => tagRows202(wines, 1).map(wine => ({ ...wine, pagina141: 1 }));
  let rows = placeRows202(first, page(second.slice(0, 4)), { page: 1, append: true, touched: none, merge: MERGE }); assert.equal(rows.length, 10);
  rows = placeRows202(rows, page([...second, { ...first[0] }]), { page: 1, append: true, touched: none, merge: MERGE }); assert.equal(rows.length, 14); first.forEach((wine, at) => assert.equal(rows[at], wine));
  assert.deepEqual(placeRows202(rows, [], { page: 1, append: true, touched: none, merge: MERGE }), first);
});

await ok('a page added to a saved list adds its wines: the saved ones stay, with more or fewer new ones, also if a part is asked again', () => {
  for (const [old, fresh] of [[12, 5], [5, 12], [1, 1]]) for (const waiting of [false, true]) {
    // As a saved list is opened: without page nor key, or with the mark of its sheet still to be looked for.
    const kept = plain(listOf(old).map((wine, i) => ({ ...wine, nombre: `Guardado ${i}` }))) as MenuScanWine[], saved: LiveWine202[] = waiting ? tagRows202(kept, -1).map((wine, i) => i % 2 ? { ...wine, pendiente202: true as const } : kept[i]) : kept;
    const page = (wines: MenuScanWine[]) => tagRows202(wines, 0).map(wine => ({ ...wine, pagina141: 0 })), news = listOf(fresh).map((wine, i) => ({ ...wine, nombre: `Nuevo ${i}` })), put = (rows: LiveWine202[], wines: MenuScanWine[]) => placeRows202(rows, page(wines), { page: 0, append: true, touched: none, merge: MERGE });
    let rows = put(saved, news.slice(0, Math.ceil(fresh / 2))); rows = put(rows, news); assert.equal(rows.length, old + fresh); saved.forEach((wine, at) => assert.equal(rows[at], wine));
    rows = put(rows, news); assert.deepEqual(rows.map(wine => wine.nombre), [...kept, ...news].map(wine => wine.nombre)); assert.deepEqual(put(rows, []), saved); }
  const scanner = readFileSync(new URL('../src/components/wine-import/WineMenuScanner.tsx', import.meta.url), 'utf8'); assert.match(scanner, /setScannedWines\(tagRows202\(kept\.map\(withoutChoice197\), -1\)/);
});

// Winerim's sheets, afterwards
const profile = { potente: 4, acidez: 3, dulce: 1, tanico: 3, afrutado: 4 } as never;
const printed = (wine: (typeof shelf)[number]): MenuScanWine => ({ nombre: wine.name, productor: wine.winery, anada: 2019, region: 'Rioja', pais: 'España', precio: 20, moneda: 'EUR', tipo: 'tinto', descripcion: null, uvas: [], confidence: 0.92, texto_fuente: `${wine.name} ${wine.winery} 2019`, dudas: [], campos_inferidos: [], atributos: null });
const lone = net(), sheets = new Map(await Promise.all(shelf.map(async wine => { const found = await ask(wine, undefined, lone.fetcher); assert.equal(found.status, 'verified');
  return [wine.name, catalogWineFromVerifiedSheet({ name: wine.name, producer: wine.winery, vintage: 2019, region: 'Rioja', country: 'España' }, (found as { sheet: never }).sheet)!] as const; })));
const shown = () => tagRows202(shelf.map(printed).map(wine => applyMenuWineEvidence(wine, profile, null)), 0).map(wine => wantsSheet202(wine) ? { ...wine, pendiente202: true as const } : wine);
const foundFor = (rows: LiveWine202[]) => rows.map(wine => ({ key: rowKey202(wine)!, wine, sheet: sheets.get(wine.nombre) ?? null }));
const never = () => false;
await ok('with its sheets the list is the one that used to wait for them', () => {
  const rows = shown(); assert.ok(rows.every(wine => wine.pendiente202));
  const after = giveSheets202(rows, foundFor(rows), profile, never), before = shelf.map(printed).map(wine => applyMenuWineEvidence(wine, profile, sheets.get(wine.nombre)));
  assert.deepEqual(plain(after), plain(before)); assert.ok(after.every(wine => wine.canonicalId && wine.compatibilidad !== null));
  assert.deepEqual(plain(giveSheets202(rows, foundFor(rows).map(item => ({ ...item, sheet: null })), profile, never)), plain(shelf.map(printed).map(wine => applyMenuWineEvidence(wine, profile, null))));
});
await ok('a late sheet does not undo a correction, a price, a choice, something saved or another list', () => {
  const rows = shown(), found = foundFor(rows), change = (at: number, fix: Partial<MenuScanWine>) => rows.map((wine, index) => index === at ? updateMenuWineEvidence(wine, fix) as LiveWine202 : wine);
  const renamed = giveSheets202(change(2, { nombre: 'Otro vino' }), found, profile, never); assert.equal(renamed[2].nombre, 'Otro vino'); assert.equal(renamed[2].canonicalId, null); assert.equal('pendiente202' in renamed[2], false); assert.ok(renamed[3].canonicalId);
  const priced = giveSheets202(change(4, { precio: 99 }), found, profile, never)[4]; assert.equal(priced.precio, 99); assert.equal(priced.precio_origen, 'manual'); assert.ok(priced.canonicalId);
  const chosen = rows.map((wine, index) => index === 5 ? { ...wine, canonicalId: '4242', originalSheet: { id: '4242' } as never } : wine); assert.equal(giveSheets202(chosen, found, profile, never)[5].canonicalId, '4242');
  const kept = giveSheets202(rows, found, profile, (_, index) => index === 6); assert.equal(kept[6].canonicalId, null); assert.ok(kept[7].canonicalId);
  const another = shown(); assert.deepEqual(giveSheets202(another, found, profile, never), another);
  const turned = [...rows].reverse(); giveSheets202(turned, found, profile, never).forEach(wine => assert.equal(wine.canonicalId, String(shelf.find(item => item.name === wine.nombre)!.id)));
});
await ok('a photo whose part is asked again keeps its sheets, asks for the ones it does not have, and an old answer does not settle a new line', async () => {
  // The same steps as the screen: the rows still to be asked for go to the queue; a new reading takes the sheets already found.
  for (const moment of ['con las fichas puestas', 'a medias', 'sin ninguna']) {
    const asked = new Set<MenuScanWine>(), known = new Map(), searched: string[] = []; let rows: LiveWine202[] = [];
    const queue = createSheetQueue202({ every: 5, wanted: (_, wine) => rows.some(row => rowRead202(row) === rowRead202(wine)),
      lookup: async wine => { searched.push(wine.nombre); await wait(10); const sheet = sheets.get(wine.nombre) ?? null; if (sheet) known.set(sheetQuery202(wine), sheet); return sheet as never; },
      give: found => { rows = giveSheets202(rows, found, profile, never); ask202(); } });
    const ask202 = () => { const next = unasked202(rows, asked); next.forEach(({ read: line }) => asked.add(line)); if (next.length) queue.add(next); };
    const place = (wines: MenuScanWine[]) => { const placed = placeRows202(rows, tagRows202(wines.map(wine => ({ ...applyMenuWineEvidence(wine, profile, null), pendiente202: true as const })), 0), { page: 0, append: true, touched: none, merge: MERGE }); rows = giveSheets202(placed, knownSheets202(placed, known), profile, never); ask202(); };
    // The first reading has the year of the third wine wrong; the second one, asked again, has it right.
    const right = shelf.map(printed), wrong = right.map((wine, at) => at === 2 ? { ...wine, anada: 2011 } : wine);
    place(wrong); const keys = rows.map(rowKey202); await wait(moment === 'a medias' ? 14 : moment === 'sin ninguna' ? 0 : 120);
    if (moment === 'con las fichas puestas') { assert.equal(rows.filter(wine => wine.canonicalId).length, 11); searched.length = 0; }
    place(right); assert.deepEqual(rows.map(rowKey202), keys); if (moment === 'con las fichas puestas') assert.equal(rows.filter(wine => wine.canonicalId).length, 11, 'none goes away while the new one is looked for');
    await wait(160); assert.deepEqual(plain(rows), plain(right.map(wine => applyMenuWineEvidence(wine, profile, sheets.get(wine.nombre)))), moment);
    if (moment === 'con las fichas puestas') assert.deepEqual(searched, [shelf[2].name]); queue.stop(); }
});
await ok('six lookups at once at most, their answers in lots, and none after leaving the list', async () => {
  const rows = tagRows202(listOf(40), 0); let now = 0, most = 0, asked = 0; const lots: number[] = [], items = rows.map(wine => ({ key: rowKey202(wine)!, wine }));
  const lookup = async () => { asked += 1; now += 1; most = Math.max(most, now); await wait(4); now -= 1; if (asked % 7 === 0) throw new Error('sin red'); return null; };
  const queue = createSheetQueue202({ lookup, wanted: key => key !== items[39].key, give: found => lots.push(found.length), every: 20 }); queue.add(items.slice(0, 20)); queue.add(items.slice(20)); await wait(400);
  assert.equal(most, 6); assert.ok(asked > 39 && asked <= 46, `${asked}: 211, the ones that failed are asked for once more`); assert.equal(lots.reduce((sum, size) => sum + size, 0), 39); assert.ok(lots.length <= 12, `${lots.length} veces`);
  asked = 0; lots.length = 0; const left = createSheetQueue202({ lookup, wanted: () => true, give: found => lots.push(found.length), every: 5 }); left.add(items); left.stop(); await wait(80); assert.equal(asked, 6); assert.equal(lots.length, 0); left.add(items); assert.equal(asked, 6);
});
await ok('while it is read what is on screen keeps its place and the new goes last', () => {
  const key = (row: string) => row; assert.deepEqual(steadyOrder202(['c', 'x', 'a', 'b', 'y'], key, ['a', 'b', 'c']), ['a', 'b', 'c', 'x', 'y']); assert.deepEqual(steadyOrder202(['c', 'a'], key, ['a', 'b', 'c']), ['a', 'c']); assert.deepEqual(steadyOrder202(['b', 'a'], key, []), ['b', 'a']);
  assert.equal(movedIndex202([1, 2, 3], [9, 3, 1], 2), 1); assert.equal(movedIndex202([1, 2, 3], [9, 3], 0), null); assert.equal(movedIndex202([null, null], [null], 1), 1); assert.equal(movedIndex202([1], [1], null), null);
});
await ok('the key of a row is neither saved nor compared', () => {
  const [row] = tagRows202([printed(shelf[0])], 3); assert.ok(!JSON.stringify(row).includes('202')); assert.equal((row as LiveWine202)[ROW202]?.page, 3); assert.equal(rowKey202(updateMenuWineEvidence(row, { precio: 1 })), rowKey202(row)); assert.deepEqual(changed202(row, { ...row }), {});
});
await ok('stopping with wines on screen says which photos were not read; the rows of a photo are the ones it gave', () => {
  const scanner = readFileSync(new URL('../src/components/wine-import/WineMenuScanner.tsx', import.meta.url), 'utf8'), reading = scanner.slice(scanner.indexOf('const readPages141'), scanner.indexOf('const retryMissing141'));
  assert.equal(reading.match(/if \(stopped141\(generation\)\) \{ leftUnread202\(files\.slice\(/g)?.length, 2); assert.match(reading, /if \(!wines141\.current\.length \|\|/); assert.match(reading, /setUnread198\(left\)/);
  assert.equal(rowPage202(tagRows202([printed(shelf[0])], 3)[0]), 3); assert.equal(rowPage202(printed(shelf[0])), null);
});
await ok('restaurant: four notes at once, and the web keeps looking up before showing', () => {
  const restaurant = readFileSync(new URL('../src/pages/Restaurant.tsx', import.meta.url), 'utf8'); assert.match(restaurant, /const queue = \[\.\.\.rows\];\s+await Promise\.all\(Array\.from\(\{ length: 4 \}/);
  const scanner = readFileSync(new URL('../src/components/wine-import/WineMenuScanner.tsx', import.meta.url), 'utf8'); assert.match(scanner, /isNative \? readLines202\(data\)\.map\(wine => evidence202\(wine\)\) : await mapWithConcurrency\(/); assert.match(scanner, /else setScannedWines\(normalizedWines\);/);
});
console.log(`escanear 202: ${done} comprobaciones`);
