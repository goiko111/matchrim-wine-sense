import type { RatedWine157 } from './history157';

// 205: without a connection a wine rated in another bottle was asked about again («¿Lo has probado?»). What the server answered last is
// kept here, whole and on its own: put together from the lists of «Mis vinos» (tried in 204 and taken back) it said a score that the person
// had already changed, and counted a part of their wines as all of them. It goes the moment one of their wines is written.
const KEY = (owner: string) => `matchrim.cellar198.${owner}.rated205`; // that prefix is erased when the account changes (DRAFT_PREFIXES198)
const DAYS = 30, MOST = 220_000;
/** What the opinions and the counts read of the details of a wine; the rest (photos, evidence, places) is not kept. */
const DETAILS = ['wine_type', 'matchrim_liked202', 'matchrim_own_score202', 'matchrim_said_day202', 'matchrim_rating_at', 'import199'] as const;
const slim = (row: RatedWine157): RatedWine157 => { const from = row.place_details && typeof row.place_details === 'object' && !Array.isArray(row.place_details) ? row.place_details as Record<string, unknown> : {};
  const place_details = Object.fromEntries(DETAILS.flatMap(key => from[key] === undefined || from[key] === null ? [] : [[key, from[key]]]));
  return { id: row.id, name: row.name, producer: row.producer, vintage: row.vintage, region: row.region, grape_varieties: row.grape_varieties, rating: row.rating, created_at: row.created_at, consumption_date: row.consumption_date, place_details }; };

export const keepRated205 = (owner: string, rows: readonly RatedWine157[], now = Date.now()) => { let kept = rows.map(slim), text = '';
  const write = () => { text = JSON.stringify({ at: now, whole: kept.length === rows.length, rows: kept }); }; write();
  while (text.length > MOST && kept.length > 1) { kept = kept.slice(0, Math.max(1, Math.min(kept.length - 1, Math.floor(kept.length * MOST / text.length)))); write(); }
  try { globalThis.localStorage?.setItem(KEY(owner), text); } catch { dropRated205(owner); } };
export const dropRated205 = (owner: string) => { try { globalThis.localStorage?.removeItem(KEY(owner)); } catch { /* it expires on its own */ } };

/** The lists that are only a part: they answer for one wine, and nothing is counted with them. */
const parts = new WeakSet<object>();
/** What was kept, or null if nothing is known. No wine rated is also an answer. */
export const readRated205 = (owner: string, now = Date.now()): RatedWine157[] | null => { try {
  const kept = JSON.parse(globalThis.localStorage?.getItem(KEY(owner)) || 'null') as { at?: unknown; whole?: unknown; rows?: unknown } | null;
  if (!kept || typeof kept.at !== 'number' || now - kept.at >= DAYS * 86_400_000 || !Array.isArray(kept.rows) || !kept.rows.every(row => Boolean(row) && typeof row === 'object' && typeof (row as RatedWine157).rating === 'string')) return null;
  const rows = kept.rows as RatedWine157[]; if (kept.whole !== true) parts.add(rows); return rows; } catch { return null; } };
/** For what counts («te encantaron 10 de los 12», «Sin blancos»): the same list, or none when it is only a part. */
const NONE: RatedWine157[] = [];
export const toCount205 = (rows: RatedWine157[]): RatedWine157[] => parts.has(rows) ? NONE : rows;
