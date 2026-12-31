/* eslint-disable @typescript-eslint/no-explicit-any -- The real sources run in a VM with a controlled clock, network and hooks. */
// 202, Perfil y test: lo que se ha hecho más rápido no puede cambiar nada más.
// Se ejecutan los archivos de verdad (Profile.tsx, useQuizResults.ts, wineMap164.ts) con un reloj y una red de mentira, y se
// comparan con los de la 201 (9505a6f): en la web, igual paso a paso; en el iPhone, el mismo resultado, antes y sin parpadeos.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
import { Capacitor } from '@capacitor/core';
import { matchRegion164, nearby164, tastedMap164, type Region164 } from '../src/utils/wineMap164';
import { cellarTrainingRows, makeCellarCatalogEvidence } from '../src/utils/bodegaAffinity';
import * as profileUtils from '../src/utils/profileUtils';
import * as classifier from '../src/lib/winerimClassifier';
import * as learning from '../src/utils/matchrimLearningPlatform';
import * as aggregation from '../src/utils/winerimDataAggregation';
import * as moved from '../src/utils/movedBy202';
import * as story214 from '../src/utils/tasteStory214'; // 214
import * as level214 from '../src/utils/wineLevel188';
import * as own214 from '../src/utils/ownWines197';
import * as evolution from '../src/utils/evolution164';
import * as grapes from '../src/utils/profileGrapes168';
import * as home from '../src/utils/homeWines193';
import * as rows199 from '../src/utils/allRows199';
import * as styleFacts from '../src/utils/styleFacts175';
import * as tasteStyles from '../src/utils/tasteStyles205'; import * as leaning from '../src/utils/typeLeaning195'; import * as ratedKept from '../src/utils/ratedKept205';
import * as summary from '../src/utils/nativeTasteSummary240';

const root = new URL('../', import.meta.url), BEFORE = '9505a6f';
const now = (path: string) => readFileSync(new URL(path, root), 'utf8');
const old = (path: string) => execFileSync('git', ['show', `${BEFORE}:${path}`], { cwd: root, encoding: 'utf8', maxBuffer: 1e8 });
let count = 0;
const test = async (name: string, run: () => unknown) => { await run(); count += 1; console.log('  ok ' + name); };
// Azar repetible.
let seed = 20261227; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2 ** 32; };
const pick = <T,>(list: readonly T[]) => list[Math.floor(rnd() * list.length)];

// ---------------------------------------------------------------- 1. «Tu mapa del vino»
const regions = (JSON.parse(now('src/assets/map164/regions164.json')) as any[]).map(([name, country, deeplink, tier, parent, lon, lat, extent]) =>
  ({ name, country, deeplink, tier, parent, lon, lat, extent })) as Region164[];
