// La lista apuntada para la 201 (quinta y sexta lectura de la 200). node --import tsx scripts/check-matchrim-lista201.ts
import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
import { mergePatch191 } from '../src/utils/twinWines191'; import { resolveNativeRescanVerdict159 } from '../src/utils/nativeRescanVerdict159';
let count = 0, bad = 0; const same = (name: string, got: unknown, want: unknown) => { count += 1; try { assert.deepEqual(got, want); } catch { bad += 1; console.error(`FALLA ${name}: ${JSON.stringify(got)}`); } };
const file = (path: string) => readFileSync(new URL(`../src/${path}`, import.meta.url), 'utf8'), cellar = file('pages/MyWines.tsx'), choice = file('components/NativeSaveChoice142.tsx');
const between = (from: string, to: string) => cellar.slice(cellar.indexOf(from), cellar.indexOf(to, cellar.indexOf(from)));

const entry = (id: string, personal_note: string | null) => ({ id, name: 'Imperial Reserva', producer: 'CVNE', vintage: 2018, rating: null, status: 'tasted', quantity: null, personal_note, place_details: {} }) as never as Parameters<typeof mergePatch191>[0];
const joined = (mine: string | null, theirs: string | null) => { const kept = entry('a', mine), other = entry('b', theirs), once = { ...kept, ...mergePatch191(kept, other) }, twice = { ...once, ...mergePatch191(once, other) }; return [once.personal_note, twice.personal_note]; };
const both = 'Boda de Ana\n\nMejor con carne';
same('repetir «Dejar solo esta» no escribe dos veces la nota de la otra', [joined('Boda de Ana', 'Mejor con carne'), joined(null, 'Mejor con carne'), joined('Boda de Ana', 'Uno\n\nDos')], [[both, both], ['Mejor con carne', 'Mejor con carne'], ['Boda de Ana\n\nUno\n\nDos', 'Boda de Ana\n\nUno\n\nDos']]);
same('y no se pierde una que solo se parece a un trozo', joined('Mejor con carne roja', 'Mejor con carne')[0], 'Mejor con carne roja\n\nMejor con carne');

const wine = { name: 'Pazo Sol', producer: 'Bodega Dos', vintage: 2022, region: 'Rueda', country: 'España' };
const recalls = (said: string, type: string | undefined, tannin: number, grapes: string[]) => resolveNativeRescanVerdict159('u', { ownerId: 'u', status: 'ready', rows: [{ ...wine, id: '1', user_id: 'u', rating: 'love', place_details: { wine_type: said }, sensory_attributes: null, grape_varieties: null }] } as never,
  { ...wine, id: 'c', grapes, source: 'catalog', sensorySource: 'catalog', confidence: 1, evidence: [], uncertaintyReasons: [], inferredFields: [], canonicalId: '7', sensoryAttributes: { scale: 'winerim-0-5', potencia: 3, acidez: 3, dulzura: 1, taninos: tannin, afrutado: 3 },
    originalSheet: { id: '7', ...wine, vintage: '2022', grapes, url: 'https://web.winerim.com/the-library/wines/7/pazo-sol_2022', detailVerified: true, ...(type ? { type } : {}) } } as never);
same('la cámara cree el color que dice la ficha de la biblioteca', [recalls('Blanco', 'blanco', 4, ['Verdejo']), recalls('Blanco', 'blanco', 3, ['Garnacha']), recalls('Tinto', 'tinto', 0, ['Chardonnay']), recalls('Tinto', 'blanco', 2, []), recalls('Blanco', 'tinto', 1, []), recalls('Blanco', undefined, 4, [])], ['love', 'love', 'love', null, null, null]);

const resolve = between('const resolveCellarWine = async', 'const undo198 ='), correct = between('const correct200 = async', 'const handleVintage187'), merge = between('const handleMerge191 = async', 'const showSaved200');
same('el color de la ficha de la biblioteca se apunta con su sabor, solo en el iPhone y solo si el sabor es de ella', [/const sheetColour = isNative && !verified \? colour200\(catalog\?\.verifiedOriginalSheet\?\.type\) : null;/.test(resolve), /bodega_sensory_evidence: evidence,[^]{0,240}\.\.\.\(sheetColour \? \{ \[COLOUR200\]: sheetColour \} : \{\}\)/.test(resolve)], [true, true]);
same('corregir solo el tipo de un vino sin sabor vuelve a preguntar a la biblioteca', /!row\.sensory_attributes && !update\.sensory_attributes && kindSaid\(row\.place_details\) !== kindSaid\(update\.place_details\) \? 'year' : false/.test(correct), true);
same('al juntar, que la otra ya no está solo vale si en la misma respuesta viene la que se queda', [/\.in\("id", \[wine\.id, twin\.id\]\)[^\n]*\.limit\(2\)/.test(merge.slice(merge.indexOf('const look ='))), /rows\?\.some\(row => row\.id === wine\.id\) \? null : new Error/.test(merge)], [true, true]);
same('sin poder leer el test, el aviso habla del test', /error\.message === 'Taste profile not read' \? 'No hemos podido leer tus gustos\./.test(resolve), true);
same('el historial no dice que los gustos no han cambiado', /hayan cambiado tus gustos/.test(file('components/CellarWineAffinity.tsx')), false);

// Lo que la web escribe y pide, como siempre.
same('la web pide las mismas columnas al guardar desde el buscador: sin las uvas', choice.match(/: 'id,name,[^']*'\) as/)?.[0], ": 'id,name,producer,vintage,region,country,status,rating,quantity,sensory_attributes,place_details,use_for_profile_training') as");
same('la cifra de la ficha en el aviso de la afinidad es solo del iPhone', /\$\{\(isNative \? cellarScore198\(\{ \.\.\.row, \.\.\.update \} as unknown as UserWine, snapshot\) : null\) \?\? affinity\}%/.test(resolve), true);
if (bad) process.exit(1); console.log(`check-matchrim-lista201: ${count} comprobaciones`);
