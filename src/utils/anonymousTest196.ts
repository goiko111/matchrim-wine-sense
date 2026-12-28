// 196: the taste test done without an account, set aside when the person signs in, for one day.
const KEY = 'matchrim.anonymous_test196.v1', DAY = 24 * 3600_000;
export type AnonymousTest196 = { at: number; result: { potente: number; acidez: number; dulce: number; tanico: number; afrutado: number }; answers: Record<number, string> };
const five = ['potente', 'acidez', 'dulce', 'tanico', 'afrutado'] as const;
const parse = (raw: string | null | undefined): unknown => { try { return JSON.parse(raw ?? 'null'); } catch { return null; } };
const object = (value: unknown): value is Record<string, unknown> => Boolean(value) && typeof value === 'object' && !Array.isArray(value);
export const keepAnonymousTest196 = (now = Date.now()) => { const result = parse(localStorage.getItem('matchrim_quiz_result')), answers = parse(localStorage.getItem('matchrim_quiz_answers'));
  // Without its answers it is a copy of an account's profile, not a test done here.
  if (!object(result) || !object(answers) || !Object.keys(answers).length || !five.every(key => typeof result[key] === 'number')) return;
  try { localStorage.setItem(KEY, JSON.stringify({ at: now, result, answers })); } catch { /* the test can be done again */ } };
export const readAnonymousTest196 = (now = Date.now()): AnonymousTest196 | null => { const kept = parse(globalThis.localStorage?.getItem(KEY));
  return object(kept) && typeof kept.at === 'number' && now - kept.at < DAY && object(kept.result) && object(kept.answers) ? kept as unknown as AnonymousTest196 : null; };
export const dropAnonymousTest196 = () => { try { localStorage.removeItem(KEY); } catch { /* it expires on its own */ } };
/** 203: there is a finished test on this iPhone that belongs to no account. */
export const testHere203 = (): boolean => { try { const result = parse(localStorage.getItem('matchrim_quiz_result'));
  return localStorage.getItem('matchrim.local_profile_owner.v1') === 'anonymous' && object(result) && five.every(key => typeof result[key] === 'number'); } catch { return false; } };