// Lo que hacía la 201, tal cual, salvo que el nombre de cada zona se limpia una vez y se guarda por su posición.
const helpers = (() => { const text = old('src/utils/wineMap164.ts'), file = ts.createSourceFile('m.ts', text, ts.ScriptTarget.Latest, true);
  const wanted = file.statements.filter(node => ts.isVariableStatement(node) && ['norm', 'PREFIX', 'clean', 'COUNTRY', 'country'].includes(node.declarationList.declarations[0].name.getText(file)));
  assert.equal(wanted.length, 5);
  return new Function(ts.transpileModule(wanted.map(node => node.getText(file)).join('\n') + '\nreturn { norm, clean, country };', { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText)() as
    { norm: (value: string) => string; clean: (value: string) => string; country: (value?: string | null) => string | null }; })();
const tidy = regions.map(region => helpers.norm(region.name));
const before164 = (regionText?: string | null, countryText?: string | null): Region164 | null => {
  if (!regionText) return null;
  const wanted = helpers.country(countryText), order = (region: Region164) => region.tier === 1 ? 0 : region.tier === 2 ? 1 : 2;
  for (const part of [regionText, ...regionText.split(/[,;/>|·]/)].map(helpers.clean).filter(text => text.length >= 3)) {
    const same = regions.filter((_, index) => tidy[index] === part);
    const inCountry = wanted ? same.filter(region => helpers.norm(region.country) === wanted) : same;
    const pool = inCountry.length ? inCountry : wanted ? [] : same;
    if (!pool.length) continue;
    if (!wanted && new Set(pool.map(region => region.country)).size > 1) continue;
    return [...pool].sort((a, b) => order(a) - order(b))[0];
  }
  return null;
};
const COUNTRIES = [null, undefined, '', 'España', 'ES', 'Spain', 'Francia', 'fr', 'Italia', 'Portugal', 'US', 'Estados Unidos', 'Nueva Zelanda', 'Marte'];
// 204: a zone with two names is found by either («Priorat / Priorato»), and some by their name in Spanish: only those may differ from the 201.
const NAMED204 = new Set(['Jerez-Xeres-Sherry', 'Vinos de Madrid', 'Las Islas Canarias', 'Bourgogne', 'Bordeaux', 'Champagne', 'Alsace', 'Côtes de Provence', 'Mosel', 'Piemonte', 'Napa Valley']);
const same204 = (now: Region164 | null, was: Region164 | null, what: string) => { if (now !== was) assert.ok(now && (now.name.includes('/') || NAMED204.has(now.name)), what); };
await test(`mapa: las ${regions.length} zonas dan la misma que en la 201, sin país, con el suyo y con otro`, () => {
  for (const region of regions) for (const country of [null, region.country, pick(COUNTRIES)]) same204(matchRegion164(regions, region.name, country), before164(region.name, country), `${region.name} / ${country}`);
});
const messy = () => { const base = pick(regions).name, how = Math.floor(rnd() * 9);
  return how === 0 ? base.toUpperCase() : how === 1 ? base.normalize('NFD') : how === 2 ? `${pick(['D.O. ', 'DOCa ', 'D.O.Q. ', 'AOC ', 'I.G.P. ', 'Vino de la Tierra de ', 'Denominación de Origen '])}${base}`
    : how === 3 ? `${pick(regions).name}, ${base}` : how === 4 ? `${base} / ${pick(regions).name}` : how === 5 ? base.slice(0, Math.floor(rnd() * base.length)) : how === 6 ? `  ${base}·${pick(['España', 'Francia', 'x'])}`
      : how === 7 ? Array.from({ length: Math.floor(rnd() * 14) }, () => pick([...'aáeñioür .,/-\u00a0'])).join('') : base; };
await test('mapa: 12.000 textos al azar (acentos, mayúsculas, siglas, varias zonas, recortes) dan lo mismo', () => {
  let found = 0; for (let i = 0; i < 12_000; i += 1) { const text = messy(), country = pick(COUNTRIES), was = before164(text, country); same204(matchRegion164(regions, text, country), was, `${text} / ${country}`); if (was) found += 1; }
  assert.ok(found > 2000, `solo ${found} encontradas: la prueba no probaría nada`);
});
await test('mapa: las zonas probadas, la favorita y las de al lado salen iguales y en el mismo orden (40 bodegas al azar)', () => {
  for (let i = 0; i < 40; i += 1) { const wines = Array.from({ length: Math.floor(rnd() * 300) }, () => ({ region: rnd() < .1 ? null : messy(), country: pick(COUNTRIES), rating: pick(['love', 'ok', 'not_for_me', null]) }));
    // La cuenta de la 201 con la búsqueda de la 201: cada vino con la zona que daba, y a sumar.
    const zones = new Map<string, any>(); for (const wine of wines) { if (!wine.rating) continue; const region = matchRegion164(regions, wine.region, wine.country); if (!region) continue; // 204: its own answer, checked above against the 201
      const zone = zones.get(region.deeplink) ?? { region, wines: 0, loved: 0, disliked: 0 }; zone.wines += 1; if (wine.rating === 'love') zone.loved += 1; if (wine.rating === 'not_for_me') zone.disliked += 1; zones.set(region.deeplink, zone); }
    const tasted = [...zones.values()].sort((a, b) => b.wines - a.wines || b.loved - a.loved || a.region.name.localeCompare(b.region.name, 'es'));
    const favourite = [...tasted].filter(zone => zone.loved > 0).sort((a, b) => b.loved - a.loved || b.wines - a.wines)[0] ?? null;
    assert.deepEqual(tastedMap164(regions, wines), { tasted, favourite, next: favourite ? nearby164(regions, favourite.region, new Set(zones.keys())) : [] }); }
});
await test('mapa: otra lista de zonas no se contesta con la de antes, y sin zonas no hay nada', () => {
  const some = regions.filter(region => region.name !== 'Rioja'); assert.notEqual(matchRegion164(regions, 'Rioja', 'ES'), null); assert.equal(matchRegion164(some, 'Rioja', 'ES'), null); assert.equal(matchRegion164([], 'Rioja', 'ES'), null);
});

// ---------------------------------------------------------------- Reloj, red y React de mentira
const settle = async () => { for (let i = 0; i < 60; i += 1) await Promise.resolve(); };
const clock = () => { let at = 0, id = 0; const due: Array<{ id: number; at: number; run: () => void }> = [];
  return { get now() { return at; }, set: (run: () => void, ms = 0) => { due.push({ id: ++id, at: at + ms, run }); return id; }, clear: (which?: number) => { const i = due.findIndex(item => item.id === which); if (i >= 0) due.splice(i, 1); },
    /** Lo siguiente que toca, hasta `limit`; false si no queda nada. */
    next: (limit: number) => { due.sort((a, b) => a.at - b.at || a.id - b.id); if (!due.length || due[0].at > limit) return false; const item = due.shift()!; at = item.at; item.run(); return true; } }; };
type Clock = ReturnType<typeof clock>;
const after = <T,>(time: Clock, ms: number, value: () => T) => new Promise<T>((done, fail) => { time.set(() => { try { done(value()); } catch (error) { fail(error); } }, ms); });
const same = (a?: unknown[], b?: unknown[]) => Boolean(a && b && a.length === b.length && a.every((item, i) => Object.is(item, b[i])));
/** Un componente con sus ganchos: el estado se junta y se pinta una vez, y los efectos corren después, como en React 18. */
const mount = (body: () => any) => { const slots: any[] = []; let cursor = 0, dirty = true, effects: Array<() => void> = [];
  const slot = (make: () => any) => { const i = cursor++; if (!(i in slots)) slots[i] = make(); return slots[i]; };
  const hooks = { lazy: () => 'lazy', useContext: () => null,
    useState: (initial: any) => { const own = slot(() => { const it: any = { value: typeof initial === 'function' ? initial() : initial }; it.set = (next: any) => { const value = typeof next === 'function' ? next(it.value) : next; if (!Object.is(value, it.value)) { it.value = value; dirty = true; } }; return it; }); return [own.value, own.set]; },
    useRef: (initial: any) => slot(() => ({ current: initial })),
    useMemo: (make: () => any, deps?: unknown[]) => { const own = slot(() => ({})); if (!same(own.deps, deps)) { own.deps = deps; own.value = make(); } return own.value; },
    useCallback: (fn: any, deps?: unknown[]) => { const own = slot(() => ({})); if (!same(own.deps, deps)) { own.deps = deps; own.value = fn; } return own.value; },
    useEffect: (fn: () => any, deps?: unknown[]) => { const own = slot(() => ({})); if (!own.ran || !same(own.deps, deps)) { own.deps = deps; own.ran = true; effects.push(() => { own.stop?.(); own.stop = undefined; const stop = fn(); if (typeof stop === 'function') own.stop = stop; }); } } };
  const paint = async (seen: (tree: any) => void) => { for (let i = 0; dirty; i += 1) { assert.ok(i < 50, 'se pinta sin parar'); dirty = false; cursor = 0; effects = []; const tree = body(); seen(tree); for (const run of effects) run(); await settle(); } };
  return { hooks, paint }; };
const jsx = (type: any, props: any, key?: any) => ({ type, props, key });
const names = new Proxy({}, { get: (_, key) => key === '__esModule' ? undefined : String(key) });
const compiled = new Map<string, string>();
const compile = (source: string) => { if (!compiled.has(source)) compiled.set(source, ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true } }).outputText); return compiled.get(source)!; };
const flat = (node: any): any[] => Array.isArray(node) ? node.flatMap(flat) : node && typeof node === 'object' && 'props' in node ? [node, ...flat(node.props.children), ...flat(node.props.wines)] : typeof node === 'string' ? [node] : [];
const words = (node: any) => flat(node).filter(item => typeof item === 'string').join(' ').replace(/\s+/g, ' ');

