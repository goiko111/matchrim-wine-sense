// 198: buscar sin saber el nombre de un vino, y que lo corregido por la persona se recuerde.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { browseAsk198, chooseBrowse198 } from '../src/utils/storeBrowse198';
import { activeRestaurantRows91, addRestaurantDocument91, completeRestaurantPage91, createRestaurantSession91, discardRestaurantRow91, editRestaurantRow91, removeRestaurantDocument91, readRestaurantSession91, restoreRestaurantRows198, writeRestaurantSession91, type RestaurantSession91 } from '../src/utils/restaurantSession91';
import { checkOwn198, draftFromStore198, ownDraft198, ownUpdate198, rejectWinerim198, savedStoreRow198, winerimRejected198 } from '../src/utils/ownIdentity198';
import { DRAFT_PREFIXES198, dropCellar198, dropNote198, dropQuiz198, isNoteGone198, joinNotes198, noteGone198, keepCellar198, keepNote198, keepQuiz198, readCellar198, readNote198, readQuiz198 } from '../src/utils/privateDraft198';
import { createClient } from '@supabase/supabase-js';
import { beforeSaving198, namesIn198, savedSaid198 } from '../src/utils/beforeSaving198';
import { addDish198, askedPlace198, buyQuestion198, dinnerChanged198, dinnerNow198, dinnerOver198, dinnerWith198, dishesToAsk198, dishRows198, homeRows198, keepDinner198, keepPlace198, NO_DINNER198, pendingDishes198, readDinner198, type HomeWine198 } from '../src/utils/homeWines198';
import { planRestaurantRanking91 } from '../src/utils/restaurantRanking91';
import { checkLine198, lineDraft198, sameWineLine198 } from '../src/utils/menuLineFix198';
import { parseRestaurantRequest91, restaurantRowPolicy91 } from '../supabase/functions/_shared/matchrim-restaurant91';
import { arePhotos198, dropFiles198, keepFiles198, readFiles198 } from '../src/utils/keptFiles198';
import { againIfAway198 } from '../src/utils/away198';
import { forgetSession198, keptSession198, sameUser198, sessionEnd198, sessionKey198, signedFetch198, soon198 } from '../src/utils/keptSession198';
import { isMatchrimLocalOwner, localAccount198, reconcileMatchrimLocalOwner } from '../src/utils/matchrimLocalOwner';
import { teachesAgain198 } from '../src/utils/rejectedSheet198';
import { flavour200 } from '../src/utils/teach200';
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
ok('97: nothing of the rejected sheet counts', item.includes('native && !off198 && Boolean(') && item.includes('off198 ? null : readCellarPublicReference107(wine)') && page.includes('const known = (wine: UserWine) => isNative ? flavour200(wine) : ') && !flavour200(no as never) && page.includes('if (winerimRejected198(wine)) { toast.info('));

// 92 and 94: what is read is not lost by leaving the screen, and a saved list keeps its corrections.
const store = new Map<string, string>(); (globalThis as { localStorage?: unknown }).localStorage = { getItem: (key: string) => store.get(key) ?? null, setItem: (key: string, value: string) => { store.set(key, value); }, removeItem: (key: string) => { store.delete(key); },
  clear: () => store.clear(), key: (index: number) => [...store.keys()][index] ?? null, get length() { return store.size; } };
ok('94: opening or correcting a reading does not make it newer', readFileSync('src/components/wine-import/WineMenuScanner.tsx', 'utf8').includes('readAt198.current ??= Date.now()') && readFileSync('src/components/wine-import/WineMenuScanner.tsx', 'utf8').includes('readAt198.current = saved ? null : menu.at')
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
  ok('99: the note is saved on leaving', /useEffect\(\(\) => \{ live\.current = true; return \(\) => \{ live\.current = false; leave198\.current\?\.\(\); \}; \}, \[\]\);/.test(source('components/NativeWineNote139.tsx')));
  ok('200: and what could not be written on leaving is said', (source('components/NativeWineNote139.tsx').match(/lost\(\)/g) ?? []).length >= 2);
  ok('100, 101: the last bottle and a rating that moves the wine can be undone', (cellarPage.match(/undo198\(action\.ownerId, (?:wine|before), row => row\.status === 'tasted' && /g) ?? []).length === 2 && cellarPage.includes('toast.dismiss(`undo198-${lastUndo198}`)') && cellarPage.includes('<CellarBottles198 name={wine.name}'));
  ok('102: nothing is written over the copy of the phone', (cellarPage.match(/onDisk198\(\)\) return/g) ?? []).length === 2 && cellarPage.includes('wineLoadFailed && !fromDisk198 ?'));
  ok('105: the question says which wine and what is lost', cellarPage.includes('isNative ? deleteAsk198(wines.find(wine => wine.id === id))'));
  ok('106: without network the wine is not taken for one that does not exist', source('components/NativeHome98.tsx').includes('if (!rows) { toast.error('));
  ok('109: a double tap does not remove the list', /onClick=\{\(\) => setAsking\(null\)\}>No quitarla<\/button><button/.test(source('components/SavedMenus162.tsx'))); }
