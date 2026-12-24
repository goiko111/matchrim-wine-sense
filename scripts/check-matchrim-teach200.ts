// 200: una valoración enseña al perfil aunque el vino no haya pasado por la cámara, con la misma regla que la cámara.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
let count = 0; const same = (name: string, got: unknown, want: unknown) => { count += 1; assert.deepEqual(got, want, name); };
const { candidate200, COLOUR200, colour200, counted200, flavour200, held200, keptOut200, KEPTOUT200, offers200, ONREQUEST200, rated200, settled200, switched200, taught200, waits200 } = await import('../src/utils/teach200');
const { ownDraft198, checkOwn198, ownUpdate198 } = await import('../src/utils/ownIdentity198');
const { mergePatch191 } = await import('../src/utils/twinWines191');
const { DRAFT_PREFIXES198 } = await import('../src/utils/privateDraft198');
const { nativeVerdictsSnapshot159, resolveNativeRescanVerdict159 } = await import('../src/utils/nativeRescanVerdict159');
const { readCellarMasterReference260 } = await import('../src/utils/cellarMasterReference260');
const { resolveMasterCandidate259 } = await import('../src/utils/nativeMasterLink259');
const { isVerifiedCellarTrainingWine, readCellarSensoryEvidence } = await import('../src/utils/bodegaAffinity');
const { wineSignature198, REJECTED198, rejectWinerim198 } = await import('../src/utils/rejectedSheet198');

const wine = (extra: Record<string, unknown> = {}) => ({ id: 'a', name: 'Imperial Reserva', producer: 'CVNE', vintage: 2018, region: 'Rioja', country: null, grape_varieties: null, alcohol_content: null,
  rating: 'love', sensory_attributes: null, matchrim_affinity: null, use_for_profile_training: false, created_at: '2026-12-23T10:00:00Z', place_details: { source: 'winerim_store', nota: 'mía' }, ...extra }) as never as Parameters<typeof waits200>[0];
const master = (rows: Array<string | null>) => async (operation: { operation: string }) => { const row = { mantalakWineId: 900001, name: 'Imperial Reserva', winery: 'CVNE', type: 'tinto', country: 'España', region: 'Rioja', grapes: ['Tempranillo'], vintages: ['2018', '2019'],
  photo: null, slugname: 'imperial', webUrl: 'https://web.winerim.com/matchrim/store/106018/imperial', representativePublicId: 106018 };
  return operation.operation === 'search' ? { results: [{ ...row, id: 106018, tastingAttributes: {} }], count: 1, total: 1, page: 1, limit: 10, pageCount: 1 }
    : { ...row, tastingAttributes: { scale: { min: 0, max: 5, notApplicable: 0, axes: ['power', 'sweetness', 'acidity', 'tannin', 'fruity'] }, dependsOnVintage: rows.some(Boolean),
      attributesByVintage: rows.map(vintage => ({ vintage, power: 4, sweetness: 1, acidity: 3, tannin: 4, fruity: 3, aging: null, source: null })) } }; };
const ask = async (row: ReturnType<typeof wine>, rows: Array<string | null>) => { const found = await resolveMasterCandidate259(candidate200(row), master(rows) as never); assert.equal(found.status, 'reference-ready', JSON.stringify(found)); return (found as { candidate: Parameters<typeof taught200>[1] }).candidate; };

same('un vino valorado sin datos de sabor pregunta', waits200(wine(), 'first'), true);
same('sin valorar, no', waits200(wine({ rating: null }), 'first'), false);
same('sin bodega, no: podría ser otro vino', waits200(wine({ producer: ' ' }), 'first'), false);
same('si la persona dijo que la ficha no es de este vino, no', waits200(wine({ place_details: { [REJECTED198]: wineSignature198(wine()) } }), 'first'), false);
const brought = wine({ place_details: { import199: 'x' } });
same('la valoración traída de otra aplicación no cuenta por su cuenta', waits200(brought, 'corrected'), false);
same('sí la que la persona da aquí, y la que pide en Perfil', [waits200(brought, 'first'), waits200(brought, 'asked'), offers200(brought)], [true, true, true]);
same('y si ya contaba y se corrige el vino, vuelve a preguntar', waits200(wine({ use_for_profile_training: true, place_details: { import199: 'x' } }), 'corrected'), true);

