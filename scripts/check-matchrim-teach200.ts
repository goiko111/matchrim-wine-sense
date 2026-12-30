// 200: una valoración enseña al perfil aunque el vino no haya pasado por la cámara, con la misma regla que la cámara.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
let count = 0; const same = (name: string, got: unknown, want: unknown) => { count += 1; assert.deepEqual(got, want, name); };
const { candidate200, clearlyOther200, COLOUR200, colour200, counted200, flavour200, held200, keptOut200, KEPTOUT200, LEFT200, offers200, ONREQUEST200, rated200, rejected200, settled200, switched200, taught200, waits200 } = await import('../src/utils/teach200');
const { ownDraft198, checkOwn198, ownUpdate198 } = await import('../src/utils/ownIdentity198');
const { apart191, mergePatch191, twinOf191 } = await import('../src/utils/twinWines191');
const { DRAFT_PREFIXES198 } = await import('../src/utils/privateDraft198');
const { nativeVerdictsSnapshot159, resolveNativeRescanVerdict159 } = await import('../src/utils/nativeRescanVerdict159');
const { readCellarMasterReference260 } = await import('../src/utils/cellarMasterReference260');
const { resolveMasterCandidate259 } = await import('../src/utils/nativeMasterLink259');
const { identitySignature, isVerifiedCellarTrainingWine, makeCellarCatalogEvidence, readCellarInitialAffinity, readCellarSensoryEvidence, withCellarInitialAffinity } = await import('../src/utils/bodegaAffinity');
const { wineSignature198, REJECTED198, rejectWinerim198, teachesAgain198, UNTAUGHT198, winerimRejected198: winerimRejected } = await import('../src/utils/rejectedSheet198');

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
same('con su sabor y sin usarse, también es decisión suya', [keptOut200(silent), offers200(silent), waits200(silent, 'corrected'), rated200(silent, 'ok', '2026-12-24T10:00:00.000Z')], [true, false, false, { use_for_profile_training: false, place_details: { ...(silent.place_details as object), matchrim_rating_at: '2026-12-24T10:00:00.000Z', matchrim_training_policy: 'excluded' } }]);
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
const day = (row: ReturnType<typeof wine>, why: 'first' | 'asked') => String(place(taught200(row, exact, why)!).matchrim_rating_at), given = Date.parse(day(wine(), 'first')), ago = Date.now() - given;
same('la que se acaba de dar, hoy', ago >= 0 && ago < 60_000, true);
same('una antigua, el día que se bebió o el que se guardó, y nunca en el futuro', [day(wine({ consumption_date: '2024-05-14' }), 'asked'), day(wine(), 'asked'), Date.parse(day(wine({ created_at: '2090-01-01T00:00:00Z' }), 'asked')) <= Date.now()], ['2024-05-14T00:00:00.000Z', '2026-12-23T10:00:00.000Z', true]);
same('la que ya tenía día lo conserva', place(counted200({ ...silent, place_details: { ...(silent.place_details as object), matchrim_rating_at: '2025-01-02T00:00:00.000Z' } } as never, 'asked')).matchrim_rating_at, '2025-01-02T00:00:00.000Z');
same('quitar la valoración quita su día y deja de contar', [rated200(known, null).use_for_profile_training, place(rated200(known, null)).matchrim_rating_at], [false, null]);
same('lo que se compara antes de escribir', held200(chosen).filter(([, value]) => value !== null).map(([column]) => column.replace('place_details->', '')), ['name', 'producer', 'vintage', 'region', 'rating', 'use_for_profile_training', '>matchrim_rating_at', '>matchrim_training_policy', 'bodega_sensory_evidence->>identity_signature']);

// La segunda revisión del 24/12. Dos entradas que se juntan: la nota que se queda manda sobre si cuenta y trae su día.
const store = { source: 'winerim_store', store_id: 106018 }, ofMine = (extra: Row0 = {}) => wine({ id: 'b', place_details: { ...store, ...extra } }), both = (one: ReturnType<typeof wine>, two: ReturnType<typeof wine>) => ({ ...one, ...mergePatch191(twin(one), twin(two)) }) as ReturnType<typeof wine>;
type Row0 = Record<string, unknown>;
const saidDay = '2025-03-04T00:00:00.000Z', bareUse = { ...known, rating: null, use_for_profile_training: true } as ReturnType<typeof wine>;
const quiet = both(bareUse, wine({ id: 'b', place_details: { import199: 'x' } }));
same('la traída de otra aplicación no cuenta sola, aunque la entrada que se queda ya figurara como usada', [quiet.rating, quiet.use_for_profile_training, place(quiet)[ONREQUEST200], offers200(quiet)], ['love', false, true, true]);
same('ni la que la persona dejó fuera', [both(bareUse, { ...chosen, id: 'b' } as never).use_for_profile_training, keptOut200(both(bareUse, { ...chosen, id: 'b' } as never))], [false, true]);
const own = both(ofMine(), { ...unrated, id: 'c' } as never);
same('una valoración propia que esperaba su sabor, junto a la entrada que lo tiene, cuenta', [own.use_for_profile_training, keptOut200(own), isVerifiedCellarTrainingWine(own, true)], [true, false, true]);
same('también si la entrada que se queda solo tenía apuntado el día', isVerifiedCellarTrainingWine(both(ofMine({ matchrim_rating_at: saidDay }), { ...unrated, id: 'c' } as never), true), true);
same('la misma nota, traída y dada aquí: es suya y cuenta', both({ ...known, use_for_profile_training: false, place_details: { ...place(known), import199: 'x' } } as never, wine({ id: 'b', place_details: null })).use_for_profile_training, true);
same('el día va con la nota: la que llega trae el suyo, y la que se queda conserva el suyo', [place(both(unrated, ofMine({ matchrim_rating_at: saidDay }))).matchrim_rating_at, place(both({ ...known, place_details: { ...place(known), matchrim_rating_at: saidDay } } as never, ofMine({ matchrim_rating_at: '2026-01-01T00:00:00.000Z' }))).matchrim_rating_at,
  place(both({ ...unrated, place_details: { ...place(unrated), matchrim_rating_at: '2026-06-06T00:00:00.000Z' } } as never, { ...ofMine(), consumption_date: '2024-05-14' } as never)).matchrim_rating_at], [saidDay, saidDay, '2024-05-14T00:00:00.000Z']);
