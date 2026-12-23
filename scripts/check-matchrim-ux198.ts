// 198: buscar sin saber el nombre de un vino, y que lo corregido por la persona se recuerde.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { browseAsk198, chooseBrowse198 } from '../src/utils/storeBrowse198';
import { activeRestaurantRows91, addRestaurantDocument91, completeRestaurantPage91, createRestaurantSession91, discardRestaurantRow91, editRestaurantRow91, removeRestaurantDocument91, restoreRestaurantRows198, type RestaurantSession91 } from '../src/utils/restaurantSession91';
import { checkOwn198, draftFromStore198, ownDraft198, ownUpdate198, rejectWinerim198, savedStoreRow198, winerimRejected198 } from '../src/utils/ownIdentity198';
import { DRAFT_PREFIXES198, dropCellar198, dropNote198, dropQuiz198, isNoteGone198, joinNotes198, noteGone198, keepCellar198, keepNote198, keepQuiz198, readCellar198, readNote198, readQuiz198 } from '../src/utils/privateDraft198';
import { teachesAgain198 } from '../src/utils/rejectedSheet198';
import { cellarDisplayAffinity110 } from '../src/utils/cellarReferenceStyle110';
import { identitySignature, isVerifiedCellarTrainingWine, makeCellarCatalogEvidence, readCellarSensoryEvidence } from '../src/utils/bodegaAffinity';
import { keepReading198, readReading198, readingAge198 } from '../src/utils/lastReading198';
import type { PublicGlobalRow103 } from '../src/utils/nativeGlobalCatalogue103';

let count = 0; const ok = (name: string, value: unknown) => { assert.ok(value, name); count += 1; };
const same = (name: string, actual: unknown, expected: unknown) => { assert.deepEqual(actual, expected, name); count += 1; };
const label = (query: string) => browseAsk198(query)?.label ?? null, ask = (query: string) => { const { label: _label, zone: _zone, ...rest } = browseAsk198(query) ?? { label: '', zone: false }; return rest; };

// 91: every word is a zone, a country, a grape, a type or an age.
same('zones', ['rioja', 'ribera', 'Ribera del Duero', 'rías baixas', 'borgoña', 'priorato', 'chacolí', 'champán', 'D.O. Rueda'].map(label), ['Rioja', 'Ribera del Duero', 'Ribera del Duero', 'Rías Baixas', 'Borgoña', 'Priorat', 'Txakoli', 'Champagne', 'Rueda']);
same('types and countries', ['rosado', 'vinos tintos', 'vino dulce', 'vino argentino', 'cava bueno', 'vinos de nueva zelanda', 'espumoso italiano'].map(label), ['Rosados', 'Tintos', 'Vinos dulces', 'Vinos de Argentina', 'Cava', 'Vinos de Nueva Zelanda', 'Espumosos de Italia']);
same('two at once', ['blanco gallego', 'rosado de navarra', 'albariño rias baixas', 'rioja crianza', 'rioja gran reserva', 'tempranillo joven', 'moscatel dulce'].map(label), ['Blancos de Galicia', 'Rosados de Navarra', 'Albariño de Rías Baixas', 'Rioja crianza', 'Rioja gran reserva', 'Tempranillo joven', 'Moscatel dulce']);
same('what is asked of the store', [ask('blanco de rueda'), ask('vino argentino'), ask('cencibel'), ask('rioja reserva')], [{ types: 'blanco', regions: 'Rueda' }, { countries: 'AR' }, { grapes: 'Tempranillo' }, { regions: 'Rioja', age: 'reserva' }]);
same('how someone who is starting asks', ['vino blanco seco', 'un tinto suave', 'tinto con cuerpo', 'blanco afrutado', 'rioja suave', 'vino suave', 'vino con mucho cuerpo', 'blanco dulce', 'vinos del bierzo', 'La Rioja', 'vino de eslovenia'].map(label),
  ['Blancos secos', 'Tintos suaves', 'Tintos con cuerpo', 'Blancos afrutados', 'Rioja · suaves', 'Vinos suaves', 'Vinos con cuerpo', 'Blancos dulces', 'Bierzo', 'Rioja', 'Vinos de Eslovenia']);