// ---------------------------------------------------------------- 2. Perfil
const owner = { id: 'synthetic-owner-202' }, identity = { name: 'Synthetic 202', producer: 'Synthetic', vintage: null, region: 'Rioja', country: 'España' };
const taste = (value: number) => ({ scale: 'winerim-0-5' as const, potencia: value, acidez: value, dulzura: value, taninos: value, afrutado: value });
const rated = (i: number, value: number, rating = 'love') => { const wine = { ...identity, name: `Synthetic 202 ${i}` };
  return { ...wine, id: `row-${i}`, user_id: owner.id, rating, use_for_profile_training: true, sensory_attributes: taste(value), place_details: { bodega_sensory_evidence: makeCellarCatalogEvidence(wine, 1000 + i, taste(value)) } }; };
const quiz = { id: 'quiz', created_at: '2026-12-01T00:00:00Z', potente: 1.25, acidez: 2.5, dulce: 0, tanico: 1.75, afrutado: 3 };
interface Net { quiz?: number; training?: number; evolution?: number; saved?: number; styles?: number; wines?: number; trainingFails?: boolean; savedFails?: boolean; history?: any[]; rows?: any[]; owned?: string[]; /** Lo que este teléfono guarda de Mis vinos. */ kept?: string[] }
const catalogue = (profile: any) => Array.from({ length: 8 }, (_, i) => ({ id: 900 + i, name: `Vino ${Math.round(profile.potente * 100)}-${i}`, winery: 'Bodega', type: 'Tinto', country: 'España', matchPercentage: 90 - i }));
const RATED205: any[] = [];
const run = async (source: string, native: boolean, net: Net, script?: (tools: { time: Clock; tell: () => void }) => void) => {
  const time = clock(), calls: string[] = [], frames: Array<{ at: number; body: any; tree: any; text: string; list: string[] | null; section: string }> = [], heard = new Set<(event: any) => void>();
  const rows = net.rows ?? [], wait = (ms?: number) => ms ?? 100;
  const from = (table: string) => { const query: any = { columns: '', names: [] as string[] };
    const builder: any = new Proxy({}, { get: (_, key) => key === 'then' ? (yes: any, no: any) => {
      const kind = table === 'wine_styles' ? 'styles' : /^name, producer, vintage, place_details$/.test(query.columns) ? 'saved' : /^place_details, region/.test(query.columns) ? 'evolution' : 'training';
      calls.push(`${time.now} ${kind}${kind === 'styles' ? ' ' + query.names.join('+') : ''}`);
      return after(time, wait((net as any)[kind]), () => (kind === 'training' && net.trainingFails) || (kind === 'saved' && net.savedFails) ? { data: null, error: { message: 'QA' } }
        : { data: kind === 'styles' ? query.names.map((name: string) => ({ id: name, name, description: name })) : kind === 'saved' ? (net.owned ?? []).map(name => ({ name })) : rows, error: null }).then(yes, no); }
      : (...args: any[]) => { if (key === 'select') query.columns = args[0]; if (key === 'in') query.names = args[1]; return builder; } });
    return builder; };
  const wasNative = Capacitor.isNativePlatform; Capacitor.isNativePlatform = () => native;
  const log = console.log, bad = console.error; console.log = () => {}; console.error = () => {};
  try {
    const history = async (options?: { signal?: AbortSignal }) => { calls.push(`${time.now} quiz`); return after(time, wait(net.quiz), () => { if (options?.signal?.aborted) throw new Error('aborted'); return net.history ?? [quiz]; }); };
    const reader = { getQuizHistory: history }, auth = { user: owner, loading: false }, go = () => {};
    const modules: Record<string, any> = {
      'react/jsx-runtime': { jsx, jsxs: jsx, Fragment: 'Fragment' }, 'react-router-dom': { useNavigate: () => go }, '@capacitor/core': { Capacitor }, 'lucide-react': names,
      '@/contexts/AuthContext': { useAuth: () => auth }, '@/hooks/useQuizResults': { useQuizResults: () => reader }, '@/integrations/supabase/client': { supabase: { from } },
      '@/services/teach200': { TAUGHT200: 'taught' }, '@/services/winerimApi': { fetchWinesByAttributes: async (profile: any) => { const asked = { ...profile }; calls.push(`${time.now} wines ${asked.potente}`); return after(time, wait(net.wines), () => catalogue(asked)); } },
      '@/utils/profileUtils': profileUtils, '@/lib/winerimClassifier': classifier, '@/utils/matchrimLearningPlatform': learning, '@/utils/winerimDataAggregation': aggregation, '@/utils/evolution164': evolution, '@/utils/movedBy202': moved, '@/utils/tasteStory214': story214, '@/utils/wineLevel188': { ...level214, useWineLevel188: () => null }, '@/utils/ownWines197': own214, '@/utils/profileGrapes168': grapes,
      '@/utils/homeWines193': home, '@/utils/allRows199': rows199, '@/utils/styleFacts175': styleFacts, '@/utils/nativeTasteSummary240': summary, '@/utils/bodegaAffinity': { cellarTrainingRows }, '@/utils/navigation': { buildAuthRedirectPath: (to: string) => to },
      '@/utils/sharedList211': { useSharedTaste211: () => null },
      '@/utils/tasteStyles205': tasteStyles, '@/utils/typeLeaning195': leaning, '@/utils/ratedKept205': ratedKept, '@/hooks/useRatedWines157': { useRatedWines157: () => RATED205, ratedKnown205: () => true },
      '@/utils/privateDraft198': { readCellar198: (_owner: string, section: string) => section === 'tasted' && net.kept ? { at: 0, total: net.kept.length, rows: net.kept.map((name, i) => ({ id: `k${i}`, name })) } : null } };
    const sandbox: any = { exports: {}, console, AbortController, navigator: { onLine: true },
      window: { setTimeout: time.set, clearTimeout: time.clear, addEventListener: (_: string, fn: any) => heard.add(fn), removeEventListener: (_: string, fn: any) => heard.delete(fn) },
      require: (id: string) => { if (id === 'react') return { __esModule: true, default: view.hooks, ...view.hooks }; if (modules[id]) return modules[id]; if (id.startsWith('@/components/')) return id.startsWith('@/components/ui/') ? names : new Proxy({ __esModule: true, default: id.split('/').at(-1) } as any, { get: (own, key) => key in own ? own[key as string] : String(key) }); throw Error('Sin modelo: ' + id); } };
    const view = mount(() => sandbox.exports.Subject());
    vm.runInNewContext(compile(source + '\nexports.Subject = Profile;'), sandbox);
    const seen = (tree: any) => { const all = flat(tree), body = all.find(item => item?.type === 'NativeProfileBody138') ?? null, cards = all.filter(item => item?.type === 'WineCard'), text = words(tree);
      frames.push({ at: time.now, body, tree, text, list: cards.length ? cards.map(card => card.props.wine.name) : null, section: words(body?.props.wines ?? tree) }); };
    script?.({ time, tell: () => { for (const fn of [...heard]) fn({ detail: { why: 'rated' } }); } });
    await view.paint(seen); while (time.next(20_000)) { await settle(); await view.paint(seen); }
    return { calls, frames, last: frames.at(-1)! };
  } finally { Capacitor.isNativePlatform = wasNative; console.log = log; console.error = bad; }
};
// 203: sin test en la cuenta, encima de la tarjeta se pregunta por el que se hizo sin ella. Lo demás de la pantalla se compara como antes.
const asks203 = /<><AnonymousTest196 [^\n]+\/>\n([\s\S]+?)<\/div><\/>/; assert.match(now('src/pages/Profile.tsx'), asks203);
// 204: en el iPhone cambian estas frases y nada más; se pone la de antes para comparar el resto.
const words204: Array<[string, string]> = [["className={isNative ? 'mt-2 grid grid-cols-[repeat(5,auto)] justify-between gap-1 text-xs' : 'mt-2 grid grid-cols-5 gap-2 text-xs'}", 'className="mt-2 grid grid-cols-5 gap-2 text-xs"'], ["isNative ? 'De momento manda tu test: con tan pocos vinos solo lo ajustamos un poco.' : ", ''], ["isNative ? 'Tus vinos ya cuentan: cada uno que valoras ajusta un poco más tus gustos.' : ", ''], ["isNative ? 'Tus vinos ya pesan bastante en lo que te recomendamos.' : ", ''],
  ["{isNative ? 'Cargando tu perfil…' : 'Cargando tu perfil Matchrim'}", 'Cargando tu perfil Matchrim'], ["{isNative ? 'Traemos tu test y lo que nos has dicho de tus vinos.' : 'Estoy recuperando tu test, aprendizaje y recomendaciones Winerim.'}", 'Estoy recuperando tu test, aprendizaje y recomendaciones Winerim.'], ['>Mi perfil</h1>', '>Mi Perfil</h1>'],
  ['{!isNative && <p className="mt-2 text-sm text-stone-700">Confianza del aprendizaje: {learnedProfile.confidence}%.</p>}', '<p className="mt-2 text-sm text-stone-700">Confianza del aprendizaje: {learnedProfile.confidence}%.</p>'],
  ["{isNative ? `Las respuestas de tu test no se borran: lo que dices de cada vino se suma a ellas.${learnedProfile.lowScale ? LOW_SCALE205 : ''}` : 'Tu test inicial se conserva; estas valoraciones ajustan el perfil activo.'}", 'Tu test inicial se conserva; estas valoraciones ajustan el perfil activo.'], ['de 0 (nada) a 5 (mucho).', 'de 1 (poco) a 5 (mucho).'],
  // 211: Perfil opens «Mis gustos» when a friend's tastes arrive, and says that they wait. On the web none ever do.
  ['<Tabs value={tab211} onValueChange={setTab211} className="w-full">', '<Tabs defaultValue="profile" className="w-full">'], ["              {taste211 && <p role=\"status\" className=\"mt-2 text-base font-semibold leading-6\" data-testid=\"profile-taste-waits211\">Los gustos que te han enviado te esperan aquí: di antes los tuyos.</p>}\n", ''],
  // 214: on the phone the history says «Evolución» and starts with how the tastes have moved; on the web both are as they were.
  ["{isNative ? 'Evolución' : 'Historial'}", 'Historial'], ["          {isNative && <div className=\"mb-8\"><TasteStory214 tests={tests214} training={trainingWines} today={learnedProfile} rated={toCount205(rated205)} read={read214} onRetry={() => { setRead214('waiting'); setTaught200(turn => turn + 1); }} level={level214} onOpen={open214}\n            canOpen={id => Boolean(ratedZones164.find(row => row.id === id)?.status)} onRate={() => navigate('/', { state: { openSearch191: '' } })} /></div>}\n", ''], ["              moved214={moved214}\n              tests214={tests214.length}\n              onEvolution214={() => { setTab211('history'); window.scrollTo({ top: 0 }); }}\n", ''],
  ["'id, status, place_details, region, country, rating, updated_at'", "'place_details, region, country, rating, updated_at'"]];
