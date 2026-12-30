// 190: what the 188 showed on the owner's iPhone (18-dic). The chosen level can be taken away; the scales, the line of
// a wine that fits in everything and the detail of the affinity follow the level; the other good options of a
// restaurant list say why. Words change, data never. Offline. Run: npx tsx scripts/check-matchrim-level190.ts
import assert from 'node:assert/strict';
import fs from 'node:fs';

const store = new Map<string, string>();
(globalThis as any).localStorage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => { store.set(k, v); }, removeItem: (k: string) => { store.delete(k); } };
(globalThis as any).window = { dispatchEvent: () => true, addEventListener: () => {}, removeEventListener: () => {} };
(globalThis as any).CustomEvent = class { constructor(public type: string) {} };

let groups = 0;
const test = async (name: string, fn: () => void | Promise<void>) => { await fn(); groups += 1; console.log(`  ok ${name}`); };
const read = (file: string) => fs.readFileSync(file, 'utf8');

(async () => {
  const { scaleEnds190, traitNoun190, traitTitle190 } = await import('../src/utils/levelWords190');
  const { airimLevelLine188, clearLevel190, readLevel188, saveLevel188 } = await import('../src/utils/wineLevel188');
  const { compatLines142 } = await import('../src/utils/winerimDetail142');
  console.log('Matchrim 190 · quitar el nivel, escalas y detalle por nivel, las otras opciones de la carta');

  await test('the chosen level can be taken away, also the answer given in the tour before signing in', () => {
    saveLevel188(null, 'starting'); assert.equal(readLevel188('u1'), 'starting', 'guest answer stands for the account');
    saveLevel188('u1', 'expert'); assert.equal(readLevel188('u1'), 'expert');
    clearLevel190('u1'); assert.equal(readLevel188('u1'), null); assert.equal(readLevel188(null), null);
    assert.equal(store.size, 0);
    const source = read('src/components/WineLevel188.tsx');
    assert.equal((source.match(/level === item\.id \? clearLevel190\(/g) ?? []).length, 2, 'Perfil and the tour both toggle');
    assert.match(source, /Si prefieres no elegir, toca otra vez/);
  });
  await test('scales: every level keeps the five traits and their direction; only acidity and tannin change words', () => {
    const base: Record<string, [string, string]> = { potente: ['Ligero', 'Con cuerpo'], dulce: ['Seco', 'Dulce'], acidez: ['Suave', 'Fresco y ácido'], tanico: ['Sedoso', 'Tánico'], afrutado: ['Sobrio', 'Afrutado'] };
    for (const [key, ends] of Object.entries(base)) {
      assert.deepEqual(scaleEnds190(key, null), ends); assert.deepEqual(scaleEnds190(key, 'some'), ends);
      for (const level of ['starting', 'expert'] as const) { const got = scaleEnds190(key, level)!;
        assert.equal(got.length, 2); assert.notEqual(got[0], got[1]);
        assert.equal(got[0] !== ends[0] || got[1] !== ends[1], key === 'acidez' || key === 'tanico', `${key} ${level}`); }
    }
    assert.deepEqual(scaleEnds190('tanico', 'expert'), ['Tanino bajo', 'Tanino alto']); assert.deepEqual(scaleEnds190('acidez', 'expert'), ['Acidez baja', 'Acidez alta']);
    assert.deepEqual(scaleEnds190('tanico', 'starting'), ['Sedoso', 'Áspero']);
    for (const end of ['tanico', 'acidez'].flatMap(key => scaleEnds190(key, 'starting')!)) assert.doesNotMatch(end, /tánic|tanin|ácid/i, end);
    assert.equal(scaleEnds190('otra', 'expert'), null);
    // Largest text: the words go above and the track below, in px (the ring measured 75 px and sat on the words).
    const scale = read('src/components/Scale156.tsx');
    const ax = '[html.matchrim-accessibility-text_&]:';
    for (const cls of ['relative', 'inset-x-0', 'order-last', 'h-[36px]', 'basis-full', 'h-[30px]', 'w-[30px]', 'flex-wrap', 'h-auto', 'ml-auto']) assert.ok(scale.includes(ax + cls), cls); // written whole, or Tailwind does not generate them
    assert.doesNotMatch(scale, /\$\{AX\}/);
    assert.equal((read('src/components/WineSheet142.tsx').match(/\$\{scaleRowAx190\}/g) ?? []).length, 2); assert.match(read('src/components/NativeProfileBody138.tsx'), /\$\{scaleRowAx190\}/);
    for (const file of ['src/components/WineSheet142.tsx', 'src/components/NativeProfileBody138.tsx']) assert.match(read(file), /scaleEnds190\(/, file);
  });
  await test('the words of a trait: «acidez» for whoever knows, no «taninos» for whoever is starting', () => {
    assert.equal(traitNoun190('acidez', 'expert'), 'acidez'); assert.equal(traitNoun190('acidez', null), 'frescura'); assert.equal(traitNoun190('acidez', 'starting'), 'frescura');
    assert.equal(traitNoun190('tanico', 'starting'), 'aspereza en boca'); assert.equal(traitNoun190('tanico', 'expert'), 'taninos'); assert.equal(traitNoun190('nada', 'expert'), '');
    assert.deepEqual(['potente', 'acidez', 'dulce', 'tanico', 'afrutado'].map(key => traitTitle190(key, null)), ['Cuerpo', 'Frescura', 'Dulzor', 'Taninos', 'Fruta']); // as 139
    assert.equal(traitTitle190('acidez', 'expert'), 'Acidez'); assert.equal(traitTitle190('tanico', 'starting'), 'Aspereza en boca');
    assert.match(read('src/components/WineSheet142.tsx'), /traitNoun190\(line\.key, level188\)/);
    assert.match(read('src/components/NativeAffinitySummary.tsx'), /traitTitle190\(key, level190\)/);
  });
  await test('«Por qué encaja»: same lines and faces at every level', () => {
    const cases = [[3, 3, 'positive', 'equal'], [4, 2, 'negative', 'higher'], [2, 3, 'neutral', 'lower'], [1, 1, 'positive', 'equal']] as const;
    for (const [wineValue, , tone, direction] of cases) { const dims = ['potente', 'acidez', 'dulce', 'tanico', 'afrutado'].map(key => ({ key, tone, direction, wineValue }));
      const base = compatLines142(dims, null);
      for (const level of ['starting', 'some', 'expert'] as const) assert.deepEqual(compatLines142(dims, level).map(line => [line.key, line.face]), base.map(line => [line.key, line.face])); }
    const fit = [{ key: 'tanico', tone: 'positive', direction: 'equal', wineValue: 3 }];
    assert.equal(compatLines142(fit, 'starting')[0].text, 'La aspereza en boca es como te gusta'); assert.equal(compatLines142(fit, null)[0].text, 'Los taninos son como te gustan');
  });
  await test('restaurant list: the other good options say why, and how to ask for them when starting', () => {
    const source = read('src/components/wine-import/WineMenuScanner.tsx');
    assert.match(source, /data-testid="native-menu-other-reason190">\{reason190\(option\.entry\)\}/);
    assert.match(source, /level189 === 'starting' && askWaiter189\(listed211\(option\.entry\.wine\)\.nombre, false\) && <p[^>]*data-testid="native-menu-other-ask190"/);
    assert.match(source, /const result = affinity190\(menuDecision\.best\);/, 'the best wine and the others share one reason');
    assert.match(source, /levelPhrases189\(result\.matches\.slice\(0, 2\), level189\)/);
  });
  await test('aiRIM when starting: says what a grape or a zone is, four short sentences at most; nothing for the rest', () => {
    assert.match(airimLevelLine188('starting'), /di que lo es/); assert.match(airimLevelLine188('starting'), /Cuatro frases cortas como mucho/);
    assert.equal(airimLevelLine188('some'), ''); assert.equal(airimLevelLine188(null), '');
  });
  console.log(`check-matchrim-level190: ${groups} groups passed`);
})().catch(error => { console.error(error); process.exit(1); });