same('names of wines and wineries stay names', ['muga', 'La Rioja Alta', 'blanco de blancos', 'viña ardanza', 'toro albalá', 'abel mendoza', 'marqués de riscal', 'ribera barato', 'reserva', 'tinto crianza', 'mar de frades', 'vino', 'rioja 2016', 'suave', 'fresco', 'el coto', 'gran feudo', 'dulce eva', 'pata negra', 'la mancha'].map(label),
  [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 'La Mancha']);
const wine = (id: number, name: string, winery: string, type: string, power: number, region = 'Rioja') => ({ id, name, winery, type, region, country: 'ES', vintage: null, subname: null, slugname: 'x', photo: 'https://app.winerim.com/x.png', grapes: [], tastingAttributes: { power, acidity: 3, sweetness: 1, tannin: type === 'tinto' ? 3 : 0, fruity: 3 } }) as unknown as PublicGlobalRow103;
const rows = [wine(1, 'Uno Crianza', 'A', 'tinto', 1), wine(2, 'Dos Reserva', 'A', 'tinto', 4), wine(3, 'Tres Gran Reserva', 'B', 'tinto', 4), wine(4, 'Cuatro Magnum', 'C', 'tinto', 4), wine(5, 'Cinco Blanco', 'D', 'blanco', 4), wine(6, 'Seis Vermut', 'E', 'tinto', 4)];
const palate = { potente: 4, acidez: 3, dulce: 1, tanico: 3, afrutado: 3 } as never, chosen = (query: string, profile: never | null = palate) => chooseBrowse198(rows, browseAsk198(query)!, profile).map(row => row.id);
same('the ones that suit the person, one of each winery first; no magnum, no vermouth', chosen('rioja'), [2, 3, 5, 1]);
same('without a palate, the best known first', chosen('rioja', null), [1, 3, 5, 2]);
same('a reserva is not a gran reserva', [chosen('rioja reserva'), chosen('rioja gran reserva'), chosen('rioja crianza')], [[2], [3], [1]]);
same('by what the store says of the taste', [chosen('rioja suave'), chosen('vino con cuerpo').slice().sort()], [[1], [2, 3, 5]]);
const search = readFileSync('src/components/NativeStoreSearch139.tsx', 'utf8'), home = readFileSync('src/components/NativeHome98.tsx', 'utf8');
ok('91: the search of Home looks for kinds of wine', home.includes('<NativeStoreSearch139 browse') && search.includes('data-testid="search-kind198"') && search.includes('browseIdeas198()'));