// 110 to 116: what the iPhone interrupts. No network when the session has to be renewed, a session that ends by itself, a call half-way.
{ const now = 1_800_000_000_000, day = 86_400_000, store = globalThis.localStorage, KEYED = sessionKey198('https://cbjynrbvrhcmpaojmqdp.supabase.co');
  store.clear(); const session = { access_token: 'a', refresh_token: 'r', user: { id: 'u1' } };
  same('110: the key is the one of the library', KEYED, (createClient('https://cbjynrbvrhcmpaojmqdp.supabase.co', 'k', { auth: { autoRefreshToken: false }, realtime: { transport: class {} as never } }).auth as unknown as { storageKey: string }).storageKey);
  store.setItem(KEYED, JSON.stringify(session)); same('110: the session of the phone, whole or none', [keptSession198(KEYED)?.user.id, (store.setItem(KEYED, '{"user":{"id":"u1"}}'), keptSession198(KEYED)), (store.setItem(KEYED, 'nope'), keptSession198(KEYED))], ['u1', null, null]);
  store.setItem(KEYED, JSON.stringify(session)); const sent: string[] = [], guarded = signedFetch198('PUBLIC', KEYED, (async (input: unknown) => { sent.push(String(input)); return new Response('[]'); }) as typeof fetch), as = (who: string) => ({ headers: { Authorization: `Bearer ${who}` } });
  const refused = await guarded('https://x/rest/v1/user_wines', as('PUBLIC')).then(() => 'sent', error => error instanceof TypeError ? error.message : 'other');
  await guarded('https://x/rest/v1/user_wines', as('TOKEN')); await guarded('https://x/auth/v1/token', as('PUBLIC')); store.removeItem(KEYED); await guarded('https://x/rest/v1/wines', as('PUBLIC'));
  same('110: a signed-in person never asks as nobody', [refused, sent], ['Load failed', ['https://x/rest/v1/user_wines', 'https://x/auth/v1/token', 'https://x/rest/v1/wines']]);
  { let stopped: unknown = null; const slow = signedFetch198('PUBLIC', KEYED, ((_: unknown, init?: RequestInit) => new Promise((_ok, fail) => { init?.signal?.addEventListener('abort', () => { stopped = init.signal!.reason; fail(stopped); }); })) as typeof fetch), realTimer = globalThis.setTimeout;
    (globalThis as { setTimeout: unknown }).setTimeout = ((run: () => void, ms: number) => realTimer(run, ms === 8000 ? 5 : ms)) as never; const end = await slow('https://x/auth/v1/logout', { method: 'POST' }).then(() => 'sent', error => error.message); globalThis.setTimeout = realTimer; same('111: a sign-out that nobody answers does not stay waiting', [end, stopped instanceof TypeError], ['Load failed', true]); }
  { // 118: the renewal waits for the network instead of trying again later and later.
    const nav = Object.getOwnPropertyDescriptor(globalThis, 'navigator'), listeners = new Set<() => void>(), g = globalThis as unknown as Record<string, unknown>, before = [g.addEventListener, g.removeEventListener]; let online = false, sent = 0;
    Object.defineProperty(globalThis, 'navigator', { configurable: true, get: () => ({ onLine: online }) }); g.addEventListener = (name: string, run: () => void) => { if (name === 'online') listeners.add(run); }; g.removeEventListener = (_: string, run: () => void) => listeners.delete(run);
    const renew = signedFetch198('PUBLIC', KEYED, (async () => { sent += 1; if (!online) throw new TypeError('Load failed'); return new Response('{}'); }) as typeof fetch), URL_ = 'https://x/auth/v1/token?grant_type=refresh_token';
    let state = 'waiting'; const asked = renew(URL_, { method: 'POST' }).then(() => { state = 'renewed'; }, () => { state = 'failed'; }); await new Promise(done => setTimeout(done, 20)); const meanwhile = [state, sent, listeners.size];
    online = true; [...listeners].forEach(run => run()); await asked; same('118: without network the renewal waits, and goes as soon as it is back', [meanwhile, state, sent, listeners.size], [['waiting', 1, 1], 'renewed', 2, 0]);
    const down = signedFetch198('PUBLIC', KEYED, (async () => { throw new TypeError('server away'); }) as typeof fetch); same('118: with network, a failure is told at once', await down(URL_, { method: 'POST' }).then(() => 'sent', error => error.message), 'server away');
    online = false; const realTimer = globalThis.setTimeout; g.setTimeout = ((run: () => void, ms: number) => realTimer(run, ms === 12_000 ? 5 : ms)) as never; const never = await renew(URL_, { method: 'POST' }).then(() => 'sent', error => error.message); g.setTimeout = realTimer; same('118: and it does not wait for ever', [never, listeners.size], ['Load failed', 0]);
    const old = { ...session, expires_at: Math.floor(Date.now() / 1000) - 60 }, never2 = () => new Promise<string>(() => undefined); store.setItem(KEYED, JSON.stringify(old)); online = false;
    same('118: without network, whoever asks for a session to be renewed has an answer soon', await soon198(never2, 'none', KEYED, 10)(), 'none'); same('118: if it does come in time, it counts', await soon198(async () => 'session', 'none', KEYED, 10)(), 'session');
    online = true; same('118: with network it is waited for', await Promise.race([soon198(never2, 'none', KEYED, 5)(), new Promise(done => setTimeout(() => done('still waiting'), 40))]), 'still waiting');
    online = false; store.setItem(KEYED, JSON.stringify({ ...session, expires_at: Math.floor(Date.now() / 1000) + 3000 })); same('118: one that is still good is not left aside', await Promise.race([soon198(never2, 'none', KEYED, 5)(), new Promise(done => setTimeout(() => done('still waiting'), 40))]), 'still waiting'); store.removeItem(KEYED);
    if (nav) Object.defineProperty(globalThis, 'navigator', nav); else delete g.navigator; [g.addEventListener, g.removeEventListener] = before; }
  store.setItem(KEYED, JSON.stringify(session)); store.setItem(`${KEYED}-code-verifier`, 'x'); forgetSession198(KEYED); same('111: without network the phone forgets the session', [store.getItem(KEYED), store.getItem(`${KEYED}-code-verifier`)], [null, null]);
  const person = { id: 'u1', updated_at: '1', email: 'a', user_metadata: { a: 1 } } as never; same('110: another copy of the same person is the same person', [sameUser198(person, { ...(person as object) } as never), sameUser198(person, { ...(person as object), updated_at: '2' } as never), sameUser198(person, null)], [true, true, false]);
  const fill = (id: string) => { store.clear(); store.setItem('matchrim.local_profile_owner.v1', id); store.setItem('matchrim.scan_history.v1', 'historia'); store.setItem('matchrim_quiz_result', 'test'); store.setItem('matchrim.affinity_feedback.roda', 'si'); keepNote198(id, 'w1', 'nota', '', now); }, seen = () => [store.getItem('matchrim.scan_history.v1'), store.getItem('matchrim_quiz_result'), store.getItem('matchrim.affinity_feedback.roda'), readNote198('u1', 'w1', '', now)];
  fill('u1'); reconcileMatchrimLocalOwner(null, false, true, now); same('111: ended by itself, nothing of theirs is in sight', [seen().slice(0, 3), localAccount198(), isMatchrimLocalOwner(null)], [[null, null, null], null, true]);
  reconcileMatchrimLocalOwner('u1', false, false, now + day); same('111: and it is all back with them', [seen(), localAccount198()], [['historia', 'test', 'si', 'nota'], 'u1']);
  // As AuthContext does it. A refused renewal: the library says SIGNED_OUT twice and then «there was no session».
  const events = (list: string[], leaving: boolean) => list.forEach(event => { const { left, ended } = sessionEnd198(event, false, leaving, localAccount198()); reconcileMatchrimLocalOwner(null, left, ended, now); });
  fill('u1'); events(['SIGNED_OUT', 'SIGNED_OUT', 'INITIAL_SESSION', 'CHECKED'], false); same('111: said twice, still out of sight and not erased', [seen().slice(0, 3), Object.keys(JSON.parse(store.getItem('matchrim.aside198.u1') ?? '{}').kept ?? {}).length > 0], [[null, null, null], true]);
  reconcileMatchrimLocalOwner('u1', false, false, now); same('111: and back with them', seen(), ['historia', 'test', 'si', 'nota']);
  fill('u1'); events(['SIGNED_OUT', 'SIGNED_OUT', 'INITIAL_SESSION'], true); reconcileMatchrimLocalOwner('u1', false, false, now); same('111: with their own tap, erased', seen(), [null, null, null, null]);
  fill('u1'); same('111: a session still there is neither', sessionEnd198('SIGNED_OUT', true, true, 'u1'), { left: false, ended: false });
  fill('u1'); reconcileMatchrimLocalOwner(null, false, true, now); reconcileMatchrimLocalOwner('u2', false, false, now); reconcileMatchrimLocalOwner('u1', false, false, now); same('111: somebody else signing in erases it', seen(), [null, null, null, null]);
  fill('u1'); reconcileMatchrimLocalOwner(null, true, false, now); reconcileMatchrimLocalOwner('u1', false, false, now); same('111: signing out erases it', seen(), [null, null, null, null]);
  fill('u1'); reconcileMatchrimLocalOwner(null, false, true, now); reconcileMatchrimLocalOwner('u1', false, false, now + 31 * day); same('111: and after a month', seen().slice(0, 3), [null, null, null]); store.clear();
  let shown = 'visible'; const heard = new Set<() => void>(), page = { get visibilityState() { return shown; }, addEventListener: (_: string, run: () => void) => heard.add(run), removeEventListener: (_: string, run: () => void) => heard.delete(run) };
  Object.assign(globalThis, { document: page }); (globalThis as unknown as { window: { setTimeout: unknown } }).window ??= globalThis as never; const turn = (value: string) => { shown = value; [...heard].forEach(run => run()); };
  const cut = (times: number, error: Error, leave: boolean) => { let calls = 0; turn('visible'); return againIfAway198(async () => { calls += 1; if (calls <= times) { if (leave) { turn('hidden'); setTimeout(() => turn('visible'), 5); } throw error; } return 'leído'; }).then(value => [value, calls], () => ['falla', calls]); };
  same('112: cut by locking the phone, it is asked again once', [await cut(1, new TypeError('Load failed'), true), await cut(2, new TypeError('Load failed'), true), await cut(1, new TypeError('Load failed'), false), await cut(1, new Error('Error 500'), true)], [['leído', 2], ['falla', 2], ['falla', 1], ['falla', 1]]); same('112: and nothing keeps listening', heard.size, 0);
  const source = (file: string) => readFileSync(file, 'utf8'), menu = source('src/components/wine-import/WineMenuScanner.tsx'), auth = source('src/contexts/AuthContext.tsx'), swift = source('ios/App/App/MatchrimOCRPlugin106.swift');
  ok('110: signed in from the first paint', auth.includes('useState<User | null>(start198?.user ?? null)') && auth.includes('useState(!start198)'));
  ok('110: «Mis vinos» and Home do not wait without network, and read again when it is back', source('src/pages/MyWines.tsx').includes('if (isNative && offline198()) { window.clearTimeout(deadline); setWineLoadFailed(true);') && source('src/pages/Index.tsx').includes("nativeRead && offline198() ? Promise.reject(new Error('OFFLINE'))"));
  ok('112: a photo that could not be read is said and kept', menu.includes("if (outcome198.current === 'failed') unread.push(files[index]);") && menu.includes('native-menu-unread198'));
  ok('115: a refused camera is said, with the way to Ajustes', swift.includes('access == .denied || access == .restricted') && swift.includes('UIApplication.openSettingsURLString') && swift.includes('self.pickPhoto(call)'));
  ok('114: no message in English in the restaurant', source('src/pages/Restaurant.tsx').includes("return 'No se ha podido conectar. Comprueba tu conexión y vuelve a intentarlo: lo que ya está leído se conserva.'")); }
