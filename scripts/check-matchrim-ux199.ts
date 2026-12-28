// 199: que un dato guardado roto no deje a nadie sin pantalla, y que el sitio del móvil no se acabe para lo que importa.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

class Box { map = new Map<string, string>(); most = Infinity;
  get length() { return this.map.size; } key(i: number) { return [...this.map.keys()][i] ?? null; }
  used() { return [...this.map].reduce((n, [k, v]) => n + k.length + v.length, 0); } }
const keys = (box: Box) => [...box.map.keys()];
class Storage { box = new Box();
  constructor() { return new Proxy(this, { ownKeys: target => keys(target.box), getOwnPropertyDescriptor: (target, key) => target.box.map.has(String(key)) ? { enumerable: true, configurable: true, value: target.box.map.get(String(key)) } : Reflect.getOwnPropertyDescriptor(target, key) }); }
  getItem(key: string) { return this.box.map.get(key) ?? null; } removeItem(key: string) { this.box.map.delete(key); } clear() { this.box.map.clear(); }
  setItem(key: string, value: string) { const old = this.box.map.get(key), next = this.box.used() - (old === undefined ? 0 : key.length + old.length) + key.length + String(value).length;
    if (next > this.box.most) throw new Error('QuotaExceededError'); this.box.map.set(key, String(value)); } }
Object.assign(globalThis, { Storage, localStorage: new Storage(), sessionStorage: new Storage() });
const store = globalThis.localStorage as unknown as Storage;
const { dropCopies199, heal199, isCopy199 } = await import('../src/utils/heal199');
const { installRoom199 } = await import('../src/utils/room199');
const { listSavedMenus162, menuLines199, removeSavedMenu162, saveMenu162 } = await import('../src/utils/savedMenus162');
const { getScannedWines139 } = await import('../src/utils/scannedWines139');
const { guessWineType154 } = await import('../src/utils/wineTypeGuess154');
const { pilotFeedbackHref130 } = await import('../src/utils/pilotFeedback130');
const { placeMapUrl162 } = await import('../src/utils/places162');

let count = 0; const ok = (name: string, value: unknown) => { assert.ok(value, name); count += 1; };
const same = (name: string, actual: unknown, expected: unknown) => { assert.deepEqual(actual, expected, name); count += 1; };
const OWNER = '00000000-0000-4000-8000-00000000a133';

// 121: what can be asked for again, and nothing else.
{ const copies = ['matchrim.store_search.v2', 'matchrim.store_batch_off.v1', 'matchrim.store_browse.v1', 'matchrim.store_detail.v2', 'matchrim.home_wines.v1', 'matchrim.home192.v1', 'matchrim.wine_types154', `matchrim.cellar198.${OWNER}.tasted`];
  const mine = [`matchrim.saved_menus.v1.${OWNER}`, 'matchrim.scanned_wines.v1', `matchrim.note_draft198.${OWNER}.w1`, `matchrim.quiz_progress198.${OWNER}`, `matchrim.last_reading198.wine-menu.${OWNER}`, 'matchrim.pending_retry196', 'matchrim_quiz_result', 'matchrim_quiz_answers',
    'sb-cbjynrbvrhcmpaojmqdp-auth-token', 'matchrim.local_profile_owner', 'matchrim.scan_privacy_notice.openai-local.v4', 'matchrim.cata185.v1', `matchrim.affinity_feedback.${OWNER}`, 'matchrim.home_place198'];
  same('121: the copies', copies.map(isCopy199), copies.map(() => true)); same('121: never what the person wrote, saved or needs to stay signed in', mine.filter(isCopy199), []);
  for (const key of [...copies, ...mine]) store.setItem(key, 'x');
  const at = Date.UTC(2026, 11, 23, 12), lists = ['matchrim.home192.v1', `matchrim.cellar198.${OWNER}.tasted`], fill = () => { for (const key of [...copies, ...mine]) store.setItem(key, 'x'); };
  ok('121: the first failure is healed', heal199(false, at)); same('121: the lists stay: without network they are all there is', keys(store.box).sort(), [...mine, ...lists].sort());
  same('121: if it fails again it is told', heal199(false, at + 3_000), false); same('121: the lists go then, and nothing of the person does', keys(store.box).sort(), [...mine].sort());
  fill(); ok('121: later it is tried again', heal199(false, at + 70_000)); same('121: without network the lists never go', [heal199(true, at + 73_000), lists.every(key => store.getItem(key))], [false, true]);
  for (const key of copies) store.removeItem(key); for (const key of lists) store.setItem(key, 'x'); same('121: with only the lists kept, without network nothing is dropped', [heal199(true, at + 200_000), lists.every(key => store.getItem(key))], [false, true]); ok('121: with network they are what goes first', heal199(false, at + 201_000));
  fill(); ok('121: a clock set back does not lock it', heal199(false, at - 5_000)); same('121: with nothing left to drop it is told at once', [dropCopies199(), dropCopies199(true), heal199(false, at + 900_000)], [0, 2, false]); store.clear(); }