const lost = wine({ region: null }), noZone = { ...lost, ...taught200(lost, await ask(lost, ['2018']), 'first')! } as ReturnType<typeof wine>;
const zoned = both(noZone, wine({ id: 'b', region: 'Rioja', country: 'España', place_details: null }));
same('la zona o el país que trae la otra no le quitan el sabor verificado, ni su ficha', [zoned.region, zoned.country, isVerifiedCellarTrainingWine(zoned, true), Boolean(readCellarMasterReference260(zoned))], ['Rioja', 'España', true, true]);
const paired = both(wine({ region: null, place_details: { source: 'label_only' } }), { ...unrated, id: 'b' } as never);
same('y el sabor que trae la otra vale con lo que se queda', [paired.region, isVerifiedCellarTrainingWine(paired, true)], ['Rioja', true]);
const paired200 = (one: Row0, two: Row0) => twinOf191(twin(ofMine() as never, one), [twin(ofMine() as never, { ...two, id: 'c' })]) !== null, { [COLOUR200]: _colour, ...mute } = place(known), scanned = { sensory_attributes: known.sensory_attributes, place_details: mute };
same('el tinto y el blanco de una casa con el mismo nombre no son el mismo vino: lo dice cada uno, su ficha o los taninos', [paired200({ place_details: { wine_type: 'blanco' } }, { place_details: { wine_type: 'Tinto' } }), paired200({ place_details: { wine_type: 'blanco' } }, { sensory_attributes: known.sensory_attributes, place_details: known.place_details }),
  paired200({ place_details: { wine_type: 'blanco' } }, scanned), paired200(scanned, { place_details: { wine_type: 'blanco' } })], [false, false, false, false]);
same('y los que no dicen el color, o dicen el mismo, siguen siéndolo', [paired200({}, {}), paired200({ place_details: { wine_type: 'tinto' } }, {}), paired200({ place_details: { wine_type: 'tinto' } }, scanned), paired200({ place_details: { wine_type: 'espumoso' } }, { place_details: { wine_type: 'blanco' } })], [true, true, true, true]);

// La segunda revisión del 24/12. Escribir mal la añada y volver a la buena lo deja todo como estaba.
const paladar = { status: 'ready', profile: { potente: 1, acidez: 3, dulce: 3, tanico: 1, afrutado: 4 }, source: 'quiz', samples: null, note: '' } as never;
const firstDay = (row: ReturnType<typeof wine>) => ({ ...row, place_details: withCellarInitialAffinity(row, paladar, 'saved', '2026-10-01T10:00:00.000Z', true) }) as ReturnType<typeof wine>;
const dated = firstDay(known), bare = firstDay({ ...unrated, matchrim_affinity: 71 } as never), round = (row: ReturnType<typeof wine>, vintage: number | null = 2019) => year(year(row, vintage), 2018);
const learnt = { ...round(dated), ...taught200(round(dated), exact, 'corrected')! } as ReturnType<typeof wine>; // rated: its flavour is asked for again
same('la afinidad del primer día sale en su añada, no en otra, y vuelve con ella', [dated, year(dated, 2019), learnt, year(bare, 2019), round(bare)].map(row => Boolean(readCellarInitialAffinity(row))), [true, false, true, false, true]);
same('un vino sin valorar no se queda con el sabor de la otra añada: lo guarda aparte', [year(bare, 2019).sensory_attributes, place(year(bare, 2019)).bodega_sensory_evidence, year(bare, 2019).matchrim_affinity, LEFT200 in place(year(bare, 2019))], [null, undefined, null, true]);
same('y al volver a la suya lo tiene, sin preguntar a nadie', [round(bare).sensory_attributes, flavour200(round(bare)), round(bare).matchrim_affinity, LEFT200 in place(round(bare)), flavour200(round(bare, null))], [bare.sensory_attributes, true, 71, false, true]);
same('también pasando por dos añadas, o si entre medias se corrige la zona', [flavour200(year(year(year(bare, 2019), 2015), 2018)), flavour200(year(moved(year(bare, 2019), { region: 'Rioja Alta' }), 2018))], [true, true]);
const paintedRow = (row: ReturnType<typeof wine>, type: string) => ({ ...row, ...painted(row, type) }) as ReturnType<typeof wine>;
same('no si mientras tanto la persona ha dicho que es de otro color, ni si es otro vino', [flavour200(year(paintedRow(year(bare, 2019), 'blanco'), 2018)), flavour200(year(fixed(year(bare, 2019), 'Imperial Gran Reserva'), 2018))], [false, false]);
const later = { ...year(bare, 2019), rating: 'love', ...rated200(year(bare, 2019) as never, 'love') } as ReturnType<typeof wine>;
same('valorado en la otra añada espera el sabor de esa, no cuenta con el de antes, y la app se acuerda de la nota', [later.use_for_profile_training, waits200(later, 'first'), await says(later)], [false, true, 'love']);
const refused18 = { ...known, ...rejected200(known, true) } as ReturnType<typeof wine>;
same('«No es este vino» vale para su añada: en otra se pregunta, y al volver sigue quitado y sin contar', [waits200(year(refused18, 2019), 'corrected'), winerimRejected(round(refused18)), round(refused18).use_for_profile_training, waits200(round(refused18), 'corrected')], [true, true, false, false]);
same('y si entonces dice que sí era, cuenta con el sabor que tenía, sin volver a preguntar', [({ ...round(refused18), ...rejected200(round(refused18), false) }) as ReturnType<typeof wine>].map(row => [winerimRejected(row), isVerifiedCellarTrainingWine(row, true), waits200(row, 'corrected')]), [[false, true, false]]);