// 93: «Comida y vino»: a page read again keeps what the person corrected and what they took off.
type Read = Parameters<typeof completeRestaurantPage91>[2][number];
const line = (id: string, name: string, price: number, more: Partial<Read> = {}): Read => ({ id, kind: 'wine', name, sourceText: `${name} ${price} €`, price, currency: 'EUR', service: 'bottle', ...more });
const read = (state: RestaurantSession91, page: number, rows: Read[]) => completeRestaurantPage91(state, `w-p${page}`, rows, false, []);
const seen = (state: RestaurantSession91) => activeRestaurantRows91(state).map(row => [row.name, row.price, row.reviewed]);
const idOf = (state: RestaurantSession91, name: string) => activeRestaurantRows91(state).find(row => row.name === name)!.id;
const blank = () => addRestaurantDocument91(createRestaurantSession91(), { id: 'w', kind: 'wine', name: 'Vinos.pdf', digest: 'w', pageCount: 2 });
const line93 = (index: number, name: string) => ({ id: `x-p1:${index}`, kind: 'wine', name, sourceText: `${name} 10`, price: 10 }), seenNames93 = (state: RestaurantSession91) => state.rows.map(row => row.name).sort();
let menu = read(blank(), 1, [line('a', 'Muqa Reserva', 30), line('b', 'Alión', 95), line('c', 'Vinos de la casa', 12)]);
menu = editRestaurantRow91(menu, idOf(menu, 'Muqa Reserva'), { name: 'Muga Reserva' }); menu = editRestaurantRow91(menu, idOf(menu, 'Alión'), { price: 90, currency: 'EUR', service: 'bottle' });
menu = discardRestaurantRow91(menu, idOf(menu, 'Vinos de la casa'));
same('corrected and taken off', seen(menu), [['Muga Reserva', 30, true], ['Alión', 90, true]]);
const twice = read(menu, 1, [line('a2', 'Muqa Reserva', 30), line('b2', 'Alión', 95), line('c2', 'Vinos de la casa', 12), line('d2', 'Pesquera', 40)]);
same('93: the same page again: the corrections stay, what was off stays off, the new line comes', seen(twice), [['Muga Reserva', 30, true], ['Alión', 90, true], ['Pesquera', 40, false]]);
same('93: and a third time', seen(read(twice, 1, [line('a3', 'Muqa Reserva', 30), line('b3', 'Alión', 95), line('c3', 'Vinos de la casa', 12)])), [['Muga Reserva', 30, true], ['Alión', 90, true]]);
same('93: read well this time, it is the same wine', seen(read(menu, 1, [line('a4', 'Muga Reserva', 32), line('b4', 'Alión', 95)])).map(row => row[0]), ['Muga Reserva', 'Alión']);
same('93: a corrected line the new reading does not bring stays', seen(read(menu, 1, [line('b5', 'Alión', 95)])).map(row => row[0]).sort(), ['Alión', 'Muga Reserva']);
same('93: what was taken off can be put back', seen(restoreRestaurantRows198(menu, 'wine')).map(row => row[0]).sort(), ['Alión', 'Muga Reserva', 'Vinos de la casa']);
same('93: once only', [restoreRestaurantRows198(menu, 'wine').removed198, seen(restoreRestaurantRows198(restoreRestaurantRows198(menu, 'wine'), 'wine')).length], [[], 3]);
let pair = read(read(blank(), 1, [line('x', 'Roda I', 70)]), 2, [line('y', 'Roda I', 70)]); pair = editRestaurantRow91(pair, idOf(pair, 'Roda I'), { name: 'Roda I 2019', vintage: '2019' });
same('93: a wine on two pages stays one wine', seen(read(pair, 1, [line('x2', 'Roda I', 70)])), [['Roda I 2019', 70, true]]);
// The page read again puts another wine where the one taken off was: it comes back all the same.
let moved93 = completeRestaurantPage91(addRestaurantDocument91(createRestaurantSession91(), { id: 'x', kind: 'wine', name: 'c', digest: 'x', pageCount: 1 } as never), 'x-p1', [line93(0, 'Alion'), line93(1, 'Pesquera')] as never, false, []);
moved93 = completeRestaurantPage91(discardRestaurantRow91(moved93, moved93.rows.find(row => row.name === 'Alion')!.id), 'x-p1', [line93(0, 'Muga'), line93(1, 'Pesquera')] as never, false, []);
const both93 = discardRestaurantRow91(moved93, moved93.rows.find(row => row.name === 'Muga')!.id);
same('93: a line taken off comes back even if the page is read differently', [seenNames93(restoreRestaurantRows198(moved93, 'wine')), seenNames93(both93), seenNames93(restoreRestaurantRows198(both93, 'wine'))], [['Alion', 'Muga', 'Pesquera'], ['Pesquera'], ['Alion', 'Muga', 'Pesquera']]);
same('93: without its file nothing is left to put back', removeRestaurantDocument91(menu, 'w').removed198, []);

// 95 and 97: a saved wine is corrected, and a Winerim sheet that is not of that wine is taken away.
const own = { name: 'Muqa Reserva', producer: 'Muqa', vintage: 2019, region: 'Rioxa', country: 'ES', grape_varieties: ['Tempranillo'], image_url: 'https://app.winerim.com/media/x.png',
  place_details: { source: 'winerim_store', store_id: 7, store_slug: 'otro-vino', wine_type: 'Tinto', matchrim_evolution164: 'mejor', bodega_sensory_evidence: { identity_signature: 'x' } } };
