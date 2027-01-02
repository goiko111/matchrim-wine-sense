// 216 (owner: «quiero saber cómo resetear mi app y volver a empezar, he marcado vinos que ni siquiera había probado»). The same account, from the
// beginning: either only the test and what was said of the wines, or everything. The app cannot do it alone: nobody but the server may delete a test.
// It deletes, so: whose rows they are is known only from the token, never from what is asked; every order carries that person; and it is not one
// transaction, so each step can be stopped anywhere and done again, and «done» is only said after looking once more at what is left.
import type { createClient as create, SupabaseClient } from 'https://esm.sh/@supabase/supabase-js@2.7.1';

type Database = SupabaseClient;
export type Choice216 = 'taste' | 'all';
type Asked216 = { choice: Choice216; untasted: boolean; count: boolean };
export type StartOverDependencies216 = {
  /** Whose token it is: null if it is nobody's. It throws when it cannot be known now. */
  whose: (token: string) => Promise<string | null>;
  /** The one that may write everywhere: nothing is asked of it without the person's filter. */
  database: () => Database;
  now?: () => number; budgetMs?: number; rowsPerCall?: number;
};

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Expose-Headers': 'sb-error-code',
};
const MAX_BODY_BYTES = 1000;
// The platform stops a function after some two seconds of its own work, whatever the clock says: a few hundred wines each time, and the app asks again.
const BUDGET_MS = 25_000, ROWS_PER_CALL = 300, PAGE = 100, AT_ONCE = 5;
const UUID = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

class Refused216 extends Error { constructor(public readonly status: number, public readonly code: string) { super(code); } }

const json = (payload: unknown, status = 200, code?: string) => new Response(JSON.stringify(payload), { status,
  headers: { ...corsHeaders, 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...(code ? { 'sb-error-code': code } : {}) } });
const refuse = (status: number, code: string) => json({ error: code, done: false,
  message: status === 401 ? 'Entra con tu cuenta para empezar de cero.' : status === 400 || status === 405 ? 'No se ha borrado nada: la petición no es correcta.' : 'No se ha podido terminar. Vuelve a intentarlo.' }, status, code);

/** Only what is known, word for word: with anything else nothing is deleted. */
export const parseStartOver216 = (text: string): Asked216 => { let body: unknown; try { body = JSON.parse(text); } catch { throw new Refused216(400, 'invalid_json'); }
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Refused216(400, 'invalid_request');
  const { choice, untasted, count, ...other } = body as Record<string, unknown>;
  if ((choice !== 'taste' && choice !== 'all') || Object.keys(other).length) throw new Refused216(400, 'invalid_request');
  if ((untasted !== undefined && typeof untasted !== 'boolean') || (untasted === true && choice !== 'taste') || (count !== undefined && count !== true)) throw new Refused216(400, 'invalid_request');
  return { choice, untasted: untasted === true, count: count === true }; };

// In this order: the recommendations point at the test, and the test before the wines, so that wherever it is cut there is no taste without its wines.
// `vital`: without that table nothing can be said to be done. The others may not exist in production, which has drifted from the migrations.
const WHOLE: ReadonlyArray<{ table: string; as: string; taste: boolean; vital: boolean }> = [
  { table: 'wine_recommendations', as: 'recommendations', taste: true, vital: false }, { table: 'quiz_results', as: 'tests', taste: true, vital: true },
  { table: 'user_wines', as: 'wines', taste: false, vital: true }, { table: 'restaurant_matchrim_sessions', as: 'restaurants', taste: false, vital: false },
  { table: 'liquid_intelligence_queries', as: 'questions', taste: false, vital: false }, { table: 'wine_preferences', as: 'preferences', taste: true, vital: false },
  { table: 'dietary_preferences', as: 'diet', taste: false, vital: false }];
/** Each restaurant where the code was shown keeps a copy of the taste of that day. With «taste» the restaurant stays and the copy goes: neither column can be null. */
const VISITS = 'restaurant_matchrim_sessions', WIPED = { matchrim_code: '', matchrim_profile: {} };
/** What is said of a wine and does not fit in its rating is kept among its details, with the scores it had then. Nothing else of them is touched. */
export const OPINION216 = ['matchrim_rating_at', 'matchrim_own_score202', 'matchrim_liked202', 'matchrim_said_day202', 'matchrim_evolution164', 'matchrim_training_policy', 'matchrim_training_kept_out200',
  'matchrim_training_on_request200', 'winerim_rejected_untaught198', 'matchrim_affinity_initial', 'matchrim_affinity_initial_v3',
  // And what the test left in each wine: the name of their taste, how well it fitted and why.
  'matchrim_code', 'matchrim_affinity_raw', 'matchrim_affinity_confidence', 'matchrim_affinity_model', 'affinity_reason',
  // The versions of October left the whole profile in some bottles.
  'matchrim_reference_style110'] as const;