const back204 = (text: string) => words204.reduce((all, [is, was]) => { assert.equal(all.split(is).length, 2, is); return all.replace(is, was); }, text);
const NEW = back204(now('src/pages/Profile.tsx').replace(asks203, '$1</div>')), OLD = old('src/pages/Profile.tsx');
const count202 = (result: { calls: string[] }, kind: string) => result.calls.filter(call => call.split(' ')[1] === kind).length;
const at = (result: { calls: string[] }, kind: string) => Number(result.calls.find(call => call.split(' ')[1] === kind)?.split(' ')[0]);
const shown = (result: { frames: any[] }) => result.frames.filter(frame => frame.list).map(frame => frame.list.join('|')).filter((list, i, all) => list !== all[i - 1]);
const shape = (node: any): any => typeof node === 'function' ? 'ƒ' : Array.isArray(node) ? node.map(shape) : node && typeof node === 'object' ? Object.fromEntries(Object.entries(node).filter(([, value]) => value !== undefined).map(([key, value]) => [key, shape(value)])) : node;
const TASTED = [rated(1, 5), rated(2, 4.5), rated(3, 4, 'ok')];
const NETS: Array<[string, Net]> = [['red pareja', { rows: TASTED }], ['sin vinos que enseñen', { rows: [] }], ['4G lenta', { quiz: 600, training: 700, evolution: 650, saved: 800, styles: 500, wines: 900, rows: TASTED }],
  ['lo que enseña contesta antes que el test', { quiz: 300, training: 40, rows: TASTED }], ['ya tiene algunos de esos vinos', { rows: TASTED, owned: ['Vino 125-0', 'Vino 125-1'] }], ['no se puede leer lo que enseña', { rows: TASTED, trainingFails: true }],
  ['no se puede leer lo guardado', { rows: TASTED, savedFails: true }], ['sin test hecho', { history: [], rows: TASTED }]];