// 113 and 116: what was read and is kept on the phone: the pairings of a restaurant, a shelf, photos still to be read.
{ type Ask = { result?: unknown; onsuccess?: () => void; onupgradeneeded?: () => void }; const bases = new Map<string, Map<string, Map<string, unknown>>>(), soon = (run: () => void) => { setTimeout(run, 0); };
  const base = (stores: Map<string, Map<string, unknown>>) => ({ close() { /* nothing open */ }, objectStoreNames: { contains: (name: string) => stores.has(name) }, createObjectStore: (name: string) => { stores.set(name, new Map()); return { createIndex() { /* 216 */ } }; },
    transaction: () => { let pending = 0; const transaction: { oncomplete?: () => void; objectStore: (name: string) => unknown } = { objectStore: name => { const rows = stores.get(name)!;
      const ask = (work: () => unknown) => { const request: Ask = {}; pending += 1; soon(() => { request.result = work(); request.onsuccess?.(); pending -= 1; soon(() => { if (!pending) { transaction.oncomplete?.(); transaction.oncomplete = undefined; } }); }); return request; };
      return { index: () => ({ getAll: () => ask(() => [] as unknown[]) }), get: (key: string) => ask(() => structuredClone(rows.get(key))), put: (value: unknown, key: string) => { const copy = structuredClone(value); return ask(() => { rows.set(key, copy); return key; }); }, delete: (key: string) => ask(() => { rows.delete(key); }),
        getKey: (key: string) => ask(() => rows.has(key) ? key : undefined), getAllKeys: (range: { from: string; to: string }) => ask(() => [...rows.keys()].filter(key => key >= range.from && key <= range.to)) }; } }; return transaction; } });
  Object.assign(globalThis, { IDBKeyRange: { bound: (from: string, to: string) => ({ from, to }) }, indexedDB: {
    open: (name: string) => { const request: Ask = {}; soon(() => { const fresh = !bases.has(name); if (fresh) bases.set(name, new Map()); request.result = base(bases.get(name)!); if (fresh) request.onupgradeneeded?.(); request.onsuccess?.(); }); return request; },
    deleteDatabase: (name: string) => { const request: Ask = {}; soon(() => { bases.delete(name); request.onsuccess?.(); }); return request; } } });
  const now = 1_800_000_000_000, hour = 3_600_000, any = () => true, held = async (kind: 'shelf' | 'menu-photos', owner: string | null, at = now) => (await readFiles198<string>(kind, owner, any, at))?.data ?? null;
  void keepFiles198('shelf', 'u1', 'uno', now); void keepFiles198('shelf', 'u1', 'dos', now); void keepFiles198('menu-photos', 'u1', 'fotos', now);
  same('116: the last one stays, for that account and for that reader', [await held('shelf', 'u1'), await held('menu-photos', 'u1'), await held('shelf', 'u2'), await held('shelf', null)], ['dos', 'fotos', null, null]);
  same('116: a day the shelf, two hours the photos', [await held('shelf', 'u1', now + 23 * hour), await held('menu-photos', 'u1', now + 3 * hour), await held('menu-photos', 'u1'), await held('shelf', 'u1', now + 25 * hour), await held('shelf', 'u1')], ['dos', null, null, null, null]);
  await keepFiles198('shelf', 'u1', { broken: true }, now); same('116: one that cannot be shown is not offered', [await readFiles198('shelf', 'u1', data => Array.isArray(data), now), await held('shelf', 'u1')], [null, null]);
  await keepFiles198('shelf', 'u1', 'tres', now); await dropFiles198('shelf', 'u1'); same('116: saved, it is no longer offered', await held('shelf', 'u1'), null);
  const page = globalThis.localStorage; page.clear(); page.setItem('matchrim.local_profile_owner.v1', 'u1'); await keepFiles198('shelf', 'u1', 'mía', now);
  reconcileMatchrimLocalOwner(null, false, true, now); same('116: a session that ends by itself leaves it for its person', await held('shelf', 'u1'), 'mía');
  reconcileMatchrimLocalOwner('u1', false, false, now); same('116: who finds it', await held('shelf', 'u1'), 'mía');
  reconcileMatchrimLocalOwner(null, true, false, now); same('116: signing out erases it', await held('shelf', 'u1'), null);
  await keepFiles198('shelf', 'u1', 'mía', now); page.setItem('matchrim.local_profile_owner.v1', 'u1'); reconcileMatchrimLocalOwner('u2', false, false, now); same('116: and so does somebody else', await held('shelf', 'u1'), null); page.clear();
  await keepFiles198('menu-unread', 'u1', [new Blob(['a'])], now); same('112: a photo without reading comes back with its list, for a day', [(await readFiles198<Blob[]>('menu-unread', 'u1', arePhotos198, now + 20 * hour))?.data.length, arePhotos198([]), arePhotos198(['a'])], [1, false, false]); await dropFiles198('menu-unread', 'u1');
  const row = (id: string, kind: string) => ({ id, kind, name: id }), session = { ...createRestaurantSession91(), rows: [row('f1', 'food'), row('w1', 'wine')], pairs: [{ foodId: 'f1', wineId: 'w1' }, { foodId: 'f1', wineId: 'gone' }], pairWarnings: ['aviso'] } as unknown as RestaurantSession91;
  await writeRestaurantSession91('u1', session); const back = await readRestaurantSession91('u1');
  same('113: the pairings are still there, the ones whose wine is', [back?.pairs.map(pair => pair.wineId), back?.pairWarnings], [['w1'], ['aviso']]);
  await writeRestaurantSession91('u1', { ...session, pairs: [] }); same('113: without pairings, no warnings either', (await readRestaurantSession91('u1'))?.pairWarnings, []);
  const shelf = readFileSync('src/components/wine-import/MultiWineLabelScanner.tsx', 'utf8');
  ok('116: a bottle already saved is marked in what is kept', shelf.includes("results[index]?.status === 'saved' ? group.regionIds.map(id => [id, batchRef.current?.had198?.[index] ?? 'wishlist'] as const)") && shelf.includes('size, saved, file: lastFileRef.current } satisfies Shelf198')); }
