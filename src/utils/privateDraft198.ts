// 198: what a person has half written, or was looking at, stays on this phone for their account until it is finished:
// a note, the taste test, the last list of «Mis vinos». Everything goes when the account changes (matchrimLocalOwner).
export const DRAFT_PREFIXES198 = ['matchrim.note_draft198.', 'matchrim.quiz_progress198.', 'matchrim.cellar198.', 'matchrim.last_reading198.', 'matchrim.import199.', 'matchrim.taste_missed200.', 'matchrim.score_draft202.', 'matchrim.ordered207.', 'matchrim.reminders207.'] as const;
type Kind198 = 'note_draft198' | 'quiz_progress198' | 'cellar198' | 'score_draft202';
const KEY = (kind: Kind198, owner: string | null, id = '') => `matchrim.${kind}.${owner ?? 'anon'}${id ? `.${id}` : ''}`;
const put = (key: string, value: unknown) => { try { globalThis.localStorage?.setItem(key, JSON.stringify(value)); return true; } catch { return false; } };
const drop = (key: string) => { try { globalThis.localStorage?.removeItem(key); } catch { /* it expires on its own */ } };
const read = <T,>(key: string, days: number, now: number): (T & { at: number }) | null => {
  try { const kept = JSON.parse(globalThis.localStorage?.getItem(key) || 'null') as (T & { at: number }) | null;
    return kept && typeof kept === 'object' && typeof kept.at === 'number' && now - kept.at < days * 86_400_000 ? kept : null; } catch { return null; } };

/** A note being written. `base` is what was saved when it was started: with another one saved since then, both stay. */
export const keepNote198 = (owner: string | null, wineId: string, text: string, base: string, now = Date.now()) => put(KEY('note_draft198', owner, wineId), { at: now, text: text.slice(0, 1000), base });
export const dropNote198 = (owner: string | null, wineId: string) => drop(KEY('note_draft198', owner, wineId));
/** Two notes of the same wine, written in two places: neither is thrown away. */
export const joinNotes198 = (saved: string, mine: string) => !saved.trim() || mine.includes(saved.trim()) ? mine : saved.includes(mine.trim()) ? saved : `${saved.trim()}\n${mine.trim()}`.slice(0, 1000);
export const readNote198 = (owner: string | null, wineId: string, saved: string, now = Date.now()): string | null => {
  const kept = read<{ text: string; base: string }>(KEY('note_draft198', owner, wineId), 30, now); if (!kept || typeof kept.text !== 'string') return null;
  const text = kept.base === saved ? kept.text : joinNotes198(saved, kept.text); return text.trim() !== saved ? text : null; };
/** The wine was deleted with its note: closing its sheet must not try to save it. */
const gone198 = new Set<string>();
export const noteGone198 = (owner: string | null, wineId: string) => { gone198.add(wineId); dropNote198(owner, wineId); };
export const isNoteGone198 = (wineId: string) => gone198.has(wineId);

/** 202: a number put on a wine and not saved. `base` is what was said of it when it was put: once something else has been said, it no longer counts. */
export const keepScore202 = (owner: string | null, wineId: string, value: number, base: string, now = Date.now()) => put(KEY('score_draft202', owner, wineId), { at: now, value, base });
export const dropScore202 = (owner: string | null, wineId: string) => drop(KEY('score_draft202', owner, wineId));
export const readScore202 = (owner: string | null, wineId: string, base: string, now = Date.now()): number | null => { const kept = read<{ value: number; base: string }>(KEY('score_draft202', owner, wineId), 30, now);
  return kept && kept.base === base && Number.isInteger(kept.value) && kept.value >= 0 && kept.value <= 100 ? kept.value : null; };

/** The taste test half done (or done and not saved): a week. */
export type QuizProgress198 = { index: number; answers: Record<number, string> };
export const keepQuiz198 = (owner: string | null, progress: QuizProgress198, now = Date.now()) => put(KEY('quiz_progress198', owner), { at: now, ...progress });
export const dropQuiz198 = (owner: string | null) => drop(KEY('quiz_progress198', owner));
export const readQuiz198 = (owner: string | null, ids: readonly number[], valid: (value: string) => boolean, now = Date.now()): QuizProgress198 | null => {
  const kept = read<QuizProgress198>(KEY('quiz_progress198', owner), 7, now); if (!kept || !kept.answers || typeof kept.answers !== 'object') return null;
  const answers = Object.fromEntries(Object.entries(kept.answers).filter(([id, value]) => ids.includes(Number(id)) && typeof value === 'string' && valid(value))) as Record<number, string>;
  const missing = ids.findIndex(id => !answers[id]), done = Object.keys(answers).length; if (!done) return null;
  // The first question without an answer, or the last one when only saving it was missing.
  return { index: missing === -1 ? ids.length - 1 : missing, answers }; };

/** The last list of each section of «Mis vinos»: shown at once, and all there is where there is no network. */
// The phone gives the app five megabytes, two per letter, and the session itself lives there: a full store signs people out.
const MOST = 220_000, MOST_SIDE = 60_000;
export const keepCellar198 = (owner: string, section: string, rows: readonly unknown[], now = Date.now()) => { const key = KEY('cellar198', owner, section);
  if (!rows.length) { drop(key); return; }
  let kept = rows.slice(0, 200), text = JSON.stringify({ at: now, total: rows.length, rows: kept });
  const most = section === 'favorites' || section === 'rejected' ? MOST_SIDE : MOST;
  while (text.length > most && kept.length > 1) { kept = kept.slice(0, Math.max(1, Math.min(kept.length - 1, Math.floor(kept.length * most / text.length)))); text = JSON.stringify({ at: now, total: rows.length, rows: kept }); }
  try { globalThis.localStorage?.setItem(key, text); } catch { drop(key); } };
export const readCellar198 = <T extends { id: string; name: string }>(owner: string, section: string, now = Date.now()): { at: number; total: number; rows: T[] } | null => {
  const kept = read<{ total: number; rows: T[] }>(KEY('cellar198', owner, section), 30, now);
  return kept && Array.isArray(kept.rows) && kept.rows.length > 0 && kept.rows.every(row => Boolean(row) && typeof row.id === 'string' && typeof row.name === 'string') ? kept : null; };
/** 202: this account had no wine at home when it was asked: a week without asking for it at every start. */
export const noteEmptyCellar202 = (owner: string, now = Date.now()) => put(KEY('cellar198', owner, 'empty202'), { at: now });
export const wasEmptyCellar202 = (owner: string, now = Date.now()): boolean => read<object>(KEY('cellar198', owner, 'empty202'), 7, now) !== null;
/** The wine changed and the copy with it, so that the next opening does not show the old one for a moment. */
export const dropCellar198 = (owner: string) => { for (const section of ['collection', 'wishlist', 'tasted', 'favorites', 'rejected']) drop(KEY('cellar198', owner, section)); };
