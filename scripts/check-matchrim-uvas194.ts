import assert from 'node:assert/strict'; import fs from 'node:fs';
import { answerWords193 } from '../src/utils/answerWords193'; import { wineWords191 } from '../src/utils/wineWords191'; import { grapeOrder194 } from '../src/components/NativeStoreSearch139';
const words = answerWords193('Un godello joven, sin barrica', null); assert.deepEqual(words.map(item => [item.word, item.grape ?? null]), [['Godello', 'Godello'], ['Barrica', null]]);
assert.ok(wineWords191(['tanino y barrica'], null).every(item => !item.grape));
const rows = [{ id: 1, country: 'MX' }, { id: 2, country: 'ES' }, { id: 3, country: 'MX' }, { id: 4, country: 'ES' }] as never[]; const ids = (list: readonly unknown[]) => list.map(row => (row as { id: number }).id);
assert.deepEqual(ids(grapeOrder194(rows, 'tempranillo', 'ES')), [2, 4, 1, 3]); assert.deepEqual(ids(grapeOrder194(rows, 'muga tempranillo', 'ES')), [1, 2, 3, 4]); assert.deepEqual(ids(grapeOrder194(rows, 'tempranillo', null)), [1, 2, 3, 4]);
assert.ok(fs.readFileSync(new URL('../src/components/AiRimConversation.tsx', import.meta.url), 'utf8').includes('openSearch191: grape.toLowerCase()') && fs.readFileSync(new URL('../src/components/NativeHome98.tsx', import.meta.url), 'utf8').includes('openSearch191'));
const key194 = 'matchrim.airim_draft136:${ownerId ?? \'anonymous\'}'; for (const file of ['../src/utils/airimDraft194.ts', '../src/components/AiRimConversation.tsx']) assert.ok(fs.readFileSync(new URL(file, import.meta.url), 'utf8').includes(key194), file);
console.log('ok 194: uvas');