await test('perfil, web: cada petición, cada espera y cada pantalla, igual que en la 201', async () => {
  for (const [name, net] of NETS) { const [was, is] = [await run(OLD, false, net), await run(NEW, false, net)];
    assert.deepEqual(is.calls, was.calls, name); const screens = (result: typeof is) => result.frames.map(frame => JSON.stringify([frame.at, shape(frame.tree)])).filter((screen, i, all) => screen !== all[i - 1]); assert.deepEqual(screens(is), screens(was), name); }
});
await test('perfil, iPhone: acaba en la misma pantalla que la 201, con los mismos vinos y en el mismo orden', async () => {
  for (const [name, net] of NETS) { const [was, is] = [await run(OLD, true, net), await run(NEW, true, net)];
    // 205: los estilos ya no son los de la 201 (un tinto, un blanco y otro, los mismos que el resultado del test), ni la uva que va primero, que sale de ellos.
    const rest205 = (tree: any) => JSON.stringify(shape(tree), (key, value) => key === 'styles' || key === 'mainStyle' || key === 'topStyle205' || key === 'stylesReady205' ? undefined : key === 'grapes' && Array.isArray(value) ? [...value].sort() : value);
    assert.deepEqual(is.last.list, was.last.list, name); assert.equal(rest205(is.last.tree), rest205(was.last.tree), name);
    const said = is.last.body?.props; if (said) { assert.equal(said.styles.length, 3, name); assert.equal(said.stylesReady205, true, name); // y su línea acaba a la vista
      assert.equal(said.mainStyle, said.styles.map((style: any) => style.name).join(', '), name); assert.ok(said.styles.every((style: any) => style.name !== 'Experimental' && styleFacts.STYLE_WORDS204[style.name as 'Tinto Ligero'] === style.description), name); } }
});
await test('perfil, iPhone: lo que enseña se lee a la vez que el test, y los vinos se piden en cuanto ha contestado', async () => {
  const [was, is] = [await run(OLD, true, { rows: TASTED }), await run(NEW, true, { rows: TASTED })];
  for (const kind of ['quiz', 'training', 'evolution', 'saved']) assert.equal(at(is, kind), 0, kind);
  assert.equal(at(is, 'wines'), 100); assert.equal(at(was, 'wines'), 550); // test 100 + lo que enseña 100 + 350 de espera
});
await test('perfil, iPhone: una sola petición de vinos y ninguna de estilos (205), y la lista no cambia a la vista', async () => {
  for (const [name, net] of NETS.slice(0, 7)) { const is = await run(NEW, true, net); assert.equal(count202(is, 'wines'), 1, `${name}: ${is.calls.join(', ')}`); assert.equal(count202(is, 'styles'), 0, name); assert.equal(shown(is).length, 1, name); }
});
await test('perfil, iPhone: con 200 órdenes de llegada al azar, la lista no cambia y nunca se dice «Todavía no hay vinos» sin haber preguntado', async () => {
  for (let i = 0; i < 200; i += 1) { const quizAt = Math.floor(rnd() * 900), net: Net = { quiz: quizAt, training: Math.floor(rnd() * (quizAt + 340)), evolution: Math.floor(rnd() * 900), saved: Math.floor(rnd() * 900), styles: Math.floor(rnd() * 900), wines: Math.floor(rnd() * 900), rows: TASTED.slice(0, Math.floor(rnd() * 4)), owned: rnd() < .5 ? ['Vino 125-0'] : [] }; net.kept = net.owned; // el teléfono ya sabe lo que tiene
    const is = await run(NEW, true, net), about = JSON.stringify({ ...net, rows: net.rows!.length }) + is.calls.join(', ');
    assert.equal(count202(is, 'wines'), 1, about); assert.equal(count202(is, 'styles'), 0, about); assert.equal(shown(is).length, 1, about); assert.ok(!is.frames.some(frame => /Todavía no hay vinos/.test(frame.section)), about); }
});
await test('perfil, iPhone: un vino que ya tiene no se enseña para quitarlo después, aunque lo guardado llegue el último, si este teléfono lo sabe', async () => {
  const base = (await run(NEW, true, { rows: TASTED })).last.list!, is = await run(NEW, true, { rows: TASTED, saved: 1200, owned: [base[0]], kept: [base[0]] });
  assert.ok(!is.frames.some(frame => frame.list?.includes(base[0]))); assert.equal(shown(is).length, 1);
  // Sin saberlo, se enseña y se corrige cuando llega, como en la 201: la lista espera a lo guardado 350 ms, no segundo y medio.
  const stuck = await run(NEW, true, { rows: TASTED, saved: 15_000 }); assert.equal(stuck.frames.find(frame => frame.list)!.at, 550);
});
await test('perfil, iPhone: por lenta que sea la lectura de lo guardado, los vinos no salen más tarde que en la 201 y la lista acaba igual', async () => {
  for (const saved of [100, 350, 600, 900, 1300, 2100, 4000]) for (const wines of [40, 100, 500]) for (const owned of [[], ['Vino 125-0']]) { const net: Net = { rows: TASTED, saved, wines, owned }, [was, is] = [await run(OLD, true, net), await run(NEW, true, net)], first = (result: typeof is) => result.frames.find(frame => frame.list)!.at;
    assert.ok(first(is) <= first(was), `${saved}/${wines}: ${first(is)} ms, antes ${first(was)}`); assert.deepEqual(is.last.list, was.last.list); assert.ok(shown(is).length <= shown(was).length, `${saved}/${wines}/${owned.length}: no cambia a la vista más que antes`); }
});
await test('perfil, iPhone: 350 ms son el tope. Si lo que enseña tarda más, se pide con el test y se corrige cuando llega, como en la 201', async () => {
  const net: Net = { quiz: 100, training: 2000, rows: TASTED }, [was, is] = [await run(OLD, true, net), await run(NEW, true, net)];
  assert.equal(at(is, 'wines'), 450); assert.equal(count202(is, 'wines'), 2); assert.equal(count202(was, 'wines'), 2); assert.deepEqual(is.last.list, was.last.list);
  const none = await run(NEW, true, { quiz: 100, training: 2000, rows: [] }); assert.equal(count202(none, 'wines'), 1); assert.equal(shown(none).length, 1); // sin nada que corregir, no se vuelve a pedir
});
await test('perfil, iPhone: un vino que se aprende con Perfil abierto lo pone al día sin pasar por el test', async () => {
  const net: Net = { rows: [...TASTED] }, is = await run(NEW, true, net, ({ time, tell }) => { time.set(() => { net.rows!.push(rated(9, 5)); tell(); }, 3000); });
  assert.equal(count202(is, 'training'), 2); assert.equal(count202(is, 'wines'), 2); assert.deepEqual(is.frames.filter(frame => frame.at > 3000 && frame.body).map(frame => frame.body.props.learnedSamples).filter((n, i, all) => n !== all[i - 1]), [3, 4]);
});