// El interruptor dice lo que la persona quiere aunque la fila ya no tenga su sabor, y se compara todo lo que se lee.
const emptied = year(known, 2019), shut = { ...emptied, ...switched200(emptied, false) } as ReturnType<typeof wine>;
same('apagado sin sabor delante, sigue apagado cuando el sabor llega; encendido otra vez, se quita la marca', [keptOut200(shut), taught200(shut, await ask(shut, ['2019']), 'corrected')?.use_for_profile_training, KEPTOUT200 in place(switched200(shut, true))], [true, false, false]);
const asksFor = readFileSync(new URL('../src/services/teach200.ts', import.meta.url), 'utf8').match(/const COLUMNS = '([^']+)'/)![1].split(',');
same('todo lo que se compara antes de escribir está entre lo que se lee: si no, nunca coincidiría', held200({ ...known, status: 'tasted' } as never).map(([column]) => column.split('->')[0]).filter(column => !asksFor.includes(column)), []);
same('y también se mira en qué sección está', held200({ ...known, status: 'tasted' } as never).filter(([column]) => column === 'status'), [['status', 'tasted']]);

// Al juntar dos entradas, lo que una recuerda de otra añada no pasa a la otra; y lo que la persona apagó en cualquiera sigue apagado.
const strayed = { ...year(dated, 2019), id: 'c' } as ReturnType<typeof wine>, plain19 = wine({ id: 'd', vintage: 2019, rating: null, place_details: null });
same('ni el sabor apartado, ni la afinidad del primer día, ni «No es este vino» de otra añada', [both(plain19, { ...year(bare, 2019), id: 'c' } as never), both(plain19, strayed), both(plain19, { ...year(refused18, 2019), id: 'c' } as never)].map(row => [LEFT200, 'matchrim_affinity_initial', 'matchrim_affinity_initial_v3', REJECTED198].filter(key => key in place(row))), [[], [], []]);
same('una nota que esperaba su sabor no cuenta si la persona había apagado este vino en la otra entrada', [both(wine({ id: 'e', place_details: store }), { ...chosen, id: 'f' } as never)].map(row => [row.use_for_profile_training, keptOut200(row)]), [[false, true]]);

// Volver a contar: ni lo que solo esperaba a que lo pidieran, ni con otro día; y lo encendido en la web cuenta de verdad.
same('la ficha que vuelve no enciende una nota que esperaba a que la pidieran', teachesAgain198({ ...unrated, rating: 'love', place_details: { ...(rejectWinerim198(unrated as never, unrated.place_details, true) as Row0), [ONREQUEST200]: true } } as never), false);
const lit = switched200({ ...chosen, consumption_date: '2024-05-14', place_details: (({ matchrim_rating_at: _day, ...rest }) => rest)(place(chosen)) } as never, true);
same('al encenderla pesa por el día de la nota, no por el de hoy; y la que ya lo tenía lo conserva', [place(lit).matchrim_rating_at, place(switched200({ ...chosen, place_details: { ...place(chosen), matchrim_rating_at: saidDay } } as never, true)).matchrim_rating_at, 'matchrim_rating_at' in place(switched200({ ...silent, place_details: store } as never, false))], ['2024-05-14T00:00:00.000Z', saidDay, false]);
const webOn = { ...chosen, use_for_profile_training: true } as ReturnType<typeof wine>, again = rated200(webOn, 'ok');
same('apagada en el iPhone y encendida en la web: cuenta, también al valorarla otra vez o al corregir el año', [keptOut200(webOn), again.use_for_profile_training, 'matchrim_training_policy' in place(again), taught200({ ...webOn, vintage: 2019 } as never, await ask({ ...webOn, vintage: 2019 } as never, ['2019']), 'corrected')?.use_for_profile_training], [false, true, false, true]);
const off = (row: ReturnType<typeof wine>) => ({ ...row, ...rejected200(row, true) }) as ReturnType<typeof wine>, on = (row: ReturnType<typeof wine>) => ({ ...row, ...rejected200(row, false) }) as ReturnType<typeof wine>, again200 = (row: ReturnType<typeof wine>) => ({ ...row, ...rated200(row, 'ok') }) as ReturnType<typeof wine>;
const asks = { ...silent, place_details: { ...place(silent), [ONREQUEST200]: true } } as ReturnType<typeof wine>, waited = wine({ place_details: store });
same('quitar la ficha y devolverla deja cada nota como estaba', [known, silent, chosen, webOn, asks].map(row => [on(off(row)).use_for_profile_training, keptOut200(on(off(row)))]), [[true, false], [false, true], [false, true], [true, false], [false, false]]);
same('y si entre medias se valora otra vez: la apagada sigue apagada; la que esperaba, cuenta', [silent, chosen, asks, known, { ...silent, place_details: { ...place(silent), import199: 'x' } } as never].map(row => [UNTAUGHT198 in place(again200(off(row))), on(again200(off(row))).use_for_profile_training]), [[false, false], [false, false], [false, true], [false, true], [false, true]]);
same('una que aún no tenía sabor no queda como apagada', [keptOut200(again200(off(waited))), 'matchrim_training_policy' in place(again200(off(waited))), waits200(on(again200(off(waited))), 'first')], [false, false, true]);

// Una nota traída de otra aplicación es de la persona en cuanto la da aquí o la pide: desde entonces se la trata como las suyas.
const ours = { ...brought, ...rated200(brought, 'love') } as ReturnType<typeof wine>, called = { ...brought, ...taught200(brought, exact, 'asked')! } as ReturnType<typeof wine>;
same('valorada aquí, vuelve a preguntar al corregirla, y no es de las que esperan', [waits200(ours, 'corrected'), offers200(ours), place(ours).import199], [true, true, 'x']);
same('la que contaba y se apaga en la web no se vuelve a ofrecer', [called, { ...ours, ...taught200(ours, exact, 'first')! } as ReturnType<typeof wine>].map(row => [row.use_for_profile_training, offers200({ ...row, use_for_profile_training: false } as never)]), [[true, false], [true, false]]);
same('y la que nadie ha pedido sigue esperando', [waits200(brought, 'corrected'), offers200(brought), place({ place_details: counted200({ ...brought, sensory_attributes: known.sensory_attributes } as never, 'corrected').place_details }).matchrim_training_policy], [false, true, undefined]);

