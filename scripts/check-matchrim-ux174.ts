// 174: general QA of build 173 in the simulator (every route, every screen's words). Run: npx tsx scripts/check-matchrim-ux174.ts
import assert from 'node:assert/strict';
import fs from 'node:fs';
const src = (file: string) => fs.readFileSync(new URL(`../src/${file}`, import.meta.url), 'utf8');
let n = 0; const test = (label: string, fn: () => void) => { fn(); n += 1; console.log(`  ok ${label}`); };

test('the restaurant screen can be read on iOS (dark words on the light background)', () => {
  assert.match(src('pages/UseMatchrim.tsx'), /Capacitor\.isNativePlatform\(\) \? 'text-stone-950' : 'text-white'/);
});
test('«Reintentar recomendaciones» tries again instead of opening another screen', () => {
  assert.match(src('components/NativeHome98.tsx'), /onClick=\{\(\) => onRetry \? onRetry\(\) : navigate\('\/usar-matchrim'\)\}>Reintentar recomendaciones/);
});
test('the manual wine form uses the app\'s own words for the three places', () => {
  const page = src('pages/MyWines.tsx');
  for (const words of ["isNative ? 'Lo tengo en casa' : 'Mi Bodega'", "isNative ? 'Quiero probarlo' : 'Quiero Probar'", "isNative ? 'Ya lo he probado' : 'Ya Probado'", 'isNative ? "Añadir un vino a mano"']) assert.ok(page.includes(words), words);
});
test('the food menu says what its first box is for', () => {
  const scanner = src('components/wine-import/FoodPairingScanner.tsx');
  assert.match(scanner, /¿Ya has elegido el vino\?/); assert.match(scanner, /restaurant-menu-wine-help174/); assert.doesNotMatch(scanner, />Vino para este menú</);
});
test('«Encontrar vino» keeps its button on screen: the optional boxes fold away on iOS, and prices have their space', () => {
  const advisor = src('components/wine-import/WineShopLinkAdvisor.tsx');
  assert.match(advisor, /data-testid="shop-optional174"/); assert.match(advisor, /<NativeFold174 native=\{native\}>/); assert.doesNotMatch(advisor, /\d€/);
});
test('on iOS the styles page is a short list of buttons under one plain heading', () => {
  assert.match(src('pages/WineStyles.tsx'), /data-testid="native-styles174"/); assert.match(src('pages/WineStyles.tsx'), /<WineStylesGrid showIntro=\{false\} compact \/>/);
  assert.match(src('components/wine-styles/WineStylesGrid.tsx'), /data-testid="styles-compact174"/);
});
test('sign-in words in sentence case, and the 404 link is tall enough to tap', () => {
  assert.match(src('i18n/index.tsx'), /'auth\.signIn': 'Iniciar sesión'/); assert.match(src('i18n/index.tsx'), /'auth\.email': 'Correo electrónico'/);
  assert.match(src('pages/NotFound.tsx'), /inline-flex min-h-11 items-center/);
});
test('the guided questions ask in plain words', () => {
  const page = src('components/MatchrimFunction.tsx');
  assert.match(page, />Copa o botella/); assert.match(page, /pega aquí el texto/); assert.doesNotMatch(page, /El texto aportado no confirma stock/);
});
console.log(`${n}/${n} checks passed`);
