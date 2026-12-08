// 175: the 174 walked on the owner's iPhone. Run: npx tsx scripts/check-matchrim-ux175.ts
import assert from 'node:assert/strict';
import fs from 'node:fs';
const src = (file: string) => fs.readFileSync(new URL(`../src/${file}`, import.meta.url), 'utf8');
let n = 0; const test = (label: string, fn: () => void) => { fn(); n += 1; console.log(`  ok ${label}`); };

test('on iOS the page of a style is the plain one, not the web advert', () => {
  const page = src('pages/WineStyleDetail.tsx');
  assert.match(page, /if \(Capacitor\.isNativePlatform\(\)\) \{[\s\S]{0,400}<NativeStyleDetail175/);
  const native = src('components/NativeStyleDetail175.tsx');
  for (const words of ['Cómo suele ser', 'Qué pedir para probarlo', 'Con qué comida suele ir bien', 'Volver a Estilos']) assert.ok(native.includes(words), words);
  for (const advert of ['Seducción', 'Experiencia Sensorial', 'heroPhrase', 'priceRange']) assert.ok(!native.includes(advert), advert);
});
test('the iOS page does not download the style rows it does not show', () => {
  assert.match(src('pages/WineStyleDetail.tsx'), /style\?\.name && !Capacitor\.isNativePlatform\(\)/);
});
test('the traits use the app\'s words and leave out what the style does not fix', () => {
  const util = src('utils/styleFacts175.ts');
  for (const label of ["label: 'Cuerpo'", "label: 'Frescura'", "label: 'Dulzor'", "label: 'Taninos'", "label: 'Fruta'"]) assert.ok(util.includes(label), label);
  assert.match(util, /if \(hi - lo >= 4\) return \[\];/);
  for (const old of ['Potencia', 'Acidez', 'Dulzura']) assert.ok(!util.includes(old), old);
});
test('made-up placeholder examples are never shown', () => {
  assert.match(src('pages/WineStyleDetail.tsx'), /startsWith\('Vino Representativo'\)/);
});
test('Perfil still reads the style descriptions from the shared place', () => {
  assert.match(src('pages/Profile.tsx'), /import \{ STYLE_DESCRIPTIONS \} from '@\/utils\/styleFacts175'/);
});
console.log(`check-matchrim-ux175: ${n}/5`);

// 176: the dish/menu result on iOS in plain words (seen on the owner's iPhone with build 175).
{
  const page = src('components/wine-import/FoodPairingScanner.tsx');
  assert.match(page, /isNative \? \(mode === 'dish' && result\.dishes\.length === 1 \? 'Esto es lo que vemos en tu foto\.'/);
  assert.match(page, /Ideas de vino para acompañar, sin nota para ti/);
  assert.match(page, /isNative \? 'Por qué puede ir bien' : 'Hipótesis de maridaje del modelo'/);
  assert.match(page, /\{!isNative && result\.coverage\?\.estimated_visible_dishes != null/);
  console.log('  ok the dish result speaks plainly on iOS');
}

// 176: a dish read wrong can be corrected in words on iOS (owner: «ese acompañamiento rojo son pimientos»).
{
  const page = src('components/wine-import/FoodPairingScanner.tsx');
  assert.match(page, /'Corregido por ti\. Cambiar' : '¿No es esto\? Corregir'/);
  assert.match(page, /function=wine-for-dish&dish=\$\{encodeURIComponent\(fixed176\)\}/);
  assert.match(page, /corrected176\[index\] \? \{ \.\.\.dish, nombre: corrected176\[index\]/);
  assert.match(page, /useEffect\(\(\) => \{ setCorrected176\(\{\}\); setEditing176\(null\); setRemoved178\(new Set\(\)\); setRedone179\(\{\}\); redoRun179\.current \+= 1; \}, \[result\]\)/);
  console.log('  ok a dish can be corrected and the correction travels on');
}

// 176: a screen opened from a page that was still moving starts at its top.
{
  const app = src('App.tsx');
  assert.match(app, /root\.style\.overflow = 'hidden';\s+window\.scrollTo\(\{ top: 0, behavior: 'instant' \}\);/);
  assert.match(app, /if \(!touched && window\.scrollY > 0\) window\.scrollTo\(\{ top: 0, behavior: 'instant' \}\)/);
  assert.match(app, /window\.setTimeout\(stop, 500\)/);
  console.log('  ok a new screen holds its top for half a second unless the person moves it');
}

// 177: a corrected dish is asked at once, the answer comes into view and speaks plainly (seen on the owner's iPhone
// with 176: «Analizar» was below the fold and the answer said «Hipótesis de maridaje» and «Idea fuera de carta»).
{
  const fn = src('components/MatchrimFunction.tsx');
  assert.match(fn, /autoReady177 = Boolean\(isNative && autoSubmit && nativeCanSend && !isLoading && initialInput1\?\.trim\(\) && input1 === initialInput1\)/);
  assert.match(fn, /if \(autoReady177 && !autoSent177\.current\) \{ autoSent177\.current = true; void handleSubmit\(\); \}/);
  assert.match(fn, /if \(isNative && advice\) adviceRef177\.current\?\.scrollIntoView\(\{ block: 'start' \}\)/);
  assert.match(fn, /'Ideas de vino para tu plato, sin nota para ti'/);
  assert.doesNotMatch(fn, /Hipótesis de maridaje, sin puntuación personal|Vino: \{restaurantSourceLabel/);
  assert.match(src('pages/LiquidIntelligence.tsx'), /autoSubmit=\{isNative && searchParams\.get\('auto'\) === '1'\}/);
  assert.match(src('components/wine-import/FoodPairingScanner.tsx'), /dish=\$\{encodeURIComponent\(fixed176\)\}&auto=1/);
  console.log('  ok a corrected dish is asked at once and answered in plain words');
}