const exact = await ask(wine(), ['2018']), patch = taught200(wine(), exact, 'first')!, known = { ...wine(), ...patch } as ReturnType<typeof wine>;
same('con la fila de su añada, cuenta', patch.use_for_profile_training, true);
same('y es lo que el perfil acepta', isVerifiedCellarTrainingWine(known, true), true);
same('sin tocar lo que ya había guardado', (patch.place_details as Record<string, unknown>).nota, 'mía');
same('una vez hecho, no vuelve a preguntar ni se ofrece', [waits200(known, 'first'), offers200(known)], [false, false]);
same('si se corrige el año, sí, y Perfil lo ofrece si Winerim no contestó', [waits200({ ...known, vintage: 2019 }, 'corrected'), offers200({ ...known, vintage: 2019 })], [true, true]);
same('la fila general también vale', taught200(wine(), await ask(wine(), [null]), 'first')?.use_for_profile_training, true);
same('la de otra añada, nunca', taught200(wine(), await ask(wine(), ['2019']), 'first'), null);
same('ni con el año sin decir', taught200(wine({ vintage: null }), await ask(wine({ vintage: null }), ['2019']), 'first'), null);

// Lo que la persona deja fuera de su perfil, y lo que solo lo parece.
const mark = (row: ReturnType<typeof wine>, extra: Record<string, unknown> = {}) => ({ ...row, use_for_profile_training: false, place_details: { ...(row.place_details as object), matchrim_training_policy: 'excluded', ...extra } }) as ReturnType<typeof wine>;
const twice = mark(wine()), healed = taught200(twice, await ask(twice, ['2018']), 'first')!;
same('valorar dos veces un vino sin sabor lo dejaba marcado: esa marca no es de la persona', [keptOut200(twice), offers200(twice), healed.use_for_profile_training, 'matchrim_training_policy' in (healed.place_details as object)], [false, true, true, false]);
const chosen = mark(known);
same('dejado fuera con su sabor delante, lo eligió la persona: ni se ofrece ni vuelve al valorarlo otra vez', [keptOut200(chosen), offers200(chosen), rated200(chosen, 'ok').use_for_profile_training, waits200(chosen, 'first')], [true, false, false, false]);
const otherYear = { ...chosen, vintage: 2019 } as ReturnType<typeof wine>;
same('ni al corregir el año: se busca su sabor y sigue fuera', [offers200(otherYear), taught200(otherYear, await ask(otherYear, ['2019']), 'corrected')?.use_for_profile_training], [false, false]);
const fixed = (row: ReturnType<typeof wine>, name: string) => { const draft = { ...ownDraft198(row as never), name }, check = checkOwn198(row as never, draft); assert.ok(check.ok); return { ...row, ...ownUpdate198(row as never, (check as { identity: never }).identity, (check as { type: never }).type, null) } as ReturnType<typeof wine>; };
const renamed = fixed(chosen, 'Imperial Gran Reserva');
same('ni al corregir el nombre, aunque se tiren los datos del vino equivocado', [readCellarSensoryEvidence(renamed, true), (renamed.place_details as Record<string, unknown>)[KEPTOUT200], keptOut200(renamed), offers200(renamed)], [null, true, true, false]);
const back = { ...renamed, use_for_profile_training: true, place_details: { ...(renamed.place_details as object), matchrim_training_policy: 'included' } } as ReturnType<typeof wine>;
same('y si después la persona dice que cuente, cuenta', [keptOut200(back), offers200(back)], [false, true]);
const silent = { ...known, use_for_profile_training: false } as ReturnType<typeof wine>;
same('con su sabor y sin usarse, también es decisión suya', [keptOut200(silent), offers200(silent), waits200(silent, 'corrected'), rated200(silent, 'ok')], [true, false, false, { use_for_profile_training: false, place_details: { ...(silent.place_details as object), matchrim_rating_at: (rated200(silent, 'ok').place_details as Record<string, unknown>).matchrim_rating_at, matchrim_training_policy: 'excluded' } }]);
same('salvo que sea la primera vez que se valora', [waits200(silent, 'first'), counted200(silent, 'first').use_for_profile_training], [true, true]);
const free = fixed(known, 'Imperial Gran Reserva');
same('un vino que contaba, corregido, no queda como dejado fuera', [free.use_for_profile_training, keptOut200(free), offers200(free), KEPTOUT200 in (free.place_details as object)], [true, false, true, false]);
same('las marcas propias se conservan', settled200(chosen).matchrim_training_policy, 'excluded');