// ---------------------------------------------------------------- 3. Pausa entre preguntas
/** El test de verdad en miniatura: dos preguntas o más, las respuestas guardadas y un toque como el de Radix (primero onClick, y si cambia, onValueChange). */
const quizTaps = async (native: boolean, taps: Array<[number, string]>, source = now('src/components/QuizQuestion.tsx')) => {
  const time = clock(), said: string[] = [], state = { index: 0, answers: {} as Record<number, string> };
  const sandbox: any = { exports: {}, performance: { now: () => time.now }, window: { setTimeout: time.set, clearTimeout: time.clear }, require: (id: string) => id === 'react' ? { __esModule: true, default: view.hooks, ...view.hooks } : id === 'react/jsx-runtime' ? { jsx, jsxs: jsx, Fragment: 'Fragment' } : id === '@capacitor/core' ? { Capacitor: { isNativePlatform: () => native } } : names };
  let tree: any, redraw: (next: number) => void = () => {};
  const next = () => { state.index += 1; redraw(state.index); };
  const view = mount(() => { const [, set] = view.hooks.useState(0); redraw = set; const [, mark] = view.hooks.useState(''); const id = state.index + 1;
    return sandbox.exports.default({ question: { id, text: '¿?', image: '' }, currentAnswer: state.answers[id] ?? '', onAnswer: (value: string) => { said.push(`${time.now} marca ${id} ${value}`); state.answers[id] = value; mark(`${time.now} ${value}`); if (!native) next(); },
      onPrevious() {}, isFirst: id === 1, isLast: false, currentQuestionIndex: state.index, totalQuestions: 20, onBackToStart() {}, onContinue: () => { said.push(`${time.now} sigue ${id}`); next(); } }); });
  vm.runInNewContext(compile(source), sandbox); const paint = () => view.paint(found => { tree = found; }); await paint();
  for (const [at, value] of taps) time.set(() => { const items = flat(tree), group = items.find(item => item?.type === 'RadioGroup'), item = items.find(it => it?.type === 'RadioGroupItem' && it.props.value === value); assert.ok(item);
    const checked = group.props.value === value; item.props.onClick?.(); if (!checked) group.props.onValueChange(value); }, at);
  while (time.next(20_000)) { await settle(); await paint(); }
  return { said, answers: { ...state.answers }, question: state.index + 1 };
};
await test('test: la respuesta elegida se marca al tocarla y se ve 180 ms; un doble toque no contesta la pregunta siguiente sin leerla', async () => {
  const one = await quizTaps(true, [[0, 'si']]); assert.deepEqual([one.answers, one.question], [{ 1: 'si' }, 2]); assert.equal(one.said[0], '0 marca 1 si'); assert.equal(one.said.at(-1), '180 sigue 1');
  // El segundo toque, en la misma pregunta (hasta 180) o ya sobre la siguiente: ni avanza ni deja marcada la 2.
  for (const gap of [0, 40, 100, 150, 179, 181, 190, 220, 240, 260, 280, 300, 340]) for (const value of ['si', 'indiferente']) { if (gap < 181 && value !== 'si') continue;
    const is = await quizTaps(true, [[0, 'si'], [gap, value]]); assert.deepEqual([is.answers, is.question], [{ 1: 'si' }, 2], `segundo toque a los ${gap} ms en «${value}»`); }
  const three = await quizTaps(true, [[0, 'si'], [150, 'si'], [400, 'si']]); assert.deepEqual([three.answers, three.question], [{ 1: 'si' }, 2]); // el tercero, a 250 ms del segundo
});
await test('test: contestar deprisa sigue valiendo: corregir en la misma pregunta al momento, y la siguiente desde los 350 ms', async () => {
  const fixed = await quizTaps(true, [[0, 'si'], [120, 'no']]); assert.deepEqual([fixed.answers, fixed.question], [{ 1: 'no' }, 2]); assert.equal(fixed.said.at(-1), '180 sigue 1');
  const quick = await quizTaps(true, [[0, 'si'], [350, 'no'], [700, 'indiferente']]); assert.deepEqual([quick.answers, quick.question], [{ 1: 'si', 2: 'no', 3: 'indiferente' }, 4]);
  const again = await quizTaps(true, [[0, 'si'], [220, 'no'], [420, 'no']]); assert.deepEqual([again.answers, again.question], [{ 1: 'si', 2: 'no' }, 3]); // un toque no contado no alarga la espera
});
await test('test, web: cada respuesta cuenta y avanza al momento, como en la 201', async () => {
  const taps: Array<[number, string]> = [[0, 'si'], [100, 'no'], [220, 'si']], is = await quizTaps(false, taps); assert.deepEqual([is.said, is.question], [['0 marca 1 si', '100 marca 2 no', '220 marca 3 si'], 4]);
  assert.deepEqual(is, await quizTaps(false, taps, old('src/components/QuizQuestion.tsx')));
});

