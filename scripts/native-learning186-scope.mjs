import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';

const hash = value => createHash('sha256').update(value).digest('hex');
const once = (source, after, before) => {
  assert.equal(source.split(after).length, 2, 'One exact native186 source inverse');
  return source.replace(after, before);
};
export function restoreNativeLearning186(file, source) {
  if (file !== 'supabase/functions/_shared/matchrim-profile95.ts') return source;
  const before = 'd1d3ec837920db9ccdd72993e5020bb2dba1ca07c7ca61f4ad8271092c3acfe0';
  if (hash(source) === before) return source;
  // 202: the person's own number and «Me gustó» go with each rating to that fit; undo exactly that first.
  if (hash(source) === '33fe8760dfed69c26f387cc77ab38accd77706b6344ccb370812d27636cf45fd') {
    source = once(source, "import { fitMatchrimProfileToRatings, ownEvidence202 } from", "import { fitMatchrimProfileToRatings } from");
    source = once(source, "timestamp: number | null; binding: string;\n  own: ReturnType<typeof ownEvidence202> };", "timestamp: number | null; binding: string };");
    source = once(source, "timestamp: ratingTimestamp(wine), binding, own: ownEvidence202(details, wine.rating) };", "timestamp: ratingTimestamp(wine), binding };");
    source = once(source, "Math.pow(0.5, age / 120), ...row.own };", "Math.pow(0.5, age / 120) };");
  }
  // 185: native requests fit like the app (matchrim-fit-v4.ts); undo exactly that before the 186 inverse.
  if (hash(source) === '8f01ca5b786a62ca53e08bc859ded3abd2efaf99b45f7e2e66bcdf4cb5636f2e') {
    source = once(source, "import { fitMatchrimProfileToRatings } from './matchrim-fit-v4.ts';\n\n", '');
    source = once(source, "  if (strengthAware) {\n    // 185: native requests learn with the same fit as the app (native-v4), so aiRIM and the carta read the\n    // profile Home and the sheets show. Weight is recency only; the rating sets the target distance.\n    const fitted = fitMatchrimProfileToRatings(axes.map(key => profile[key]), valid.map(row => {\n      const age = row.timestamp !== null && newest !== null ? Math.max(0, (newest - row.timestamp) / 86_400_000) : 0;\n      return { values: axes.map(key => row.attributes[key]), rating: row.rating,\n        weight: row.timestamp === null ? 1 : 0.2 + 0.8 * Math.pow(0.5, age / 120) };\n    }));\n    axes.forEach((key, index) => { profile[key] = clamp(Math.round(fitted[index] * 10) / 10); });\n    // 136: dislikes alone say what to avoid, not where the taste is.\n    return { profile, samples, confidence: valid.every(row => row.rating === 'not_for_me') ? Math.min(confidence, 40) : confidence };\n  }\n  const blend = Math.min(0.9, 0.25 + samples * 0.05);\n  const evidenceDenominator = totalWeight;\n",
      "  const blend = Math.min(0.9, 0.25 + samples * 0.05);\n  const evidenceDenominator = strengthAware ? samples : totalWeight;\n");
  }
  assert.equal(hash(source), '9339dc69de5fb72a38a7c1af46fa5dad4ff96f0eefce87724d608283a55f27e6');
  source = once(source, 'const readTraining = (value: unknown, native = false): Training95 | null => {',
    'const readTraining = (value: unknown): Training95 | null => {');
  source = once(source, "  if (native && evidence.canonical_id.startsWith('winerim-public-store:')) return null;\n", '');
  source = once(source, '    const row = readTraining(value, strengthAware);', '    const row = readTraining(value);');
  assert.equal(hash(source), before, 'Every pre186 server byte restored for old source oracles');
  return source;
}
export function restoreFeedbackScope186(source) {
  const before = 'f573d3589b891e1511136494bba182f1590dfb6313e9680f03cb6d3e34c805d9';
  if ([before, '3bc133a4db6b944b49124423edca11fb4893cfb499f35f0a5eeb7c7752a4757a'].includes(hash(source))) return source;
  source = once(source, "import { restoreNativeLearning186 } from './native-learning186-scope.mjs';\n", '');
  source = once(source, '  source = restoreNativeLearning186(file, source);\n', '');
  assert.equal(hash(source), before, 'Every previous feedback scope assertion remains exact');
  return source;
}