// Los estados que había en producción el 23/12: de 28 vinos valorados, solo 4 tenían el sabor verificado. Los otros 24 se ofrecen.
const loose = { power: 4, sweetness: 1, acidity: 3, tannin: 4, fruity: 3, scale: 5 };
for (const [name, extra] of Object.entries({ 'sin sabor (15)': {}, 'sin sabor y con la marca de la app (1)': { place_details: { matchrim_training_policy: 'excluded' } },
  'con sabor sin verificar, figurando como usado (4)': { sensory_attributes: loose, use_for_profile_training: true, place_details: null }, 'con sabor sin verificar, sin usar (4)': { sensory_attributes: loose, place_details: { source: 'label_scanner' } } }))
  same(`${name}: Perfil lo ofrece, y al valorarlo otra vez pregunta`, [offers200(wine(extra)), waits200(wine(extra), 'first'), keptOut200(wine(extra))], [true, true, false]);

// Dos entradas del mismo vino que se juntan.
const twin = (row: ReturnType<typeof wine>, extra: Record<string, unknown> = {}) => ({ ...row, status: 'tasted', quantity: null, ...extra }) as never as Parameters<typeof mergePatch191>[0];
const unrated = { ...known, rating: null, use_for_profile_training: false } as ReturnType<typeof wine>;
same('la valoración que pasa a la entrada con sabor, cuenta', mergePatch191(twin(unrated), twin(wine({ id: 'b' }))).use_for_profile_training, true);
const joined = mergePatch191(twin(unrated), twin({ ...chosen, id: 'b' } as never));
same('si la persona la había dejado fuera, sigue fuera', [joined.use_for_profile_training, keptOut200({ ...unrated, ...joined } as never)], [undefined, true]);
const fromFile = mergePatch191(twin(unrated), twin(wine({ id: 'b', place_details: { import199: 'x' } }))), waiting = { ...unrated, ...fromFile } as ReturnType<typeof wine>;
same('la de otra aplicación, no; y como se pierde de dónde vino, se apunta que espera', [fromFile.use_for_profile_training, waiting.rating, (waiting.place_details as Record<string, unknown>)[ONREQUEST200], keptOut200(waiting), waits200(waiting, 'corrected'), offers200(waiting)], [undefined, 'love', true, false, false, true]);
same('y una marca de espera que ya no toca se quita de verdad', ONREQUEST200 in ((mergePatch191(twin({ ...known, place_details: { ...(known.place_details as object), [ONREQUEST200]: true } } as never), twin({ ...unrated, id: 'b' } as never)).place_details ?? { [ONREQUEST200]: true }) as object), false);
same('la de otra aplicación que ya contaba, sigue contando', mergePatch191(twin(unrated), twin({ ...known, id: 'b', place_details: { ...(known.place_details as object), import199: 'x' } } as never)).use_for_profile_training, true);

