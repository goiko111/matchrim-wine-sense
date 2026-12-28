// 172: what the walk of the 171 on the owner's iPhone showed. Run: npx tsx scripts/check-matchrim-ux172.ts
import assert from 'node:assert/strict';
import fs from 'node:fs';
const { compatLines142 } = await import('../src/utils/winerimDetail142');
const src = (file: string) => fs.readFileSync(new URL(`../src/${file}`, import.meta.url), 'utf8');
let n = 0; const test = (label: string, fn: () => void) => { fn(); n += 1; console.log(`  ok ${label}`); };

test('«Los taninos» take a plural verb; the other traits keep their sentence', () => {
  const lines = compatLines142(['potente', 'acidez', 'dulce', 'tanico', 'afrutado'].map(key => ({ key, tone: 'positive', direction: 'equal', wineValue: 3 })));
  assert.deepEqual(lines.map(line => line.text), ['El cuerpo es como te gusta', 'La frescura es como te gusta', 'El dulzor es como te gusta', 'Los taninos son como te gustan', 'La fruta es como te gusta']);
});
test('a wine that fits in everything says it in one line', () => {
  assert.match(src('components/WineSheet142.tsx'), /rest\.length === 0 && names\.length >= 3 && names\.length === fits\.length/);
  assert.match(src('components/WineSheet142.tsx'), /Es como te gusta en todo: /);
});
test('the list of saved wines tries a second time by itself, with more time, before showing the error', () => {
  const page = src('pages/MyWines.tsx');
  assert.match(page, /const loadWines = async \(attempt = 0\)/);
  assert.match(page, /attempt === 0 \? 10000 : 20000/);
  assert.match(page, /if \(attempt === 0 && !\(isNative && offline198\(\)\)\) \{ window\.clearTimeout\(deadline\); void loadWines\(1\); return; \}\s*setWineLoadFailed\(true\)/);
});
test('the pills of Mis vinos wrap instead of running off the edge', () => {
  const bar = src('components/NativeCellarToolbar98.tsx');
  assert.match(bar, /flex min-w-0 flex-wrap items-center gap-1\.5 pb-1/); assert.doesNotMatch(bar, /overflow-x-auto/);
});
test('a single bottle read with doubts in «Varias botellas» can be saved from its sheet, and the list has one button', () => {
  const scanner = src('components/wine-import/MultiWineLabelScanner.tsx');
  assert.match(scanner, /\(regions\.length > 1 \|\| confirmableGroups\.length === 0\) && phase === 'ready'/);
  assert.match(scanner, /regions\.length === 1 && !allSaved158 && nativeReviewTarget\s+\/\* 172/);
  assert.match(scanner, /rowSpoken172\[group\.key\] \? \[rowSpoken172\[group\.key\]\]/);
});
test('each search result shows its estimated note, and the wine list opens the photos directly', () => {
  assert.match(src('components/NativeStoreSearch139.tsx'), /storeScore139\(profile, sensory\)/);
  assert.match(src('components/NativeHome98.tsx'), /<NativeStoreSearch139 (?:browse )?profile=\{profile\}/);
  assert.match(src('components/wine-import/WineMenuScanner.tsx'), /isNative && <Button\s+onClick=\{\(\) => void openGallery168\(fileInputRef\.current\)\}/);
});
test('aiRIM keeps the question at the top when the answer arrives', () => {
  assert.match(src('components/NativeAiRimChat99.tsx'), /data-airim-role=\{message\.role\}/);
  assert.match(src('components/NativeAiRimChat99.tsx'), /\[data-airim-role="user"\]/);
});
const { askedColour172, picksFor172, rememberPicks172 } = await import('../src/utils/airimPicks172');
test('aiRIM shows catalogue wines of the colour asked for, only for questions about choosing a wine and only for the same account', () => {
  const pick = (id: string, type: string, score: number) => ({ id, name: `Vino ${id}`, winery: 'Bodega', type, region: 'Rioja', score });
  rememberPicks172('ana', [pick('1', 'Tinto', 93), pick('2', 'Blanco', 90), pick('3', 'Blanco', 88), pick('4', 'Blanco', 70), pick('5', 'Blanco', 95), pick('6', 'Blanco', 60), pick('7', 'Espumoso', 80)]);
  assert.equal(askedColour172('Quiero un blanco fresco por menos de 25 €'), 'blanco'); assert.equal(askedColour172('¿Un cava para brindar?'), 'espumoso');
  assert.equal(askedColour172('¿Qué vino pido con un entrecot?'), null);
  assert.deepEqual(picksFor172('ana', 'Quiero un blanco fresco por menos de 25 €').map(item => item.id), ['5', '2', '3']);
  assert.deepEqual(picksFor172('ana', '¿Qué vino pido con un entrecot?').map(item => item.id), []); // 204: with a dish and no colour known, no wine at random (a white under the entrecôte)
  assert.deepEqual(picksFor172('ana', '¿Qué vino me recomiendas?').map(item => item.id), ['5', '1', '2']);
  assert.deepEqual(picksFor172('ana', '¿Qué es un tanino?'), []);
  assert.deepEqual(picksFor172('luis', 'Quiero un blanco'), []);
});
const { leaning172, orderByLeaning172 } = await import('../src/utils/recommendOrder172');
test('wines with the same note are ordered by what the person rated; different notes keep their order; the hint is only said when true', () => {
  const rated = [{ rating: 'love', region: 'Rioja', grape_varieties: ['Tempranillo'] }, { rating: 'not_for_me', region: 'Rías Baixas', grape_varieties: ['Albariño'] }, { rating: 'ok', region: 'Bierzo', grape_varieties: ['Mencía'] }];
  assert.deepEqual(leaning172(rated, { region: 'Rioja', grapes: ['Garnacha'] }), { weight: 2, hint: 'De Rioja, una zona que te encantó' });
  assert.deepEqual(leaning172(rated, { region: 'Ribera del Duero', grapes: ['Tempranillo'] }), { weight: 1, hint: 'Con Tempranillo, una uva que te encantó' });
  assert.deepEqual(leaning172(rated, { region: 'Rías Baixas', grapes: ['Albariño'] }), { weight: -2, hint: null });
  assert.deepEqual(leaning172(rated, { region: 'Bierzo', grapes: ['Mencía'] }), { weight: 0, hint: null });
  const wines = [{ id: 'a', note: 95, region: 'Bierzo' }, { id: 'b', note: 93, region: 'Rías Baixas' }, { id: 'c', note: 93, region: 'Bierzo' }, { id: 'd', note: 93, region: 'Rioja' }, { id: 'e', note: 90, region: 'Rioja' }];
  assert.deepEqual(orderByLeaning172(wines, wine => wine.note, wine => leaning172(rated, wine).weight).map(wine => wine.id), ['a', 'd', 'c', 'b', 'e']);
});
test('aiRIM offers «Encontrar vino»', () => {
  assert.match(src('components/NativeAiRimChat99.tsx'), /data-testid="airim-find172"/);
  assert.match(src('components/AiRimConversation.tsx'), /navigate\('\/escanear\/encontrar-vino'\)/);
});
test('on iOS aiRIM is asked for plain sentences, without report labels, after the evidence rules', () => {
  const page = src('components/AiRimConversation.tsx');
  assert.match(page, /AIRIM_EVIDENCE_GUARDRAILS,\s+isNative \? AIRIM_PLAIN_STYLE172 : '',/);
  assert.match(src('utils/aiRimGrounding.ts'), /No uses etiquetas ni encabezados como «Dato aportado»/);
});
test('173: a wine picked under an aiRIM answer stays requested until its sheet is open, and closing it ends the request', () => {
  const home = src('components/NativeAppHome.tsx');
  assert.match(home, /const \[pendingPick173, setPendingPick173\] = useState<string \| null>\(openPick172 \?\? null\)/);
  assert.match(home, /if \(wine && selection\?\.wine !== wine\) setSelection\(\{ wine, ownerId, open: true, profile202: shownProfile148 \}\)/); // 202: with the palate it was calculated with, as a tap on Home
  assert.match(home, /if \(!open\) \{ setPendingPick173\(null\);/);
});
console.log(`${n}/${n} checks passed`);
