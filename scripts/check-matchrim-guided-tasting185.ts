// 185: the guided tasting of the wine sheet (owner, 16-dic). The note becomes up to three steps to follow while
// drinking; only what Winerim's data says is used, a wine without enough data gets none, the answers can be
// changed and stay on the phone.
// Offline. Run: npx tsx scripts/check-matchrim-guided-tasting185.ts
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { guidedTasting185, readTasting185, tastingSummary185, writeTasting185 } from '../src/utils/guidedTasting185';

let groups = 0;
const test = (name: string, fn: () => void) => { fn(); groups += 1; console.log(`  ok ${name}`); };
const read = (file: string) => fs.readFileSync(file, 'utf8');
const red = { power: 4, acidity: 3, sweetness: 1, tannin: 4 }, white = { power: 2.5, acidity: 4, sweetness: 1, tannin: 0 }, plain = { power: 3, acidity: 3, sweetness: 1, tannin: 3 };

test('A red with a full note: smell, taste and finish, each asking for one thing', () => {
  const steps = guidedTasting185({ nose: 'Fruta madura, cereza y un fondo especiado de vainilla.', palate: 'Amplio y sabroso, con recuerdos de cacao y final largo.' }, red);
  assert.deepEqual(steps.map(step => step.id), ['nose', 'mouth', 'finish']);
  assert.equal(steps[0].look, 'Busca: fruta roja · especias.');
  assert.equal(steps[0].quote, 'Fruta madura, cereza y un fondo especiado de vainilla.', 'the note itself is quoted under the step');
  assert.match(steps[1].look, /encías algo secas.*taninos/);
  assert.equal(steps[2].look, 'La nota habla de un final largo (tostados y café). ¿Sigue el sabor pasados cinco segundos?', 'the finish also names what the note says it leaves');
  assert.equal(steps[2].quote, 'Amplio y sabroso, con recuerdos de cacao y final largo.', 'without a «final» of its own, the finish comes from «en boca»');
});

test('The mouth step follows the wine: acidity in a fresh white, sweetness in a sweet one, body, or the flavours of the note', () => {
  const mouth = (note: Parameters<typeof guidedTasting185>[0], sensory: Parameters<typeof guidedTasting185>[1]) => guidedTasting185(note, sensory).find(step => step.id === 'mouth')?.look ?? '';
  const note = { nose: 'Cítricos y manzana verde.', palate: 'Fresco, con notas de melocotón.', finish: 'Final salino y mineral.' };
  assert.match(mouth(note, white), /boca agua.*acidez/);
  assert.match(mouth(note, { ...white, sweetness: 4.5 }), /dulzor en la punta de la lengua/);
  assert.match(mouth(note, { ...plain, power: 4.5 }), /llena la boca.*cuerpo/);
  assert.match(mouth(note, { ...plain, power: 1.5 }), /ligero.*poco cuerpo/);
  assert.equal(mouth(note, plain), 'Busca: fruta de hueso.', 'nothing stands out in the numbers: the flavours «en boca» that the nose step did not ask for');
  assert.equal(mouth(note, null), 'Busca: fruta de hueso.', 'a wine without sensory numbers still uses its note');
  assert.equal(mouth({ nose: 'Cereza.', palate: 'Cereza madura.', finish: 'Final largo.' }, plain), '', 'the same flavour is not asked twice');
});

test('The finish says what the note says: long, short, not very long, or the flavour it leaves', () => {
  const finish = (text: string) => guidedTasting185({ nose: 'Cereza y vainilla.', finish: text }, red).find(step => step.id === 'finish')?.look ?? '';
  assert.equal(finish('Final largo y elegante.'), 'La nota habla de un final largo. ¿Sigue el sabor pasados cinco segundos?');
  assert.match(finish('El final es largo y persistente, con un retrogusto afrutado y especiado.'), /final largo \(especias\)/, 'a real note of Winerim (Roda I Reserva)');
  assert.match(finish('Muy persistente.'), /final largo/);
  assert.match(finish('Final corto y limpio.'), /el final es corto/);
  assert.match(finish('Final no muy largo.'), /no es muy largo/);
  assert.match(finish('Poco persistente.'), /no es muy largo/);
  assert.equal(finish('Deja un recuerdo de regaliz.'), 'Busca lo que queda: especias.');
  assert.equal(finish('Agradable.'), '', 'a finish that names nothing gives no step');
});

