// 200: una valoración enseña al perfil aunque el vino no haya pasado por la cámara, con la misma regla que la cámara.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
let count = 0; const same = (name: string, got: unknown, want: unknown) => { count += 1; assert.deepEqual(got, want, name); };
const { candidate200, counted200, keptOut200, KEPTOUT200, offers200, settled200, taught200, waits200 } = await import('../src/utils/teach200');
const { ownDraft198, checkOwn198, ownUpdate198 } = await import('../src/utils/ownIdentity198');
const { mergePatch191 } = await import('../src/utils/twinWines191');
const { resolveMasterCandidate259 } = await import('../src/utils/nativeMasterLink259');
const { isVerifiedCellarTrainingWine, readCellarSensoryEvidence } = await import('../src/utils/bodegaAffinity');
const { wineSignature198, REJECTED198 } = await import('../src/utils/rejectedSheet198');

const wine = (extra: Record<string, unknown> = {}) => ({ id: 'a', name: 'Imperial Reserva', producer: 'CVNE', vintage: 2018, region: 'Rioja', country: null, grape_varieties: null, alcohol_content: null,
  rating: 'love', sensory_attributes: null, matchrim_affinity: null, use_for_profile_training: false, updated_at: '2026-12-23T10:00:00Z', place_details: { source: 'winerim_store', nota: 'mía' }, ...extra }) as never as Parameters<typeof waits200>[0];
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
same('sí la que la persona da aquí, y la que pide en Perfil', [waits200(brought, 'first'), waits200(brought, 'rated'), waits200(brought, 'asked'), offers200(brought)], [true, true, true, true]);
same('y si ya contaba y se corrige el vino, vuelve a preguntar', waits200(wine({ use_for_profile_training: true, place_details: { import199: 'x' } }), 'corrected'), true);

const exact = await ask(wine(), ['2018']), patch = taught200(wine(), exact, 'first')!, known = { ...wine(), ...patch } as ReturnType<typeof wine>;
same('con la fila de su añada, cuenta', patch.use_for_profile_training, true);
same('y es lo que el perfil acepta', isVerifiedCellarTrainingWine(known, true), true);
same('sin tocar lo que ya había guardado', (patch.place_details as Record<string, unknown>).nota, 'mía');
same('una vez hecho, no vuelve a preguntar ni se ofrece', [waits200(known, 'rated'), offers200(known)], [false, false]);
same('si se corrige el año, sí, y Perfil lo ofrece si Winerim no contestó', [waits200({ ...known, vintage: 2019 }, 'corrected'), offers200({ ...known, vintage: 2019 })], [true, true]);
same('la fila general también vale', taught200(wine(), await ask(wine(), [null]), 'first')?.use_for_profile_training, true);
same('la de otra añada, nunca', taught200(wine(), await ask(wine(), ['2019']), 'first'), null);
same('ni con el año sin decir', taught200(wine({ vintage: null }), await ask(wine({ vintage: null }), ['2019']), 'first'), null);

// Lo que la persona deja fuera de su perfil, y lo que solo lo parece.
const mark = (row: ReturnType<typeof wine>, extra: Record<string, unknown> = {}) => ({ ...row, use_for_profile_training: false, place_details: { ...(row.place_details as object), matchrim_training_policy: 'excluded', ...extra } }) as ReturnType<typeof wine>;
const twice = mark(wine()), healed = taught200(twice, await ask(twice, ['2018']), 'first')!;
same('valorar dos veces un vino sin sabor lo dejaba marcado: esa marca no es de la persona', [keptOut200(twice), offers200(twice), healed.use_for_profile_training, 'matchrim_training_policy' in (healed.place_details as object)], [false, true, true, false]);
const chosen = mark(known);
same('dejado fuera con su sabor delante, lo eligió la persona: ni se ofrece ni vuelve al valorarlo otra vez', [keptOut200(chosen), offers200(chosen), waits200(chosen, 'rated'), waits200(chosen, 'first')], [true, false, false, false]);
const otherYear = { ...chosen, vintage: 2019 } as ReturnType<typeof wine>;
same('ni al corregir el año: se busca su sabor y sigue fuera', [offers200(otherYear), taught200(otherYear, await ask(otherYear, ['2019']), 'corrected')?.use_for_profile_training], [false, false]);
const fixed = (row: ReturnType<typeof wine>, name: string) => { const draft = { ...ownDraft198(row as never), name }, check = checkOwn198(row as never, draft); assert.ok(check.ok); return { ...row, ...ownUpdate198(row as never, (check as { identity: never }).identity, (check as { type: never }).type, null) } as ReturnType<typeof wine>; };
const renamed = fixed(chosen, 'Imperial Gran Reserva');
same('ni al corregir el nombre, aunque se tiren los datos del vino equivocado', [readCellarSensoryEvidence(renamed, true), (renamed.place_details as Record<string, unknown>)[KEPTOUT200], keptOut200(renamed), offers200(renamed)], [null, true, true, false]);
const back = { ...renamed, use_for_profile_training: true, place_details: { ...(renamed.place_details as object), matchrim_training_policy: 'included' } } as ReturnType<typeof wine>;
same('y si después la persona dice que cuente, cuenta', [keptOut200(back), offers200(back)], [false, true]);
const silent = { ...known, use_for_profile_training: false } as ReturnType<typeof wine>;
same('con su sabor y sin usarse, también es decisión suya', [keptOut200(silent), offers200(silent), waits200(silent, 'rated')], [true, false, false]);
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
same('la de otra aplicación, no', mergePatch191(twin(unrated), twin(wine({ id: 'b', place_details: { import199: 'x' } }))).use_for_profile_training, undefined);

