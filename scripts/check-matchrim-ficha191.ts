// 191: words of a sheet, the vintage a text was written for, and a wine saved twice. Run: npx tsx scripts/check-matchrim-ficha191.ts
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { textVintage191, textVintageLine191 } from '../src/utils/textVintage191';
import { wineWords191, wineWordCount191 } from '../src/utils/wineWords191';
import { mergePatch191, twinLine191, twinOf191, type Twin191 } from '../src/utils/twinWines191';

// 1 · la añada de la que habla el texto (frases reales de Winerim)
const muga = ['En nariz, el Muga Reserva 2020 despliega un perfil', 'El Muga Reserva 2020 se envejece 24 meses'];
assert.equal(textVintage191(muga, 'Muga Reserva', 2021), '2020'); assert.equal(textVintage191(muga, 'Muga Reserva', '2020'), null); assert.equal(textVintage191(muga, 'Muga Reserva', null), null);
assert.equal(textVintage191(['El Gran Reserva 904 de 2015 fue envejecido'], 'Gran Reserva 904', 2016), '2015');
assert.equal(textVintage191(['La añada de 2015 experimentó un verano seco'], 'Vega Sicilia Único', 2016), '2015');
assert.equal(textVintage191(['Bodegas Roda, fundada en 1987 por Mario Rotllant', 'viñas plantadas en 1929', 'embotellado en julio de 2022', 'capacidad de guarda hasta 2028'], 'Roda Reserva', 2021), null, 'los años de la bodega no son añadas');
assert.match(textVintageLine191(muga, 'Muga Reserva', 2021)!, /para la añada 2020; la tuya es 2021/);
// 2 · palabras con un toque
const note = ['Taninos sedosos y acidez viva, con final largo y retrogusto balsámico.', 'Crianza de 20 meses en barrica de roble; reposa con sus lías.'];
const words = wineWords191(note, 'starting').map(item => item.word);
assert.deepEqual(words, ['Tanino', 'Acidez', 'Crianza', 'Barrica', 'Lías', 'Retrogusto', 'Final', 'Balsámico']);
assert.deepEqual(wineWords191(note, 'expert'), []); assert.equal(wineWords191(note, null).length, 8); assert.deepEqual(wineWords191(['Un vino alegre'], 'starting'), []); assert.deepEqual(wineWords191([null, undefined], null), []);
assert.ok(!wineWords191(['Combina con cualquier crítica'], null).some(item => item.word === 'Crianza')); assert.ok(wineWordCount191 >= 24);
// 3 · guardado dos veces
const base: Twin191 = { id: 'a', name: 'PSI', producer: 'Dominio de Pingus', vintage: 2023, rating: 'ok', status: 'collection', quantity: 1 };
const other: Twin191 = { ...base, id: 'b', producer: null, rating: 'love', status: 'tasted', quantity: null, personal_note: 'Con cordero', consumption_place: 'Casa' };
assert.equal(twinOf191(base, [base, other])?.id, 'b'); assert.equal(twinOf191(base, [base, { ...other, vintage: 2022 }]), null, 'otra añada es otra botella');
assert.equal(twinOf191(base, [base, { ...other, producer: 'Peter' }]), null); assert.equal(twinOf191(base, [base]), null);
assert.equal(twinLine191(base), '«Te pareció correcto», 1 botella en casa'); assert.equal(twinLine191(other), '«Te encantó»');
assert.deepEqual(mergePatch191(base, other), { personal_note: 'Con cordero', consumption_place: 'Casa' }, 'la nota abierta manda y no se inventan botellas');
assert.deepEqual(mergePatch191(other, base), { status: 'collection', quantity: 1, producer: 'Dominio de Pingus' });
assert.equal(mergePatch191(base, { ...base, id: 'c', quantity: 2 }).quantity, 3); assert.deepEqual(mergePatch191({ ...other, status: 'wishlist', rating: null }, other).rating, 'love');
const page = fs.readFileSync('src/pages/MyWines.tsx', 'utf8'), merge = page.slice(page.indexOf('handleMerge191 = async'), page.indexOf('// 164: which way the wine moved'));
assert.ok(merge.indexOf('confirm135') < merge.indexOf('.update(') && merge.indexOf('.update(') < merge.indexOf('.delete('), 'pregunta, guarda y solo después borra');
assert.match(fs.readFileSync('src/components/NativeStoreSearch139.tsx', 'utf8'), /Borrar la búsqueda/);
console.log('ficha191: 3/3');