// 122: the five megabytes of the phone.
{ installRoom199(); store.box.most = 400; store.setItem('matchrim.home192.v1', 'h'.repeat(20));  store.setItem('matchrim.store_search.v2', 'x'.repeat(300));
  store.setItem('sb-cbjynrbvrhcmpaojmqdp-auth-token', 's'.repeat(200)); same('122: the renewed session fits: the copies give way, the lists only if needed', keys(store.box), ['matchrim.home192.v1', 'sb-cbjynrbvrhcmpaojmqdp-auth-token']);
  store.setItem('matchrim.store_browse.v1', 'z'.repeat(20)); store.setItem('matchrim.scanned_wines.v1', 'y'.repeat(110)); same('122: needed', keys(store.box), ['sb-cbjynrbvrhcmpaojmqdp-auth-token', 'matchrim.scanned_wines.v1']); store.removeItem('matchrim.scanned_wines.v1');
  assert.throws(() => store.setItem('matchrim.scanned_wines.v1', 'y'.repeat(300))); count += 1; same('122: with nothing to give way it fails as always, and nothing else is lost', store.getItem('sb-cbjynrbvrhcmpaojmqdp-auth-token')?.length, 200);
  store.setItem('matchrim.store_browse.v1', 'z'.repeat(50)); assert.throws(() => store.setItem('matchrim.store_search.v2', 'x'.repeat(300))); count += 1; ok('122: a copy does not push another out', store.getItem('matchrim.store_browse.v1')); store.box.most = Infinity; store.clear(); }
{ const place = (name: string) => ({ name, address: '', lat: null, lng: null }), line = (n: number) => ({ nombre: `Vino ${n}`, razon: 'r'.repeat(480) }), lines = [...Array(100)].map((_, n) => line(n)); let saved = 0;
  for (let i = 0; i < 40; i += 1) { if (!saveMenu162(OWNER, place(`Casa ${i}`), lines, 1_000 + i)) break; saved += 1; }
  ok('122: the saved lists leave room for the rest', saved > 25 && saved < 32 && (store.getItem(`matchrim.saved_menus.v1.${OWNER}`)?.length ?? 0) <= 1_500_000); same('122: the ones kept are all there', listSavedMenus162(OWNER).length, saved);
  const last = listSavedMenus162(OWNER)[0]; ok('122: correcting one that is already kept still works', saveMenu162(OWNER, last.place, [...lines.slice(1), { nombre: 'Corregido', razon: 'r'.repeat(900) }], 9_000, last.id)); same('122: and does not add another', listSavedMenus162(OWNER).length, saved);
  removeSavedMenu162(OWNER, listSavedMenus162(OWNER)[3].id); ok('122: removing one makes room', saveMenu162(OWNER, place('Nueva'), lines, 9_500)); store.clear(); }

// 121: what is read from the phone or arrives with a hole in it.
{ const key = `matchrim.saved_menus.v1.${OWNER}`, menu = (id: string, wines: unknown) => ({ id, at: 5, place: { name: 'Casa' }, wines });
  store.setItem(key, JSON.stringify([menu('a', [null, { nombre: 'Uno' }, 7, 'x', []]), menu('b', [null]), menu('c', {}), null, 7])); same('121: the lines that are not wines are left out', listSavedMenus162(OWNER).map(item => [item.id, item.wines.length]), [['a', 1]]);
  const whole = { nombre: 'Uno', tipo: 'tinto', uvas: ['Mencía'], productor: null, anada: 2019, precio: 12 }; ok('121: a good line is the same one', menuLines199([whole])[0] === whole);
  same('121: a field that is not what it should be counts as not read', menuLines199([{ ...whole, tipo: 7, uvas: 'Mencía', dudas: null, region: {} }]), [{ ...whole, tipo: null, uvas: [], dudas: null, region: null }]);
  Object.assign(globalThis, { window: globalThis }); store.setItem('matchrim.scanned_wines.v1', JSON.stringify({ [OWNER]: [{ name: 'Roto', winery: 7, at: 1 }, { name: 'Roto', vintage: {}, at: 1 }, { name: 'Bien', winery: null, vintage: '2019', at: 1 }] }));
  same('121: a scan badly noted does not take Inicio down', getScannedWines139(OWNER).map(item => item.name), ['Bien']);
  same('121: a grape that is not there', [guessWineType154('Casa', [null, 'Verdejo'] as unknown as string[]), guessWineType154('Casa', 'Verdejo' as unknown as string[]), guessWineType154('Casa', null)], ['blanco', null, null]);
  ok('121: a place without its position is searched by its name', /Casa%20Lucio|Casa\+Lucio/.test(placeMapUrl162({ name: 'Casa Lucio', address: '' } as never)) && !/undefined|NaN/.test(placeMapUrl162({ name: 'Casa Lucio', address: '' } as never))); }

