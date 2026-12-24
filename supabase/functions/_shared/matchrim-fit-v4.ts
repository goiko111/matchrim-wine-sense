// native-v4: instead of averaging shifts, fit the profile so each rating sits at the distance it
// implies on the shown scale (love close, "ok" in the middle band, "not for me" far), pulled gently
// towards the quiz. Over 6283 real Winerim wines this keeps improving with more ratings, where the
// averaged learners plateau (v1) or drift back (v2/v3). Thresholds are RMS distances on 0-5.
// 185: shared by the app and the server, so aiRIM and the carta use the same learned profile as Home and the sheets.
export type MatchrimFitRating = 'love' | 'ok' | 'not_for_me' | null;
export type MatchrimFitEvidence = { values: number[]; rating: MatchrimFitRating; weight: number };

const FIT_PRIOR = 0.7;
const FIT_LOVE = 0.3;
const FIT_OK_BAND = [0.8, 1.9] as const;
const FIT_NOT_FOR_ME = 2.1;
const FIT_CENTER = [3.5, 3.5, 1, 2, 3.5];
const FIT_NEGATIVE_ONLY = 3;
const FIT_NEGATIVE_PER_POSITIVE = 2;
const clamp = (value: number, min = 0, max = 5) => Math.max(min, Math.min(max, value));

// base and the result are [potente, acidez, dulce, tanico, afrutado] on 0-5.
export const fitMatchrimProfileToRatings = (base: readonly number[], evidence: readonly MatchrimFitEvidence[]): number[] => {
  let point = [...base];
  // 136: dislikes say what to avoid, not where the taste is; alone they pushed the profile ever further
  // from the quiz (simulated error 0.71 -> 1.00 after 40). Their total pull is worth FIT_NEGATIVE_ONLY votes
  // plus FIT_NEGATIVE_PER_POSITIVE per like/"ok", so one like no longer restores forty dislikes at once.
  const dislikes = evidence.filter(({ rating }) => rating === 'not_for_me').length;
  const negativeScale = dislikes ? Math.min(1, (FIT_NEGATIVE_ONLY + FIT_NEGATIVE_PER_POSITIVE * (evidence.length - dislikes)) / dislikes) : 1;
  // 200: with some thirty wines or more in favour the step was longer than the fit allows: each turn jumped over the taste to the other
  // side, and it stopped wherever the last turn found it. It is never longer now than one over the steepest the sum can be (2/5 per vote,
  // each dislike with what it really pulls), and there are turns enough to arrive.
  const votes = FIT_PRIOR + evidence.reduce((sum, { rating, weight }) => sum + weight * (rating === 'not_for_me' ? negativeScale : 1), 0);
  const rate = Math.min(0.6 / (1 + evidence.length * 0.05 + FIT_PRIOR * 0.1), 1 / (0.4 * votes));
  for (let iteration = 0; iteration < 1200; iteration += 1) {
    const gradient = point.map((value, index) => 2 * FIT_PRIOR * (value - base[index]) / 5);
    evidence.forEach(({ values, rating, weight }) => {
      let diff = point.map((value, index) => value - values[index]);
      // 134: a wine exactly on the profile gave a zero gradient, so "No va" or "Bien" on the
      // closest match taught nothing. Push away along a fixed direction from the wine scale centre.
      if (rating !== 'love' && diff.every(value => Math.abs(value) < 1e-3)) {
        const away = point.map((value, index) => value - FIT_CENTER[index]);
        diff = (away.some(value => Math.abs(value) > 1e-3) ? away : FIT_CENTER.map(() => 1))
          .map(value => value * 1e-3);
      }
      const distance = Math.sqrt(diff.reduce((sum, value) => sum + value * value, 0) / 5) || 1e-6;
      const residual = rating === 'love' ? distance - FIT_LOVE
        : rating === 'ok' ? (distance < FIT_OK_BAND[0] ? distance - FIT_OK_BAND[0] : distance > FIT_OK_BAND[1] ? distance - FIT_OK_BAND[1] : 0)
          : distance < FIT_NOT_FOR_ME ? distance - FIT_NOT_FOR_ME : 0;
      if (!residual) return;
      const scale = rating === 'not_for_me' ? negativeScale : 1;
      diff.forEach((value, index) => { gradient[index] += scale * weight * 2 * residual * value / (5 * distance); });
    });
    const next = point.map((value, index) => clamp(value - rate * gradient[index]));
    const moved = Math.max(...next.map((value, index) => Math.abs(value - point[index])));
    point = next;
    if (moved < 1e-5) break;
  }
  return point;
};
