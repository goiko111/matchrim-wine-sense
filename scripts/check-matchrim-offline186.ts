// 186: what the owner's iPhone showed without a connection (17-dic-2026). aiRIM gave the question back with only a
// passing message; Mis vinos printed «0» on its tabs over the saved wines. Offline. Run: npx tsx scripts/check-matchrim-offline186.ts
import assert from 'node:assert/strict';
import fs from 'node:fs';

let groups = 0;
const test = (name: string, fn: () => void) => { fn(); groups += 1; console.log(`  ok ${name}`); };
const read = (file: string) => fs.readFileSync(file, 'utf8');

console.log('Matchrim 186 · sin conexión');
test('aiRIM keeps written why there was no answer, and says «Sin conexión» when that is the reason', () => {
  const chat = read('src/components/AiRimConversation.tsx'), view = read('src/components/NativeAiRimChat99.tsx');
  assert.match(chat, /navigator\.onLine === false\n\s+\? 'Sin conexión\. Tu pregunta sigue escrita: envíala cuando vuelvas a tener red\.'\n\s+: 'aiRIM no ha contestado\. Tu pregunta sigue escrita: prueba a enviarla otra vez\.'/);
  assert.match(chat, /setProblem186\(null\);\n    setIsLoading\(true\);/, 'a new attempt clears it');
  assert.match(chat, /setInput\(''\); setProblem186\(null\);(?: \}\}|\n)/, 'and so does starting another conversation');
  assert.match(chat, /setInput\(question\);/, 'the question still goes back to the box');
  assert.match(view, /\{props\.problem && !props\.loading && <p role="alert"[^>]*data-testid="airim-problem186">\{props\.problem\}<\/p>\}/);
});
test('Mis vinos shows a count only once it has been read', () => {
  const page = read('src/pages/MyWines.tsx');
  assert.match(page, /const \[countsRead186, setCountsRead186\] = useState\(false\);/);
  assert.match(page, /countsUnknown=\{wineLoadFailed \|\| !countsRead186\}/);
  assert.equal(page.split('setCountsRead186(true)').length - 1, 1, 'only a successful read turns it on');
  assert.match(read('src/components/NativeCellarToolbar98.tsx'), /\{!countsUnknown && <span/);
});
test('aiRIM is asked to explain wine words, and not to call the saved profile «lo que me cuentas»', () => {
  const style = read('src/utils/aiRimGrounding.ts');
  assert.match(style, /Di «por lo que me cuentas» solo de lo que la persona acaba de escribir en esta conversación\./);
  assert.doesNotMatch(style, /por ejemplo: «por lo que me cuentas/);
  assert.match(style, /di en pocas palabras qué significa para quien bebe, la primera vez que aparezca/);
  assert.match(style, /Si la persona dice que no sabe de vino o que está empezando, no uses esas palabras/);
  assert.match(style, /con su ortografía y sus tildes \(mencía/);
});
console.log(`Matchrim 186 · ${groups} grupos correctos`);