const draft = ownDraft198(own); same('the draft is what was saved', [draft.name, draft.vintage, draft.type, draft.country, draft.grapes], ['Muqa Reserva', '2019', 'tinto', 'España', 'Tempranillo']);
const fixed = checkOwn198(own, { ...draft, name: '  Muga   Reserva ', producer: 'Muga', region: 'Rioja', grapes: 'Tempranillo, graciano y Graciano; Mazuelo' }); assert.ok(fixed.ok);
same('tidy, each grape once, the country as it was kept', fixed.ok && fixed.identity, { name: 'Muga Reserva', producer: 'Muga', vintage: 2019, region: 'Rioja', country: 'ES', grape_varieties: ['Tempranillo', 'graciano', 'Mazuelo'] });
const written = ownUpdate198(own, fixed.ok ? fixed.identity : (null as never), 'tinto', null);
same('95: with another name, what was matched to the wrong one goes; what the person said stays', [written.place_details, written.image_url, written.matchrim_affinity, written.use_for_profile_training], [{ source: 'winerim_store', wine_type: 'Tinto', matchrim_evolution164: 'mejor' }, null, null, false]);
const zone = { ...own, place_details: { ...own.place_details, bodega_sensory_evidence: { identity_signature: identitySignature(own) } } }, moved = { name: own.name, producer: own.producer, vintage: 2019, region: 'Rioja', country: 'ES', grape_varieties: own.grape_varieties }, kept = ownUpdate198(zone, moved, 'blanco', null);
same('95: only the zone was wrong: the same wine keeps its sheet, its photo and its note', [(kept.place_details as Record<string, { identity_signature?: string }>).bodega_sensory_evidence.identity_signature === identitySignature(moved), 'image_url' in kept, 'matchrim_affinity' in kept, savedStoreRow198(kept.place_details), (kept.place_details as Record<string, unknown>).wine_type], [true, false, false, { id: 7, slug: 'otro-vino' }, 'blanco']);
const copied = draftFromStore198(draft, { ...wine(33, 'Prado Enea', 'Muga', 'tinto', 4), slugname: 'prado-enea', vintage: '2015', grapes: [{ name: 'Tempranillo' }, 'Garnacha'] } as never, 'Prado Enea');
same('95: copied from Winerim, with the vintage of the bottle', [copied.name, copied.producer, copied.vintage, copied.region, copied.grapes, copied.store], ['Prado Enea', 'Muga', '2019', 'Rioja', 'Tempranillo, Garnacha', { id: 33, slug: 'prado-enea' }]);
same('95: what cannot be saved says why', ['', '2090', '19'].map((value, index) => { const checked = checkOwn198(own, index ? { ...draft, vintage: value } : { ...draft, name: value }, 2026); return checked.ok ? null : checked.field; }), ['name', 'vintage', 'vintage']);
same('95: a country typed by hand', ['francia', 'Alsacia', ''].map(country => { const checked = checkOwn198({ ...own, country: null }, { ...draft, country }); return checked.ok ? checked.identity.country : 0; }), ['FR', 'Alsacia', null]);
const off = { ...own, place_details: rejectWinerim198(own, own.place_details, true) };
same('97: rejected, undone, and asked again when the wine is corrected', [winerimRejected198(own), winerimRejected198(off), winerimRejected198({ ...off, place_details: rejectWinerim198(off, off.place_details, false) }), winerimRejected198({ ...off, name: 'Muga Reserva' })], [false, true, false, false]);
// 97: a real sheet, verified as the app does, that the person rejects.
const taste = { scale: 'winerim-0-5', power: 4, acidity: 3, sweetness: 1, tannin: 3, fruity: 4 };
const sheet = { name: 'Alfa', producer: 'Beta', vintage: 2019, region: 'Rioja', country: 'ES', grape_varieties: ['Tempranillo'], sensory_attributes: taste, rating: 'love', use_for_profile_training: true, image_url: null, place_details: {} as unknown };
sheet.place_details = { bodega_sensory_evidence: makeCellarCatalogEvidence(sheet as never, 77, taste as never) };
const no = { ...sheet, use_for_profile_training: false, place_details: rejectWinerim198(sheet, sheet.place_details, true) };
same('97: the rejected sheet gives no estimate and teaches nothing, however it is marked', [readCellarSensoryEvidence(sheet as never, true) !== null, readCellarSensoryEvidence(no as never, true), isVerifiedCellarTrainingWine(sheet, true), isVerifiedCellarTrainingWine({ ...no, use_for_profile_training: true }, true), cellarDisplayAffinity110(no as never, null)], [true, null, true, false, null]);
const kept97 = { ...sheet, use_for_profile_training: false }, keptNo = { ...kept97, place_details: rejectWinerim198(kept97, kept97.place_details, true) };
same('97: undone, the rating teaches again, unless the person had kept it out', [teachesAgain198(no), teachesAgain198(keptNo), teachesAgain198({ ...no, place_details: { ...(no.place_details as object), matchrim_training_policy: 'excluded' } }), rejectWinerim198(no, no.place_details, false)], [true, false, false, sheet.place_details]);
const right = checkOwn198(no, { ...ownDraft198(no), name: 'Gamma' }), renamed = ownUpdate198(no, right.ok ? right.identity : (null as never), '', null);
same('95: corrected, the taste data of the wrong wine go and the rating waits for the right sheet', [renamed.sensory_attributes, renamed.use_for_profile_training, renamed.place_details], [null, true, {}]);
ok('95: another name by hand lets go of the wine touched in Winerim', readFileSync('src/components/CellarIdentity198.tsx', 'utf8').includes("name === 'name' || name === 'producer' ? { store: null } : {}"));
const item = readFileSync('src/components/NativeCellarItem98.tsx', 'utf8'), page = readFileSync('src/pages/MyWines.tsx', 'utf8');
ok('97: nothing of the rejected sheet counts', item.includes('native && !off198 && Boolean(') && item.includes('off198 ? null : readCellarPublicReference107(wine)') && page.includes('!rejected198 && Boolean(normalizeSensoryAttributesTo5(wine.sensory_attributes))') && page.includes('if (winerimRejected198(wine)) { toast.info('));

