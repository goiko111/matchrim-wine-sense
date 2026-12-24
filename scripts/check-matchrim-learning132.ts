// 132: native learner v4 fits the profile to the ratings. Offline, deterministic, synthetic wines only.
// Run: npx tsx scripts/check-matchrim-learning132.ts
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { calculateLearnedMatchrimProfile } from '../src/utils/matchrimLearning';
import { calculateLocalMatchrimAffinity } from '../src/utils/wineAffinityExplanation';
import { fitMatchrimProfileToRatings, type MatchrimFitEvidence } from '../supabase/functions/_shared/matchrim-fit-v4';

type Profile = { potente: number; acidez: number; dulce: number; tanico: number; afrutado: number };
const keys = ['potente', 'acidez', 'dulce', 'tanico', 'afrutado'] as const;
const toProfile = (values: number[]) => Object.fromEntries(keys.map((key, index) => [key, values[index]])) as Profile;
const wine = (id: string, t: number[], rating: 'love' | 'ok' | 'not_for_me', day = 0) => ({
  id, rating, use_for_profile_training: true,
  sensory_attributes: { scale: 'winerim-0-5' as const, potencia: t[0], acidez: t[1], dulzura: t[2], taninos: t[3], afrutado: t[4] },
  created_at: new Date(Date.UTC(2026, 0, 1) + day * 86_400_000).toISOString(),
});
const v4 = (base: Profile, rows: ReturnType<typeof wine>[]) => calculateLearnedMatchrimProfile(base, rows, { evidenceStrength: 'native-v4' });
const affinity = (profile: Profile, t: number[]) => calculateLocalMatchrimAffinity(profile,
  { scale: 'winerim-0-5', power: t[0], acidity: t[1], sweetness: t[2], tannin: t[3], fruity: t[4] }, 'scan-local-rms-0to5-v3')!;
const distance = (a: Profile, b: number[]) => Math.sqrt(keys.reduce((sum, key, index) => sum + (a[key] - b[index]) ** 2, 0) / 5);

let groups = 0;
const test = (name: string, fn: () => void) => { fn(); groups += 1; console.log(`  ok ${name}`); };
const quiz = toProfile([3, 3, 1, 2, 4]);
const bigRed = [5, 3, 1, 5, 3], crispWhite = [3, 5, 1, 0, 3];

