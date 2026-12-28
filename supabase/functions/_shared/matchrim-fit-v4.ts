// native-v4: instead of averaging shifts, fit the profile so each rating sits at the distance it
// implies on the shown scale (love close, "ok" in the middle band, "not for me" far), pulled gently
// towards the quiz. Over 6283 real Winerim wines this keeps improving with more ratings, where the
// averaged learners plateau (v1) or drift back (v2/v3). Thresholds are RMS distances on 0-5.
// 185: shared by the app and the server, so aiRIM and the carta use the same learned profile as Home and the sheets.
export type MatchrimFitRating = 'love' | 'ok' | 'not_for_me' | null;
/** 202: `score` is the number the person gives the wine and `liked` the state between «Correcto» and «Me encantó»; both optional. */
export type MatchrimFitEvidence = { values: number[]; rating: MatchrimFitRating; weight: number; score?: number; liked?: boolean };

const FIT_PRIOR = 0.7;
const FIT_LOVE = 0.3;
const FIT_OK_BAND = [0.8, 1.9] as const;
const FIT_NOT_FOR_ME = 2.1;
// 202: «Me gustó» is 70-84 on the shown scale (92.5 - 17 x distance), a little wider: nobody says it by the point.
const FIT_LIKED_BAND = [0.6, 1.5] as const;
const FIT_SCALE = [92.5, 17] as const;
// 202: a number says how far the wine should be: it pulls towards it like any other rating and, while the wine is calculated lower
// than what the person says, up to FIT_OWN_GAIN times more, never more than FIT_OWN_MOST on top (one whole point of 0-5). A middling
// number says how far but not in which direction, and weighs less. One under 50 teaches what «No me gustó» does: pushing further, or
// harder, took the profile away from the taste of the people simulated.
const FIT_OWN_GAIN = 2;
const FIT_OWN_MOST = 1;
const FIT_OWN_MIDDLE = 0.4;
// 202: that pull on top is for a history that is alive. With ratings of a year or two ago, which weigh a fifth, a single 95 took one in
// five of the wines they loved under 70: it goes down with what the others weigh on average, from what half a year of them does.
const FIT_OWN_ALIVE = 0.65;
// 202: and nobody scores by our scale. Who gives seven points more to everything was being pulled too close to all of it, and who gives
// ten less was being taken away from everything they like: what their numbers have in common over or under the calculated ones is their
// way of scoring, not their taste. It takes several to say so (it is held back as if FIT_OWN_HABIT of them had none), and it is ten
// points at most. Under ours, the first FIT_OWN_HABIT_FREE (not one point) says nothing: who scores as we do keeps what they learn.
const FIT_OWN_HABIT = 3;
const FIT_OWN_HABIT_MOST = 0.6;
const FIT_OWN_HABIT_FREE = 0.05;
const FIT_CENTER = [3.5, 3.5, 1, 2, 3.5];
const FIT_NEGATIVE_ONLY = 3;
const FIT_NEGATIVE_PER_POSITIVE = 2;
const clamp = (value: number, min = 0, max = 5) => Math.max(min, Math.min(max, value));

// 202: what the person says of a wine besides its rating is kept in the row's details, and only counts while it agrees with the rating:
// the web and older versions change the rating without touching it.
export const OWN_SCORE202 = 'matchrim_own_score202';
export const LIKED202 = 'matchrim_liked202';
/** The day of the rating they were said with. The web and older versions rate without touching these marks: «No va» and then «Me encanta» brought
 *  back the 95 of another day. With another day in the rating, they are of an opinion that is no longer there. */