// El color de una ficha que no lo decía (la cámara, una carta, la biblioteca) se sabe por sus taninos, y solo cuando la persona dice otro.
const unsaid = (tannin: number, extra: Row0 = {}) => { const { [COLOUR200]: _colour, ...rest } = place(known); return { ...known, sensory_attributes: { ...(known.sensory_attributes as object), taninos: tannin }, place_details: { ...rest, ...extra } } as ReturnType<typeof wine>; }, drops = (row: ReturnType<typeof wine>, type: string) => painted(row, type).sensory_attributes === null;
same('de tinto a blanco o a rosado, y de blanco a tinto, el sabor se va', [drops(unsaid(4), 'blanco'), drops(unsaid(4), 'rosado'), drops(unsaid(0), 'tinto')], [true, true, true]);
same('un blanco con algo de tanino sigue siendo blanco, y un tinto ligero, tinto', [drops(unsaid(0.8), 'blanco'), drops(unsaid(1), 'tinto'), drops(unsaid(2), 'rosado')], [false, false, false]);
same('sin cambiar el color no se toca nada, tenga los taninos que tenga', [drops(unsaid(4, { wine_type: 'blanco' }), 'blanco'), drops(unsaid(0, { wine_type: 'tinto' }), 'tinto')], [false, false]);

// La tercera revisión del 24/12. Lo que adivinó la IA de la web no es la ficha de Winerim: ni lleva su escala, ni acierta con los taninos de los blancos.
const guessed = (taninos: number, extra: Row0 = {}) => wine({ sensory_attributes: { potencia: 3, acidez: 3, dulzura: 1, taninos, afrutado: 3 }, place_details: { source: 'label_scanner', ...extra } });
same('un blanco al que la IA de la web puso taninos 3 no es un tinto; con 4, sí', [drops(guessed(3), 'blanco'), drops(guessed(4), 'blanco'), ...[3, 4].map(tannin => twinOf191(twin(guessed(tannin)), [twin(wine({ id: 'b', place_details: { wine_type: 'blanco' } }))]) !== null)], [false, true, true, false]);
const webOff = guessed(3, { matchrim_training_policy: 'included', matchrim_rating_at: saidDay }), bareTwin = wine({ id: 'b', rating: null, place_details: store }), onAsk = (row: ReturnType<typeof wine>) => [row.rating, row.use_for_profile_training, place(row)[ONREQUEST200], place(row).matchrim_training_policy, waits200(row, 'corrected'), offers200(row)];
same('la que la persona encendió aquí y apagó en la web, con un sabor sin verificar, no se enciende al juntarla ni al corregir el vino: se ofrece', [both(bareTwin, webOff), both(webOff, bareTwin), fixed(webOff, 'Imperial Gran Reserva')].map(onAsk), [0, 1, 2].map(() => ['love', false, true, undefined, false, true]));

// «No es este vino» se dice del vino, no de una de sus dos entradas ni de una manera de escribir la bodega.
const spelt = both(wine({ id: 'b', producer: 'Bodegas CVNE', place_details: null }), off(known)), menuTwin = both(wine({ id: 'b', place_details: { source: 'menu_scanner', menu_wine_evidence: { version: 1 } } }), off(known));
same('al juntar dos entradas, sigue dicho en la que se queda, y ni cuenta ni se pregunta otra vez', [spelt, menuTwin].map(row => [winerimRejected(row), row.use_for_profile_training, isVerifiedCellarTrainingWine(row, true), waits200(row, 'corrected')]), [[true, false, false, false], [true, false, false, false]]);
same('si la que se queda tiene su propio sabor y nadie lo ha rechazado, no', [both(known, { ...off(known), id: 'b' } as never)].map(row => [winerimRejected(row), isVerifiedCellarTrainingWine(row, true)]), [[false, true]]);
const takenAway = both(off(known), bareTwin);
same('y la que contaba hasta que se quitó la ficha vuelve a contar al devolverla, también después de juntarla', [winerimRejected(takenAway), takenAway.use_for_profile_training, ONREQUEST200 in place(takenAway), on(takenAway).use_for_profile_training], [true, false, false, true]);

// Escribir mal la añada o el color de un vino valorado, y volver: Winerim puede no contestar la segunda vez, y no hace falta que conteste.
const state = (row: ReturnType<typeof wine>) => [flavour200(row), row.use_for_profile_training, keptOut200(row), LEFT200 in place(row)];
same('vuelve su sabor, y cuenta o sigue fuera según estaba', [known, chosen, silent].map(row => state(round(row))), [[true, true, false, false], [true, false, true, false], [true, false, true, false]]);
const turned = (row: ReturnType<typeof wine>) => paintedRow(paintedRow(row, 'blanco'), 'tinto');
same('también con el color, y con los dos a la vez en cualquier orden', [turned(known), turned(chosen), year(paintedRow(year(paintedRow(known, 'blanco'), 2019), 'tinto'), 2018), paintedRow(year(paintedRow(year(known, 2019), 'blanco'), 2018), 'tinto')].map(row => state(row).slice(0, 3)), [[true, true, false], [true, false, true], [true, true, false], [true, true, false]]);
same('la que se valoró con la añada mala esperaba un sabor: es el que vuelve, y cuenta', state(year(later, 2018)), [true, true, false, false]);
same('la que la persona apagó mientras tanto, no', state(year({ ...later, ...switched200(later, false) } as never, 2018)), [true, false, true, false]);
same('«No es este vino» también vuelve con su añada y con su color, y devolver la ficha la deja contando', [round(refused18), turned(refused18)].map(row => [winerimRejected(row), row.use_for_profile_training, isVerifiedCellarTrainingWine(on(row), true)]), [[true, false, true], [true, false, true]]);