// 117: several wines at once: what the person already has is not repeated, nor one whose saving was cut.
{ const wines = [{ nombre: 'Uno', productor: 'B', anada: 2019 }, { nombre: 'Dos', productor: 'B', anada: null }, { nombre: 'Tres', productor: 'B', anada: 2020 }], mine = (id: string, name: string, status: string, vintage: number | null = null) => ({ id, name, producer: 'B', vintage, status, rating: null });
  const first = beforeSaving198({ wines, results: [] }, [mine('a', 'Uno', 'tasted', 2019), mine('x', 'Tres', 'wishlist', 2011)], 'u1'); same('117: the one they had is not added; another vintage is another wine', [first.results.map(result => result?.status), first.had], [['saved', undefined, undefined], ['tasted']]);
  const cut = beforeSaving198({ wines, results: [{ status: 'saved', rowId: 'a', ownerId: 'u1' }, { status: 'ambiguous' }, undefined] }, [mine('d', 'Dos', 'wishlist')], 'u1'); same('117: cut half-way and it was there', [cut.results.map(result => result?.status), cut.had], [['saved', 'saved', undefined], []]);
  same('117: cut half-way and it was not', beforeSaving198({ wines, results: [undefined, { status: 'ambiguous' }, { status: 'rejected' }] }, [], 'u1').results.map(result => result?.status), [undefined, undefined, 'rejected']);
  same('117: one just saved in the same go is not «one you already had»', beforeSaving198({ wines: [{ nombre: 'Uno', productor: 'B', anada: 2019 }, { nombre: 'Uno', productor: 'B', anada: null }], results: [{ status: 'saved', rowId: 'n', ownerId: 'u1' }, { status: 'ambiguous' }] }, [mine('n', 'Uno', 'wishlist', 2019)], 'u1').results.map(result => result?.status), ['saved', undefined]);
  same('117: two wines with one name do not share a row', beforeSaving198({ wines: [{ nombre: 'Uno', productor: 'B', anada: 2018 }, { nombre: 'Uno', productor: 'B', anada: 2019 }], results: [] }, [mine('a', 'Uno', 'collection')], 'u1').results.map(result => result?.status), ['saved', undefined]);
  same('117: names with commas, brackets and quotes', namesIn198(['Uno, el (bueno)', 'Dos "Alto"', 'Dos "Alto"']), '("Uno, el (bueno)","Dos \\"Alto\\"")');
  same('117: what is said', [savedSaid198([], 1), savedSaid198([], 3), savedSaid198(['tasted'], 1), savedSaid198([undefined, 'collection', undefined], 3), savedSaid198(['tasted', 'wishlist'], 3), savedSaid198(['tasted', 'wishlist'], 2)],
    ['Vino guardado en Por probar', '3 vinos guardados en Por probar', 'Ya lo tenías en Probados', '2 vinos guardados en Por probar. Otro ya lo tenías en casa', '1 vino guardado en Por probar. Otros 2 ya los tenías', 'Ya los tenías todos en Mis vinos']); }
{ const asks = readFileSync('src/components/SessionExpired198.tsx', 'utf8'); ok('111: the end of the session is asked once, not on every screen', asks.includes('}, [expired198, user]);') && !/\[[^\]]*navigate[^\]]*\]\)/.test(asks)); }
// 119: eating at home. What is written is a dish, the bottles at home are the list to choose from, and the server takes both as they are.
{ const home = (id: string, name: string, vintage: number | null, quantity: number | null, more: object = {}) => ({ id, name, producer: 'Bodega', vintage, region: 'Rioja', country: 'España', grape_varieties: ['Tempranillo', 'Graciano'], quantity, rating: null, place_details: { wine_type: 'tinto' }, ...more });
  const cellar = [home('a', 'Uno', 2018, 2), home('b', ' uno ', 2018, 1, { rating: 'love' }), home('c', 'Dos', null, null, { region: null, country: null, grape_varieties: null, place_details: null, producer: null }), home('d', '', 2020, 1), home('e', 'Tres', 2020, 0)], { rows } = homeRows198(cellar);
  same('119: one line per wine, with its bottles added up and what was said of either copy', rows.map(row => [row.row.id, row.ids, row.row.name, row.row.vintage, row.quantity, row.wine.rating]), [['home-a', ['a', 'b'], 'Uno', '2018', 3, 'love'], ['home-c', ['c'], 'Dos', undefined, 1, null]]);
  same('119: what helps to choose travels with it', rows.map(row => row.row.sourceText), ['Uno · Bodega · 2018 · tinto · Rioja · España · Tempranillo, Graciano', 'Dos']);
  same('119: dishes as they are written, once each, and no more than fit', [addDish198([], '  Cordero   asado '), addDish198(['Cordero asado'], 'cordero ASADO'), addDish198(['Uno'], '  '), addDish198(['1', '2', '3', '4'], '5')], [['Cordero asado'], ['Cordero asado'], ['Uno'], ['1', '2', '3', '4']]);
  const food = dishRows198(['Cordero asado']), ask = (wines: typeof rows) => parseRestaurantRequest91({ operation: 'rank', foods: food, wines: wines.map(row => row.row), selectedFoodId: food[0].id, service: 'any' }) as { foods: unknown[]; wines: Array<{ name: string }> };
  same('119: the server takes them', [ask(rows).foods.length, ask(rows).wines.map(wine => wine.name)], [1, ['Uno', 'Dos']]);
  const odd = homeRows198([home('x', 'Malbec', 2020, 1, { region: 'La Consulta' }), home('y', 'Solo viernes', 2020, 1), home('z', 'Vermut Rojo', null, 1)]); same('119: a bottle at home is there, whatever its name looks like; what is no wine is said', [ask(odd.rows).wines.length, odd.rows.map(row => restaurantRowPolicy91(row.row).pairingAllowed), odd.others], [2, [true, true], ['Vermut Rojo']]);
  same('119: nothing of the account travels', Object.keys(rows[0].row).sort(), ['availability', 'description', 'id', 'kind', 'manual', 'name', 'producer', 'sourceText', 'vintage']);
  const pair = (wineId: string, missing: string[] = []) => ({ foodId: 'dish-0', wineId, band: 'strong' as const, positives: ['Va bien.'], frictions: [], missing, evidence: 'model_inference' as const }), hour = 3_600_000, at = Date.now();
  const first = dinnerWith198({ ...NO_DINNER198, dishes: ['Cordero asado', 'Tarta'] }, 'Cordero asado', rows, [pair('home-a', ['Lo has añadido tú; no sale de la carta.', 'Has dicho que hoy lo tienen; confírmalo al pedir.', 'Depende de la salsa.']), pair('otro')], at);
  same('119: the answer, without what the server says of a menu', first.pairs, [{ dish: 'Cordero asado', wine: rows[0].key, id: 'a', band: 'strong', positives: ['Va bien.'], frictions: [], missing: ['Depende de la salsa.'] }]);
  same('119: a dish not asked yet is pending, not «none goes with it»', [dinnerNow198(first, rows).map(item => item.dish), pendingDishes198(first), dinnerChanged198(first, rows), dishesToAsk198(first, rows)], [['Cordero asado'], ['Tarta'], 'dishes', ['Tarta']]);
  const dinner = dinnerWith198(first, 'Tarta', rows, [], at); same('119: the second answer stays beside the first; one without wines says so', [dinnerNow198(dinner, rows).map(item => [item.dish, item.wines.length, item.gone]), dinnerChanged198(dinner, rows), dishesToAsk198(dinner, rows)], [[['Cordero asado', 1, false], ['Tarta', 0, false]], null, ['Cordero asado', 'Tarta']]);
  const now = (wines: readonly HomeWine198[]) => { const list = homeRows198(wines).rows; return [dinnerNow198(dinner, list).slice(0, 1).map(item => [item.wines.map(wine => [wine.home.wine.name, wine.home.quantity]), item.gone])[0], dinnerChanged198(dinner, list)]; };
  same('119: a bottle opened is one less', now([home('a', 'Uno', 2018, 1), cellar[2]]), [[[['Uno', 1]], false], null]);
  same('119: the last one leaves with its pair, and it is said', now([cellar[2]]), [[[], true], 'wines']);
  same('119: a copy deleted does not take the wine with it', now([cellar[1], cellar[2]]), [[[[' uno ', 1]], false], null]);
  same('119: a wine whose name was corrected is still at home, and it is asked again', now([home('a', 'Uno Reserva', 2018, 2), cellar[2]]), [[[['Uno Reserva', 2]], false], 'wines']);
  same('119: its kind, its zone or a new bottle also count', [now([home('a', 'Uno', 2018, 3, { place_details: { wine_type: 'blanco' } }), cellar[2]])[1], now([home('a', 'Uno', 2018, 3, { region: 'Navarra' }), cellar[2]])[1], now([...cellar, home('f', 'Nuevo', 2021, 1)])[1]], ['wines', 'wines', 'wines']);
  same('119: with other wines, everything is asked again and nothing old stays', dinnerWith198(dinner, 'Tarta', homeRows198([cellar[2]]).rows, [], at).asked?.dishes, ['Tarta']);
  same('119: a dish taken off leaves with its answer', dinnerNow198({ ...dinner, dishes: ['Tarta'] }, rows).map(item => item.dish), ['Tarta']);
  const store = new Map<string, string>(), before = globalThis.localStorage; Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { getItem: (key: string) => store.get(key) ?? null, setItem: (key: string, value: string) => { store.set(key, String(value)); }, removeItem: (key: string) => { store.delete(key); }, key: (index: number) => [...store.keys()][index] ?? null, get length() { return store.size; } } });
  keepDinner198('u1', dinner); same('119: kept for the meal and for that account', [readDinner198('u1', at + hour).pairs.length, readDinner198('u2', at + hour).pairs.length, readDinner198('u1', at + 9 * hour).dishes.length], [1, 0, 0]);
  const old = { ...dinner, asked: { ...dinner.asked!, at: at - 7.5 * hour } }; keepDinner198('u1', { ...old, dishes: [...old.dishes, 'Postre'] }); same('119: touching the dishes does not make lunch last until breakfast', [readDinner198('u1', at).dishes.length, readDinner198('u1', at + hour).dishes.length, dinnerOver198(old, at), dinnerOver198(old, at + hour)], [3, 0, false, true]);
  keepDinner198('u1', { ...dinner, dishes: [] }); same('119: without dishes nothing is kept', readDinner198('u1').dishes, []);
  same('119: a door says its side; «last» is the last one, and a restaurant at first', [askedPlace198({ place198: 'last' }), (keepPlace198('home'), askedPlace198({ place198: 'last' })), askedPlace198(null), askedPlace198({ place198: 'home' })], ['restaurant', 'home', 'restaurant', 'home']); Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: before });
  const long = Array.from({ length: 4 }, (_, i) => `Cordero asado con patatas número ${i}`), asked = [buyQuestion198(['Cordero asado']), buyQuestion198(long), buyQuestion198(['a'.repeat(60) + ' ' + 'b'.repeat(140)])];
  same('119: aiRIM gets whole dishes', [asked[0], asked.every(text => text.length <= 120 && text.endsWith('?')), asked[1].endsWith('número 1?')], ['¿Qué vino compro para Cordero asado?', true, true]);
  const batches = planRestaurantRanking91(food, homeRows198(Array.from({ length: 150 }, (_, i) => home(`w${i}`, `Vino ${i}`, 2020, 1))).rows.map(row => row.row), { selectedFoodId: food[0].id, service: 'any' }); same('119: a big cellar is asked in parts, none left out', batches.map(batch => batch.wines.length), [120, 30]);
  const page = readFileSync('src/pages/Restaurant.tsx', 'utf8'), view = readFileSync('src/components/HomeDinner198.tsx', 'utf8'); ok('119: home and restaurant share nothing', !/restaurantSession91/.test(view) && !/useHomeWines198|homeRows198/.test(page)); }