// Lo que encontró la revisión del 24/12. Corregir la añada: el sabor era de la otra cosecha, y lo que la persona decidió se queda.
const year = (row: ReturnType<typeof wine>, vintage: number | null) => ({ ...row, ...ownUpdate198(row as never, { name: row.name, producer: row.producer, vintage, region: row.region, country: row.country, grape_varieties: null }, ownDraft198(row as never).type, null) }) as ReturnType<typeof wine>;
const place = (row: { place_details?: unknown }) => row.place_details as Record<string, unknown>;
same('con otra añada se va el sabor y sigue contando cuando llegue el suyo', [year(known, 2019).sensory_attributes, place(year(known, 2019)).bodega_sensory_evidence, year(known, 2019).use_for_profile_training, waits200(year(known, 2019), 'corrected')], [null, undefined, true, true]);
same('lo que la persona apagó en la web, sin marca, no se enciende al corregir la añada: llega su sabor y sigue fuera', [keptOut200(year(silent, 2019)), taught200(year(silent, 2019), await ask(year(silent, 2019), ['2019']), 'corrected')?.use_for_profile_training], [true, false]);
same('la misma añada no toca nada', year(known, 2018).place_details, known.place_details);
const guess = { potencia: 4, acidez: 3, dulzura: 1, taninos: 4, afrutado: 3 }, unsure = wine({ sensory_attributes: guess, place_details: { source: 'label_scanner', winerim_master_reference260: { bottle_identity: {} } } });
same('un sabor sin verificar no se pierde al corregir la añada, pero ni pregunta ni cuenta solo', [year(unsure, 2019).sensory_attributes, 'winerim_master_reference260' in place(year(unsure, 2019)), waits200(year(unsure, 2019), 'corrected'), offers200(year(unsure, 2019))], [guess, false, false, true]);
const other = fixed(unsure, 'Imperial Gran Reserva');
same('y con otro nombre se va, pero queda apuntado que estaba apagado: se ofrece, no se enciende', [other.sensory_attributes, place(other)[ONREQUEST200], waits200(other, 'corrected'), offers200(other)], [null, true, false, true]);
same('valorarlo otra vez, o el interruptor, lo deja claro', [ONREQUEST200 in place(rated200(other, 'ok')), waits200({ ...other, ...rated200(other, 'ok') } as never, 'first'), ONREQUEST200 in place(switched200(other, true)), place(switched200(other, false)).matchrim_training_policy], [false, true, false, 'excluded']);
const refused = { ...known, use_for_profile_training: false, place_details: rejectWinerim198(known as never, known.place_details, true) } as ReturnType<typeof wine>;
same('la ficha que la persona quitó no da sabor, y al corregir el vino vuelve a preguntar', [flavour200(refused), rated200(refused, 'ok').use_for_profile_training, waits200(fixed(refused, 'Imperial Gran Reserva'), 'corrected')], [false, false, true]);

// Volver a fotografiar una botella valorada: con el sabor ya puesto, y corrigiendo la zona, el país o la añada, la app se acuerda.
const photo = async (vintage: number | null) => { const found = await resolveMasterCandidate259({ ...candidate200({ ...wine({ vintage }), id: 'foto' } as never), region: null, country: null }, master(['2018'])); assert.equal(found.status, 'reference-ready'); return (found as { candidate: Parameters<typeof resolveNativeRescanVerdict159>[2] }).candidate; };
const says = async (row: ReturnType<typeof wine>) => resolveNativeRescanVerdict159('yo', nativeVerdictsSnapshot159('yo', [{ ...row, user_id: 'yo' }], 1), await photo(row.vintage as number | null));
const moved = (row: ReturnType<typeof wine>, extra: object) => ({ ...row, ...ownUpdate198(row as never, { name: row.name, producer: row.producer, vintage: row.vintage as number, region: row.region, country: row.country, grape_varieties: null, ...extra }, ownDraft198(row as never).type, null) }) as ReturnType<typeof wine>;
same('la nota sale al fotografiarla otra vez, sin sabor, con él, y con la zona, el país o el año corregidos', [await says(wine()), await says(known), await says(moved(known, { region: 'Rioja Alta' })), await says(moved(known, { country: null })), await says(year(known, 2019))], ['love', 'love', 'love', 'love', 'love']);
same('con la zona corregida el sabor sigue siendo suyo y se sabe de qué ficha', [flavour200(moved(known, { region: 'Rioja Alta' })), Boolean(readCellarMasterReference260(moved(known, { region: 'Rioja Alta' })))], [true, true]);