// Valorado con la 199 desde el buscador, la cámara o Inicio: se guardó la nota y nada más, ni su día ni una decisión.
const { matchrim_rating_at: _noDay, ...undated } = place(known), from199 = { ...known, use_for_profile_training: false, place_details: undated } as ReturnType<typeof wine>;
same('no cuenta por su cuenta, pero Perfil lo ofrece y valorarlo otra vez lo aclara', [waits200(from199, 'corrected'), offers200(from199), rated200(from199, 'ok').use_for_profile_training, counted200(from199, 'asked').use_for_profile_training], [false, true, true, true]);
same('corregir después la añada, o decir que no es ese vino y desdecirse, no la da por apagada: se sigue ofreciendo y valorarla otra vez cuenta', [year(from199, 2019), round(from199), on(off(from199)), off(from199)].map(row => [KEPTOUT200 in place(row), place(row).matchrim_training_policy]), [0, 1, 2, 3].map(() => [false, undefined]));
same('y vuelve a contar en cuanto se valora', [round(from199), on(off(from199))].map(row => [rated200(row, 'ok').use_for_profile_training, offers200(row)]), [[true, true], [true, true]]);
same('una decisión escrita, o el día de la nota, dicen que la persona sí lo dejó fuera', [{ ...undated, matchrim_training_policy: 'excluded' }, { ...undated, matchrim_rating_at: saidDay }].map(details200 => ({ ...from199, place_details: details200 }) as ReturnType<typeof wine>).map(row => [offers200(row), rated200(row, 'ok').use_for_profile_training]), [[false, false], [false, false]]);

// La nota del tinto no se lee sobre la botella del blanco.
// Con la prueba de su sabor hecha de nuevo: con la de otros taninos no se reconocería por eso, y no por su color.
const grown = (tannin: number, grapes: string[] | null = null, extra: Row0 = {}) => { const row = { ...unsaid(tannin, extra), grape_varieties: grapes }, { canonical_id: sheet } = place(known).bodega_sensory_evidence as { canonical_id: string };
  return { ...row, place_details: { ...place(row), bodega_sensory_evidence: makeCellarCatalogEvidence(row as never, sheet, row.sensory_attributes as never) } } as ReturnType<typeof wine>; };
same('volver a fotografiar: el blanco del mismo nombre no trae la nota del tinto, lo diga el vino guardado o sus uvas', [await says(wine({ place_details: { wine_type: 'blanco' } })), await says(grown(0, ['Viura'])), await says(grown(4)), await says(wine({ place_details: { wine_type: 'Tinto' } }))], [null, null, 'love', 'love']);

// La cuarta revisión del 24/12. Un blanco de cada veintiséis tiene los taninos de un tinto, y hay tintos sin ninguno: si nadie ha puesto en duda su color, no bastan.
same('un tinto sin taninos que guardó la cámara, sin su color apuntado, se sigue recordando', [await says(grown(0)), await says(grown(0, ['Tempranillo']))], ['love', 'love']);
const clear = (type: string | null, tannin: number, grapes: string[] | null = null, extra: Row0 = {}) => clearlyOther200(type, grown(tannin, grapes, extra));
same('blancos con taninos 2 y 3, rosados con 3 y tintos sin ninguno son lo que son', [clear('Blanco', 2), clear('Blanco', 3), clear('Rosado', 3), clear('Tinto', 0), clear('Blanco', 2, ['Chardonnay']), clear('Espumoso', 4)], [false, false, false, false, false, false]);
same('con las uvas de otro color, o con unos taninos que no tiene ningún blanco, no', [clear('Blanco', 4), clear('Rosado', 4), clear('Blanco', 2, ['Tempranillo']), clear('Tinto', 0, ['Viura', 'Malvasía'])], [true, true, true, true]);
same('uvas de los dos colores, o que no se conocen, no dicen nada; «Tempranillo Blanco» es un blanco', [clear('Tinto', 0, ['Tempranillo', 'Viura']), clear('Tinto', 0, ['Rarísima']), clear('Tinto', 0, ['Tempranillo Blanco']), clear('Blanco', 2, ['Tempranillo Blanco'])], [false, false, true, false]);
same('el color apuntado con su sabor lo decide, y una ficha que la persona ha quitado no dice nada', [clear('Blanco', 0, null, { [COLOUR200]: 'tinto' }), clear('Blanco', 4, null, { [COLOUR200]: 'blanco' }), clear('Blanco', 4, null, { [REJECTED198]: wineSignature198(known) })], [true, false, false]);
same('sin decir el color, o sin sabor, no se separan', [clear(null, 4), clearlyOther200('Blanco', wine({ grape_varieties: ['Tempranillo'] }))], [false, false]);
same('dos guardados: el blanco con taninos de la cámara y el del buscador son uno; el tinto de la cámara y el blanco del buscador, dos', [grown(2), grown(3, ['Chardonnay']), grown(4), grown(2, ['Tempranillo'])].map(row => apart191({ place_details: { wine_type: 'Blanco' } }, row)), [false, false, true, true]);
same('si los dos dicen el mismo color, son el mismo aunque uno tenga el sabor del otro', [apart191(ofMine({ wine_type: 'Blanco' }), grown(4, ['Tempranillo'], { wine_type: 'Blanco' })), apart191(ofMine({ wine_type: 'Blanco' }), grown(4, null, { wine_type: 'Tinto' }))], [false, true]);
same('tras «No es este vino», el color de aquella ficha no lo separa del que se busca', [apart191(ofMine({ wine_type: 'Blanco' }), off(known)), apart191(ofMine({ wine_type: 'Blanco' }), known)], [false, true]);

