// 216: «Empezar de cero», the server's half. It deletes, so it is tried here against a store that answers as Supabase does (a thousand rows at most, its own error codes), with the real
// client in between, and that writes down every order that does not say whose rows they are. Nothing leaves this computer.
// deno test --allow-net --no-lock --node-modules-dir=none scripts/check-matchrim-216-empezar_test.ts
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.7.1';
import { createStartOver216, dependencies216, OPINION216, parseStartOver216 } from '../supabase/functions/matchrim-start-over/handler.ts';

const ok = (value: unknown, what: string) => { if (!value) throw new Error(what); };
const same = (one: unknown, two: unknown, what: string) => { const a = JSON.stringify(one), b = JSON.stringify(two); if (a !== b) throw new Error(`${what}\n  ${a.slice(0, 600)}\n  ${b.slice(0, 600)}`); };

type Row = Record<string, unknown> & { id: string; user_id: string };
const ANA = 'a0000000-0000-4000-8000-000000000001', BEA = 'b0000000-0000-4000-8000-000000000002';
const TOKENS: Record<string, string> = { 'token-ana': ANA, 'token-bea': BEA };
const ENV: Record<string, string> = { SUPABASE_URL: 'https://fake.test', SUPABASE_ANON_KEY: 'anon-key', SUPABASE_SERVICE_ROLE_KEY: 'service-key' };
const id = (owner: string, n: number) => `${owner.slice(0, 8)}-${String(n % 10000).padStart(4, '0')}-4000-8000-${String((n * 7919) % 1_000_003).padStart(12, '0')}`;

const STATUS = ['collection', 'tasted', 'wishlist', 'tasted'], RATING = ['love', null, 'like', 'not_for_me', null, 'ok'];
const wine = (owner: string, n: number): Row => ({ id: id(owner, n), user_id: owner, name: `Vino ${n}`, winery: 'Bodega', status: STATUS[n % 4], rating: RATING[n % 6], use_for_profile_training: n % 3 === 0, matchrim_affinity: n % 2 ? 70 + n % 20 : null,
  personal_note: n % 5 === 0 ? `Nota ${n}` : n % 5 === 1 ? '' : null, price: 10 + n, quantity: n % 4, is_favorite: n % 7 === 0, consumption_date: n % 4 === 1 || n % 4 === 3 ? '2026-12-01' : null, consumption_place: 'Bar · Burgos', tasting_notes: { aroma: 'x' },
  place_details: n % 9 === 8 ? null : { producer: 'Bodega', note_place: 'Burgos', winerim_rejected198: n % 2 === 0, scan_day: '2026-12-30', ...(n % 6 === 1 ? {} : { matchrim_rating_at: '2026-12-31', matchrim_own_score202: 91, matchrim_liked202: 'mucho', matchrim_said_day202: '2026-12-31',
    matchrim_evolution164: 'better', matchrim_training_policy: 'explicit', matchrim_training_kept_out200: true, matchrim_training_on_request200: true, winerim_rejected_untaught198: true, matchrim_affinity_initial: 80, matchrim_affinity_initial_v3: { score: 80 } }) } });
const OTHER = ['wine_recommendations', 'quiz_results', 'restaurant_matchrim_sessions', 'liquid_intelligence_queries', 'wine_preferences', 'dietary_preferences'];
const NEVER = ['matchrim_profiles', 'wines', 'wine_styles', 'profiles', 'user_roles', 'account_deletion_requests', 'app_events'];
const store = (ana = 23, bea = 11): Record<string, Row[]> => ({
  user_wines: [...Array.from({ length: ana }, (_, n) => wine(ANA, n)), ...Array.from({ length: bea }, (_, n) => wine(BEA, n))],
  ...Object.fromEntries(OTHER.map(table => [table, [ANA, BEA, ANA].map((owner, n) => ({ id: id(owner, 9000 + n), user_id: owner, what: table, ...(table === 'restaurant_matchrim_sessions' ? { restaurant_name: 'Bar Goya', matchrim_code: 'P5-A4', matchrim_profile: { potente: 5 } } : {}) }))])),
  ...Object.fromEntries(NEVER.map(table => [table, [ANA, BEA].map((owner, n) => ({ id: id(owner, 9500 + n), user_id: owner, what: table }))])) });

