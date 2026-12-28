// 179: what the walk of the 178 on the owner's iPhone found.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { picksFor172, rememberPicks172, firstColour179 } from '../src/utils/airimPicks172';
import { AIRIM_PLAIN_STYLE172 } from '../src/utils/aiRimGrounding';
let n = 0; const ok = (name: string) => { n++; console.log('  ok ' + name); };
const pick = (id: string, type: string, score = 90) => ({ id, name: id, winery: 'B', type, region: 'R', score });
rememberPicks172('u', [pick('t1', 'Tinto', 93), pick('r1', 'Rosado', 93), pick('b1', 'Blanco', 80), pick('b2', 'Blanco', 70), pick('e1', 'Espumoso', 75)]);
// The answer's colour decides when the question names none; the question's colour always wins.
assert.equal(firstColour179('Te recomiendo un blanco seco, fresco y afrutado; un tinto ligero también'), 'blanco');
assert.equal(firstColour179('Un cava brut'), 'espumoso'); assert.equal(firstColour179('Depende del plato'), null);
assert.deepEqual(picksFor172('u', 'Un vino para una paella de marisco', 'Te recomiendo un blanco seco').map(p => p.id), ['b1', 'b2']);
assert.deepEqual(picksFor172('u', 'Un vino para una paella', 'Depende de cómo esté hecha').map(p => p.id), ['t1', 'r1', 'b1']);
assert.deepEqual(picksFor172('u', 'No, es que prefiero tinto', 'Un blanco también valdría').map(p => p.id), ['t1']);
assert.deepEqual(picksFor172('u', '¿Qué pido con merluza?', 'Te recomiendo un blanco').map(p => p.id), [], 'a question that is not about choosing a wine still shows none');
assert.deepEqual(picksFor172('otro', 'un vino', 'blanco'), []); ok('the wines under an answer are of the colour the answer recommends');
const chat = readFileSync('src/components/NativeAiRimChat99.tsx', 'utf8'), page = readFileSync('src/components/AiRimConversation.tsx', 'utf8');
assert.match(chat, /props\.onRestart && !props\.loading && props\.messages\.some\(message => message\.id !== 'welcome'\)/); assert.match(chat, /Empezar otra conversación/);
assert.match(page, /onRestart=\{\(\) => \{ cancelNativeMessage\(\); const before = messages, typed = input, sent204 = nativeRequestContext; setNativeRequestContext\(null\); setMessages\(\[AIRIM_WELCOME\]\); setInput\(''\); setProblem186\(null\);/); ok('a chat with answers can be started again');
const food = readFileSync('src/components/wine-import/FoodPairingScanner.tsx', 'utf8');
assert.match(food, /No hemos visto platos en esta foto\. Si es el menú, prueba con otra foto/); assert.match(food, /data-testid="food-none179" onClick=\{clearScan\}>Elegir otra foto/);
assert.match(food, /isNative && \(result\.dishes\.length === 0 \|\| result\.dishes\.filter/); ok('a photo with no dishes says so and offers another photo');
assert.match(AIRIM_PLAIN_STYLE172, /No califiques tu confianza/); ok('the chat is asked not to grade its confidence');
console.log(`check-matchrim-ux179: ${n} ok`);
