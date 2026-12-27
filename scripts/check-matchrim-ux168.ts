// 168: what the owner's iPhone showed with the 166 and was left unfixed. Run: npx tsx scripts/check-matchrim-ux168.ts
import assert from 'node:assert/strict';
import fs from 'node:fs';
globalThis.fetch = (async () => new Response(JSON.stringify({ count: 0, results: [] }), { status: 200 })) as typeof fetch;
const { matchListing139 } = await import('../src/utils/storeListing139');
const src = (file: string) => fs.readFileSync(new URL(`../src/${file}`, import.meta.url), 'utf8');
let n = 0; const test = async (label: string, fn: () => void | Promise<void>) => { await fn(); n += 1; console.log(`  ok ${label}`); };
let id = 0; const row = (name: string, winery: string, vintage = '2022', type = 'tinto') => ({ id: ++id, name, winery, slugname: '_', vintage, subname: null, type, region: null, country: null, photo: null, grapes: [],
  tastingAttributes: { power: 4, acidity: 3, sweetness: 1, tannin: 3, fruity: 3 }, bottlePrice: 40 });

await test('a label that says «Vallegarcía Syrah» is the «Syrah» of «Pago de Vallegarcía», not a doubt between its wines', () => {
  // The store's real answer of 1-dic-2026 for «Vallegarcía Syrah», names and wineries as it gives them.
  const store = [row('Syrah', 'Pago de Vallegarcía', '2021'), row('Syrah', 'Pago de Vallegarcía', '2019'), row('Pago de Vallegarcía Syrah', 'Pago de Vallegarcía', ''),
    row('Pago de Vallegarcía Syrah', 'Pago de Vallegarcía', '2018'), row('Syrah', 'Pago de Vallegarcía', '2022'), row('Montes de Toledo Syrah', 'Pago de Vallegarcía', '')];
  for (const line of [{ name: 'Vallegarcía Syrah' }, { name: 'Vallegarcia Syrah', producer: 'Pago de Vallegarcía' }, { name: 'Pago de Vallegarcía Syrah' }]) {
    const found = matchListing139(line, store as never);
    assert.match(found?.kind === 'exact' ? found.estimate.row.name : String(found?.kind), /^(Pago de Vallegarcía )?Syrah$/);
  }
  // The short name of a winery is not taken off a name that is another winery's wine.
  const other = matchListing139({ name: 'Vallegarcía Syrah' }, [row('Syrah', 'Otra Bodega'), row('Vallegarcía Syrah', 'Bodegas Tres')] as never);
  assert.equal(other?.kind === 'exact' ? other.estimate.row.winery : other?.kind, 'Bodegas Tres');
  // The winery alone is still a doubt between its wines.
  assert.equal(matchListing139({ name: 'Vallegarcía' }, store as never)?.kind, 'range');
});
await test('a row of a several-bottles photo says the span when the store cannot tell which wine of the winery it is', () => {
  const rowEstimate = src('components/wine-import/RowEstimate156.tsx');
  assert.match(rowEstimate, /match\.kind === 'range'/); assert.match(rowEstimate, /row-range168/);
});
await test('Home knows the last scan is already rated, by name and winery, whatever the year', async () => {
  const { ratingFor168 } = await import('../src/utils/evolution164');
  const rows = [{ name: 'Viña Ardanza Reserva 2016', producer: 'La Rioja Alta', rating: 'love' }, { name: 'Muga', producer: 'Bodegas Muga', rating: null }, { name: 'Protos', producer: 'Protos', rating: 'not_for_me' }];
  assert.equal(ratingFor168(rows, { name: 'Viña Ardanza Reserva', producer: 'Bodegas La Rioja Alta' }), 'love');
  assert.equal(ratingFor168(rows, { name: 'VIÑA ARDANZA RESERVA 2019', producer: null }), 'love');
  assert.equal(ratingFor168(rows, { name: 'Muga', producer: 'Muga' }), null);
  assert.equal(ratingFor168(rows, { name: 'Protos', producer: 'Otra' }), null);
  assert.equal(ratingFor168(rows, { name: 'Protos', producer: 'Bodegas Protos' }), 'not_for_me');
  const home = src('components/NativeHome98.tsx'); assert.match(home, /native-home-rated168/); assert.match(home, /already168 &&/);
  assert.match(src('hooks/useRatedWines157.ts'), /ratedWinesChanged168/); assert.match(src('components/NativeSaveChoice142.tsx'), /ratedWinesChanged168\(\)/);
});
await test('the grapes of the profile start with those of the main style\'s colour, when fitting wines of that colour exist', async () => {
  const { grapesForStyle168, colourOf168 } = await import('../src/utils/profileGrapes168');
  const reds = ['Tempranillo', 'Garnacha', 'Syrah', 'Mencía', 'Monastrell', 'Graciano', 'Cabernet', 'Merlot'];
  const wines = [{ type: 'tinto', grapes: ['Tempranillo'] }, { type: 'espumoso', grapes: [{ name: 'Xarel·lo' }, 'Macabeo'] }, { type: 'Espumoso', grapes: ['Xarel·lo', 'Chardonnay', 'Parellada', 'Pinot Noir'] }];
  assert.equal(colourOf168('Espumoso brut y fresco'), 'espumoso'); assert.equal(colourOf168('Tinto con cuerpo'), 'tinto'); assert.equal(colourOf168('Ligero y afrutado'), null);
  assert.deepEqual(grapesForStyle168(reds, wines, 'Espumoso brut'), ['Xarel·lo', 'Macabeo', 'Chardonnay', 'Tempranillo', 'Garnacha', 'Syrah', 'Mencía', 'Monastrell']);
  assert.deepEqual(grapesForStyle168(reds, wines, 'Ligero y afrutado'), reds);
  assert.deepEqual(grapesForStyle168(reds, [{ type: 'tinto', grapes: ['Syrah'] }], 'Blanco fresco'), reds);
  assert.deepEqual(grapesForStyle168(reds, wines, 'Tinto con cuerpo').slice(0, 2), ['Tempranillo', 'Garnacha']);
});
await test('«Elegir de galería» opens the photos directly and falls back to the input; the map opens over the app', async () => {
  const { openGallery168 } = await import('../src/utils/nativeCamera133');
  const { openMap168 } = await import('../src/utils/wineMap164');
  let clicks = 0; const input = { disabled: false, click: () => { clicks += 1; } } as unknown as HTMLInputElement;
  await openGallery168(input, null); assert.equal(clicks, 1);
  await openGallery168(input, async () => ({ status: 'unavailable' })); assert.equal(clicks, 2);
  await openGallery168(input, async () => ({ status: 'cancelled' })); assert.equal(clicks, 2);
  let prevented = 0, opened = ''; const event = { preventDefault: () => { prevented += 1; } };
  openMap168(event, 'https://map.winerim.wine/?region=rioja', null); assert.equal(prevented, 0);
  openMap168(event, 'https://map.winerim.wine/?region=rioja', async url => { opened = url; }); assert.equal(prevented, 1); assert.equal(opened, 'https://map.winerim.wine/?region=rioja');
  const ocr = fs.readFileSync(new URL('../ios/App/App/MatchrimOCRPlugin106.swift', import.meta.url), 'utf8');
  assert.match(ocr, /CAPPluginMethod\(name: "pickPhoto", returnType: CAPPluginReturnPromise\)/); assert.match(ocr, /sourceType = \.photoLibrary/);
  const places = fs.readFileSync(new URL('../ios/App/App/MatchrimPlacesPlugin162.swift', import.meta.url), 'utf8');
  assert.match(places, /CAPPluginMethod\(name: "openMap"/); assert.match(places, /url\.host == "map\.winerim\.wine"/); assert.match(places, /SFSafariViewController/);
  assert.equal((src('components/WineMap164.tsx').match(/openMap168\(event/g) ?? []).length, 4);
  assert.match(src('components/wine-import/MultiWineLabelScanner.tsx'), /openGallery168\(fileInputRef\.current\)/);
});
await test('rating words are the same everywhere in the app', () => {
  const mine = src('pages/MyWines.tsx'); assert.match(mine, /<RateOwn202 own=\{opinion202\(wine\)\}/); // 202: the words are those of STATES202, in one place
  for (const file of ['components/NativeSaveChoice142.tsx', 'components/NativeCellarItem98.tsx', 'components/NativeHome98.tsx']) assert.match(src(file), /<(?:RateOwn202|QuickRate202) /, file);
});
await test('second pass: the drawn bottle waits for the photo; largest-text and 44 pt rules are in place', () => {
  const photo = src('components/NativeWinePhoto98.tsx'); assert.match(photo, /loaded !== url\) && <Bottle150/); assert.match(photo, /naturalWidth < 8/);
  const css = src('index.css'); assert.match(css, /html\.matchrim-accessibility-text \[role="alertdialog"\]/); assert.match(css, /button\[role="combobox"\] \{ min-height: 44px; \}/);
  assert.match(src('components/SavedMenus162.tsx'), /\[html\.matchrim-accessibility-text_&\]:flex-wrap/);
  assert.match(src('components/wine-import/WineMenuScanner.tsx'), /items-stretch \[html\.matchrim-accessibility-text_&\]:flex-col/);
  const ocr = fs.readFileSync(new URL('../ios/App/App/MatchrimOCRPlugin106.swift', import.meta.url), 'utf8');
  const pick = ocr.slice(ocr.indexOf('@objc func pickPhoto'), ocr.indexOf('public func imagePickerControllerDidCancel'));
  assert.doesNotMatch(pick, /asyncAfter/, 'the photo library has no «could not be shown» timer: it dropped the chosen photo');
});
await test('169: aiRIM\'s answer shows bold instead of its formatting marks', () => {
  const chat = src('components/NativeAiRimChat99.tsx');
  assert.match(chat, /message\.role === 'user' \? message\.text : rich169\(message\.text\)/);
  // The function is checked on its own text (the component needs the app to load).
  const body = chat.slice(chat.indexOf('export const richParts169'), chat.indexOf('const rich169 ='));
  const richParts169 = new Function(`${body.replace('export const richParts169 = (text: string): Array<{ bold: boolean; text: string }> =>', 'return (text) =>').replace(/const out: Array<\{ bold: boolean; text: string \}> = \[\];/, 'const out = [];')}`)() as (text: string) => Array<{ bold: boolean; text: string }>;
  assert.deepEqual(richParts169('Te recomiendo un **tinto de cuerpo medio**: va bien.\n**Dato:** tu perfil.'),
    [{ bold: false, text: 'Te recomiendo un ' }, { bold: true, text: 'tinto de cuerpo medio' }, { bold: false, text: ': va bien.\n' }, { bold: true, text: 'Dato:' }, { bold: false, text: ' tu perfil.' }]);
  assert.deepEqual(richParts169('## Opciones\n* Uno\n* Dos **suelto'), [{ bold: false, text: 'Opciones\n· Uno\n· Dos suelto' }]);
  assert.deepEqual(richParts169('Sin marcas'), [{ bold: false, text: 'Sin marcas' }]);
});
await test('171: the iPhone app works upright only; the native test gives itself 36 drags; the list\'s timing note is not read aloud', () => {
  const plist = fs.readFileSync(new URL('../ios/App/App/Info.plist', import.meta.url), 'utf8');
  const phone = plist.slice(plist.indexOf('<key>UISupportedInterfaceOrientations</key>'), plist.indexOf('<key>UISupportedInterfaceOrientations~ipad</key>'));
  assert.match(phone, /UIInterfaceOrientationPortrait</); assert.doesNotMatch(phone, /Landscape/);
  const probe = fs.readFileSync(new URL('./MatchrimOffline220.swift', import.meta.url), 'utf8');
  assert.match(probe, /for _ in 0\.\.<36 \{/); assert.match(probe, /"Control hidden behind the fixed footer"/);
  assert.match(src('components/wine-import/WineMenuScanner.tsx'), /className="sr-only" aria-hidden="true" data-testid="menu-scan-metrics"/);
});
console.log(`check-matchrim-ux168: ${n}/${n}`);