// 120: a line of the list read wrong is corrected in its own sheet, and only what was touched changes.
{ const line = { nombre: 'Punta le Loro-', productor: null, anada: 2019, region: 'Rioja', tipo: 'tinto' }, draft = lineDraft198(line);
  same('120: nothing touched, nothing changed', checkLine198(line, draft, 2026), { ok: true, fix: {} });
  same('120: the name and the winery', checkLine198(line, { ...draft, name: ' Puntalloro ', producer: 'Bodega X' }, 2026), { ok: true, fix: { nombre: 'Puntalloro', productor: 'Bodega X' } });
  same('120: a line without a year', checkLine198(line, { ...draft, vintage: '' }, 2026), { ok: true, fix: { anada: null } });
  same('120: without a name it is not saved', checkLine198(line, { ...draft, name: '  ' }, 2026), { ok: false, field: 'name', message: 'Escribe el nombre del vino.' });
  same('120: nor with a year that is not one', (checkLine198(line, { ...draft, vintage: '2091' }, 2026) as { field?: string }).field, 'vintage');
  same('120: the year alone does not undo the wine chosen by hand; the name does', [sameWineLine198(line, { anada: 2020 }), sameWineLine198(line, { nombre: 'Otro' }), sameWineLine198(line, {})], [true, false, false]);
  same('120: a kind Winerim does not name is left as it was read', checkLine198({ ...line, tipo: 'naranja' }, lineDraft198({ ...line, tipo: 'naranja' }), 2026), { ok: true, fix: {} }); }
console.log(`ux198: ${count} comprobaciones correctas`);