type Cut = { at: number; how: 'before' | 'after' | 'error' };
/** What Supabase answers, as far as it is used: filters, `or`, paths inside a JSON, order, limit, exact count, a thousand rows at most. */
const server = (tables: Record<string, Row[]>, options: { cut?: Cut; missing?: string[]; auth?: 'down' | 'broken'; missingCode?: string; denied?: string; read?: (rows: Row[]) => void } = {}) => {
  const seen: string[] = [], wrong: string[] = []; let calls = 0, writes = 0;
  const value = (row: Row, path: string): unknown => { const [column, key] = path.split('->>'); if (key === undefined) { if (!(column in row)) throw new Error(`no column ${column}`); return row[column]; }
    const inside = row[column] as Record<string, unknown> | null, found = inside && typeof inside === 'object' && !Array.isArray(inside) ? inside[key] : null; return found === null || found === undefined ? null : typeof found === 'string' ? found : JSON.stringify(found); };
  const test = (row: Row, path: string, said: string): boolean => { if (said.startsWith('not.')) { const rest = said.slice(4); return rest === 'is.null' || value(row, path) !== null ? !test(row, path, rest) : false; }
    const dot = said.indexOf('.'), op = said.slice(0, dot), want = said.slice(dot + 1), is = value(row, path);
    if (op === 'is') return want === 'null' ? is === null || is === undefined : want === 'true' ? is === true : (() => { throw new Error(`is.${want}`); })();
    if (is === null || is === undefined) return false; if (op === 'eq') return String(is) === want; if (op === 'neq') return String(is) !== want; if (op === 'gt') return String(is) > want; throw new Error(`unknown filter ${said}`); };
  const failure = (status: number, code: string) => new Response(JSON.stringify({ code, message: 'private words of the database', details: null, hint: null }), { status, headers: { 'Content-Type': 'application/json' } });
  const answer = async (request: Request): Promise<Response> => {
    const url = new URL(request.url), method = request.method;
    if (url.pathname === '/auth/v1/user') { if (options.auth === 'down') throw new TypeError('network'); if (options.auth === 'broken') return new Response('{"msg":"x"}', { status: 500, headers: { 'Content-Type': 'application/json' } });
      if (request.headers.get('apikey') !== 'anon-key') wrong.push('the person is asked with the wrong key');
      const who = TOKENS[request.headers.get('Authorization')?.replace('Bearer ', '') ?? '']; return new Response(JSON.stringify(who ? { id: who, email: 'x@example.test' } : { msg: 'invalid JWT' }), { status: who ? 200 : 401, headers: { 'Content-Type': 'application/json' } }); }
    const table = url.pathname.replace('/rest/v1/', ''); calls += 1; const turn = calls; seen.push(`${method} ${table}`);
    if (options.cut && turn === options.cut.at && options.cut.how === 'before') throw new TypeError('network');
    if (options.cut && turn === options.cut.at && options.cut.how === 'error') return failure(500, '57014');
    if (request.headers.get('apikey') !== 'service-key') wrong.push(`${method} ${table} without the service key`);
    if (NEVER.includes(table)) wrong.push(`${method} ${table}`);
    if (!/^eq\.[0-9a-f-]{36}$/.test(url.searchParams.get('user_id') ?? '')) wrong.push(`${method} ${table} without whose`);
    if (options.missing?.includes(table)) return failure(404, options.missingCode ?? '42P01');
    if (options.denied === table) return failure(403, '42501');
    let rows = tables[table].filter(row => [...url.searchParams].every(([name, said]) => ['select', 'order', 'limit', 'offset', 'columns'].includes(name) ? true
      : name === 'or' ? said.replace(/^\(|\)$/g, '').split(',').some(part => { const dot = part.indexOf('.'); return test(row, part.slice(0, dot), part.slice(dot + 1)); }) : test(row, name, said)));
    const total = rows.length, exact = (request.headers.get('Prefer') ?? '').includes('count=exact'); let text: string | null = null;
    if (method === 'GET') { const order = url.searchParams.get('order'); if (order) { if (order !== 'id.asc') throw new Error(order); rows = [...rows].sort((a, b) => a.id < b.id ? -1 : 1); }
      const pick = (url.searchParams.get('select') ?? '*').split(',').map(part => part.trim()); rows = rows.slice(0, Math.min(1000, Number(url.searchParams.get('limit') ?? 1000)));
      text = JSON.stringify(rows.map(row => Object.fromEntries(pick.map(name => [name, row[name]])))); if (pick.includes('place_details')) options.read?.(rows); }
    else if (method === 'PATCH') { writes += 1; const change = JSON.parse(await request.text()); for (const row of rows) { if ('user_id' in change || 'id' in change) wrong.push('changes whose it is'); Object.assign(row, change); } }
    else if (method === 'DELETE') { writes += 1; tables[table] = tables[table].filter(row => !rows.includes(row)); }
    else throw new Error(method);
    if (options.cut && turn === options.cut.at && options.cut.how === 'after') throw new TypeError('network');
    return new Response(text, { status: method === 'GET' ? 200 : 204, headers: { 'Content-Type': 'application/json', 'Content-Range': `${total ? `0-${Math.max(0, rows.length - 1)}` : '*'}/${exact ? total : '*'}` } });
  };
  return { answer, seen, wrong, writes: () => writes, calls: () => calls };
};
const body = (value: unknown) => typeof value === 'string' ? value : JSON.stringify(value);
/** One question to the function, with the network replaced while it lasts. */
const ask = async (fake: ReturnType<typeof server>, asked: unknown, { token = 'token-ana', method = 'POST', ...extra }: { token?: string | null; method?: string; now?: () => number; budgetMs?: number; rowsPerCall?: number } = {}) => {
  const real = globalThis.fetch, quiet = console.error; console.error = () => undefined; globalThis.fetch = (input, init) => fake.answer(new Request(input as Request, init));
  try { const handle = createStartOver216({ ...dependencies216(createClient, name => ENV[name]), ...extra });
    const response = await handle(new Request('https://fake.test/functions/v1/matchrim-start-over', { method, headers: { 'Content-Type': 'application/json', ...(token === null ? {} : { Authorization: `Bearer ${token}` }) }, ...(method === 'POST' ? { body: body(asked) } : {}) }));
    const text = await response.text(); return { status: response.status, allow: response.headers.get('Allow'), cache: response.headers.get('Cache-Control'), text, said: text ? JSON.parse(text) as { done?: boolean; left?: number; counts?: Record<string, number>; removed?: Record<string, number>; skipped?: string[]; error?: string; message?: string } : {} }; }
  finally { globalThis.fetch = real; console.error = quiet; } };
