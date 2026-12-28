// 203, buscar: volver de un vino a la lista, la añada que se abrió, lo escrito con prisa y lo que ya se buscó.
import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
const store = new Map<string, string>(); Object.assign(globalThis, { localStorage: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => { store.set(k, v); }, removeItem: (k: string) => { store.delete(k); } } });
const { findMine199 } = await import('../src/utils/mineSearch199'), { yearApart203 } = await import('../src/utils/yearApart203'), { askedName197, searchWines193, spellings193 } = await import('../src/utils/searchWines193'), { asked203 } = await import('../src/utils/storeListing139');
const { groupStoreRows139, wineKey202 } = await import('../src/utils/storeGroup198'), back = await import('../src/utils/searchBack203');
type Store = Parameters<typeof wineKey202>[0]; type Mine = Parameters<typeof findMine199>[0][number]; const ok = (text: string) => console.log(`  ok ${text}`);

// 1. Lo suyo, escrito con prisa. Solo cuando tal como está escrito no hay nada.
{ const wine = (name: string, producer: string | null, vintage: number | null, more: Partial<Mine> = {}): Mine => ({ id: `${name} ${vintage}`, name, producer, vintage, region: null, grape_varieties: null, rating: 'ok', status: 'tasted', quantity: null, ...more });
  const all = [wine('Marqués de Riscal Reserva', 'Herederos del Marqués de Riscal', 2019, { region: 'Rioja' }), wine('Viña Ardanza Reserva', 'La Rioja Alta', 2016), wine('Imperial Reserva', 'CVNE', 2017), wine('Contino Reserva', 'Viñedos del Contino', 2019), wine('Vega Sicilia Único', 'Vega Sicilia', 2010), wine('Lana', 'Páramo Arroyo', 2018), wine('Muga Reserva', 'Bodegas Muga', 2018), wine('Muga Reserva', 'Bodegas Muga', 2019), wine('Beronia Reserva', 'Beronia', 2019), wine('Tondonia Reserva', 'López de Heredia', 2011)];
  const names = (query: string) => findMine199(all, query).map(item => item.id);
  for (const query of ['riscal reserba', 'rizcal', 'riscal reserva2019', 'riscal reserva 2020']) assert.deepEqual(names(query), ['Marqués de Riscal Reserva 2019'], query);
  for (const query of ['imperial2017', 'imperial 2018', 'imperail', 'inperial']) assert.deepEqual(names(query), ['Imperial Reserva 2017'], query);
  assert.deepEqual(names('vina ardansa'), ['Viña Ardanza Reserva 2016']); assert.deepEqual(names('contino resreva'), ['Contino Reserva 2019']); assert.deepEqual(names('bega cicilia'), ['Vega Sicilia Único 2010']);
  assert.deepEqual(names('muga 2018'), ['Muga Reserva 2018'], 'con su añada, solo esa'); assert.deepEqual(names('muga2018'), ['Muga Reserva 2018']); assert.deepEqual(names('muga 2015'), ['Muga Reserva 2019', 'Muga Reserva 2018'], 'de otra añada, los que tiene');
  for (const query of ['luna', 'lama', 'merlot', 'impert', 'reserva 2001', 'rioja 2001', 'verdejo', 'xyz', 'm', 'murrieta 2019']) assert.deepEqual(names(query), [], `«${query}» no trae otro vino`);
  ok('Mis vinos: con erratas y con la añada pegada, el suyo; sin nada parecido, ninguno'); }