test('Nothing is invented: a note that names nothing gives no tasting, and one step alone is not a tasting', () => {
  assert.deepEqual(guidedTasting185({ nose: 'Elegante y complejo.', palate: 'Equilibrado.' }, plain), []);
  assert.deepEqual(guidedTasting185({}, red), [], 'numbers alone give one step: not enough');
  assert.deepEqual(guidedTasting185({ nose: 'Sin madera ni vainilla.', palate: 'Redondo.' }, plain), [], 'a denied flavour is not asked for');
  assert.equal(guidedTasting185({ nose: 'Cereza.' }, red).length, 2, 'smell and taste are enough');
  assert(!/\(\?<[!=]/.test(read('src/utils/guidedTasting185.ts')), 'no lookbehind (iOS 14-16.3)');
});

test('Answers are kept per wine on the phone, can be changed, and a damaged store reads as empty', () => {
  const store = new Map<string, string>();
  (globalThis as { localStorage?: unknown }).localStorage = { getItem: (key: string) => store.get(key) ?? null, setItem: (key: string, value: string) => { store.set(key, value); }, removeItem: (key: string) => { store.delete(key); } };
  assert.deepEqual(readTasting185('7'), {});
  writeTasting185('7', { nose: 'yes', mouth: 'no' }); writeTasting185('8', { nose: 'unsure' });
  assert.deepEqual(readTasting185('7'), { nose: 'yes', mouth: 'no' });
  writeTasting185('7', { nose: 'yes', mouth: 'yes', finish: 'unsure' });
  assert.deepEqual(readTasting185('7'), { nose: 'yes', mouth: 'yes', finish: 'unsure' }, 'an answer is changed in place');
  assert.deepEqual(readTasting185('8'), { nose: 'unsure' });
  writeTasting185('7', {}); assert.equal(JSON.parse(store.get('matchrim.cata185.v1')!)['7'], undefined, '«Repetir» leaves nothing behind');
  store.set('matchrim.cata185.v1', '{"9":{"nose":"always","mouth":"yes","other":"yes"}}'); assert.deepEqual(readTasting185('9'), { mouth: 'yes' });
  store.set('matchrim.cata185.v1', 'not json'); assert.deepEqual(readTasting185('9'), {});
  writeTasting185('9', { nose: 'no' }); assert.deepEqual(readTasting185('9'), { nose: 'no' }, 'the next answer repairs a damaged store');
  for (let id = 0; id < 320; id += 1) writeTasting185(`w${id}`, { nose: 'yes' });
  assert(Object.keys(JSON.parse(store.get('matchrim.cata185.v1')!)).length <= 300, 'the store does not grow without end');
});

test('The summary counts what was noticed and never scolds', () => {
  const steps = guidedTasting185({ nose: 'Cereza y vainilla.', palate: 'Sabroso, final largo.' }, red);
  assert.equal(tastingSummary185(steps, { nose: 'yes' }), null, 'not finished yet');
  assert.equal(tastingSummary185(steps, { nose: 'yes', mouth: 'yes', finish: 'yes' }), 'Lo has notado todo (3 de 3).');
  assert.equal(tastingSummary185(steps, { nose: 'yes', mouth: 'no', finish: 'unsure' }), 'Has notado 1 de 3.');
  assert.match(tastingSummary185(steps, { nose: 'no', mouth: 'no', finish: 'unsure' }) ?? '', /Es normal/);
});

test('The sheet shows it inside «A qué sabe», with three one-tap answers, a way back and a way to change each answer', () => {
  const sheet = read('src/components/WineSheet142.tsx'), view = read('src/components/GuidedTasting185.tsx');
  assert.match(sheet, /<GuidedTasting185 steps=\{guidedTasting185\(data, attributes, level189\)\} wineId=\{String\(row\.id\)\} level=\{level189\} \/>/);
  assert(sheet.indexOf('<GuidedTasting185') > sheet.indexOf('>A qué sabe<') && sheet.indexOf('<GuidedTasting185') < sheet.indexOf('Leer la nota de cata'));
  for (const label of ['Lo noto', 'No lo noto', 'No sé', 'Anterior', 'Dejarlo para luego', 'Repetir', 'Cambiar']) assert(view.includes(label), label);
  assert.match(view, /if \(steps\.length < 2\) return null/);
  assert.match(view, /No cambia tu perfil de gustos/, 'the person is told the answers train nothing');
  assert.equal((view.match(/min-h-11/g) ?? []).length >= 4, true, 'every control is at least 44 pt tall');
});

test('186: a new step brings the card back into view, and the card keeps its width with the largest text', () => {
  const card = fs.readFileSync('src/components/GuidedTasting185.tsx', 'utf8');
  assert.match(card, /if \(top < 0 \|\| top > view\.height \* 0\.6\) node\.scrollIntoView\(\{ block: 'start' \}\)/);
  assert.match(card, /const top = node\.getBoundingClientRect\(\)\.top - view\.top;/, 'measured against the scrolling part of the sheet');
  assert.match(card, /if \(!mounted\.current\) \{ mounted\.current = true; return; \}/, 'opening the sheet does not move it');
  assert.equal(card.split('<section ref={box} ').length - 1, 2, 'both states of the card can be brought into view');
  assert.equal(card.split('[html.matchrim-accessibility-text_&]:px-[14px]').length - 1, 2);
});
console.log(`check-matchrim-guided-tasting185: ${groups} groups ok`);
