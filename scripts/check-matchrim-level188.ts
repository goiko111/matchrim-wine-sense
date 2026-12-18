// 188: «¿Cuánto sabes de vino?». The level changes words, never data. Offline. Run: npx tsx scripts/check-matchrim-level188.ts
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { compatLines142 } from '../src/utils/winerimDetail142';
import { airimLevelLine188, WINE_LEVELS188 } from '../src/utils/wineLevel188';

let groups = 0;
const test = (name: string, fn: () => void) => { fn(); groups += 1; console.log(`  ok ${name}`); };
const read = (file: string) => fs.readFileSync(file, 'utf8');

console.log('Matchrim 188 · nivel de la persona');
test('three levels, and no answer speaks as before', () => {
  assert.deepEqual(WINE_LEVELS188.map(item => [item.id, item.label]), [['starting', 'Empiezo'], ['some', 'Me defiendo'], ['expert', 'Sé bastante']]);
  assert.equal(airimLevelLine188(null), ''); assert.equal(airimLevelLine188('some'), '');
  assert.match(airimLevelLine188('starting'), /está empezando con el vino\. No uses palabras de cata ni nombres de uvas sin decir en pocas palabras qué son/);
  assert.match(airimLevelLine188('expert'), /sabe bastante de vino\..*sin explicarlas.*Sigue sin inventar datos que no tienes\./);
});
test('no level hides a line of the sheet nor changes its face: only the words change', () => {
  const keys = ['potente', 'acidez', 'dulce', 'tanico', 'afrutado'];
  for (const tone of ['positive', 'neutral', 'negative']) for (const direction of ['higher', 'lower']) for (const wineValue of [1, 2, 3, 5]) {
    const dimensions = keys.map(key => ({ key, tone, direction, wineValue }));
    const base = compatLines142(dimensions);
    assert.deepEqual(compatLines142(dimensions, null), base); assert.deepEqual(compatLines142(dimensions, 'some'), base); // 190: whoever is starting reads the tannin that fits as «aspereza en boca»; every other line is as it was.
    assert.deepEqual(compatLines142(dimensions, 'starting').map(line => line.text === 'La aspereza en boca es como te gusta' ? { ...line, text: 'Los taninos son como te gustan' } : line), base);
    const expert = compatLines142(dimensions, 'expert');
    assert.deepEqual(expert.map(line => [line.key, line.face]), base.map(line => [line.key, line.face]), `${tone} ${direction} ${wineValue}`);
    for (const line of expert) assert.doesNotMatch(line.text, /áspero|suave en boca|fresco y ácido/, line.text);
  }
  const one = (key: string, direction: string, level: 'expert' | null) => compatLines142([{ key, tone: 'negative', direction, wineValue: 4 }], level)[0].text;
  assert.equal(one('tanico', 'higher', null), 'Es más áspero en boca de lo que sueles preferir'); assert.equal(one('tanico', 'higher', 'expert'), 'Tiene más tanino de lo que sueles preferir');
  assert.equal(one('acidez', 'lower', null), 'Es menos fresco de lo que sueles preferir'); assert.equal(one('acidez', 'lower', 'expert'), 'Tiene menos acidez de lo que sueles preferir');
});
test('asked in Perfil, kept on the phone, sent to aiRIM and used by every wine sheet', () => {
  const store = read('src/utils/wineLevel188.ts'), question = read('src/components/WineLevel188.tsx');
  assert.match(store, /`matchrim:level188:\$\{ownerId \|\| 'guest'\}`/); assert.doesNotMatch(store, /supabase|fetch\(/, 'the level does not leave the phone by itself');
  assert.match(question, /¿Cuánto sabes de vino\?/); assert.match(question, /Los datos son los mismos y tus gustos no cambian\./); assert.match(question, /aria-pressed=\{level === item\.id\}/);
  assert.match(read('src/components/NativeProfileBody138.tsx'), /<WineLevelQuestion188 \/>\n\n    \{rows\.length > 0 && <section aria-labelledby="profile-traits138">/);
  assert.match(read('src/components/AiRimConversation.tsx'), /isNative \? AIRIM_PLAIN_STYLE172 : '',\n\s+isNative \? airimLevelLine188\(readLevel188\(user\?\.id\)\) : '',/);
  assert.match(read('src/components/WineSheet142.tsx'), /const lines = compatLines142\(dimensions, level188\)/);
});
console.log(`Matchrim 188 · ${groups} grupos correctos`);