export const SAIDDAY202 = 'matchrim_said_day202';
export type OwnScore202 = { value: number; at: string | null; estimate: number | null };
const record202 = (value: unknown): Record<string, unknown> => value !== null && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {};
const score202 = (value: unknown): value is number => typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= 100;
export const ratingOfScore202 = (score: number): 'love' | 'ok' | 'not_for_me' => score >= 85 ? 'love' : score >= 50 ? 'ok' : 'not_for_me';
const ofThisRating202 = (details: unknown): boolean => { const own = record202(details), day = own[SAIDDAY202]; return typeof day !== 'string' || day === own.matchrim_rating_at; };
export const readOwnScore202 = (details: unknown, rating: unknown): OwnScore202 | null => {
  const { value, at, estimate } = record202(record202(details)[OWN_SCORE202]);
  return ofThisRating202(details) && score202(value) && ratingOfScore202(value) === rating
    ? { value, at: typeof at === 'string' && Number.isFinite(Date.parse(at)) ? at : null, estimate: score202(estimate) ? estimate : null } : null;
};
export const readLiked202 = (details: unknown, rating: unknown): boolean => {
  const own = readOwnScore202(details, rating);
  return rating === 'ok' && (own ? own.value >= 70 : ofThisRating202(details) && record202(details)[LIKED202] === true);
};
/** What a saved row adds to its evidence: nothing when the person only gave one of the three ratings. */
export const ownEvidence202 = (details: unknown, rating: unknown): { score?: number; liked?: boolean } => {
  const own = readOwnScore202(details, rating);
  return own ? { score: own.value } : readLiked202(details, rating) ? { liked: true } : {};
};
const ownTarget202 = (score: number) => Math.max(0, (FIT_SCALE[0] - score) / FIT_SCALE[1]);
const ownPull202 = (left: number, middle: boolean, alive: number) => (middle ? FIT_OWN_MIDDLE : 1) * (left > 0 ? left + alive * Math.min(FIT_OWN_MOST, FIT_OWN_GAIN * left) : left);
/** How alive the rest of the history is, from 0 to 1: the average weight of the ratings without the heaviest. With only one, nothing holds it back. */
const alive202 = (evidence: readonly MatchrimFitEvidence[]) => { const weights = evidence.map(({ weight }) => weight);
  return weights.length < 2 ? 1 : Math.min(1, (weights.reduce((sum, weight) => sum + weight, 0) - Math.max(...weights)) / (weights.length - 1) / FIT_OWN_ALIVE); };
const ownHabit202 = (point: readonly number[], noted: readonly MatchrimFitEvidence[]) => {
  let over = 0, weights = FIT_OWN_HABIT;
  noted.forEach(({ values, weight, score }) => {
    over += weight * (Math.sqrt(point.reduce((sum, value, index) => sum + (value - values[index]) ** 2, 0) / 5) - ownTarget202(score!)); weights += weight;
  });
  const habit = over / weights;
  return habit >= 0 ? Math.min(habit, FIT_OWN_HABIT_MOST) : Math.max(-FIT_OWN_HABIT_MOST, Math.min(0, habit + FIT_OWN_HABIT_FREE));
};

// 205: who never gives more than 80 was teaching their tastes backwards. Their best wines (a 78) counted as «Me gustó», the ones that were
// all right for them (a 45) as «No me gustó», and each new number left the profile further from them: with sixty wines, worse than the test
// alone (simulated error 0.71 -> 0.91; giving 25 points less to everything, 1.47). A 78 from somebody whose best wines are a 78 is a wine
// they love. Before learning, their numbers go up to our scale; what is saved and what is shown is theirs, untouched.
// Low numbers may also say that they have not found their wine. It has to be both things: that their three best are under what a wine they
// love is for us, and that in the middle they give clearly less than their own test expected of those wines. What they say with the buttons
// counts in both: ten «Me encantó» and a number only for the disappointments is somebody who uses the whole scale. And so is who has already
// given a number near the top. It begins at nothing and grows, so no single wine makes the profile jump. Simulated, who scores as we do keeps
// what they learned, unless their test was very wrong AND they only try what it recommends: with forty of those, 1.0 instead of 0.87.
const LOW_BEST = 3;
const LOW_LOVED = 92;
const LOW_APART = 10;
const LOW_FASTER = 2;
const LOW_MOST = 35;
const LOW_FROM = 5;
const LOW_WHOLE = 8;
/** The numbers of our scale where each state begins and ends, and the one in its middle. */
const said205 = ({ rating, liked }: MatchrimFitEvidence): readonly [number, number, number] => rating === 'love' ? [85, 100, 92] : rating === 'not_for_me' ? [0, 49, 35] : liked ? [70, 84, 77] : [50, 69, 60];
const middle205 = (values: readonly number[]) => { const sorted = [...values].sort((one, two) => one - two), half = sorted.length >> 1; return sorted.length % 2 ? sorted[half] : (sorted[half - 1] + sorted[half]) / 2; };
/** How many points lower than us this person scores, or 0. `base`: the tastes of their test, from 0 to 5, in the order of the evidence. */
export const lowScale205 = (base: readonly number[], evidence: readonly MatchrimFitEvidence[]): number => {
  const noted = evidence.flatMap(({ score, values }) => score === undefined ? [] : [{ score, values }]);
  if (noted.length < LOW_FROM) return 0;
  const told = evidence.filter(({ score, rating }) => score !== undefined || rating), best = told.map(row => row.score ?? said205(row)[2]).sort((one, two) => two - one).slice(0, LOW_BEST);
  const room = Math.min(LOW_LOVED - best.reduce((sum, score) => sum + score, 0) / best.length, 2 * (LOW_LOVED - Math.max(...noted.map(({ score }) => score))));
  if (room <= 0) return 0;
  const under = middle205(told.map(row => { const due = Math.max(0, FIT_SCALE[0] - FIT_SCALE[1] * Math.sqrt(base.reduce((sum, value, index) => sum + (value - row.values[index]) ** 2, 0) / base.length));
    if (row.score !== undefined) return due - row.score; const [from, to] = said205(row); return due < from ? due - from : due > to ? due - to : 0; }));
  return Math.round(Math.max(0, Math.min(LOW_MOST, room, (under - LOW_APART) * LOW_FASTER)) * Math.min(1, (noted.length - LOW_FROM + 1) / (LOW_WHOLE - LOW_FROM + 1)));
};
/** The same evidence with their numbers on our scale. The states said without a number are ours already and stay as they are. */
const onOurScale205 = (evidence: readonly MatchrimFitEvidence[], points: number): readonly MatchrimFitEvidence[] => points <= 0 ? evidence
  : evidence.map(row => { if (row.score === undefined) return row; const score = Math.min(100, row.score + points); return { ...row, score, rating: ratingOfScore202(score) }; });

