// 187: what the 186 showed on the owner's iPhone (17-dic-2026). Offline. Run: npx tsx scripts/check-matchrim-ux187.ts
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { validVintage187 } from '../src/components/CellarVintage187';
import { pickSavedRow186 } from '../src/utils/savedWinerimRow186';
import { compatLines142 } from '../src/utils/winerimDetail142';

let groups = 0;
const test = (name: string, fn: () => void) => { fn(); groups += 1; console.log(`  ok ${name}`); };
const read = (file: string) => fs.readFileSync(file, 'utf8');

console.log('Matchrim 187');
test('Mis vinos searches the same catalogue as Inicio and opens the same sheet', () => {
  const page = read('src/pages/MyWines.tsx'), search = read('src/components/NativeCellarSearch187.tsx');
  assert.match(page, /search=\{<NativeCellarSearch187 ownerId=\{user\?\.id \?\? null\} profile=\{cellarProfile\?\.profile \?\? null\} onChanged=\{\(\) => void loadWines\(\)\}(?: onOpenMine199=\{openMine199\})?(?: onSearching204=\{setSearching204\} onLeave204=\{leaveSearch204\})? \/>\}/);
  assert.doesNotMatch(page, /NativeCellarToolbar98[^\n]*\n(?:[^\n]*\n){0,8}[^\n]*search=\{<WineSearchBar/);
  assert.match(search, /<NativeStoreSearch139 profile=\{profile\} query=\{query\} onQuery=\{setQuery\} onSelect=\{setWine\}/);
  assert.match(search, /<NativeSearchWine138 wine=\{wine\} profile=\{profile\} backLabel="Volver a la búsqueda" onClose=\{\(\) => \{ setWine\(null\); onChanged\(\); \}\} \/>/);
  assert.match(search, /useEffect\(\(\) => \{ if \(open\.current\) \{ setWine\(null\); (?:left\.current\?\.\(\); )?changed\.current\(\); \} \}, \[location\.key\]\);/, '«Ver mis vinos» closes the sheet and reads the list');
});
test('the vintage of a saved wine can be corrected', () => {
  assert.equal(validVintage187('2019', 2026), 2019); assert.equal(validVintage187(' 1900 ', 2026), 1900);
  for (const bad of ['', '19', '20199', '1899', '2027', 'abcd']) assert.equal(validVintage187(bad, 2026), null, bad);
  const page = read('src/pages/MyWines.tsx'), field = read('src/components/CellarVintage187.tsx');
  assert.match(page, /<CellarVintage187 name=\{wine\.name\} vintage=\{wine\.vintage\} busy=\{savingWineActions\.has\(wine\.id\)\} onSave=\{vintage => handleVintage187\(wine\.id, vintage\)\} \/>/);
  // 200: saved as any other correction of the wine: with another harvest its flavour goes too (check-matchrim-teach200).
  assert.match(page, /const handleVintage187 = \(wineId: string, vintage: number \| null\) => correct200\(wineId, row => \{ const \{ name, producer, region, country, grape_varieties \} = row;\n\s+return ownUpdate198\(row, \{ name, producer, vintage, region, country, grape_varieties \}, ownDraft198\(row\)\.type, null\); \}, vintage \? `Añada cambiada a \$\{vintage\}` : 'Añada quitada'\);/, 'only the vintage of the person\'s own wine changes');
  assert.match(field, /disabled=\{busy \|\| !year \|\| year === vintage\}/);
  // 188: the form comes into view and touching the field selects the year it holds.
  assert.match(field, /useEffect\(\(\) => \{ if \(open\) form\.current\?\.scrollIntoView\(\{ block: 'center' \}\); \}, \[open\]\);/);
  assert.match(field, /onFocus=\{event => pick\(event\.currentTarget\)\}/); assert.match(field, /input\.setSelectionRange\(0, input\.value\.length\)/); assert.match(field, /No lleva añada/); assert.match(field, /inputMode="numeric"/);
});
test('after a correction the sheet looks for Winerim\'s row of the new vintage', () => {
  const row = (id: number, vintage: string | null) => ({ id, slugname: `roda-${id}`, name: 'Roda I Reserva', winery: 'Bodegas Roda', vintage, subname: null, type: 'Tinto',
    region: 'Rioja', country: 'España', photo: null, tastingAttributes: { power: 4, acidity: 3, sweetness: 1, tannin: 4, fruity: 4 } }) as never;
  const rows = [row(1, null), row(2, '2016'), row(3, '2020')];
  const identity = (vintage: number | null) => ({ name: 'Roda I Reserva', producer: 'Bodegas Roda', vintage });
  const saved = { id: 3, slug: 'roda-3' };
  assert.equal((pickSavedRow186(identity(2020), saved, rows[0], rows) as { id: number }).id, 3, 'the saved row while it is of the bottle\'s vintage');
  assert.equal((pickSavedRow186(identity(2016), saved, rows[0], rows) as { id: number }).id, 2, 'the row of the corrected vintage');
  assert.equal((pickSavedRow186(identity(2012), saved, rows[0], rows) as { id: number }).id, 3, 'no row of that vintage: the saved one stays (the sheet says whose data it is)');
  assert.equal((pickSavedRow186(identity(null), saved, rows[0], rows) as { id: number }).id, 3, 'no vintage: the saved row');
  assert.equal((pickSavedRow186(identity(2016), { id: 1, slug: 'roda-1' }, rows[2], rows) as { id: number }).id, 1, 'a saved row without vintage stays');
});
test('Inicio says the connection is missing when that is the reason', () => {
  const home = read('src/components/NativeHome98.tsx');
  assert.match(home, /navigator\.onLine === false\n\s+\? 'Parece que no hay conexión\. Tus gustos y tus vinos siguen guardados: vuelve a cargar cuando tengas red\.'\n\s+: readError === 'profile'/);
});
test('a dry wine is not called sweeter', () => {
  const line = (wineValue: number, tone = 'neutral', direction = 'higher') => compatLines142([{ key: 'dulce', tone, direction, wineValue }])[0];
  assert.deepEqual(line(2), { key: 'dulce', face: 'fair', text: 'Es seco, aunque algo menos de lo que sueles preferir' });
  assert.equal(line(1.5, 'negative').face, 'far');
  assert.equal(line(3).text, 'Es más dulce de lo que sueles preferir, por poco');
  assert.equal(line(4, 'negative').text, 'Es más dulce de lo que sueles preferir');
  assert.equal(line(1, 'neutral', 'lower').text, 'Es más seco de lo que sueles preferir, por poco');
  assert.equal(line(2, 'positive').text, 'El dulzor es como te gusta');
});
console.log(`Matchrim 187 · ${groups} grupos correctos`);