const IN_DETAILS = OPINION216.map(key => `place_details->>${key}.not.is.null`).join(','), COUNTED = 'use_for_profile_training.is.true,matchrim_affinity.not.is.null';
const without216 = (details: Record<string, unknown>) => Object.fromEntries(Object.entries(details).filter(([key]) => !(OPINION216 as readonly string[]).includes(key)));

type Answer = { error: { code?: string } | null; count?: number | null };
const absent = (error: { code?: string }) => error.code === '42P01' || error.code === 'PGRST205';
/** A real error is a failure, always: the app must never hear that something is done when it is not known. */
const failed = (where: string, error: { code?: string }) => { console.error('matchrim-start-over', where, error.code ?? 'unknown'); return new Refused216(502, 'start_over_failed'); };

const work = (db: Database, userId: string) => {
  const skipped = new Set<string>();
  /** How many there are. Asked with a body, because an answer without one cannot tell «there is no such table» from «there are none». */
  const count = async (table: string, vital: boolean, which: (query: ReturnType<typeof mine>) => PromiseLike<Answer> = query => query): Promise<number> => {
    const { count: total, error } = await which(mine(table));
    if (error) { if (!vital && absent(error)) { skipped.add(table); return 0; } throw failed(table, error); }
    if (typeof total !== 'number') throw failed(table, { code: 'no_count' });
    return total; };
  const mine = (table: string) => db.from(table).select('user_id', { count: 'exact' }).eq('user_id', userId).limit(1);
  const wines = (which?: (query: ReturnType<typeof mine>) => PromiseLike<Answer>) => count('user_wines', true, which);
  const change = async (values: Record<string, unknown>, which: (query: ReturnType<typeof writes>) => PromiseLike<Answer>): Promise<number> => {
    const { count: total, error } = await which(writes(values)); if (error) throw failed('user_wines', error); return total ?? 0; };
  const writes = (values: Record<string, unknown>) => db.from('user_wines').update(values, { count: 'exact' }).eq('user_id', userId);
  return {
    skipped,
    counts: async () => { const [all, collection, tasted, wishlist, rejected, rated, notes, tests] = await Promise.all([wines(), wines(q => q.eq('status', 'collection')), wines(q => q.eq('status', 'tasted')), wines(q => q.eq('status', 'wishlist')),
      wines(q => q.eq('rating', 'not_for_me')), wines(q => q.not('rating', 'is', null)), wines(q => q.not('personal_note', 'is', null).neq('personal_note', '')), count('quiz_results', true)]);
      return { wines: all, collection, tasted, wishlist, rejected, rated, notes, tests }; },
    /** What there is still to do. Nothing is done until this says zero. */
    left: async ({ choice, untasted }: Asked216) => (await Promise.all([...WHOLE.filter(({ taste }) => taste || choice === 'all').map(({ table, vital }) => count(table, vital)),
      ...(choice === 'taste' ? [count(VISITS, false, q => q.neq('matchrim_code', '')), wines(q => q.or(`rating.not.is.null,${COUNTED},${IN_DETAILS}`)), ...(untasted ? [wines(q => q.eq('status', 'tasted'))] : [])] : [])])).reduce((sum, one) => sum + one, 0),
    empty: async ({ table, vital }: typeof WHOLE[number]): Promise<number> => { const { count: total, error } = await db.from(table).delete({ count: 'exact' }).eq('user_id', userId);
      if (error) { if (!vital && absent(error)) { skipped.add(table); return 0; } throw failed(table, error); } return total ?? 0; },
    forget: async (): Promise<number> => { const { count: total, error } = await db.from(VISITS).update(WIPED, { count: 'exact' }).eq('user_id', userId).neq('matchrim_code', '');
      if (error) { if (absent(error)) { skipped.add(VISITS); return 0; } throw failed(VISITS, error); } return total ?? 0; },
    /** The ratings go first and all at once: from then on none of them counts, whatever happens next. */
    unrate: async () => { const quiet = { rating: null, use_for_profile_training: false, matchrim_affinity: null };
      const opinions = await change(quiet, q => q.not('rating', 'is', null)); await change(quiet, q => q.or(COUNTED)); return opinions; },
    /** As «Aún no lo he probado» does with one. */
    untaste: () => change({ status: 'wishlist', consumption_date: null }, q => q.eq('status', 'tasted')),
    /** The details go wine by wine: there is no way of taking a part of them away from many at once. */
    clean: async (most: number, late: () => boolean): Promise<number> => { let after: string | null = null, cleaned = 0;
      while (cleaned < most && !late()) {
        const page = db.from('user_wines').select('id, place_details').eq('user_id', userId).or(IN_DETAILS), { data, error } = await (after === null ? page : page.gt('id', after)).order('id').limit(Math.min(PAGE, most - cleaned));
        if (error) throw failed('user_wines', error); const rows = (data ?? []) as Array<{ id: string; place_details: Record<string, unknown> }>; if (!rows.length) break;
        for (let at = 0; at < rows.length && !late(); at += AT_ONCE) { const few = rows.slice(at, at + AT_ONCE);
          // Rated again meanwhile from another phone: its details are not the ones that were read. It is looked at again the next time.
          const done = await Promise.all(few.map(row => db.from('user_wines').update({ place_details: without216(row.place_details) }).eq('id', row.id).eq('user_id', userId).is('rating', null)));
          const wrong = done.find(({ error }) => error)?.error; if (wrong) throw failed('user_wines', wrong); cleaned += few.length; }
        after = rows[rows.length - 1].id; if (rows.length < PAGE) break; }
      return cleaned; },
  };
};

