// 191: what each kind of person gets new. Run: npx tsx scripts/check-matchrim-niveles191.ts
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { better191, comparedTraits191, difference191 } from '../src/utils/compareWines191';
import { cell191, winesCsv191 } from '../src/utils/exportWines191';
import { FIRST_WINES191, nextFirst191 } from '../src/utils/firstWines191';
import { noteWithParts191 } from '../src/utils/noteParts191';
import { openAdvice191, vintageShift191 } from '../src/utils/openSoon191';
import { TIPS191, tasteMemory191 } from '../src/utils/tasteMemory191';
import { parseWinerimDetail142 } from '../src/utils/winerimDetail142';
import { matchListing139, sameWinery191 } from '../src/utils/storeListing139';
import { flavours157 } from '../src/utils/flavours157';

// 1 · quien empieza: seis estilos, el primero según su test
assert.equal(nextFirst191([], null)?.id, 'blanco-fresco'); assert.equal(nextFirst191(FIRST_WINES191.map(item => item.id), null), null);
assert.equal(nextFirst191([], { potente: 4.5, acidez: 2.5, tanico: 4.5, afrutado: 3 })?.id, 'tinto-crianza');
assert.notEqual(nextFirst191(['tinto-crianza'], { potente: 4.5, acidez: 2.5, tanico: 4.5, afrutado: 3 })?.id, 'tinto-crianza');
for (const item of FIRST_WINES191) assert.ok(item.query.length > 2 && item.ask.endsWith('.') && item.like.endsWith('.'), item.id);
// 2 · lo que notas: hace falta más de un vino; «se te resiste» pide tres fichas que lo nombraban
assert.equal(tasteMemory191({ a: ['roja'] }, { a: ['roja', 'cuero'] }), null);
const memory = tasteMemory191({ a: ['roja'], b: ['roja', 'especias'], c: ['roja'], d: [] }, { a: ['roja', 'cuero'], b: ['roja', 'especias', 'cuero'], c: ['roja', 'cuero'], d: ['miel'] })!;
assert.equal(memory.wines, 3); assert.deepEqual(memory.often.map(item => [item.id, item.found, item.offered]), [['roja', 3, 3]]); assert.equal(memory.escapes?.id, 'cuero'); assert.equal(memory.escapes?.offered, 3);
assert.equal(tasteMemory191({ a: ['roja'], b: ['miel'] }, {}), null); assert.equal(tasteMemory191({ a: ['nope'], b: ['nope'] }, {}), null);
for (const id of Object.keys(TIPS191)) assert.ok(TIPS191[id as keyof typeof TIPS191].tip.length > 8); assert.ok(flavours157(['cereza y cuero']).every(item => item.id in TIPS191));
// 3 · comparar: solo lo que cambia medio punto o más; sin tanino en un blanco no se compara
const a = { power: 4, acidity: 3, sweetness: 1, tannin: 4, fruity: 3 }, b = { power: 2.5, acidity: 3.2, sweetness: 1, tannin: 2, fruity: 4 };
assert.equal(difference191('A', 'B', a, b), 'Frente a A, B es más suave en boca y es más ligero.'); assert.match(difference191('A', 'B', a, a), /se parecen mucho/);
assert.ok(!comparedTraits191(a, { ...b, tannin: 0 }).some(([key]) => key === 'tannin'));
assert.equal(better191('A', 'B', 80, 70), 'A va más con tus gustos.'); assert.match(better191('A', 'B', 80, 78)!, /van bien/); assert.match(better191('A', 'B', 40, 41)!, /más o menos igual/); assert.equal(better191('A', 'B', null, 70), null);
// 4 · qué abrir antes
const text = (drink: string) => openAdvice191(drink, 2026);
assert.match(text('Mejor en 2018–2022 (bebible 2016–2024)')!.text, /Ábrela ya.*2024/); assert.match(text('Mejor en 2018–2024 (bebible 2016–2030)')!.text, /Ábrela pronto.*2024/);
assert.match(text('Mejor en 2022–2027 (bebible 2017–2034)')!.text, /le queda poco: hasta 2027/); assert.match(text('Mejor en 2022–2030')!.text, /hasta 2030. Sin prisa/);
assert.match(text('Mejor en 2028–2036 (bebible 2025–2045)')!.text, /Ya se puede beber.*2028/); assert.match(text('Para beber en 2030–2040')!.text, /Guárdala.*2030/); assert.equal(text(''), null); assert.equal(openAdvice191(null), null);
const order = ['Mejor en 2030–2036', 'Mejor en 2022–2030', 'Mejor en 2015–2020'].map(drink => text(drink)!.order); assert.ok(order[2] < order[1] && order[1] < order[0]);
assert.equal(vintageShift191(2022, '2024'), -2); assert.equal(vintageShift191(2015, 2024), null); assert.equal(vintageShift191(2022, null), 0); assert.match(openAdvice191('Mejor en 2028–2036', 2026, -2)!.text, /hasta 2034. Sin prisa/);
// 5 · nota por apartados: lo escrito no se pierde ni se repite
assert.equal(noteWithParts191('').split('\n').length, 5); const own = noteWithParts191('Con cordero.\nNariz: cereza'); assert.ok(own.startsWith('Con cordero.\nNariz: cereza')); assert.equal(own.split('Nariz:').length, 2);
// 6 · archivo: separadores, comillas, saltos y fórmulas
assert.equal(cell191('a;b'), '"a;b"'); assert.equal(cell191('dice "sí"'), '"dice ""sí"""'); assert.equal(cell191('=1+1'), "'=1+1"); assert.equal(cell191(null), '');
const csv = winesCsv191([{ name: 'Muga; Reserva', producer: 'Muga', vintage: 2021, status: 'collection', quantity: 3, rating: 'love', personal_note: 'uno\ndos', price: 18.5, consumption_date: '2026-12-20T10:00:00Z' }]);
assert.ok(csv.startsWith('\uFEFFVino;Bodega')); assert.ok(csv.includes('"Muga; Reserva";Muga;2021;;;;En bodega;3;Me encantó;;"uno\ndos";;2026-12-20;18,5')); assert.equal(csv.split('\r\n').length, 2);
// 7 · puesto en su sitio
const read = (file: string) => fs.readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
assert.match(read('src/components/NativeHome98.tsx'), /level189 === 'starting' && hasProfile[^\n]*<FirstWines191/); assert.match(read('src/components/NativeProfileBody138.tsx'), /<TasteMemory191 \/>/);
assert.match(read('src/pages/MyWines.tsx'), /statusFilter === 'collection'[^\n]*<CellarOpenSoon191/); assert.match(read('src/pages/MyWines.tsx'), /<ExportWines191/); assert.match(read('src/components/WineSheet142.tsx'), /<CompareWines191/);
assert.match(read('src/components/GuidedTasting185.tsx'), /step\.quote && level !== 'expert'/);
// 8 · la misma bodega escrita de dos formas es un solo vino (respuestas reales del 22-dic); dos bodegas distintas, no
const attributes = { scale: 'winerim-0-5', power: 3.5, acidity: 3, sweetness: 1, tannin: 3, fruity: 3 };
const row = (id: number, name: string, winery: string, vintage: string | null) => ({ id, name, winery, vintage, type: 'tinto', slugname: String(id), subname: null, region: null, grapes: [], photo: null, tastingAttributes: attributes }) as never;
const picked = (line: Parameters<typeof matchListing139>[0], rows: never[]) => { const match = matchListing139(line, rows); return match?.kind === 'exact' ? match.estimate.row.id : match?.kind ?? null; };
const imperial = [row(1, 'Imperial Reserva', 'CVNE', '2020'), row(2, 'Imperial Reserva', 'Cune (CVNE)', '2018'), row(3, 'Imperial Gran Reserva', 'Cune (CVNE)', '2018'), row(4, 'Imperial Gran Reserva', 'Imperial', '2019')];
assert.equal(picked({ name: 'Imperial Reserva', vintage: 2018 }, imperial), 2); assert.equal(picked({ name: 'Imperial Reserva' }, imperial), 1); assert.equal(picked({ name: 'Imperial Gran Reserva' }, imperial), 3);
const riscal = [row(5, 'Marqués de Riscal Reserva', 'Marqués de Riscal', '2022'), row(6, 'Marqués de Riscal Reserva', 'Herederos de Marqués de Riscal', '2021')]; assert.equal(picked({ name: 'Marqués de Riscal Reserva', vintage: 2021 }, riscal), 6);
assert.equal(picked({ name: 'Pazo de Señorans', producer: 'Pazo de Señorans' }, [row(7, 'Pazo de Señorans', 'Pazo Señorans', '2025')]), 7);
assert.notEqual(picked({ name: 'La Loma' }, [row(8, 'La Loma', 'Bodega Norte', '2020'), row(9, 'La Loma', 'Viñas del Sur', '2021')]), 8);
assert.ok(!sameWinery191('Marqués de Murrieta', 'Marqués de Cáceres') && !sameWinery191('Roda', 'Muga') && sameWinery191('Cune (CVNE)', 'CVNE'));
// 9 · la ficha dice su propia añada (la fila «2025» que abre la de 2003) y se pide siempre en castellano
assert.equal(parseWinerimDetail142({ name: 'Pazo de Señorans', vintage: '2003' }).vintage, '2003'); assert.equal(parseWinerimDetail142({ name: 'X', vintage: null }).vintage, null);
for (const file of ['winerimDetail142', 'winerimOriginalSheet', 'winerimCandidateSearch95']) assert.match(read(`src/utils/${file}.ts`), /'Accept-Language': (SPANISH191|'es-ES,es;q=0\.9')/);
assert.match(read('src/components/WineSheet142.tsx'), /vintageGap186\(year, data\?\.vintage \?\? row\.vintage\)/);
console.log('ok 191 niveles: 9/9');