// 2. La añada pegada también se separa al preguntar a Winerim, y no se pregunta dos veces.
{ assert.deepEqual(['imperial2018', 'Alión 2017', 'muga', '1891', 'R2015', 'bodegas muga2018', 'club20188'].map(askedName197), ['imperial 2018', 'Alión 2017', 'muga', '1891', 'R2015', 'muga 2018', 'club20188']); assert.equal(yearApart203('Pintia2020 y Alión2019'), 'Pintia 2020 y Alión 2019');
  assert.ok(spellings193('vina ardansa').includes('vina ardanza'));
  const asked: string[] = []; globalThis.fetch = (async (input: unknown, init?: { body?: string }) => { const url = String(input); if (url.includes('search-batch')) { const { texts } = JSON.parse(init!.body!) as { texts: string[] }; asked.push(...texts.map(text => `lote ${text}`)); return new Response(JSON.stringify({ results: texts.map(() => ({ wines: [] })) }), { status: 200, headers: { 'content-type': 'application/json' } }); }
    const text = new URL(url).searchParams.get('text')!; asked.push(text); return new Response(JSON.stringify({ count: 1, results: [{ id: 7, name: 'Imperial Reserva', winery: 'CVNE', vintage: '2018' }] }), { status: 200, headers: { 'content-type': 'application/json' } }); }) as typeof fetch;
  assert.equal(asked203('imperial 2018'), false); assert.deepEqual((await searchWines193('imperial2018')).map(row => row.id), [7]); assert.deepEqual(asked, ['imperial 2018', 'lote imperial 2018']); assert.equal(asked203('Imperial 2018'), true, 'lo ya contestado no espera'); assert.equal(asked203('i'), false); assert.equal(asked203('contino'), false);
  ok('Winerim: «imperial2018» se pregunta como «imperial 2018», una vez'); }

// 3. Lo encontrado, a la vuelta de un vino; y la añada que se abrió, con respuestas de verdad de la tienda.
{ const row = (id: number, name = `Vino ${id}`, vintage: string | null = null) => ({ id, name, winery: 'Casa', slugname: '_', vintage, subname: null, type: null, region: null, country: null, photo: null, grapes: [] }) as unknown as Store;
  back.keepList203('muga', [row(1), row(2)]); assert.deepEqual(back.listOf203('muga')?.map(item => item.id), [1, 2]); back.listOf203('muga')!.pop(); assert.equal(back.listOf203('muga')!.length, 2, 'nadie cambia lo guardado'); back.keepList203('muga', []); assert.equal(back.listOf203('muga'), null, 'lo que no tuvo respuesta se vuelve a pedir');
  for (let n = 0; n < 30; n += 1) back.keepList203(`q${n}`, [row(n + 1)]); assert.equal(back.listOf203('q9'), null); assert.equal(back.listOf203('q10')!.length, 1);
  const snap = JSON.parse(readFileSync(new URL('./fixtures/store-snapshot165.json', import.meta.url), 'utf8')) as { get: Record<string, { results: Store[] }>; batch: Record<string, Store[]> }; let wines = 0, other = 0;
  for (const query of Object.keys(snap.get).filter(text => text in snap.batch && snap.get[text].results.length)) { const rows = snap.get[query].results, seen = new Set(rows.map(item => item.id)), first = groupStoreRows139(rows, query).slice(0, 20), whole = groupStoreRows139([...rows, ...snap.batch[query].filter(item => !seen.has(item.id))], query).slice(0, 20);
    for (const wine of first) { wines += 1; const before = whole.find(item => wineKey202(item) === wineKey202(wine)); if (before && before.id !== wine.id) other += 1; back.openedFrom203(query, wine, null);
      const now = back.keepAsOpened203(query, whole); assert.deepEqual(now.map(wineKey202), whole.map(wineKey202), 'los mismos vinos en el mismo orden'); const shown = now.find(item => wineKey202(item) === wineKey202(wine)); if (before) assert.equal(shown!.id, wine.id, `${query}: ${wine.name}`); back.openedFrom203('otra búsqueda', wine, null); } }
  assert.ok(wines >= 80 && other >= 3, `${wines} ${other}`);
  back.openedFrom203('muga 2018', row(5, 'Muga', '2020'), null); assert.equal(back.keepAsOpened203('muga 2018', [row(6, 'Muga', '2018')])[0].id, 6, 'pedida una añada, esa'); assert.equal(back.takeBack203('muga 2018'), null);
  ok(`la añada que se abrió es la que enseña la lista: ${wines} vinos abiertos, ${other} cambiaban`); }
console.log('ok 203: buscar');
