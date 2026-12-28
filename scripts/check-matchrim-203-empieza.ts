// 203, quien empieza: el test hecho sin cuenta no se pierde (al repetirlo, al salir, al crear la cuenta) y el vino elegido espera aunque iOS cierre la app.
import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs'; import { register } from 'node:module';
// Las fotos de las preguntas no hacen falta aquí.
register('data:text/javascript,' + encodeURIComponent("export const load = (url, context, next) => /\\.(jpe?g|png|webp)$/.test(url) ? { format: 'module', source: 'export default 0', shortCircuit: true } : next(url, context);"));
const box = () => { const kept = new Map<string, string>(); return { getItem: (key: string) => kept.get(key) ?? null, setItem: (key: string, value: string) => void kept.set(key, String(value)), removeItem: (key: string) => void kept.delete(key),
  clear: () => kept.clear(), key: (index: number) => [...kept.keys()][index] ?? null, get length() { return kept.size; } }; };
const g = globalThis as Record<string, unknown>, local = box(), session = box();
for (const [name, value] of [['localStorage', local], ['sessionStorage', session]] as const) Object.defineProperty(g, name, { value, configurable: true });
const read = (file: string) => readFileSync(new URL(`../src/${file}`, import.meta.url), 'utf8');
let n = 0; const test = async (name: string, run: () => void | Promise<void>) => { await run(); n += 1; console.log('  ok', name); };
const { keepAnonymousTest196, readAnonymousTest196, testHere203 } = await import('../src/utils/anonymousTest196');
const { reconcileMatchrimLocalOwner } = await import('../src/utils/matchrimLocalOwner');
const result = { potente: 2.5, acidez: 4, dulce: 1, tanico: 1, afrutado: 4 }, done = () => { local.setItem('matchrim_quiz_result', JSON.stringify(result)); local.setItem('matchrim_quiz_answers', '{"1":"like"}'); };

await test('hay un test en este iPhone: solo si está entero y no es de una cuenta', () => {
  local.clear(); assert.equal(testHere203(), false); reconcileMatchrimLocalOwner(null); assert.equal(testHere203(), false); done(); assert.equal(testHere203(), true);
  for (const bad of ['{', 'null', '[]', '{"potente":3}', JSON.stringify({ ...result, dulce: '1' })]) { local.setItem('matchrim_quiz_result', bad); assert.equal(testHere203(), false, bad); }
  done(); local.setItem('matchrim.local_profile_owner.v1', 'cuenta-1'); assert.equal(testHere203(), false);
});
await test('al entrar en la cuenta se aparta para preguntar, y ya no cuenta como el de nadie', () => {
  local.clear(); reconcileMatchrimLocalOwner(null); done(); reconcileMatchrimLocalOwner('cuenta-1'); assert.equal(testHere203(), false); assert.deepEqual(readAnonymousTest196()?.result, result);
  keepAnonymousTest196(); assert.deepEqual(readAnonymousTest196()?.result, result, 'mirar otra vez no lo quita');
});
await test('«¿Es tuyo?» sale en Inicio (arriba), en Perfil y en la portada del test', () => {
  const home = read('components/NativeHome98.tsx'), asks = home.indexOf('<AnonymousTest196 '); assert.ok(asks > 0 && asks < home.indexOf('native-home-hero137') && asks < home.indexOf('{!hasProfile && steps203}'));
  assert.match(home, /ownerId && readAnonymousTest196\(\)\)\)\} \/>/, 'la guía no se abre sola para mandar a hacer el test');
  for (const file of ['pages/Profile.tsx', 'pages/Matchrim.tsx']) assert.match(read(file), /<AnonymousTest196 onDone=\{\(\) => setNativeHistoryRetry\(value => value \+ 1\)\} \/>/, file);
});
await test('repetir el test en el iPhone no borra el que hay: lo cambia el nuevo al terminar', () => {
  const page = read('pages/Matchrim.tsx'), restart = page.slice(page.indexOf('const handleRestartQuiz'), page.indexOf('setCurrentStep(\'intro\');')); assert.match(restart, /if \(!user && !isNative\) \{\s+localStorage\.removeItem\('matchrim_quiz_result'\)/);
  assert.match(page, /keep\(\); dropQuiz198\(null\);/);
});
const wine = (name: string) => ({ name, producer: 'Bodega', vintage: null, type: 'Tinto' }) as never, KEY = 'matchrim.pending_save203';
await test('iPhone: el vino elegido sin cuenta sigue ahí aunque iOS cierre la app, y se guarda una vez', async () => {
  local.clear(); session.clear(); g.Capacitor = { isNativePlatform: () => true };
  const first = await import('../src/utils/pendingSave160?abierta'); first.stashPendingSave160(wine('Elegido'), 'wishlist', null); assert.ok(local.getItem(KEY));
  session.clear(); const again = await import('../src/utils/pendingSave160?otra-vez') as typeof first; assert.equal(again.peekPendingSave160()?.wine.name, 'Elegido');
  const saved: string[] = []; await again.settlePendingSave160('cuenta-1', async (_user, item) => { saved.push(item.wine.name); return true; });
  assert.deepEqual(saved, ['Elegido']); assert.equal(local.getItem(KEY), null); assert.equal(again.peekPendingSave160(), null);
  assert.equal(await again.settlePendingSave160('cuenta-1', async () => { throw Error('otra vez no'); }), null);
});
await test('iPhone: pasada media hora ya no se guarda en la cuenta de quien entre', async () => {
  local.clear(); session.clear(); local.setItem(KEY, JSON.stringify([{ wine: wine('Viejo'), place: 'wishlist', rating: null, at: Date.now() - 31 * 60_000 }]));
  const late = await import('../src/utils/pendingSave160?tarde') as typeof import('../src/utils/pendingSave160'); assert.equal(late.peekPendingSave160(), null);
});
await test('web: nada nuevo en el teléfono', async () => {
  local.clear(); session.clear(); g.Capacitor = { isNativePlatform: () => false };
  const web = await import('../src/utils/pendingSave160?web') as typeof import('../src/utils/pendingSave160'); web.stashPendingSave160(wine('Web'), 'wishlist', null); assert.equal(local.getItem(KEY), null); assert.ok(session.getItem('matchrim.pending_save160'));
});
await test('Inicio dice que hay un test a medias y por dónde va, una semana, y de cada cuenta el suyo', async () => {
  local.clear(); const { halfTest203 } = await import('../src/utils/halfTest203'), { keepQuiz198 } = await import('../src/utils/privateDraft198'), { questions } = await import('../src/data/quizData');
  const answers = (count: number) => Object.fromEntries(questions.slice(0, count).map(question => [question.id, 'si'])); assert.equal(halfTest203(null), null);
  keepQuiz198(null, { index: 9, answers: answers(9) }); assert.deepEqual(halfTest203(null), { question: 10, total: 20, whole: false }); assert.equal(halfTest203('cuenta-1'), null);
  keepQuiz198(null, { index: 19, answers: answers(20) }); assert.equal(halfTest203(null)?.whole, true); keepQuiz198(null, { index: 9, answers: answers(9) }, Date.now() - 8 * 86_400_000); assert.equal(halfTest203(null), null);
});
await test('Inicio se rellena solo al volver la red, también sin cuenta', () => assert.match(read('pages/Index.tsx'), /failed198\.current = Boolean\(kept192 \|\| nativeHomeReadError \|\| recommendationsUnavailable\)/));
console.log(`check-matchrim-203-empieza: ${n}/9`);