// base and the result are [potente, acidez, dulce, tanico, afrutado] on 0-5.
export const fitMatchrimProfileToRatings = (base: readonly number[], said: readonly MatchrimFitEvidence[]): number[] => {
  const evidence = onOurScale205(said, lowScale205(base, said));
  let point = [...base];
  // 136: dislikes say what to avoid, not where the taste is; alone they pushed the profile ever further
  // from the quiz (simulated error 0.71 -> 1.00 after 40). Their total pull is worth FIT_NEGATIVE_ONLY votes
  // plus FIT_NEGATIVE_PER_POSITIVE per like/"ok", so one like no longer restores forty dislikes at once.
  const dislikes = evidence.filter(({ rating }) => rating === 'not_for_me').length;
  const negativeScale = dislikes ? Math.min(1, (FIT_NEGATIVE_ONLY + FIT_NEGATIVE_PER_POSITIVE * (evidence.length - dislikes)) / dislikes) : 1;
  // 200: with some thirty wines or more in favour the step was longer than the fit allows: each turn jumped over the taste to the other
  // side, and it stopped wherever the last turn found it. It is never longer now than one over the steepest the sum can be (2/5 per vote,
  // each dislike with what it really pulls), and there are turns enough to arrive.
  // 202: one with a number pulls up to 1 + FIT_OWN_GAIN times more, and counts so for the length of the step.
  const votes = FIT_PRIOR + evidence.reduce((sum, { rating, weight, score }) => sum + weight * (rating === 'not_for_me' ? negativeScale
    : score === undefined ? 1 : (1 + FIT_OWN_GAIN) * (rating === 'love' ? 1 : FIT_OWN_MIDDLE)), 0);
  const rate = Math.min(0.6 / (1 + evidence.length * 0.05 + FIT_PRIOR * 0.1), 1 / (0.4 * votes));
  const noted = evidence.filter(({ rating, score }) => score !== undefined && rating !== 'not_for_me'), alive = noted.length ? alive202(evidence) : 1;
  for (let iteration = 0; iteration < 1200; iteration += 1) {
    const habit = noted.length ? ownHabit202(point, noted) : 0;
    const gradient = point.map((value, index) => 2 * FIT_PRIOR * (value - base[index]) / 5);
    evidence.forEach(({ values, rating, weight, score, liked }) => {
      let diff = point.map((value, index) => value - values[index]);
      // 134: a wine exactly on the profile gave a zero gradient, so "No va" or "Bien" on the
      // closest match taught nothing. Push away along a fixed direction from the wine scale centre.
      if (rating !== 'love' && diff.every(value => Math.abs(value) < 1e-3)) {
        const away = point.map((value, index) => value - FIT_CENTER[index]);
        diff = (away.some(value => Math.abs(value) > 1e-3) ? away : FIT_CENTER.map(() => 1))
          .map(value => value * 1e-3);
      }
      const distance = Math.sqrt(diff.reduce((sum, value) => sum + value * value, 0) / 5) || 1e-6;
      const band = liked ? [FIT_LIKED_BAND[0] + habit, FIT_LIKED_BAND[1] + habit] : FIT_OK_BAND;
      const residual = score !== undefined && rating !== 'not_for_me' ? ownPull202(distance - Math.max(0, ownTarget202(score) + habit), rating !== 'love', alive)
        : rating === 'love' ? distance - FIT_LOVE
        : rating === 'ok' ? (distance < band[0] ? distance - band[0] : distance > band[1] ? distance - band[1] : 0)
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