// ---------------------------------------------------------------- 4. «Perfil guardado»
const STORE = ['Rioja', 'Ribera del Duero', 'Bordeaux', 'Toscana', 'Mendoza', 'Maipo', 'Douro', 'Mosel', 'Napa', 'Barossa', 'Marlborough', 'Paarl', 'Sitio', null];
const save = async (source: string, native: boolean, options: { reads?: number; readFails?: boolean; quizFails?: boolean; storeFails?: boolean; wines?: any[] } = {}) => {
  const time = clock(), done: string[] = [], stored: any[] = [], wines = options.wines ?? [{ wine: { id: 'w1', name: 'Uno', estilo: 'Tinto', producer: 'P', region: 'Rioja' }, compatibilityScore: 91 }];
  const table = (name: string) => ({ insert: (row: any) => { done.push(`${time.now} guarda ${name}`); const answer = () => after(time, 100, () => { if (name === 'wine_recommendations') { if (options.storeFails) return { error: { message: 'QA' } }; stored.push(...JSON.parse(JSON.stringify(row))); return { error: null }; } return options.quizFails ? { data: null, error: { message: 'QA' } } : { data: { id: 'quiz-202' }, error: null }; });
    return name === 'wine_recommendations' ? { then: (yes: any, no: any) => answer().then(yes, no) } : { select: () => ({ single: answer }) }; } });
  const bad: string[] = [];
  const sandbox: any = { exports: {}, console: { error: (...args: any[]) => bad.push(String(args[0])), log() {} }, require: (id: string) => id === 'react' ? view.hooks : id === '@capacitor/core' ? { Capacitor: { isNativePlatform: () => native } } : id === '@/integrations/supabase/client' ? { supabase: { from: table } }
    : id === '@/contexts/AuthContext' ? { useAuth: () => ({ user: owner }) } : id === '@/hooks/use-toast' ? { toast: (what: any) => done.push(`${time.now} avisa ${what.title}`) } : id === '@/data/quizData' ? { getProfileDescription: () => 'd' } : id === '@/utils/profileUtils' ? { generateWineStyles: () => ['Tinto'] }
      : id === '@/utils/wineRecommendations' ? { getDiverseWineRecommendations: async () => { done.push(`${time.now} busca`); return after(time, options.reads ?? 3000, () => { if (options.readFails) throw new Error('QA'); return wines; }); } } : (() => { throw Error('Sin modelo: ' + id); })() };
  let hook: any; const saving: Array<[number, boolean]> = [], view = mount(() => { hook = sandbox.exports.useQuizResults(); saving.push([time.now, hook.isSaving]); return null; }); vm.runInNewContext(compile(source), sandbox);
  await view.paint(() => {}); let result: any = 'pendiente', when = -1; void hook.saveQuizResult(quiz, {}).then((id: any) => { result = id; when = time.now; });
  await settle(); await view.paint(() => {}); while (time.next(20_000)) { await settle(); await view.paint(() => {}); }
  return { result, when, done, stored, bad, saving };
};
const HOOK = now('src/hooks/useQuizResults.ts'), HOOK201 = old('src/hooks/useQuizResults.ts');
// 213: en el teléfono ya no se buscan ni se guardan doce vinos de nuestra tabla antigua detrás del perfil: ninguna pantalla los enseñó nunca.
await test('test, iPhone: «Perfil guardado» llega con el perfil guardado, y no se busca ni se guarda nada más', async () => {
  const [was, is] = [await save(HOOK201, true), await save(HOOK, true)];
  assert.deepEqual([was.when, is.when], [3200, 100]); assert.equal(is.result, 'quiz-202'); assert.deepEqual(is.stored, []); assert.deepEqual(is.bad, []);
  assert.deepEqual(is.done, ['0 guarda quiz_results', '100 avisa Tus gustos están guardados']); assert.deepEqual(is.saving.at(-1), [100, false]);
});
await test('test, iPhone: si falla el perfil, se dice y no se busca nada', async () => {
  const is = await save(HOOK, true, { quizFails: true }); assert.equal(is.result, null); assert.ok(!is.done.some(line => /busca|wine_recommendations/.test(line))); assert.ok(is.done.some(line => /avisa Error al guardar/.test(line)));
});
await test('test, web: el mismo orden, los mismos avisos y las mismas filas que en la 201, también cuando algo falla', async () => {
  const many = Array.from({ length: 400 }, (_, i) => ({ wine: { id: `w${i}`, name: `Vino ${i}`, estilo: pick(['Tinto', 'Blanco']), producer: pick(['Château X', 'Domaine Y', 'Bodega Z', null]), region: pick(STORE) }, compatibilityScore: Math.floor(rnd() * 100) }));
  for (const options of [{ wines: many }, { wines: [] }, { readFails: true }, { quizFails: true }, { storeFails: true }]) assert.deepEqual(await save(HOOK, false, options), await save(HOOK201, false, options), JSON.stringify(Object.keys(options)));
  assert.equal((await save(HOOK, false, { wines: many })).stored.length, 400);
});
console.log(`rapido202-perfil: ${count} grupos correctos`);
process.exit(0);