// 121: what the person reads and what reaches the team.
{ const mail = decodeURIComponent(pilotFeedbackHref130({ where: 'fallo', failure: `/my-wines · Cannot read\n properties ${'x'.repeat(500)}` })); ok('121: the message says where it failed', /^mailto:hola@winerim\.com\?subject=Matchrim beta: una pantalla ha fallado&body=¿Qué estabas haciendo\?/.test(mail) && /Para el equipo: \/my-wines · Cannot read properties x+…$/.test(mail)); ok('121: and is short', mail.length < 460);
  const usual = decodeURIComponent(pilotFeedbackHref130({ where: 'perfil' })); ok('121: the usual one does not change', /subject=Matchrim beta: comentario/.test(usual) && /Puedes adjuntar una foto/.test(usual));
  const boundary = readFileSync(new URL('../src/components/AppErrorBoundary.tsx', import.meta.url), 'utf8'), native = boundary.slice(boundary.indexOf("data-testid=\"screen-failed199\""), boundary.indexOf('</main>;')); ok('121: on iOS the failure is told in plain words', /Esta pantalla ha fallado/.test(native) && /El fallo es nuestro/.test(native) && !/\{this\.state\.message\}/.test(native));
  const app = readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8'); ok('121: the account and the language are inside a boundary too', app.lastIndexOf('<AppErrorBoundary>') < app.lastIndexOf('<QueryClientProvider') && app.lastIndexOf('</AppErrorBoundary>') > app.lastIndexOf('</QueryClientProvider>') && app.lastIndexOf('<AppErrorBoundary>') > app.indexOf('function App()')); }
// 123: the day a person picks, wherever they are (this file is run in several zones: see TZ below).
{ const { dayKey199, dayText199, shortDay199 } = await import('../src/utils/day199'); const { winesCsv191 } = await import('../src/utils/exportWines191');
  for (const kept of ['2026-12-24', '2026-12-24T00:00:00+00:00', '2026-12-24T00:00:00Z', '2026-12-24 00:00:00+00', '2026-12-24T00:00:00.000Z']) { same(`123: the day picked (${kept}, ${process.env.TZ ?? 'here'})`, [dayKey199(kept), dayText199(kept)], ['2026-12-24', '24 de diciembre de 2026']); }
  const now = new Date(2026, 11, 24, 0, 30); same('123: half past midnight is already the new day', [dayKey199(now.toISOString()), dayText199(now.toISOString())], ['2026-12-24', '24 de diciembre de 2026']);
  same('123: without a day, nothing', [dayKey199(null), dayKey199(''), dayKey199('ayer'), dayText199(undefined), dayKey199(7 as unknown as string)], [null, null, null, null, null]);
  ok('123: the file too', /;2026-12-24;/.test(winesCsv191([{ name: 'Uno', consumption_date: '2026-12-24T00:00:00+00:00', price: 9 }])));
  const dec = new Date(2026, 11, 12, 21).getTime(); same('123: a list says its year when it is not this one', [shortDay199(dec, new Date(2026, 11, 30).getTime()), shortDay199(dec, new Date(2027, 0, 2).getTime())], ['12 dic', '12 dic 2026']); }
// 124: sending a wine to somebody.
{ const { sendWine199, wineLink199, wineMessage199 } = await import('../src/utils/shareWine199');
  same('124: what is said', [wineMessage199({ name: 'Imperial Reserva', producer: 'CVNE', vintage: 2018, region: 'Rioja', loved: true }), wineMessage199({ name: 'Imperial Reserva', producer: 'CVNE', vintage: '2018', region: 'Rioja' }), wineMessage199({ name: ' Fino  en Rama ' })],
    ['Me encantó este vino: Imperial Reserva 2018, de CVNE (Rioja).', 'Mira este vino: Imperial Reserva 2018, de CVNE (Rioja).', 'Mira este vino: Fino en Rama.']);
  same('124: nothing twice', [wineMessage199({ name: 'Viña Tondonia Reserva 2011', producer: 'VIÑA TONDONIA', vintage: 2011, region: 'Rioja' }), wineMessage199({ name: 'Viña Ardanza', producer: 'La Rioja Alta', vintage: 'NV', region: 'Rioja' })], ['Mira este vino: Viña Tondonia Reserva 2011 (Rioja).', 'Mira este vino: Viña Ardanza, de La Rioja Alta.']);
  same('124: never two vintages', wineMessage199({ name: 'Pintia 2016', producer: 'Pintia', vintage: 2021 }), 'Mira este vino: Pintia 2016.');
  same('124: the page of Winerim, or none', [wineLink199({ id: 20740, slugname: 'Imperial-Reserva' }), wineLink199({ id: '20740', slugname: 'x' }), wineLink199({ id: 7, slugname: '../x' }), wineLink199(null)], ['https://web.winerim.com/matchrim/store/20740/Imperial-Reserva', null, null, null]);
  same('124: never the page of another vintage', [[2020, '2018'], [2018, '2018'], [2018, null], [null, '2018']].map(([mine, theirs]) => Boolean(wineLink199({ id: 1, slugname: 'x', vintage: theirs }, mine))), [false, true, true, true]);
  const said: unknown[] = [], nav = (share: unknown, copied?: string[]) => Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { share, clipboard: copied ? { writeText: async (text: string) => { copied.push(text); } } : undefined } });
  const wine = { name: 'Imperial Reserva', producer: 'CVNE', vintage: 2018, personal_note: 'para María', price: 30 }, link = 'https://web.winerim.com/matchrim/store/20740/Imperial-Reserva';
  nav(async (data: unknown) => { said.push(data); }); same('124: sent', await sendWine199(wine, link), 'sent'); same('124: nothing of the person goes', said, [{ title: 'Imperial Reserva', text: 'Mira este vino: Imperial Reserva 2018, de CVNE.', url: link }]);
  same('124: without a page there is no address', [await sendWine199(wine, null), Object.keys(said[1] as object)], ['sent', ['title', 'text']]);
  nav(async () => { throw Object.assign(new Error('x'), { name: 'AbortError' }); }); same('124: closing the sheet is not a failure', await sendWine199(wine, link), 'cancelled');
  const copied: string[] = []; nav(async () => { throw Object.assign(new Error('x'), { name: 'NotAllowedError' }); }, copied); same('124: if the sheet does not open it is copied', [await sendWine199(wine, link), copied[0]], ['copied', `Mira este vino: Imperial Reserva 2018, de CVNE. ${link}`]);
  nav(undefined); same('124: and if not even that, it is said', await sendWine199(wine, link), 'failed'); }