test('No ratings leave the quiz untouched', () => {
  const learned = v4(quiz, []);
  assert.deepEqual(learned.profile, quiz);
  assert.equal(learned.samples, 0);
});
test('A love pulls the profile towards that wine; affinity for it rises', () => {
  const learned = v4(quiz, [wine('red', bigRed, 'love')]);
  assert.ok(distance(learned.profile, bigRed) < distance(quiz, bigRed));
  assert.ok(affinity(learned.profile, bigRed) > affinity(quiz, bigRed));
});
test('"Not for me" on a wine already far away teaches nothing; on a close one it pushes away', () => {
  const far = v4(quiz, [wine('sweet', [5, 1, 5, 5, 1], 'not_for_me')]);
  assert.deepEqual(far.profile, quiz);
  const close = [3, 3, 1, 3, 4];
  const near = v4(quiz, [wine('near', close, 'not_for_me')]);
  assert.ok(distance(near.profile, close) > distance(quiz, close) + 0.2, JSON.stringify(near.profile));
  assert.ok(affinity(near.profile, close) < affinity(quiz, close));
});
test('Consistent ratings converge on the hidden taste and keep improving with more ratings', () => {
  const hidden = [4.5, 3.5, 1, 4, 3.5];
  let seed = 132;
  const random = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  const rows: ReturnType<typeof wine>[] = [];
  for (let index = 0; rows.length < 40; index += 1) {
    const t = Array.from({ length: 5 }, () => Math.round(random() * 5));
    const score = affinity(toProfile(hidden), t);
    rows.push(wine(`w${index}`, t, score >= 78 ? 'love' : score >= 64 ? 'ok' : 'not_for_me', index));
  }
  const at = (count: number) => distance(v4(quiz, rows.slice(0, count)).profile, hidden);
  assert.ok(at(5) < distance(quiz, hidden), `5 ratings ${at(5)}`);
  assert.ok(at(20) < at(5), `20 ratings ${at(20)} vs 5 ${at(5)}`);
  assert.ok(at(40) <= at(20) + 0.02, `40 ratings ${at(40)} vs 20 ${at(20)}`);
  assert.ok(at(40) < 0.6, `40 ratings ${at(40)}`);
  const v3 = calculateLearnedMatchrimProfile(quiz, rows, { evidenceStrength: 'native-v3' });
  assert.ok(at(40) < distance(v3.profile, hidden), 'v4 beats v3 with 40 ratings');
});
test('Result is independent of row order and stays within 0-5', () => {
  const rows = [wine('a', bigRed, 'love', 1), wine('b', crispWhite, 'not_for_me', 2), wine('c', [0, 5, 5, 0, 5], 'ok', 3)];
  assert.deepEqual(v4(quiz, rows).profile, v4(quiz, [...rows].reverse()).profile);
  const extreme = v4(toProfile([0, 0, 0, 0, 0]), Array.from({ length: 30 }, (_, i) => wine(`x${i}`, [5, 5, 5, 5, 5], 'love', i)));
  assert.ok(keys.every(key => extreme.profile[key] >= 0 && extreme.profile[key] <= 5));
});
test('Newer ratings weigh more after a change of taste', () => {
  const old = Array.from({ length: 10 }, (_, i) => wine(`o${i}`, crispWhite, 'love', i));
  const recent = Array.from({ length: 10 }, (_, i) => wine(`r${i}`, bigRed, 'love', 400 + i));
  const learned = v4(quiz, [...old, ...recent]);
  assert.ok(distance(learned.profile, bigRed) < distance(learned.profile, crispWhite));
});
// 200: with some thirty wines or more in favour the step was too long: the profile jumped from one side of the taste to the other
// (up to 3,5 of 5 by adding one wine), and with 200 it was further from them than the quiz.
test('With many ratings the profile settles on the taste: one more wine hardly moves it', () => {
  let seed = 200;
  const random = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  const taste = [4.6, 3.2, 1, 4.4, 3.4];
  for (const dislikes of [0, 0.15]) {
    const rows = Array.from({ length: 200 }, (_, index) => random() < dislikes ? wine(`d${index}`, [0.5 + random(), 4, 4, 0.5, 3], 'not_for_me')
      : wine(`l${index}`, taste.map(value => Math.max(0, Math.min(5, value + (random() - 0.5) * 1.6))), 'love'));
    let last = v4(quiz, rows.slice(0, 20)).profile, jump = 0, far = 0;
    for (let count = 21; count <= rows.length; count += 1) {
      const next = v4(quiz, rows.slice(0, count)).profile;
      jump = Math.max(jump, ...keys.map(key => Math.abs(next[key] - last[key]))); far = Math.max(far, distance(next, taste)); last = next;
    }
    assert.ok(jump < 0.25, `one more wine moves it ${jump}`);
    assert.ok(far < 0.45 && distance(last, taste) < distance(quiz, taste) / 3, `${far} away; at the end ${distance(last, taste)}`);
  }
});
// 200: with almost everything «No me gustó» the fit stopped halfway: every dislike was counted whole to say how long the step may be,
// when together they pull at most what the likes let them. At the end of the fit no small change of the taste is any better.
test('With almost only dislikes the fit still arrives', () => {
  const clamp = (value: number) => Math.max(0, Math.min(5, value)), rms = (a: number[], b: number[]) => Math.sqrt(a.reduce((sum, value, index) => sum + (value - b[index]) ** 2, 0) / 5);
  for (const [seed, loved, fine] of [[64, 2, 8], [71, 2, 8], [101, 2, 8], [71, 5, 15], [112, 5, 15]]) {
    let state = seed; const random = () => { state = (state * 1103515245 + 12345) % 2147483648; return state / 2147483648; };
    const near = (mean: number, wide: number) => clamp(Math.round((mean + (random() + random() + random() - 1.5) * 2 * wide) * 2) / 2);
    for (let skip = 0; skip < 5; skip += 1) random();
    const base = [3, 3.2, 1.6, 2.4, 3.4].map(value => clamp(value + (random() - 0.5) * 3)), taste = base.map(value => clamp(value + (random() - 0.5) * 3.5));
    const list = Array.from({ length: 100 }, () => (random() < 0.6 ? [[3.9, 0.7], [3, 0.5], [0.8, 0.3], [3.7, 0.7], [3.3, 0.7]] : [[2.3, 0.6], [3.9, 0.5], [1.1, 0.8], [0.4, 0.4], [3.7, 0.7]]).map(([mean, wide]) => near(mean, wide)))
      .sort((one, other) => rms(taste, one) - rms(taste, other)).map((values, index): MatchrimFitEvidence => ({ values, rating: index < loved ? 'love' : index < loved + fine ? 'ok' : 'not_for_me', weight: 0.7 + 0.3 * random() }));
    const dislikes = list.length - loved - fine, scale = Math.min(1, (3 + 2 * (loved + fine)) / dislikes), found = fitMatchrimProfileToRatings(base, list);
    const energy = (point: number[]) => 0.7 * rms(point, base) ** 2 + list.reduce((sum, { values, rating, weight }) => { const far = rms(point, values);
      const left = rating === 'love' ? far - 0.3 : rating === 'ok' ? Math.min(0, far - 0.8) + Math.max(0, far - 1.9) : Math.min(0, far - 2.1); return sum + (rating === 'not_for_me' ? scale : 1) * weight * left ** 2; }, 0);
    let at = [...found], best = energy(at);
    for (let step = 0.5; step > 0.01; step /= 2) for (let again = true; again;) { again = false;
      for (let axis = 0; axis < 5; axis += 1) for (const move of [step, -step]) { const next = at.map((value, index) => index === axis ? clamp(value + move) : value), other = energy(next); if (other < best - 1e-6) { at = next; best = other; again = true; } } }
    const gap = Math.max(...at.map((value, axis) => Math.abs(value - found[axis])));
    assert.ok(gap < 0.2, `person ${seed}: it stopped ${gap.toFixed(2)} away`);
  }
});
test('Native platform uses v4; web stays legacy-v1; v1-v3 untouched', () => {
  const platform = fs.readFileSync('src/utils/matchrimLearningPlatform.ts', 'utf8');
  assert.match(platform, /isNativePlatform\(\) \? 'native-v4' : 'legacy-v1'/);
  const rows = [wine('white', crispWhite, 'not_for_me'), wine('red', [4, 3, 1, 4, 3], 'love')];
  for (const model of ['legacy-v1', 'native-v2', 'native-v3'] as const)
    assert.notDeepEqual(calculateLearnedMatchrimProfile(quiz, rows, { evidenceStrength: model }).profile, v4(quiz, rows).profile, model);
});
assert.equal(groups, 9);
console.log(`Matchrim learner v4 132: ${groups}/9 PASS`);