const of = (tables: Record<string, Row[]>, owner: string) => Object.fromEntries(Object.entries(tables).map(([table, rows]) => [table, rows.filter(row => row.user_id === owner)]));
const test = (name: string, run: () => Promise<void>) => Deno.test({ name, fn: run, sanitizeOps: false, sanitizeResources: false });
const finish = async (tables: Record<string, Row[]>, asked: unknown, extra = {}) => { for (let turn = 1; turn <= 60; turn += 1) { const fake = server(tables), { said, status } = await ask(fake, asked, extra); same(fake.wrong, [], 'orders'); ok(status === 200, `status ${status}`); if (said.done) return turn; } throw new Error('it never ends'); };
const CLEAN = (row: Row) => row.rating === null && row.use_for_profile_training === false && row.matchrim_affinity === null && !Object.keys(row.place_details as object ?? {}).some(key => (OPINION216 as readonly string[]).includes(key));

test('without a person, or with something unknown, nothing is asked of the store', async () => {
  const tables = store(), before = JSON.stringify(tables);
  for (const [asked, options, status] of [[{ choice: 'all' }, { token: null }, 401], [{ choice: 'all' }, { token: 'token-of-nobody' }, 401], [{ choice: 'all' }, { token: 'anon-key' }, 401], [{ choice: 'all', user_id: BEA }, {}, 400], [{ choice: 'all', userId: BEA }, {}, 400], [{ choice: 'wines' }, {}, 400], [{}, {}, 400],
    ['', {}, 400], ['nada', {}, 400], ['[]', {}, 400], ['null', {}, 400], [{ choice: 'all', untasted: true }, {}, 400], [{ choice: 'taste', untasted: 'yes' }, {}, 400], [{ choice: 'taste', count: false }, {}, 400], [{ choice: 'taste', count: 1 }, {}, 400], [{ choice: ['all'] }, {}, 400],
    [`{"choice":"all"${' '.repeat(1100)}}`, {}, 400], [undefined, { method: 'GET' }, 405], [undefined, { method: 'DELETE' }, 405], [undefined, { method: 'PUT' }, 405]] as Array<[unknown, Record<string, unknown>, number]>) {
    const fake = server(tables), answer = await ask(fake, asked, options); same(answer.status, status, `status of ${JSON.stringify(asked)}`); same(answer.said.done, false, 'not done'); same(fake.calls(), 0, 'nothing asked'); ok(answer.cache === 'no-store', 'kept nowhere'); if (status === 405) same(answer.allow, 'POST, OPTIONS', 'allow'); }
  const options = await ask(server(tables), undefined, { method: 'OPTIONS', token: null }); same(options.status, 204, 'options');
  for (const auth of ['down', 'broken'] as const) { const fake = server(tables, { auth }), answer = await ask(fake, { choice: 'all' }); same([answer.status, answer.said.done, fake.calls()], [503, false, 0], `who it is cannot be known (${auth})`); }
  same(JSON.stringify(tables), before, 'nothing has changed');
  same(parseStartOver216('{"choice":"taste"}'), { choice: 'taste', untasted: false, count: false }, 'what is understood');
});