// El color: hay casas con el mismo nombre en tinto y en blanco.
same('tinto, blanco y rosado; los demás no distinguen', ['Tinto', 'vino blanco', 'rosé', 'espumoso', '', null].map(colour200), ['tinto', 'blanco', 'rosado', null, null, null]);
const white = wine({ place_details: { wine_type: 'blanco' } });
same('el sabor del tinto no se pone a un blanco', [taught200(white, await ask(white, ['2018']), 'first'), Boolean(taught200(wine({ place_details: { wine_type: 'Tinto' } }), exact, 'first'))], [null, true]);
same('se apunta de qué color era el sabor', place(known)[COLOUR200], 'tinto');
const painted = (row: ReturnType<typeof wine>, type: string) => ownUpdate198(row as never, { name: row.name, producer: row.producer, vintage: row.vintage as number, region: row.region, country: row.country, grape_varieties: null }, type as never, null);
same('si la persona dice que es blanco, el sabor del tinto se va; si dice lo que ya era, se queda', [painted(known, 'blanco').sensory_attributes, place(painted(known, 'blanco')).bodega_sensory_evidence, 'sensory_attributes' in painted(known, 'tinto'), 'sensory_attributes' in painted(known, '')], [null, undefined, false, false]);

// El día de la nota dice cuánto pesa.
const day = (row: ReturnType<typeof wine>, why: 'first' | 'asked') => String(place(taught200(row, exact, why)!).matchrim_rating_at), ago = Date.now() - Date.parse(day(wine(), 'first'));
same('la que se acaba de dar, hoy', ago >= 0 && ago < 60_000, true);
same('una antigua, el día que se bebió o el que se guardó, y nunca en el futuro', [day(wine({ consumption_date: '2024-05-14' }), 'asked'), day(wine(), 'asked'), Date.parse(day(wine({ created_at: '2090-01-01T00:00:00Z' }), 'asked')) <= Date.now()], ['2024-05-14T00:00:00.000Z', '2026-12-23T10:00:00.000Z', true]);
same('la que ya tenía día lo conserva', place(counted200({ ...silent, place_details: { ...(silent.place_details as object), matchrim_rating_at: '2025-01-02T00:00:00.000Z' } } as never, 'asked')).matchrim_rating_at, '2025-01-02T00:00:00.000Z');
same('quitar la valoración quita su día y deja de contar', [rated200(known, null).use_for_profile_training, place(rated200(known, null)).matchrim_rating_at], [false, null]);
same('lo que se compara antes de escribir', held200(chosen).filter(([, value]) => value !== null).map(([column]) => column.replace('place_details->', '')), ['name', 'producer', 'vintage', 'region', 'rating', 'use_for_profile_training', '>matchrim_rating_at', '>matchrim_training_policy', 'bodega_sensory_evidence->>identity_signature']);

const menu = wine({ place_details: { source: 'menu_scanner', menu_wine_evidence: { version: 1, canonical_id: null, sensory_source: 'inference', identity_confirmed: false, affinity_calibrated: false } } });
const fromMenu = taught200(menu, await ask(menu, ['2018']), 'first')!, trace = (fromMenu.place_details as { menu_wine_evidence: Record<string, unknown> }).menu_wine_evidence;
same('uno de una carta dice de dónde sale su sabor', [trace.sensory_source, trace.canonical_id, trace.identity_confirmed, trace.affinity_calibrated], ['catalog', 'mantalak-master:900001', true, false]);
same('y se puede leer como los demás', Boolean(readCellarSensoryEvidence({ ...menu, ...fromMenu } as never, true)), true);

