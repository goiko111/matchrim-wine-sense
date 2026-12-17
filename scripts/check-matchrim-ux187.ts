// 187: what the 186 showed on the owner's iPhone (17-dic-2026). Offline. Run: npx tsx scripts/check-matchrim-ux187.ts
import assert from 'node:assert/strict';
import fs from 'node:fs';

let groups = 0;
const test = (name: string, fn: () => void) => { fn(); groups += 1; console.log(`  ok ${name}`); };
const read = (file: string) => fs.readFileSync(file, 'utf8');

console.log('Matchrim 187');
test('Mis vinos searches the same catalogue as Inicio and opens the same sheet', () => {
  const page = read('src/pages/MyWines.tsx'), search = read('src/components/NativeCellarSearch187.tsx');
  assert.match(page, /search=\{<NativeCellarSearch187 ownerId=\{user\?\.id \?\? null\} profile=\{cellarProfile\?\.profile \?\? null\} onChanged=\{\(\) => void loadWines\(\)\} \/>\}/);
  assert.doesNotMatch(page, /NativeCellarToolbar98[^\n]*\n(?:[^\n]*\n){0,8}[^\n]*search=\{<WineSearchBar/);
  assert.match(search, /<NativeStoreSearch139 profile=\{profile\} query=\{query\} onQuery=\{setQuery\} onSelect=\{setWine\}/);
  assert.match(search, /<NativeSearchWine138 wine=\{wine\} profile=\{profile\} backLabel="Volver a la búsqueda" onClose=\{\(\) => \{ setWine\(null\); onChanged\(\); \}\} \/>/);
  assert.match(search, /useEffect\(\(\) => \{ if \(open\.current\) \{ setWine\(null\); changed\.current\(\); \} \}, \[location\.key\]\);/, '«Ver mis vinos» closes the sheet and reads the list');
});
console.log(`Matchrim 187 · ${groups} grupos correctos`);
