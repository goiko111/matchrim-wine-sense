// 186: a wine saved from the search sheet must open, in Mis vinos, the same Winerim row it was saved from, and a
// bottle of one vintage must never show another vintage's data as its own (owner's iPhone, 17-dic-2026, Roda I
// Reserva 2020). Offline. Run: npx tsx scripts/check-matchrim-saved-row186.ts
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { matchListing139 } from '../src/utils/storeListing139';
import { groupStoreRows139 } from '../src/components/NativeStoreSearch139';
import { pickSavedRow186, vintageGap186 } from '../src/utils/savedWinerimRow186';

let groups = 0;
const test = (name: string, fn: () => void) => { fn(); groups += 1; console.log(`  ok ${name}`); };
const read = (file: string) => fs.readFileSync(file, 'utf8');
const row = (id: number, vintage: string | null, sweetness = 1, name = 'Roda I Reserva') => ({ id, name, winery: 'Bodegas Roda', slugname: `Roda-I-Reserva_${vintage ?? 'x'}`,
  vintage, subname: null, type: 'Tinto', region: 'Rioja', country: 'España', photo: null,
  tastingAttributes: { power: 4, acidity: 3, sweetness, tannin: 4, fruity: 4 } }) as never;
// The public store as it answered on 17-dic-2026: several lists carry the wine, two of them the 2020.
const store = [row(896, null), row(1463, '2016'), row(3348, '2020', 2), row(3537, null), row(4332, '2020'), row(6045, '2019'), row(34547, '2007')];
const batch = row(209231, '2022');
const mine = { name: 'Roda I Reserva', producer: 'Bodegas Roda', vintage: 2020 };
const id = (found: unknown) => (found as { id: number } | null)?.id ?? null;

console.log('Matchrim 186 · la ficha guardada');
test('the saved row wins over what the name search answers', () => {
  assert.equal(id(pickSavedRow186(mine, { id: 3348, slug: 'Roda-I-Reserva_2020' }, batch, store)), 3348);
  assert.equal(id(pickSavedRow186(mine, { id: 4332, slug: 'Roda-I-Reserva_2020' }, batch, store)), 4332);
  // The same id under another slug is not the saved row.
  assert.equal(id(pickSavedRow186(mine, { id: 3348, slug: 'otro' }, batch, store)), 3348, 'falls back to the vintage row');
  assert.equal(id(pickSavedRow186({ ...mine, vintage: 2015 }, { id: 3348, slug: 'otro' }, batch, store)), 209231);
});
test('without a saved row, the bottle vintage decides', () => {
  assert.equal(id(pickSavedRow186(mine, null, batch, store)), 3348);
  assert.equal(id(pickSavedRow186({ ...mine, vintage: '2016' }, null, batch, store)), 1463);
  assert.equal(id(pickSavedRow186({ ...mine, vintage: 2019 }, undefined, batch, store)), 6045);
  // Winerim has no row of that vintage: the estimate stays (and the sheet says which vintage it is, below).
  assert.equal(id(pickSavedRow186({ ...mine, vintage: 2012 }, null, batch, store)), 209231);
  // No vintage on the bottle, or an estimate already of its vintage: nothing changes.
  assert.equal(id(pickSavedRow186({ ...mine, vintage: null }, null, batch, store)), 209231);
  assert.equal(id(pickSavedRow186({ ...mine, vintage: 2022 }, null, batch, store)), 209231);
  assert.equal(pickSavedRow186(mine, null, null, store), null, 'no estimate and no saved row: nothing is shown, as before');
  assert.equal(id(pickSavedRow186(mine, { id: 3348, slug: 'Roda-I-Reserva_2020' }, null, store)), 3348, 'a saved row needs no estimate');
});
test('two rows of the asked vintage: the first one, the same the search list opens', () => {
  const match = matchListing139(mine, store);
  assert.equal(match?.kind, 'exact');
  assert.equal(match?.kind === 'exact' ? match.estimate.row.id : null, 3348);
  assert.equal(groupStoreRows139(store, 'Roda I Reserva')[0].id, 3348);
  const other = matchListing139({ ...mine, vintage: 2016 }, store);
  assert.equal(other?.kind === 'exact' ? other.estimate.row.id : null, 1463);
  const none = matchListing139({ ...mine, vintage: null }, store);
  assert.equal(none?.kind === 'exact' ? none.estimate.row.id : null, 896, 'no vintage asked: as before');
});
test('the sheet says whose vintage the data is', () => {
  assert.equal(vintageGap186(2020, '2020'), null);
  assert.equal(vintageGap186(null, '2020'), null);
  assert.equal(vintageGap186('', null), null);
  assert.match(vintageGap186(2020, '2022') ?? '', /no tiene la ficha de 2020.*ficha de 2022/);
  assert.match(vintageGap186('2020', null) ?? '', /ficha general de Winerim, sin añada.*tu 2020/);
  assert.equal(vintageGap186('NV', '2022'), null, 'a bottle without a real year makes no claim');
});
test('wired into the saved-wine sheet and the data block', () => {
  const item = read('src/components/NativeCellarItem98.tsx'), facts = read('src/components/NativeWinerimFacts140.tsx'), sheet = read('src/components/WineSheet142.tsx');
  assert.match(item, /storeRow199 = off198 \? null : reference \? \{ id: reference\.id, slug: reference\.slug \} : savedStoreRow198\(/);
  assert.match(item, /NativeWinerimFacts140 identity=\{identity\} part="facts"[^>]*saved=\{storeRow199\}/); // 198: without a verified link, the row it was saved from
  assert.match(facts, /savedWinerimRow186\(identity, saved, controller\.signal\)/);
  assert.match(facts, /JSON\.stringify\(\[identity\.name, identity\.producer, identity\.vintage \?\? null, saved\?\.id \?\? null\]\)/, 'a corrected vintage asks again');
  assert.match(sheet, /const gap186 = looking192 \? 'Buscando la ficha de su añada…' : vintageGap186\(year, data\?\.vintage \?\? row\.vintage\)/);
  assert.match(sheet, /\[Hourglass, gap186 \? '' : data\?\.drink \?\? ''\]/, 'no drinking window of another vintage');
  assert.match(sheet, /data-testid="winerim-vintage-gap186"/);
});
console.log(`Matchrim 186 · ${groups} grupos correctos`);