const menu = wine({ place_details: { source: 'menu_scanner', menu_wine_evidence: { version: 1, canonical_id: null, sensory_source: 'inference', identity_confirmed: false, affinity_calibrated: false } } });
const fromMenu = taught200(menu, await ask(menu, ['2018']), 'first')!, trace = (fromMenu.place_details as { menu_wine_evidence: Record<string, unknown> }).menu_wine_evidence;
same('uno de una carta dice de dónde sale su sabor', [trace.sensory_source, trace.canonical_id, trace.identity_confirmed, trace.affinity_calibrated], ['catalog', 'mantalak-master:900001', true, false]);
same('y se puede leer como los demás', Boolean(readCellarSensoryEvidence({ ...menu, ...fromMenu } as never, true)), true);

const cellar = readFileSync(new URL('../src/pages/MyWines.tsx', import.meta.url), 'utf8'), choice = readFileSync(new URL('../src/components/NativeSaveChoice142.tsx', import.meta.url), 'utf8'), service = readFileSync(new URL('../src/services/teach200.ts', import.meta.url), 'utf8');
same('valorar dos veces un vino sin datos no lo marca como dejado fuera', /!rejected198 && hasSensoryAttributes && !brought200\(wine\) && Boolean\(wine\.rating\) && wine\.use_for_profile_training === false/.test(cellar), true);
same('se pregunta al valorar en Mis vinos, al corregir el año, al corregir el vino y al juntar dos entradas', [cellar.match(/teachFromRating200\([^)]*'first'\)/g)?.length, cellar.match(/teachFromRating200\([^)]*'corrected'\)/g)?.length], [1, 3]);
same('una ficha verificada después de valorar cuenta: no queda como si se hubiera dejado fuera', /use_for_profile_training: Boolean\(wine\.rating && \(wine\.use_for_profile_training \|\| waiting\)\)/.test(cellar), true);
same('lo que se escribe después sale de lo guardado, no de la copia de la pantalla', cellar.match(/await detailsNow200\(action\.ownerId, wine\)/g)?.length, 2);
same('y al valorar desde la ficha del buscador, nuevo o ya guardado', choice.match(/teachFromRating200\(userId/g)?.length, 2);
same('corregir la zona o el país también vuelve a preguntar', [service.match(/asked200\(wine\)/g)?.length, /const asked200 = [^\n]*wine\.region[^\n]*wine\.country/.test(service)], [3, true]);
same('al juntar dos entradas manda de quién es la valoración que queda', /!brought200\(patch\.rating \? other : mine\)/.test(cellar), true);
same('solo en la app del iPhone', /if \(!Capacitor\.isNativePlatform\(\)\) return Promise\.resolve\('known'\)/.test(service), true);
same('no pisa lo que se escribe mientras Winerim contesta', /\.eq\('updated_at', now\.updated_at\)/.test(service) && /if \(!same\(wine, now\)\) return again > 0 \? teach\(/.test(service) && /if \(!done\?\.length\) continue;/.test(service), true);
console.log(`check-matchrim-teach200: ${count} comprobaciones`);