const startOver = async (db: Database, userId: string, asked: Asked216, { now = Date.now, budgetMs = BUDGET_MS, rowsPerCall = ROWS_PER_CALL }: StartOverDependencies216) => {
  const todo = work(db, userId), end = now() + budgetMs, late = () => now() >= end, removed: Record<string, number> = {};
  if (asked.count) { const [counts, left] = await Promise.all([todo.counts(), todo.left(asked)]); return { done: left === 0, left, counts, skipped: [...todo.skipped] }; }
  for (const step of WHOLE) if ((step.taste || asked.choice === 'all') && !late()) removed[step.as] = await todo.empty(step);
  if (asked.choice === 'taste') {
    if (!late()) removed.restaurants = await todo.forget();
    if (!late()) removed.opinions = await todo.unrate();
    if (asked.untasted && !late()) removed.untasted = await todo.untaste();
    removed.details = await todo.clean(rowsPerCall, late);
  }
  const left = await todo.left(asked);
  return { done: left === 0, left, removed, skipped: [...todo.skipped] };
};

export const createStartOver216 = (dependencies: StartOverDependencies216) => async (request: Request): Promise<Response> => {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: corsHeaders });
  if (request.method !== 'POST') { const response = refuse(405, 'method_not_allowed'); response.headers.set('Allow', 'POST, OPTIONS'); return response; }
  try {
    const token = /^Bearer\s+(\S+)$/i.exec(request.headers.get('Authorization') ?? '')?.[1];
    if (!token) return refuse(401, 'unauthorized');
    const userId = await dependencies.whose(token);
    if (!userId || !UUID.test(userId)) return refuse(401, 'unauthorized');
    if (Number(request.headers.get('Content-Length') ?? 0) > MAX_BODY_BYTES) return refuse(400, 'invalid_request');
    const text = await request.text(); if (text.length > MAX_BODY_BYTES) return refuse(400, 'invalid_request');
    return json(await startOver(dependencies.database(), userId, parseStartOver216(text), dependencies));
  } catch (error) {
    if (error instanceof Refused216) return refuse(error.status, error.code);
    console.error('matchrim-start-over', error instanceof Error ? error.name : 'unknown');
    return refuse(502, 'start_over_failed');
  }
};

/** The real ones. Nobody's token is a 401; not being able to ask whose it is, a failure that can be tried again. */
export const dependencies216 = (createClient: typeof create, env: (name: string) => string | undefined): StartOverDependencies216 => {
  const need = (name: string) => { const value = env(name); if (!value) throw new Refused216(503, 'not_configured'); return value; }, auth = { persistSession: false, autoRefreshToken: false };
  return {
    whose: async token => { const client = createClient(need('SUPABASE_URL'), need('SUPABASE_ANON_KEY'), { global: { headers: { Authorization: `Bearer ${token}` } }, auth });
      const { data, error } = await client.auth.getUser(token);
      if (error) { const status = Number((error as { status?: unknown }).status); if (status >= 400 && status < 500 && status !== 429) return null; throw new Refused216(503, 'auth_unavailable'); }
      return data?.user?.id ?? null; },
    database: () => createClient(need('SUPABASE_URL'), need('SUPABASE_SERVICE_ROLE_KEY'), { db: { schema: env('MATCHRIM_DB_SCHEMA')?.trim() || 'public' }, auth }) as Database,
  };
};
