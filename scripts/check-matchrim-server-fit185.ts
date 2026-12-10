// 185: aiRIM and the carta (server) must learn the same profile the native app shows on Home and the sheets.
// Before 185 the server used the averaged native-v2 learner while the app fitted (native-v4): for one person
// who loved an albariño and rejected two Riojas, the app read tannin 0.5 and aiRIM read 2.5.
import assert from 'node:assert/strict';
import { calculateLearnedMatchrimProfile } from '../src/utils/matchrimLearning.ts';
import { cellarTrainingRows, makeCellarCatalogEvidence } from '../src/utils/bodegaAffinity.ts';
import { calculateLearnedMatchrimProfile95, NATIVE_MATCHRIM_LEARNING_MODEL, readMatchrimLearningOptions96 } from '../supabase/functions/_shared/matchrim-profile95.ts';

const axes = ['potente', 'acidez', 'dulce', 'tanico', 'afrutado'] as const;
type Rating = 'love' | 'ok' | 'not_for_me';
let seed = 185;
const random = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const wine = (id: string, values: number[], rating: Rating, day: number) => {
  const at = new Date(Date.UTC(2026, 6, 1) + day * 86_400_000).toISOString();
  const attributes = { scale: 'winerim-0-5' as const, potencia: values[0], acidez: values[1], dulzura: values[2], taninos: values[3], afrutado: values[4] };
  const row: Record<string, unknown> = { id, name: `Synthetic fit185 ${id}`, producer: 'Synthetic QA', vintage: 2020, region: null, country: null,
    sensory_attributes: attributes, rating, use_for_profile_training: true, created_at: at, updated_at: at };
  row.place_details = { bodega_sensory_evidence: makeCellarCatalogEvidence(row as never, `synthetic-fit185-${id}`, attributes), matchrim_rating_at: at };
  return row;
};
const app = (base: Record<string, number>, rows: Record<string, unknown>[]) =>
  calculateLearnedMatchrimProfile(base as never, cellarTrainingRows(rows as never, true), { evidenceStrength: 'native-v4' });
const server = (base: Record<string, number>, rows: Record<string, unknown>[]) =>
  calculateLearnedMatchrimProfile95(base, rows, readMatchrimLearningOptions96(NATIVE_MATCHRIM_LEARNING_MODEL));
const step = (n: number) => Math.round(n * 4) / 4;

// The person from the 184 review: quiz 3,3,1,3,3; loves one albariño, rejects two Riojas.
const memoryBase = { potente: 3, acidez: 3, dulce: 1, tanico: 3, afrutado: 3 };
const memoryRows = [wine('rioja-a', [4, 3, 1, 4, 3], 'not_for_me', 1), wine('rioja-b', [4, 3, 1, 3, 4], 'not_for_me', 2), wine('albarino', [3, 4, 1, 0, 4], 'love', 3)];
const memoryServer = server(memoryBase, memoryRows);
assert.deepEqual(memoryServer.profile, app(memoryBase, memoryRows).profile, 'The server reads the same profile as the app');
assert.ok(memoryServer.profile!.tanico < 1.5, `Rejecting two Riojas and loving an albariño must lower tannin for aiRIM too (got ${memoryServer.profile!.tanico})`);

let cases = 0, disagreements = 0, maxGap = 0;
for (let index = 0; index < 200; index += 1) {
  const base = Object.fromEntries(axes.map(key => [key, Math.floor(random() * 6)]));
  const rows = Array.from({ length: Math.floor(random() * 45) }, (_, n) =>
    wine(`c${index}-${n}`, axes.map(() => step(random() * 5)), (['love', 'ok', 'not_for_me'] as const)[Math.floor(random() * 3)], Math.floor(random() * 300)));
  const a = app(base, rows), s = server(base, rows);
  assert.equal(s.samples, a.samples, `case ${index}: the same ratings count on both sides`);
  const gap = Math.max(...axes.map(key => Math.abs(a.profile[key] - s.profile![key])));
  maxGap = Math.max(maxGap, gap); cases += 1; if (gap > 0) disagreements += 1;
}
assert.equal(disagreements, 0, `app and server disagree in ${disagreements} of ${cases} profiles (largest gap ${maxGap})`);

// Legacy (web) requests keep the averaged learner untouched.
const legacy = calculateLearnedMatchrimProfile95(memoryBase, memoryRows, readMatchrimLearningOptions96(undefined));
assert.notDeepEqual(legacy.profile, memoryServer.profile, 'Requests without the native tag keep the old learner');

console.log(JSON.stringify({ result: 'PASS', cases, disagreements, memoryProfile: memoryServer.profile }));
