// 145: every question to Winerim's public store takes about four seconds on its server (measured 2026-11-12), so
// what was already asked is kept on this phone: the same search, or the same wine sheet, opens at once the second
// time. Only public store data is kept (never anything about the person), for a week, and only the latest entries.
type Entry = { at: number; value: unknown };
const WEEK = 7 * 24 * 60 * 60 * 1000;
const parse = (raw: string): Record<string, Entry> => {
  try { const parsed = JSON.parse(raw); return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {}; }
  catch { return {}; }
};
const text = (name: string): string => { try { return globalThis.localStorage?.getItem(name) || '{}'; } catch { return '{}'; } };
const read = (name: string): Record<string, Entry> => parse(text(name));
// 202: for a wine list of 300 lines everything kept was decoded once per line only to learn that the line was not there.
// The names of what is kept are remembered while the stored text is the same; what is there is still read from the phone.
const names202 = new Map<string, { raw: string; keys: ReadonlySet<string> }>();
export const diskGet145 = <T,>(name: string, key: string, now = Date.now()): T | null => {
  const raw = text(name), noted = names202.get(name);
  if (noted?.raw === raw && !noted.keys.has(key)) return null;
  const all = parse(raw); if (noted?.raw !== raw) names202.set(name, { raw, keys: new Set(Object.keys(all)) });
  const entry = all[key];
  return entry && typeof entry.at === 'number' && now - entry.at >= 0 && now - entry.at < WEEK ? entry.value as T : null;
};
const put = (all: Record<string, Entry>, key: string, value: unknown, max: number, now: number): Record<string, Entry> => { all[key] = { at: now, value };
  return Object.fromEntries(Object.entries(all).filter(([, entry]) => entry && now - entry.at < WEEK).sort((a, b) => b[1].at - a[1].at).slice(0, max)); };
export const diskSet145 = (name: string, key: string, value: unknown, max: number, now = Date.now()) => {
  try { globalThis.localStorage?.setItem(name, JSON.stringify(put(read(name), key, value, max, now))); }
  catch { /* Storage full or unavailable: the answer was still given; only the shortcut is lost. */ }
};
/** 202: the same as `diskSet145` one after another, but the phone is read and written once. When all of it does not fit, one by one, so what fits is kept. */
export const diskSetMany202 = (name: string, entries: ReadonlyArray<readonly [key: string, value: unknown]>, max: number, now = Date.now()) => {
  if (!entries.length) return;
  try { globalThis.localStorage?.setItem(name, JSON.stringify(entries.reduce((all, [key, value]) => put(all, key, value, max, now), read(name)))); }
  catch { for (const [key, value] of entries) diskSet145(name, key, value, max, now); }
};
