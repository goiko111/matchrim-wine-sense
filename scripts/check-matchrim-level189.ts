// 189: the level reaches the welcome, the guided tasting, the restaurant list and Inicio. It still changes words, never
// data. Offline. Run: npx tsx scripts/check-matchrim-level189.ts
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { AFFINITY_PHRASES95 } from '../src/utils/consumerAffinity95';
import { askWaiter189, EXPERT_PHRASES189, levelPhrase189, levelPhrases189 } from '../src/utils/affinityLevel189';
import { guidedTasting185 } from '../src/utils/guidedTasting185';

let groups = 0;
const test = (name: string, fn: () => void) => { fn(); groups += 1; console.log(`  ok ${name}`); };
const read = (file: string) => fs.readFileSync(file, 'utf8');

console.log('Matchrim 189 · el nivel en bienvenida, cata guiada, carta e Inicio');
test('every reason sentence has its «Sé bastante» version; the other levels read it as it was', () => {
  const all = [...Object.values(AFFINITY_PHRASES95.aligned).flatMap(steps => Object.values(steps)), ...Object.values(AFFINITY_PHRASES95.higher), ...Object.values(AFFINITY_PHRASES95.lower)];
  assert.equal(all.length, 25); assert.equal(new Set(all).size, 25);
  const expert = all.map(text => levelPhrase189(text, 'expert'));
  assert.equal(new Set(expert).size, 25, 'no two reasons become the same sentence');
  assert.equal(EXPERT_PHRASES189.size, 25);
  for (const [index, text] of all.entries()) {
    assert.notEqual(expert[index], text); assert.doesNotMatch(expert[index], /[()]|áspero|agarre|sequedad|fácil de beber/, expert[index]);
    for (const level of [null, undefined, 'some', 'starting'] as const) assert.equal(levelPhrase189(text, level), text);
    // A fit (the first fifteen) still ends in «como te gusta / prefieres»; a caution still does not: the sense does not flip.
    assert.equal(/, como (te gusta|prefieres|sueles preferir)\.$/.test(expert[index]), index < 15, expert[index]);
  }
  assert.equal(levelPhrase189(AFFINITY_PHRASES95.higher.tanico, 'expert'), 'Más tanino del que prefieres.');
  assert.equal(levelPhrase189(AFFINITY_PHRASES95.aligned.acidez.high, 'expert'), 'Acidez alta, como te gusta.');
  assert.equal(levelPhrase189('Una frase que no está en la tabla.', 'expert'), 'Una frase que no está en la tabla.');
  assert.deepEqual(levelPhrases189([AFFINITY_PHRASES95.aligned.dulce.low, AFFINITY_PHRASES95.aligned.tanico.low], 'expert'), ['Seco, como sueles preferir.', 'Tanino bajo, como prefieres.']);
});
test('guided tasting: the same steps, clues and quotes for every level; only how it is done and the mouth word change', () => {
  const notes = [{ nose: 'Fruta madura, cereza y un fondo especiado de vainilla.', palate: 'Amplio y sabroso, con recuerdos de cacao y final largo y persistente.', finish: null },
    { nose: 'Cítricos y flores blancas.', palate: 'Fresco, con manzana verde.', finish: 'Final corto y limpio.' }, { nose: 'Cereza.' }];
  const sensory = [{ power: 4.5, acidity: 3, sweetness: 1, tannin: 4 }, { power: 2, acidity: 4, sweetness: 1, tannin: 0 }, { power: 3, acidity: 3, sweetness: 3, tannin: 2 }, { power: 4.2, acidity: 3, sweetness: 1, tannin: 3 }, { power: 1.5, acidity: 3, sweetness: 1, tannin: 1 }, null];
  for (const note of notes) for (const numbers of sensory) {
    const base = guidedTasting185(note, numbers);
    assert.deepEqual(guidedTasting185(note, numbers, null), base); assert.deepEqual(guidedTasting185(note, numbers, 'some'), base);
    for (const level of ['starting', 'expert'] as const) {
      const steps = guidedTasting185(note, numbers, level);
      assert.deepEqual(steps.map(step => [step.id, step.title, step.quote, step.tip]), base.map(step => [step.id, step.title, step.quote, step.tip]));
      for (const [index, step] of steps.entries()) {
        assert.notEqual(step.how, base[index].how);
        if (step.id !== 'mouth' || level === 'starting') assert.equal(step.look, base[index].look);
      }
    }
  }
  const mouth = (numbers: (typeof sensory)[number], level: 'starting' | 'expert' | null) => guidedTasting185(notes[0], numbers, level).find(step => step.id === 'mouth')?.look;
  assert.equal(mouth(sensory[0], null), '¿Te deja las encías algo secas, como un té cargado? Eso son los taninos.');
  assert.equal(mouth(sensory[0], 'expert'), 'Tanino marcado: ¿te seca las encías?');
  assert.equal(mouth(sensory[1], 'expert'), 'Acidez alta: ¿salivas justo después de tragar?');
  assert.equal(mouth(sensory[2], 'expert'), 'Azúcar residual: ¿lo notas en la punta de la lengua?');
  assert.equal(mouth(sensory[3], 'expert'), 'Cuerpo alto: ¿lo notas denso, con volumen en boca?');
  assert.equal(mouth(sensory[4], 'expert'), 'Cuerpo ligero: ¿pasa casi sin peso?');
  const first = guidedTasting185(notes[1], sensory[1], 'starting');
  assert.match(first[0].how, /hazla girar dos o tres veces.*Hazlo dos veces/); assert.match(first[1].how, /sorbo pequeño.*tres o cuatro segundos/); assert.match(first[2].how, /Cuenta despacio: uno, dos, tres/);
  const card = read('src/components/GuidedTasting185.tsx');
  assert.match(card, /level === 'starting' \? ' Te explico cómo se hace cada uno\. No hay respuestas malas\.' : level === 'expert' \?/);
  assert.match(read('src/components/WineSheet142.tsx'), /<GuidedTasting185 steps=\{guidedTasting185\(data, attributes, level189\)\} wineId=\{String\(row\.id\)\} level=\{level189\} \/>/);
});
test('asked on the first screen of the tour, without having to answer; an answer given before signing in stands for the account', () => {
  const guide = read('src/components/MatchrimQuickGuide.tsx'), question = read('src/components/WineLevel188.tsx'), store = read('src/utils/wineLevel188.ts');
  assert.match(guide, /\{native158 && step === 0 && <WineLevelTour189 ownerId=\{ownerId\} \/>\}/);
  assert.equal((guide.match(/WineLevelTour189/g) ?? []).length, 2, 'imported and shown once');
  assert.match(guide, /<Button variant="ghost" className=\{`min-h-11 \$\{AX189\.button\}`\} onClick=\{close\}>Saltar guía<\/Button>/, 'the tour is still skipped with one tap');
  assert.match(question, /data-testid="tour-level189"/); assert.match(question, /No hace falta contestar\./); assert.match(question, /Se cambia cuando quieras en Perfil\./);
  assert.match(question, /onClick=\{\(\) => level === item\.id \? clearLevel190\(ownerId\) : saveLevel188\(ownerId, item\.id\)\}/); // 190: touching the chosen one takes it away
  assert.match(store, /const guest = ownerId \? localStorage\.getItem\(key\(null\)\) : null; return valid\(guest\) \? guest : null;/);
  assert.doesNotMatch(store, /supabase|fetch\(/);
});
test('restaurant list and Inicio: the reason in the words of the level, and how to ask for the wine when starting', () => {
  assert.equal(askWaiter189('  RODA I  RESERVA '), 'Para pedirlo: «RODA I RESERVA, por favor». Si no lo encuentran, toca «Enseñar al camarero».');
  assert.equal(askWaiter189('RODA I', false), 'Para pedirlo: «RODA I, por favor».');
  assert.equal(askWaiter189('   '), ''); assert.equal(askWaiter189(null), '');
  const menu = read('src/components/wine-import/WineMenuScanner.tsx'), home = read('src/components/NativeHome98.tsx');
  assert.match(menu, /levelPhrases189\(result\.matches\.slice\(0, 2\), level189\)\.join\(' '\) \|\| \(result\.caution \? levelPhrase189\(result\.caution, level189\) : ''\) \|\| result\.title/);
  assert.match(menu, /level189 === 'starting' && askWaiter189\(listed211\(menuDecision\.best\.wine\)\.nombre, !live202 && !partial204\) && <p [^>]*data-testid="native-menu-ask189"/);
  assert.match(home, /fresh\.length \? fresh\.map\(said189\)\.join\(' '\)/); assert.match(home, /\}, \[recommendations, profile, level189\]\);/);
  assert.match(home, /result\.matches\.slice\(0, 2\)\.map\(said189\)\.join\(' '\) : ''\) \|\| said189\(result\.caution\) \|\| said189\(result\.matches\[0\]\)/);
});
test('largest text: the tour scrolls as one column with its text, instead of being two buttons', () => {
  const guide = read('src/components/MatchrimQuickGuide.tsx');
  assert.match(guide, /card: '\[html\.matchrim-accessibility-text_&\]:w-\[calc\(100%_-_24px\)\] \[html\.matchrim-accessibility-text_&\]:max-h-\[calc\(100dvh_-_120px\)\][^']*\[html\.matchrim-accessibility-text_&\]:overflow-y-auto \[html\.matchrim-accessibility-text_&\]:p-\[16px\]/);
  assert.match(guide, /content: '\[html\.matchrim-accessibility-text_&\]:shrink-0 [^']*\[html\.matchrim-accessibility-text_&\]:overflow-visible'/);
  assert.match(guide, /button: '\[html\.matchrim-accessibility-text_&\]:h-auto \[html\.matchrim-accessibility-text_&\]:min-h-\[56px\] \[html\.matchrim-accessibility-text_&\]:w-full \[html\.matchrim-accessibility-text_&\]:whitespace-normal/);
  assert.equal((guide.match(/\$\{AX189\.button\}/g) ?? []).length, 3, 'skip, next and «ahora no»');
  assert.match(guide, /data-testid="tour-hero158" className="h-52 \[html\.matchrim-accessibility-text_&\]:hidden"/);
});
console.log(`Matchrim 189 · ${groups} grupos correctos`);