// 92 and 94: what is read is not lost by leaving the screen, and a saved list keeps its corrections.
const store = new Map<string, string>(); (globalThis as { localStorage?: unknown }).localStorage = { getItem: (key: string) => store.get(key) ?? null, setItem: (key: string, value: string) => { store.set(key, value); }, removeItem: (key: string) => { store.delete(key); } };
ok('94: opening or correcting a reading does not make it newer', readFileSync('src/components/wine-import/WineMenuScanner.tsx', 'utf8').includes('readAt198.current ??= Date.now())') && readFileSync('src/components/wine-import/WineMenuScanner.tsx', 'utf8').includes('readAt198.current = saved ? null : menu.at')
  && readFileSync('src/components/wine-import/FoodPairingScanner.tsx', 'utf8').includes('readAt198.current = kept ? reopenedAt198.current : null'));
keepReading198('dish', 'u1', { a: 1 }, 1_000_000); const back = (owner: string | null, now: number) => readReading198<{ a: number }>('dish', owner, data => (data as { a?: number })?.a === 1, now)?.data ?? null;
same('94: a day, and only for that person', [back('u1', 1_000_000 + 3_600_000), back('u2', 1_000_000 + 3_600_000), back(null, 1_000_001), back('u1', 1_000_000 + 25 * 3_600_000)], [{ a: 1 }, null, null, null]);
same('94: how long ago', [0, 5, 65, 200].map(minutes => readingAge198(0, minutes * 60_000)), ['hace un momento', 'hace 5 minutos', 'hace una hora', 'hace 3 horas']);
const scanner = readFileSync('src/components/wine-import/WineMenuScanner.tsx', 'utf8'), labels = readFileSync('src/components/wine-import/MultiWineLabelScanner.tsx', 'utf8');
ok('92: a saved list is saved again on its own, and only by hand when pages were added', scanner.includes('!stale198 || added198 || failed198 ? null') && scanner.includes('menu198.at, menu198.id'));
ok('98: a wine that was not is forgotten in the four ways of saying so', labels.split('forgetScannedWine178(user').length === 5);