const cellar = readFileSync(new URL('../src/pages/MyWines.tsx', import.meta.url), 'utf8'), choice = readFileSync(new URL('../src/components/NativeSaveChoice142.tsx', import.meta.url), 'utf8'), service = readFileSync(new URL('../src/services/teach200.ts', import.meta.url), 'utf8');
same('valorar dos veces un vino sin datos no lo marca como dejado fuera', [rated200(wine(), 'ok').use_for_profile_training, 'matchrim_training_policy' in place(rated200(wine(), 'ok'))], [false, false]);
same('se pregunta al valorar en Mis vinos, al corregir el vino o su año y al juntar dos entradas', [cellar.match(/teachFromRating200\([^)]*'first'\)/g)?.length, cellar.match(/teachFromRating200\([^)]*'corrected'\)/g)?.length, cellar.match(/correct200\(wine/g)?.length], [1, 2, 2]);
same('una ficha verificada después de valorar cuenta: no queda como si se hubiera dejado fuera', /use_for_profile_training: Boolean\(wine\.rating && \(wine\.use_for_profile_training \|\| waiting\)\)/.test(cellar), true);
same('un sabor sin verificar y apagado queda pendiente de que lo pidan, no encendido', /const doubt = isNative [^\n]*onRequest200\(wine\) \|\| Boolean\(wine\.unverified200\)/.test(cellar) && /unverified200: !sensory && \(wine\.unverified200 \|\| Boolean\(wine\.rating && wine\.sensory_attributes && !wine\.use_for_profile_training\)\)/.test(cellar), true);
same('todo lo que la persona dice de un vino se guarda por el mismo sitio', cellar.match(/await saveOnRow200\(/g)?.length, 5);
same('y al valorar desde la ficha del buscador, nuevo o ya guardado', choice.match(/teachFromRating200\(userId/g)?.length, 2);
same('corregir la zona, el país o el color también vuelve a preguntar', [service.match(/asked200\(wine\)/g)?.length, /const asked200 = [^\n]*wine\.region[^\n]*wine\.country[^\n]*wine_type/.test(service)], [3, true]);
same('lo que Winerim no supo se olvida al cambiar de cuenta', DRAFT_PREFIXES198.some(prefix => service.includes(`const MISSED = '${prefix}'`)), true);

// Los guardados de verdad, contra una tabla de mentira con las reglas de la buena: nadie mueve `updated_at`.
type Row = Record<string, unknown>; type Asked = { kind: string; filters: number; keys: string[]; rows: number };
const table = { rows: [] as Row[], log: [] as Asked[], down: false, before: null as null | ((kind: string, times: number) => void) }, root = globalThis as Record<string, unknown>;
const cell = (row: Row, column: string) => { const [first, ...path] = column.split(/->>?/); let value: unknown = row[first]; for (const key of path) value = (value as Row | null | undefined)?.[key]; return value === null || value === undefined ? null : typeof value === 'object' ? JSON.stringify(value) : String(value); };
root.supabase200 = { from: (name: string) => { assert.equal(name, 'user_wines'); let kind = 'GET', body: Row = {}, one = false, span: [number, number] = [0, 999]; const rules: Array<(row: Row) => boolean> = [];
  const query = { select: () => query, order: () => query, update: (patch: Row) => { kind = 'PATCH'; body = structuredClone(patch); return query; },
    eq: (column: string, value: unknown) => { rules.push(row => cell(row, column) === String(value)); return query; }, not: (column: string) => { rules.push(row => cell(row, column) !== null); return query; },
    filter: (column: string, operator: string, value: unknown) => { rules.push(row => operator === 'is' ? cell(row, column) === null : cell(row, column) === String(value)); return query; },
    limit: (most: number) => { span = [0, most - 1]; return query; }, range: (from: number, to: number) => { span = [from, to]; return query; }, single: () => { one = true; return query; },
    then: (yes: (answer: unknown) => unknown, no: (error: unknown) => unknown) => new Promise(resolve => setTimeout(resolve, 0)).then(() => {
      table.before?.(kind, table.log.filter(item => item.kind === kind).length);
      if (table.down) return { data: null, error: { message: 'Load failed' } };
      const hit = table.rows.filter(row => rules.every(rule => rule(row))); if (kind === 'PATCH') hit.forEach(row => Object.assign(row, structuredClone(body)));
      table.log.push({ kind, filters: rules.length, keys: Object.keys(body), rows: hit.length }); const rows = structuredClone(hit).slice(span[0], Math.min(span[1], span[0] + 999) + 1);
      return one ? { data: rows[0] ?? null, error: rows.length === 1 ? null : { message: 'no hay una sola fila' } } : { data: rows, error: null }; }).then(yes, no) };
  return query; } };
let phone = true, slow: null | (() => void) = null; root.native200 = () => phone; root.master200 = async (_name: string, operation: { operation: string }) => { if (operation.operation === 'search') { slow?.(); slow = null; } return master(['2018', '2019'])(operation); };
const told: Row[] = []; root.window = { dispatchEvent: (event: { type: string; detail?: Row }) => { if (event.detail) told.push(event.detail); return true; }, addEventListener() {}, removeEventListener() {} };
const kept = new Map<string, string>(); root.localStorage = { getItem: (key: string) => kept.get(key) ?? null, setItem: (key: string, value: string) => { kept.set(key, value); }, removeItem: (key: string) => { kept.delete(key); } };
const { build } = await import('esbuild'), here = fileURLToPath(new URL('../', import.meta.url)), stub = (filter: RegExp, contents: string, name: string) => ({ name, setup: (made: import('esbuild').PluginBuild) => { made.onResolve({ filter }, () => ({ path: name, namespace: name })); made.onLoad({ filter: /.*/, namespace: name }, () => ({ contents, loader: 'js' as const })); } });
const built = await build({ entryPoints: [`${here}src/services/teach200.ts`], bundle: true, write: false, format: 'cjs', platform: 'node', logLevel: 'error', alias: { '@': `${here}src` }, plugins: [
  stub(/integrations\/supabase\/client$/, 'exports.supabase = globalThis.supabase200;', 'base'), stub(/^@capacitor\/core$/, 'exports.Capacitor = { isNativePlatform: () => globalThis.native200() };', 'capacitor'),
  stub(/hooks\/useRatedWines157$/, 'exports.ratedWinesChanged168 = () => undefined;', 'valorados'), stub(/utils\/invokeEdgeFunction$/, 'exports.invokeEdgeFunction = (...args) => globalThis.master200(...args);', 'funciones')] });
const module200 = { exports: {} as typeof import('../src/services/teach200') }; new Function('module', 'exports', 'require', built.outputFiles[0].text)(module200, module200.exports, createRequire(import.meta.url));
const { saveOnRow200, teachFromRating200, untaught200 } = module200.exports, owner = 'u1';
const start = (rows: Row[]) => { table.rows = structuredClone(rows); table.log = []; table.before = null; table.down = false; told.length = 0; kept.clear(); }, saved = (extra: Row = {}) => ({ ...(wine() as unknown as Row), user_id: owner, status: 'tasted', ...extra });
const glass = (row: Row) => ({ place_details: { ...(row.place_details as object), matchrim_evolution164: 'better' } });

start([saved()]); let done = await saveOnRow200(owner, saved() as never, glass as never, 'id');
same('se guarda a la primera, sin leer antes', [done.error, table.log.map(item => item.kind), place(table.rows[0]).matchrim_evolution164], [null, ['PATCH'], 'better']);
start([{ ...saved(), ...patch }]); done = await saveOnRow200(owner, saved() as never, glass as never, 'id');
same('si el sabor acaba de llegar, no se pisa: se lee y se guarda encima', [table.log.map(item => `${item.kind} ${item.rows}`), place(table.rows[0]).matchrim_evolution164, isVerifiedCellarTrainingWine(table.rows[0], true), done.row === (saved() as never)], [['PATCH 0', 'GET 1', 'PATCH 1'], 'better', true, false]);
start([saved()]); table.before = kind => { if (kind === 'PATCH') table.rows[0].region = `Zona ${Math.random()}`; }; done = await saveOnRow200(owner, saved() as never, glass as never, 'id');
same('y si no para de cambiar, la última vez se guarda sin condiciones', [table.log.map(item => `${item.kind} ${item.rows} ${item.filters}`).at(-1), Boolean(done.data), place(table.rows[0]).matchrim_evolution164], ['PATCH 1 2', true, 'better']);
start([saved()]); table.down = true; done = await saveOnRow200(owner, saved() as never, glass as never, 'id'); same('sin red, lo dice', [Boolean(done.error), done.data], [true, null]);
start([]); done = await saveOnRow200(owner, saved() as never, glass as never, 'id'); same('y si ya no está, no dice que se ha guardado', [done.error, done.data], [null, null]);
phone = false; start([{ ...saved(), region: 'otra' }]); done = await saveOnRow200(owner, saved() as never, (() => ({ use_for_profile_training: false })) as never, 'id'); same('en la web se escribe como siempre: una vez y sin condiciones', [table.log, done.error], [[{ kind: 'PATCH', filters: 2, keys: ['use_for_profile_training'], rows: 1 }], null]);
same('y no se pregunta nada', [await teachFromRating200(owner, 'a', 'first'), table.log.length], ['known', 1]); phone = true;

start([saved()]); same('al valorar, el sabor llega y cuenta', [await teachFromRating200(owner, 'a', 'first'), isVerifiedCellarTrainingWine(table.rows[0], true), told.map(item => [item.id, item.why])], ['taught', true, [['a', 'first']]]);
for (const [name, change, want] of [['una respuesta', { place_details: { ...(saved().place_details as object), matchrim_evolution164: 'worse' } }, (row: Row) => [place(row).matchrim_evolution164, isVerifiedCellarTrainingWine(row, true)].join()], ['otra nota', { rating: 'ok' }, (row: Row) => [row.rating, isVerifiedCellarTrainingWine(row, true)].join()],
  ['que no es ese vino', { place_details: rejectWinerim198(saved() as never, saved().place_details, true) }, (row: Row) => [Boolean(place(row)[REJECTED198]), isVerifiedCellarTrainingWine(row, true)].join()], ['otra añada', { vintage: 2019 }, (row: Row) => [row.vintage, isVerifiedCellarTrainingWine(row, true)].join()]] as Array<[string, Row, (row: Row) => string]>)
  for (const when of ['mientras Winerim contesta', 'entre que se lee y se escribe']) { start([saved()]); const touch = () => { Object.assign(table.rows[0], structuredClone(change)); };
    if (when === 'mientras Winerim contesta') slow = touch; else { let once = true; table.before = kind => { if (kind === 'PATCH' && once) { once = false; touch(); } }; }
    await teachFromRating200(owner, 'a', 'first'); same(`${name}, ${when}: se queda lo que dijo la persona`, want(table.rows[0]), { 'una respuesta': 'worse,true', 'otra nota': 'ok,true', 'que no es ese vino': 'true,false', 'otra añada': '2019,true' }[name]); }
start([saved()]); table.before = kind => { if (kind === 'PATCH') table.rows[0].use_for_profile_training = !table.rows[0].use_for_profile_training; }; same('si no hay manera, no se escribe a ciegas', [await teachFromRating200(owner, 'a', 'first'), table.rows[0].sensory_attributes], ['unavailable', null]);
start([...Array.from({ length: 1100 }, (_, index) => saved({ id: `t${index}`, place_details: { import199: 'x' } })), ...Array.from({ length: 3 }, (_, index) => saved({ id: `p${index}` }))]); same('Perfil los cuenta todos, también con más de mil', await untaught200(owner).then(left => [left.own.length, left.brought.length]), [3, 1100]);
table.down = true; await assert.rejects(untaught200(owner), 'sin red no dice que no hay ninguno'); count += 1;
console.log(`check-matchrim-teach200: ${count} comprobaciones`);