// A list asked for before a save and answered after it: it is neither kept nor given to whoever asks next.
{ const { createReadCache174 } = await import('../src/utils/readCache174'); let rows = 1; const waiting: Array<() => void> = [], told: string[] = []; const url = 'https://x.supabase.co/rest/v1/user_wines?select=id';
  const cache = createReadCache174((async (_input: unknown, init?: RequestInit) => { if (init?.method === 'POST') { await new Promise<void>(resolve => waiting.push(resolve)); rows += 1; return new Response(null, { status: 201 }); } const seen = rows; await new Promise<void>(resolve => waiting.push(resolve)); return new Response(String(seen)); }) as typeof fetch, Date.now, (table, { state }) => { if (state !== 'leaving') told.push(table); }); // 205: it is also said before leaving, to whoever keeps opinions
  const go = async () => { waiting.splice(0).forEach(run => run()); await new Promise(resolve => setTimeout(resolve, 5)); }, text = async (reply: Promise<Response>) => (await reply).text();
  const before = text(cache.fetch(url)), save = cache.fetch(url, { method: 'POST' }), during = text(cache.fetch(url)); await go(); await save; await go(); same('the old lists reach whoever asked for them', [await before, await during], ['1', '1']);
  const after = text(cache.fetch(url)); await go(); same('and the next one asks again', await after, '2'); same('that one is remembered', await text(cache.fetch(url)), '2'); same('the search is told once, when it is done', told, ['user_wines']); }
console.log(`ux199: ${count} comprobaciones correctas`);