test('counting changes nothing and says what there really is', async () => {
  const tables = store(1203, 11), before = JSON.stringify(tables), mine = tables.user_wines.filter(row => row.user_id === ANA), many = (which: (row: Row) => boolean) => mine.filter(which).length;
  for (const choice of ['taste', 'all']) { const fake = server(tables), { said, status } = await ask(fake, { choice, count: true }); same([status, fake.writes(), fake.wrong], [200, 0, []], 'only looks'); ok(said.done === false && said.left! > 0, 'there is something to do');
    same(said.counts, { wines: 1203, collection: many(r => r.status === 'collection'), tasted: many(r => r.status === 'tasted'), wishlist: many(r => r.status === 'wishlist'), rejected: many(r => r.rating === 'not_for_me'), rated: many(r => r.rating !== null), notes: many(r => Boolean(r.personal_note)), tests: 2 }, 'the real numbers, past a thousand'); }
  same(JSON.stringify(tables), before, 'nothing has changed');
});

test('everything: hers goes, and of the other person not a byte', async () => {
  const tables = store(1203, 1100), other = JSON.stringify(of(tables, BEA)), fixed = JSON.stringify(NEVER.map(table => tables[table])), fake = server(tables), { said, status } = await ask(fake, { choice: 'all' });
  same([status, said.done, said.left, fake.wrong], [200, true, 0, []], 'done'); same(said.removed, { recommendations: 2, tests: 2, wines: 1203, restaurants: 2, questions: 2, preferences: 2, diet: 2 }, 'what it says it removed');
  for (const table of ['user_wines', ...OTHER]) same(tables[table].filter(row => row.user_id === ANA).length, 0, table);
  same(JSON.stringify(of(tables, BEA)), other, 'the other person'); same(JSON.stringify(NEVER.map(table => tables[table])), fixed, 'the account and the shared tables');
  same(fake.seen.filter(line => line.startsWith('DELETE')).slice(0, 3), ['DELETE wine_recommendations', 'DELETE quiz_results', 'DELETE user_wines'], 'in this order');
  const again = server(tables), twice = await ask(again, { choice: 'all' }); same([twice.said.done, twice.said.removed?.wines], [true, 0], 'twice is the same');
  const counted = await ask(server(tables), { choice: 'all', count: true }); same([counted.said.done, counted.said.left, counted.said.counts?.wines], [true, 0, 0], 'and so it is when it is looked at again');
});

