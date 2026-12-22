// 192: the vintages of a wine, the sheet of the bottle's year and the note after saving. Run: npx tsx scripts/check-matchrim-anadas192.ts
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { sameWineRows192, vintagesOf192, yearLine192 } from '../src/utils/sameWine192';
import { vintageQuestion192 } from '../src/utils/vintageFacts192';
const row = (id: number, name: string, winery: string, vintage: string | null) => ({ id, slugname: `w_${id}`, name, winery, vintage });
// 1 · mismo vino, una fila por añada, la más nueva primero; ni otro vino ni otra bodega ni filas sin añada
const rows = [row(1, 'Muga Reserva', 'Muga', '2019'), row(2, 'Muga Reserva', 'Bodegas Muga', '2021'), row(3, 'Muga Reserva', 'Muga', '2021'), row(4, 'Muga Reserva', 'Muga', null), row(5, 'Muga Gran Reserva', 'Muga', '2018'), row(6, 'Muga Reserva', 'Otra Casa', '2020')];
assert.deepEqual(vintagesOf192({ name: 'Muga Reserva', winery: 'Muga' }, rows).map(item => item.id), [2, 1]);
assert.deepEqual(vintagesOf192({ name: 'MUGA RESERVA', winery: 'Bodegas Muga' }, rows).map(item => item.id), [2, 1]); assert.deepEqual(vintagesOf192({ name: 'Muga Reserva', winery: '' }, rows), []);
// 2 · el tiempo de ese año solo si el texto habla de ese año
assert.equal(yearLine192({ climate: 'Clima atlántico. El año 2019 fue cálido y seco. Se vendimió pronto.' }, 'Muga Reserva', '2019'), 'El año 2019 fue cálido y seco.');
assert.equal(yearLine192({ climate: 'La añada 2018 fue fresca.' }, 'Muga Reserva', '2019'), null); assert.equal(yearLine192({ climate: 'Clima atlántico.' }, 'Muga Reserva', '2019'), null); assert.equal(yearLine192({ climate: null }, 'Muga Reserva', '2019'), null);
// 3 · en su sitio
const read = (file: string) => fs.readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
const sheet = read('src/components/WineSheet142.tsx'); assert.match(sheet, /level189 !== 'starting' && year && <Vintages192/); assert.match(sheet, /sheetOfYear192\(row, asked192\)/); assert.match(sheet, /looking192 \? 'Buscando la ficha de su añada…'/);
const save = read('src/components/NativeSaveChoice142.tsx'); assert.match(save, /Cambiar mi valoración/); assert.match(save, /<NativeWineNote139 key=\{note192\.id\}/);
assert.match(read('src/utils/bottleAdvice191.ts'), /loadVintages192\(row, signal\)/);
assert.equal(yearLine192({ climate: 'Suelos pobres. El año 2020 en la D.O. Toro fue cálido. Otra frase.' } as never, 'Pintia', '2020')?.replace(/\u00a0/g, ' '), 'El año 2020 en la D.O. Toro fue cálido.');
// 4 · preguntas a aiRIM con vino y añadas: el nombre está entre las lecturas que se comprueban en Winerim
const q = (text: string, name: string, years: string) => { const found = vintageQuestion192(text, 2026); assert.ok(found?.names.includes(name) && found.years.join(',') === years, `${text} → ${JSON.stringify(found)}`); };
q('Roda I Reserva 2016 y 2019, ¿en qué se diferencian y cuál abro antes?', 'Roda I Reserva', '2016,2019'); q('¿Qué diferencia hay entre el Muga Reserva 2019 y el 2021?', 'Muga Reserva', '2019,2021');
q('Tengo una botella de Vega Sicilia Único 2013, ¿la abro ya?', 'Vega Sicilia Único', '2013'); q('¿Abro antes el 2016 o el 2019 de Roda I Reserva?', 'Roda I Reserva', '2016,2019');
q('¿Está bueno ya un Pintia 2020?', 'Pintia', '2020'); q('Tengo dos botellas de Alión, una 2019 y otra 2021. ¿Cuál abro primero?', 'Alión', '2019,2021'); q('¿Merece la pena guardar el Viña Ardanza 2017?', 'Viña Ardanza', '2017');
q('Quiero un vino parecido al Mauro 2022', 'Mauro', '2022'); q('¿Qué diferencia hay entre 2016 y 2019 en Roda I?', 'Roda I', '2016,2019'); q('Compré Muga Selección Especial (2019) y no sé si decantarlo', 'Muga Selección Especial', '2019'); q('¿Aguanta el Viñas del Vero Crianza 2018?', 'Viñas del Vero Crianza', '2018');
for (const text of ['¿Qué vino pido con un entrecot?', '¿Qué tal fue 2019?', '¿Fue buena la añada 2019 en Rioja?', 'En 2024 probé un Protos y me encantó', '¿Tomamos algo en 2031?']) assert.equal(vintageQuestion192(text, 2026), null, text);
assert.match(read('src/components/AiRimConversation.tsx'), /const vintages192 = isNative \? await vintageFacts192\(question, controller\.signal\) : ''/);
// 5 · Inicio sin conexión: lo último guardado, solo de su dueño, completo y de menos de treinta días
const store = new Map<string, string>(); Object.assign(globalThis, { localStorage: { getItem: (key: string) => store.get(key) ?? null, setItem: (key: string, value: string) => void store.set(key, value), removeItem: (key: string) => void store.delete(key), key: (index: number) => [...store.keys()][index] ?? null, get length() { return store.size; } } });
const { readHome192, saveHome192, HOME_KEY192 } = await import('../src/utils/homeSnapshot192'); const { reconcileMatchrimLocalOwner } = await import('../src/utils/matchrimLocalOwner');
const taste = { potente: 3, acidez: 3, dulce: 1, tanico: 3, afrutado: 4 }, kept = { owner: 'a', code: taste, active: taste, learning: null, wines: [{ name: 'Uno' }] };
reconcileMatchrimLocalOwner('a'); saveHome192(kept, 1000); assert.equal(readHome192<{ name: string }>('a', 2000)?.wines[0].name, 'Uno'); assert.equal(readHome192('b', 2000), null); assert.equal(readHome192('a', 1000 + 31 * 86_400_000), null);
store.set(HOME_KEY192, '{roto'); assert.equal(readHome192('a', 2000), null); store.set(HOME_KEY192, JSON.stringify({ ...kept, at: 1000, active: { potente: 9 } })); assert.equal(readHome192('a', 2000), null);
saveHome192(kept, 1000); reconcileMatchrimLocalOwner(null, true); assert.equal(store.has(HOME_KEY192), false); saveHome192({ ...kept, wines: [] }, 1000); assert.equal(store.has(HOME_KEY192), false);
// 6 · «Pintia 2016» de «Pintia» es el Pintia de Vega Sicilia; otra casa con ese nombre sigue siendo duda
const { matchListing139 } = await import('../src/utils/storeListing139');
const store192 = (id: number, name: string, winery: string, vintage: string, region = 'Toro', type = 'tinto') => ({ id, name, winery, slugname: `W_${id}`, vintage, subname: null, type, region, country: 'España', photo: null, grapes: 'Tempranillo', tastingAttributes: { power: 4, acidity: 3, sweetness: 1, tannin: 4, fruity: 3 }, bottlePrice: null });
const pintia = [store192(1, 'Pintia', 'Vega Sicilia', '2024'), store192(2, 'Pintia 2016', 'Pintia', '2021'), store192(4, 'Pintia 2015', 'Pintia', '2021'), store192(3, 'Pintia Magnum', 'Pintia', '2021')];
const match192 = (rows: unknown[], vintage: string | null = null) => { const found = matchListing139({ name: 'Pintia', vintage }, rows as never); return found?.kind === 'exact' ? found.estimate.row.id : found?.kind ?? null; };
assert.equal(match192(pintia), 1); assert.equal(match192(pintia, '2016'), 2); assert.equal(match192(pintia, '2021'), 1);
assert.notEqual(match192([store192(1, 'Pintia', 'Vega Sicilia', '2024'), store192(2, 'Pintia', 'Pintia', '2021', 'Rioja')]), 1);
// 7 · el buscador: códigos, año, tamaño normal y denominación no son otro vino; las medias botellas ceden ante la normal
const { groupStoreRows139 } = await import('../src/components/NativeStoreSearch139'); const { cleanName192 } = await import('../src/utils/storeName192');
const found192 = (id: number, name: string, subname: string | null, vintage: string | null) => ({ ...store192(id, name, 'Casa', vintage as string), subname });
const list192 = [found192(1, 'T52-Pintia', 'D.O Toro', '2023'), found192(2, 'Pintia', null, '2021'), found192(3, 'Pintia', '2017', '2017'), found192(4, 'Pintia', '1/2', null), found192(5, 'Protos crianza', null, null), found192(6, 'Protos', 'Crianza', '2020'), found192(7, 'Protos', '750', null), found192(8, 'Pintia Blanco', null, null)];
const ids192 = (query: string) => groupStoreRows139(list192 as never, query).map(row => row.id).join(',');
assert.equal(ids192('pintia'), '2,8,6,7'); assert.equal(ids192('pintia 2017'), '3,8,6,7');
assert.deepEqual(cleanName192({ name: 'T45-Pago de Carraovejas', subname: 'D.O Ribera del Duero' } as never), { name: 'Pago de Carraovejas', subname: null }); assert.deepEqual(cleanName192({ name: 'Amaren', subname: 'Graciano' } as never), { name: 'Amaren', subname: 'Graciano' });
assert.equal(cleanName192({ name: 'R-Clos', subname: 'Magnum' } as never).subname, 'Magnum');
// 8 · «Protos · Crianza» no es una añada de «Protos»; «T45-…» sí es el mismo vino y va detrás; varias filas de un año se conservan para probarlas
const rows192 = [found192(1, 'Protos', 'Crianza', '2020'), found192(2, 'T45-Protos', null, '2019'), found192(3, 'Protos', null, '2019'), found192(4, 'Protos', null, '2018')];
assert.deepEqual(sameWineRows192({ name: 'Protos', winery: 'Casa' }, rows192 as never).map((row: { id?: number }) => row.id), [3, 2, 4]); assert.deepEqual(vintagesOf192({ name: 'Protos', winery: 'Casa' }, rows192 as never).map((row: { id?: number }) => row.id), [3, 4]);
console.log('ok 192: 8/8');