// 99 to 109: nothing written is lost, a slip can be undone, and without network the last thing seen stays.
{ const now = 1_800_000_000_000, day = 86_400_000;
  keepNote198('u1', 'w1', 'a medias', 'antes', now);
  same('99: a note half written waits, for its account; with another one saved since then, both stay', [readNote198('u1', 'w1', 'antes', now + day), readNote198('u2', 'w1', 'antes', now), readNote198('u1', 'w1', 'otra', now), readNote198('u1', 'w1', 'antes', now + 31 * day), joinNotes198('antes', 'antes, y más'), joinNotes198('antes y más', 'antes')], ['a medias', null, 'otra\na medias', null, 'antes, y más', 'antes y más']);
  noteGone198('u1', 'w1'); same('99: the note of a deleted wine goes with it', [isNoteGone198('w1'), readNote198('u1', 'w1', 'antes', now)], [true, null]);
  dropNote198('u1', 'w1'); same('99: saved, it goes', readNote198('u1', 'w1', 'antes', now), null);
  const ids = [1, 2, 3], good = (value: string) => ['si', 'no', 'indiferente'].includes(value);
  keepQuiz198('u1', { index: 1, answers: { 1: 'si', 2: 'no' } }, now); same('103: the test goes on from the first question without an answer', readQuiz198('u1', ids, good, now + day), { index: 2, answers: { 1: 'si', 2: 'no' } });
  keepQuiz198('u1', { index: 2, answers: { 1: 'si', 2: 'no', 3: 'indiferente' } }, now); same('104: finished and not saved, only the end is left', readQuiz198('u1', ids, good, now)?.index, 2);
  keepQuiz198('u1', { index: 0, answers: { 9: 'si', 1: 'quizas' } } as never, now); same('103: what is not an answer of this test does not count, nor after a week', [readQuiz198('u1', ids, good, now), (keepQuiz198('u1', { index: 0, answers: { 1: 'si' } }, now), readQuiz198('u1', ids, good, now + 8 * day))], [null, null]); dropQuiz198('u1');
  const rows = Array.from({ length: 260 }, (_, index) => ({ id: `w${index}`, name: `Vino ${index}` })); keepCellar198('u1', 'tasted', rows, now); const cellar = readCellar198('u1', 'tasted', now + day);
  same('102: the last list stays, at most 200 and saying how many there were', [cellar?.rows.length, cellar?.total, readCellar198('u2', 'tasted', now), readCellar198('u1', 'collection', now)], [200, 260, null, null]);
  keepCellar198('u1', 'tasted', [], now); same('102: an empty section keeps nothing', readCellar198('u1', 'tasted', now), null);
  keepCellar198('u1', 'tasted', Array.from({ length: 100 }, (_, index) => ({ id: `w${index}`, name: 'x'.repeat(40_000) })), now); ok('102: and it never fills the phone', (readCellar198('u1', 'tasted', now)?.rows.length ?? 0) < 40); dropCellar198('u1');
  same('102: how long ago, also in days', [readingAge198(now - 1500 * 60_000, now), readingAge198(now - 3 * day, now)], ['hace un día', 'hace 3 días']);
  const source = (file: string) => readFileSync(`src/${file}`, 'utf8'), cellarPage = source('pages/MyWines.tsx'), owner = source('utils/matchrimLocalOwner.ts');
  ok('all of it goes when the account changes', owner.includes('DRAFT_PREFIXES198.some(prefix => key?.startsWith(prefix))') && ['matchrim.note_draft198.', 'matchrim.quiz_progress198.', 'matchrim.cellar198.', 'matchrim.last_reading198.'].every(prefix => (DRAFT_PREFIXES198 as readonly string[]).includes(prefix)));
  ok('99: the note is saved on leaving', source('components/NativeWineNote139.tsx').includes('useEffect(() => () => leave198.current?.(), []);'));
  ok('100, 101: the last bottle and a rating that moves the wine can be undone', (cellarPage.match(/undo198\(action\.ownerId, wine, row => row\.status === 'tasted' && /g) ?? []).length === 2 && cellarPage.includes('toast.dismiss(`undo198-${lastUndo198}`)') && cellarPage.includes('<CellarBottles198 name={wine.name}'));
  ok('102: nothing is written over the copy of the phone', (cellarPage.match(/onDisk198\(\)\) return/g) ?? []).length === 2 && cellarPage.includes('wineLoadFailed && !offline198 ?'));
  ok('105: the question says which wine and what is lost', cellarPage.includes('isNative ? deleteAsk198(wines.find(wine => wine.id === id))'));
  ok('106: without network the wine is not taken for one that does not exist', source('components/NativeHome98.tsx').includes('if (!rows) { toast.error('));
  ok('109: a double tap does not remove the list', /onClick=\{\(\) => setAsking\(null\)\}>No quitarla<\/button><button/.test(source('components/SavedMenus162.tsx'))); }
console.log(`ux198: ${count} comprobaciones correctas`);