test('only the opinions: the wine, its note, its day, its price and its place stay', async () => {
  for (const untasted of [false, true]) { const tables = store(1203, 40), other = JSON.stringify(of(tables, BEA)), before = new Map(tables.user_wines.map(row => [row.id, structuredClone(row)])), STAY = [...NEVER, 'liquid_intelligence_queries', 'dietary_preferences'], fixed = JSON.stringify(STAY.map(table => tables[table]));
    const turns = await finish(tables, { choice: 'taste', untasted }); ok(turns > 2, 'in several times'); const mine = tables.user_wines.filter(row => row.user_id === ANA); same(mine.length, 1203, 'no wine has gone');
    for (const row of mine) { const was = before.get(row.id)!, details = was.place_details && Object.fromEntries(Object.entries(was.place_details as object).filter(([key]) => !(OPINION216 as readonly string[]).includes(key))), moved = untasted && was.status === 'tasted';
      same(row, { ...was, rating: null, use_for_profile_training: false, matchrim_affinity: null, place_details: details, ...(moved ? { status: 'wishlist', consumption_date: null } : {}) }, 'only what was said of it'); }
    same(['quiz_results', 'wine_recommendations', 'wine_preferences'].map(table => tables[table].filter(row => row.user_id === ANA).length), [0, 0, 0], 'the test and the tastes she declared');
    same(tables.restaurant_matchrim_sessions.filter(row => row.user_id === ANA).map(row => [row.restaurant_name, row.matchrim_code, row.matchrim_profile]), [['Bar Goya', '', {}], ['Bar Goya', '', {}]], 'the restaurants stay, without the copy of her taste'); same(JSON.stringify(of(tables, BEA)), other, 'the other person'); same(JSON.stringify(STAY.map(table => tables[table])), fixed, 'the rest'); }
});

test('cut at any order, before or after it arrives, and asked again: it ends the same', async () => {
  let tried = 0;
  for (const asked of [{ choice: 'all' }, { choice: 'taste' }, { choice: 'taste', untasted: true }]) { const whole = store(), other = JSON.stringify(of(whole, BEA)), plain = server(whole); ok((await ask(plain, asked)).said.done, 'whole'); const end = JSON.stringify(whole);
    for (const how of ['before', 'after', 'error'] as const) for (let at = 1; at <= plain.calls(); at += 1) { const tables = store(), fake = server(tables, { cut: { at, how } }), cut = await ask(fake, asked); tried += 1;
      same([cut.status, cut.said.done], [502, false], `cut at ${at} (${how}) is not done`); ok(!cut.text.includes('private words'), 'nor tells what the database said'); same(JSON.stringify(of(tables, BEA)), other, 'the other person');
      const wines = tables.user_wines.filter(row => row.user_id === ANA); if (asked.choice === 'all') ok(wines.length === 23 || !tables.quiz_results.some(row => row.user_id === ANA), 'never a taste without its wines');
      await finish(tables, asked); same(JSON.stringify(tables), end, `cut at ${at} (${how})`); } }
  ok(tried > 150, `tried ${tried}`); console.log(`      ${tried} cuts`);
});