const menu = wine({ place_details: { source: 'menu_scanner', menu_wine_evidence: { version: 1, canonical_id: null, sensory_source: 'inference', identity_confirmed: false, affinity_calibrated: false } } });
const fromMenu = taught200(menu, await ask(menu, ['2018']), 'first')!, trace = (fromMenu.place_details as { menu_wine_evidence: Record<string, unknown> }).menu_wine_evidence;
same('también si se lo da la biblioteca; y la de otro color no se le pone', [/menu_wine_evidence: \{ \.\.\.menu, version: 1, canonical_id: from, sensory_source: 'catalog', identity_confirmed: true \}/.test(readFileSync(new URL('../src/pages/MyWines.tsx', import.meta.url), 'utf8')), /isNative && !verified && Boolean\(catalog\) && clearlyOther200\([\s\S]*?catalog\?\.id && attributes && !otherColour\(wine\) \? makeCellarCatalogEvidence/.test(readFileSync(new URL('../src/pages/MyWines.tsx', import.meta.url), 'utf8'))], [true, true]);
same('uno de una carta dice de dónde sale su sabor', [trace.sensory_source, trace.canonical_id, trace.identity_confirmed, trace.affinity_calibrated], ['catalog', 'mantalak-master:900001', true, false]);
same('y se puede leer como los demás', Boolean(readCellarSensoryEvidence({ ...menu, ...fromMenu } as never, true)), true);

const cellar = readFileSync(new URL('../src/pages/MyWines.tsx', import.meta.url), 'utf8'), choice = readFileSync(new URL('../src/components/NativeSaveChoice142.tsx', import.meta.url), 'utf8'), service = readFileSync(new URL('../src/services/teach200.ts', import.meta.url), 'utf8');
same('valorar dos veces un vino sin datos no lo marca como dejado fuera', [rated200(wine(), 'ok').use_for_profile_training, 'matchrim_training_policy' in place(rated200(wine(), 'ok'))], [false, false]);
same('se pregunta al valorar en Mis vinos, al corregir el vino o su año, al juntar dos entradas y al decir «Sí era este vino»', [cellar.match(/teachFromRating200\([^)]*'first'\)/g)?.length, cellar.match(/teachFromRating200\([^)]*'corrected'\)/g)?.length, cellar.match(/correct200\(wine/g)?.length, /if \(!off && owner && wine\.rating\) void teachFromRating200\(owner, wine\.id, 'corrected'\)/.test(cellar)], [1, 3, 2, true]);
same('una ficha verificada después de valorar cuenta: no queda como si se hubiera dejado fuera', /use_for_profile_training: Boolean\(now\.rating && \(now\.use_for_profile_training \|\| waiting\)\)/.test(cellar), true);
same('un sabor sin verificar y apagado queda pendiente de que lo pidan, no encendido', /const doubt = isNative [^\n]*onRequest200\(now\) \|\| Boolean\(now\.unverified200\)/.test(cellar) && /unverified200: !sensory && \(wine\.unverified200 \|\| Boolean\(wine\.rating && wine\.sensory_attributes && !wine\.use_for_profile_training\)\)/.test(cellar), true);
same('todo lo que la persona dice de un vino se guarda por el mismo sitio, y «Guardar afinidad de hoy» también', [cellar.match(/await saveOnRow200\(/g)?.length, /saveOnRow200\(action\.ownerId, wine, enrich,/.test(cellar)], [6, true]);
same('y al valorar desde la ficha del buscador, nuevo o ya guardado', choice.match(/teachFromRating200\(userId/g)?.length, 2);
same('el nuevo que se guarda ya valorado lleva el día de su nota', /rating && Capacitor\.isNativePlatform\(\) \? \{ matchrim_rating_at: said208\(\) \}/.test(choice) && choice.includes('said208 = () => new Date(wine.said208 ?? Date.now()).toISOString()'), true); // 208: ahora, o cuando lo dijo si ha esperado en el teléfono
same('un vino de una carta con su sabor verificado lo enseña, venga de donde venga, y con él el interruptor', [/const provenMenu200 = [^\n]*readCellarSensoryEvidence\(wine, true\)/.test(cellar), cellar.match(/provenMenu200\(wine\)/g)?.length, cellar.match(/hasStoredMenuCatalogEvidence\(/g)?.length], [true, 3, 1]);
same('corregir la zona, el país o el color también vuelve a preguntar', [service.match(/asked200\(wine\)/g)?.length, /const asked200 = [^\n]*wine\.region[^\n]*wine\.country[^\n]*wine_type/.test(service)], [3, true]);
same('«Deshacer» vuelve a mirar la fila antes de cada intento: si la persona ha dicho otra cosa después, no se toca', /undo198 = \(ownerId: string, before: UserWine, still: \(row: UserWine\) => boolean/.test(cellar) && /since/.test(cellar.slice(cellar.indexOf('const undo198 ='), cellar.indexOf('const undo198 =') + 1800)), true);
same('apartar una valoración vale también en el instante en que el vino se queda sin sabor (la añada se acaba de corregir)', [/!normalizeSensoryAttributesTo5\(wine\.sensory_attributes\) && \(nextValue \|\| !isNative\)/.test(cellar), keptOut200({ ...wine(), ...switched200(wine({ use_for_profile_training: true }), false) } as never)], [true, true]);
same('corregir, beber una botella, juntar y «Deshacer» leen así, y sin poder leer cuántas quedan no se escribe', [cellar.match(/(?:await|=>) readSoon200\(\(\) => supabase/g)?.length, /if \(unread \|\| now\?\.id !== wine\.id\) throw unread/.test(cellar)], [6, true]);
same('si al juntar solo se pierde la respuesta, se mira cómo ha quedado antes de devolver las botellas o de sumarlas otra vez', [/now\.mine\.quantity !== patch\.quantity/.test(cellar), /let there = removed\.error \|\| !confirmsWineMutation\(removed\.data, twin\.id\) \? await look\(\) : null;\s+if \(there\?\.error\) there = await look\(\);/.test(cellar), /if \(there && \(there\.error \|\| there\.data\?\.length\)\) \{/.test(cellar), /if \(there\.data\?\.length && Object\.keys\(patch\)\.length\) await supabase\.from\("user_wines"\)\.update\(Object\.fromEntries\(Object\.keys\(patch\)\.map\(key => \[key, mine\[/.test(cellar), /if \(there && isNative && localAccount198\(\) !== action\.ownerId\) return;/.test(cellar)], [true, true, true, true, true]);
// La quinta, del 25/12: la biblioteca dice de qué color es su ficha.
same('lo que dice la biblioteca manda sobre los taninos: no entra el tinto suave en el blanco, y sí el blanco con taninos', [['Blanco', 'tinto', 3], ['Tinto', 'blanco', 0], ['Rosado', 'tinto', 3], ['Blanco', 'blanco', 4], ['Tinto', 'tinto', 0], ['Tinto', 'fortificado', 3], ['Blanco', undefined, 3]].map(([said, sheet, tannin]) => clearlyOther200(said, { place_details: { [COLOUR200]: sheet }, sensory_attributes: grown(tannin as number).sensory_attributes, grape_varieties: [] })), [true, true, true, false, false, false, false]);
same('y llega hasta la ficha verificada', [/\{ type: raw\.type\.trim\(\) \}/, /\{ type: detail\.type \}/].map(part => part.test(readFileSync(new URL('../src/utils/winerimOriginalSheet.ts', import.meta.url), 'utf8'))), [true, true]);
same('sin poder leer el test, la afinidad de hoy no se escribe; y «Deshacer» no se le dice a otra cuenta', [/if \(asked && verified && canRetryScanProfile\(snapshot\)\) throw/.test(cellar), cellar.match(/if \(localAccount198\(\) !== ownerId\) return;/g)?.length], [true, 2]);
const note200 = readFileSync(new URL('../src/components/NativeWineNote139.tsx', import.meta.url), 'utf8');
same('que la nota no se ha guardado se le dice a quien la escribió, y solo si la sigue teniendo pendiente', [/mine = \(\) => !isNoteGone198\(wineId\) && localAccount198\(\) === owner/.test(note200), /if \(mine\(\) && !\(held\.current && readNote198/.test(note200), /else if \(mine\(\)\) toast\.success\('Apuntes guardados'\)/.test(note200)], [true, true, true]);
same('juntar vuelve a leer las dos entradas después de preguntar, y si han cambiado no toca nada', [cellar.slice(cellar.indexOf('const handleMerge191'), cellar.indexOf('const handleMerge191') + 4600).match(/await read\(\)/g)?.length, /if \(asked !== seen\.asked \|\| !twinOf191\(mine, \[other\]\)\)/.test(cellar)], [3, true]);
same('corregir solo la añada no deja en el vino la foto de la botella de otro año, ni la del catálogo sobre la de la persona', /const photo = isNative && quiet198 !== 'year' && !\(quiet198 && await readOwnWinePhoto133\(wine\.id\)\)/.test(cellar), true);
same('se corrige lo que la persona ha tocado sobre lo que hay guardado, y un vino elegido en Winerim va entero', [/checkOwn198\(row, \{ \.\.\.ownDraft198\(row\), \.\.\.touched \}\)/.test(cellar), /key === 'store' \? value : \(to\.store && key !== 'vintage'\) \|\| value !== from\[key/.test(readFileSync(new URL('../src/components/CellarIdentity198.tsx', import.meta.url), 'utf8'))], [true, true]);
same('lo que Winerim no supo se olvida al cambiar de cuenta', DRAFT_PREFIXES198.some(prefix => service.includes(`const MISSED = '${prefix}'`)), true);

// La tercera revisión, en las pantallas.
const between = (from: string, to: string) => cellar.slice(cellar.indexOf(from), cellar.indexOf(to, cellar.indexOf(from))), loads = between('const loadWines = async', 'reload198.current = () =>');
same('la lista que se pide es la de la pestaña que hay delante, no la de cuando se tocó el botón', [/const section200 = isNative \? statusFilterRef198\.current : statusFilter;/.test(loads), loads.replace(/statusFilterRef198/g, '').match(/\bstatusFilter\b/g)?.length], [true, 1]);
same('el tinto y el blanco de una casa no son «guardado dos veces» aunque estén en pestañas distintas', [cellar.match(/COUNTED200/g)?.length, /const COUNTED200 = '[^']*sensory_attributes, kind:place_details->>wine_type, sheet:place_details->>matchrim_taste_colour200, liked:[^']*'/.test(cellar), /place_details: \{ wine_type: kind, \[COLOUR200\]: sheet, /.test(cellar), /!apart191\(whole\(wine\), whole\(twin\)\)/.test(cellar)], [3, true, true, true]);
same('valorar el blanco desde el buscador no cambia la nota del tinto; en la web, como antes', /sameSaved196\(\(mine \?\? \[\]\)\.filter\(row => !native \|\| !apart191\(\{ place_details: \{ wine_type: wine\.type \} \}, row\)\), wine, rating\)/.test(choice), true);
same('«Deshacer» que falla se puede volver a tocar, y si ya había llegado no lo niega', [/toast\.error\('No se ha podido deshacer\. Comprueba la conexión\.', undo198\(ownerId, before, still, back\)\)/.test(cellar), /row\.status === before\.status && row\.rating === before\.rating \? \{ data: \{ id: before\.id \}, error: null \}/.test(cellar)], [true, true]);
same('lo que no se ha podido guardar se dice también a quien ya ha salido, si sigue siendo su cuenta', [/if \(!isNative \|\| localAccount198\(\) !== action\.ownerId\) return;/.test(cellar), /auth\.getSession/.test(between('const notSaved200 =', 'const resolveCellarWine')), cellar.match(/\bnotSaved200\(/g)?.length], [true, false, 10]);
same('juntar pregunta al servidor la segunda vez, no a la memoria del teléfono', /ratedWinesChanged168\(\);\n\s*const \{ mine, other, patch, asked \} = await read\(\);/.test(cellar), true);
same('una corrección guardada está guardada aunque ya no se mire', [/return saved; \/\//.test(between('const correct200', 'const handleMerge191')), /return done;/.test(cellar)], [true, false]);
same('la nota y lo que se guarda desde el buscador avisan al momento sin red', [/readSoon200\(\(\) => supabase\.from\('user_wines'\)\.select\('id, personal_note'\)[^;]*\.retry\(false\)\)/.test(readFileSync(new URL('../src/components/NativeWineNote139.tsx', import.meta.url), 'utf8')), /native \? readSoon200\(\(\) => ask\(\)\.retry\(false\)\) : ask\(\)/.test(choice)], [true, true]);
same('la ficha dice de hoy lo que es de hoy', /displayScore === null \? 'Por tus gustos encajaba' : 'Con tus gustos de hoy encaja'/.test(readFileSync(new URL('../src/components/NativeCellarItem98.tsx', import.meta.url), 'utf8')), true);

// Los guardados de verdad, contra una tabla de mentira con las reglas de la buena: nadie mueve `updated_at`.
type Row = Record<string, unknown>; type Asked = { kind: string; filters: number; keys: string[]; rows: number };
const table = { rows: [] as Row[], log: [] as Asked[], down: false, before: null as null | ((kind: string, times: number) => void) }, root = globalThis as Record<string, unknown>;
const cell = (row: Row, column: string) => { const [first, ...path] = column.split(/->>?/); let value: unknown = row[first]; for (const key of path) value = (value as Row | null | undefined)?.[key]; return value === null || value === undefined ? null : typeof value === 'object' ? JSON.stringify(value) : String(value); };
root.supabase200 = { from: (name: string) => { assert.equal(name, 'user_wines'); let kind = 'GET', body: Row = {}, one = false, span: [number, number] = [0, 999]; const rules: Array<(row: Row) => boolean> = [];
  const query = { select: () => query, order: () => query, retry: () => query, update: (patch: Row) => { kind = 'PATCH'; body = structuredClone(patch); return query; },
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
const { readSoon200, saveOnRow200, teachFromRating200, untaught200 } = module200.exports, owner = 'u1';
const start = (rows: Row[]) => { table.rows = structuredClone(rows); table.log = []; table.before = null; table.down = false; told.length = 0; kept.clear(); }, saved = (extra: Row = {}) => ({ ...(wine() as unknown as Row), user_id: owner, status: 'tasted', ...extra });
const glass = (row: Row) => ({ place_details: { ...(row.place_details as object), matchrim_evolution164: 'better' } });

start([saved()]); let done = await saveOnRow200(owner, saved() as never, glass as never, 'id');
same('se guarda a la primera, sin leer antes', [done.error, table.log.map(item => item.kind), place(table.rows[0]).matchrim_evolution164], [null, ['PATCH'], 'better']);
start([{ ...saved(), ...patch }]); done = await saveOnRow200(owner, saved() as never, glass as never, 'id');
same('si el sabor acaba de llegar, no se pisa: se lee y se guarda encima', [table.log.map(item => `${item.kind} ${item.rows}`), place(table.rows[0]).matchrim_evolution164, isVerifiedCellarTrainingWine(table.rows[0], true), done.row === (saved() as never)], [['PATCH 0', 'GET 1', 'PATCH 1'], 'better', true, false]);
start([saved()]); table.before = kind => { if (kind === 'PATCH') table.rows[0].region = `Zona ${Math.random()}`; }; done = await saveOnRow200(owner, saved() as never, glass as never, 'id');
same('y si no para de cambiar, la última vez se guarda sin condiciones', [table.log.map(item => `${item.kind} ${item.rows} ${item.filters}`).at(-1), Boolean(done.data), place(table.rows[0]).matchrim_evolution164], ['PATCH 1 2', true, 'better']);
start([saved()]); table.down = true; done = await saveOnRow200(owner, saved() as never, glass as never, 'id'); same('sin red, lo dice', [Boolean(done.error), done.data], [true, null]);
const asks200 = async (answers: boolean[], online = true) => { let times = 0; root.navigator = { onLine: online }; const got = await readSoon200(async () => { const ok = answers[Math.min(times, answers.length - 1)]; times += 1; return { data: ok ? 'fila' : null, error: ok ? null : 'Load failed' }; }); delete root.navigator; return [times, got.data]; };
same('lo que hay que leer antes de guardar: un tropiezo de la red se reintenta una vez, dos se dicen, y sin red se dice al momento', [await asks200([true]), await asks200([false, true]), await asks200([false]), await asks200([false], false)], [[1, 'fila'], [2, 'fila'], [2, null], [1, null]]);
start([]); done = await saveOnRow200(owner, saved() as never, glass as never, 'id'); same('y si ya no está, no dice que se ha guardado, y se sabe por qué (201)', [done.error?.code, done.data], ['PGRST116', null]);
start([saved()]); table.before = (kind, times) => { if (kind === 'PATCH') order.push(times); }; const order: number[] = []; let held: null | (() => void) = null; const wait200 = new Promise<void>(go => { held = go; });
const slowly = saveOnRow200(owner, saved() as never, (row => { order.push(-1); return { rating: 'ok', place_details: (row as Row).place_details }; }) as never, 'id'), next200 = saveOnRow200(owner, saved() as never, (row => { order.push(-2); return { rating: 'love', place_details: (row as Row).place_details }; }) as never, 'id'); void wait200; void held;
await Promise.all([slowly, next200]); same('dos cosas dichas del mismo vino se guardan en el orden en que se dijeron: la segunda espera a la primera', [order.indexOf(-2) > order.indexOf(0), table.rows[0].rating], [true, 'love']);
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
start([saved({ id: 'm', region: 'Otra' })]); kept.clear(); root.master200 = async (_name: string, operation: { operation: string }) => operation.operation === 'search' ? { results: [], count: 0, total: 0, page: 1, limit: 10, pageCount: 0 } : null; const none = await teachFromRating200(owner, 'm', 'first'), gone = (await untaught200(owner)).own.length;
Object.assign(table.rows[0], { sensory_attributes: patch.sensory_attributes, place_details: { ...place(known), [ONREQUEST200]: true, bodega_sensory_evidence: { ...(place(known).bodega_sensory_evidence as object), identity_signature: identitySignature(table.rows[0] as never) } } });
same('la que Winerim no conocía no se ofrece otra vez, salvo que su sabor haya llegado por otro lado', [none, gone, (await untaught200(owner)).own.length], ['nothing', 0, 1]);
start([saved({ id: 'z', place_details: { import199: 'x' } }), saved({ id: 'y', ...ours })]); same('las traídas y valoradas aquí van con las propias', await untaught200(owner).then(left => [left.own.length, left.brought.length]), [1, 1]);
table.down = true; await assert.rejects(untaught200(owner), 'sin red no dice que no hay ninguno'); count += 1;
console.log(`check-matchrim-teach200: ${count} comprobaciones`);