test('it stops in time and says how many are left', async () => {
  const tables = store(140, 5), fake = server(tables); let clock = 0;
  const { said } = await ask(fake, { choice: 'taste' }, { now: () => (clock += 1000), budgetMs: 12_000 }); ok(said.done === false && said.left! > 0, 'not finished'); ok(tables.user_wines.filter(row => row.user_id === ANA).every(row => row.rating === null), 'the ratings went first');
  let left = said.left!, turns = 0; for (;;) { clock = 0; const next = await ask(server(tables), { choice: 'taste' }, { now: () => (clock += 1000), budgetMs: 12_000 }); turns += 1; ok(next.said.left! < left, 'always fewer'); left = next.said.left!; if (next.said.done) break; }
  ok(turns > 1 && tables.user_wines.filter(row => row.user_id === ANA).every(CLEAN), 'and it ends');
  const late = store(), none = await ask(server(late), { choice: 'all' }, { budgetMs: 0 }); same(none.said.done, false, 'without time, nothing is said to be done'); same(JSON.stringify(late), JSON.stringify(store()), 'nor done');
});

test('a table that is not in production does not stop the rest; any other error is a failure', async () => {
  for (const missingCode of ['42P01', 'PGRST205']) { const missing = ['wine_recommendations', 'restaurant_matchrim_sessions', 'liquid_intelligence_queries', 'wine_preferences', 'dietary_preferences'], tables = store(), answer = await ask(server(tables, { missing, missingCode }), { choice: 'all' });
    same([answer.status, answer.said.done, [...answer.said.skipped!].sort()], [200, true, [...missing].sort()], 'done, and it says which'); same([tables.user_wines, tables.quiz_results].map(rows => rows.filter(row => row.user_id === ANA).length), [0, 0], 'the rest went'); }
  { const missing = ['wine_recommendations', 'restaurant_matchrim_sessions', 'wine_preferences'], answer = await ask(server(store(), { missing }), { choice: 'taste' }); same([answer.status, answer.said.done, [...answer.said.skipped!].sort()], [200, true, [...missing].sort()], 'nor with the opinions alone'); }
  for (const table of ['user_wines', 'quiz_results']) { const answer = await ask(server(store(), { missing: [table] }), { choice: 'all' }); same([answer.status, answer.said.done], [502, false], `${table} is needed`); }
  for (const denied of ['user_wines', ...OTHER]) for (const count of [undefined, true]) { if (count && denied !== 'user_wines' && denied !== 'quiz_results') continue; const answer = await ask(server(store(), { denied }), { choice: 'all', count }); same([answer.status, answer.said.done, answer.said.error], [502, false, 'start_over_failed'], `no permission on ${denied}`); }
  const bare = createStartOver216(dependencies216(createClient, () => undefined)), quiet = console.error; console.error = () => undefined; const response = await bare(new Request('https://fake.test', { method: 'POST', headers: { Authorization: 'Bearer token-ana' }, body: '{"choice":"all"}' })); console.error = quiet; same(response.status, 503, 'not configured');
});

test('rated again from another phone while its details were on their way: what that one wrote is not replaced by what was read before', async () => {
  const tables = store(12, 3); let once = true; const fake = server(tables, { read: rows => { if (!once) return; once = false; Object.assign(tables.user_wines.find(row => row.id === rows[0].id)!, { rating: 'love', place_details: { producer: 'Otra bodega', matchrim_rating_at: '2027-01-01' } }); } });
  const first = await ask(fake, { choice: 'taste' }); same([first.status, first.said.done, first.said.left], [200, false, 1], 'one is left, and it is said'); await finish(tables, { choice: 'taste' }); const again = tables.user_wines.filter(row => row.user_id === ANA).sort((a, b) => a.id < b.id ? -1 : 1); ok(again.every(CLEAN), 'and it goes the next time');
  ok(again.some(row => JSON.stringify(row.place_details) === '{"producer":"Otra bodega"}'), 'with what the other phone had written');
});

test('two people at once: each one their own', async () => {
  const tables = store(60, 60), fake = server(tables), [ana, bea] = [await ask(fake, { choice: 'all' }), await ask(fake, { choice: 'taste' }, { token: 'token-bea' })];
  same([ana.said.done, bea.said.done, fake.wrong], [true, true, []], 'both'); same([tables.user_wines.filter(row => row.user_id === ANA).length, tables.user_wines.filter(row => row.user_id === BEA).length], [0, 60], 'hers, gone; the other’s, there'); ok(tables.user_wines.every(CLEAN), 'without opinions');
});
