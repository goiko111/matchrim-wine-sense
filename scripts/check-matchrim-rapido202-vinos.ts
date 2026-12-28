// 202: Mis vinos, más rápido y con lo mismo dentro. Desde el repo: node --import tsx scripts/check-matchrim-rapido202-vinos.ts
import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
const box = () => { const kept = new Map<string, string>(); return { getItem: (key: string) => kept.get(key) ?? null, setItem: (key: string, value: string) => { kept.set(key, String(value)); }, removeItem: (key: string) => { kept.delete(key); }, key: (index: number) => [...kept.keys()][index] ?? null, get length() { return kept.size; } }; };
const local = box(), session = box(); for (const [name, value] of [['localStorage', local], ['sessionStorage', session]] as const) Object.defineProperty(globalThis, name, { value, configurable: true });
let seed = 202; const rnd = (n: number) => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) % n; }, one = <X,>(list: readonly X[]): X => list[rnd(list.length)];
const ok = (text: string) => console.log(`  ok ${text}`), file = (path: string) => readFileSync(new URL(`../src/${path}`, import.meta.url), 'utf8');
const main = async () => {

// 1. El repetido de cada vino: el mismo que buscando en toda la bodega, también entre lo que se ve y lo que está en otras secciones.
{ const { apart191, sameName202, twinOf191 } = await import('../src/utils/twinWines191'); type W = Parameters<typeof twinOf191>[0];
  const names = ['Viña Ardanza', 'VINA ARDANZA', 'Viña  Ardanza.', 'Muga', 'muga ', 'PSI', 'Pago', 'Ño', 'X', '', '***', 'Ostatu', 'Óstatu Blanco', 'constructor', '__proto__'], houses = [null, '', 'Bodegas Muga', 'Muga', 'La Rioja Alta', 'la rioja alta'], colours = [null, 'Tinto', 'Blanco', 'Rosado'], flavours = [null, { potencia: 4, acidez: 3, dulzura: 1, taninos: 4, afrutado: 3 }, { potencia: 2, acidez: 4, dulzura: 1, taninos: 0, afrutado: 4 }];
  const wine = (id: number): W => ({ id: String(id), name: one(names), producer: one(houses), vintage: one([null, 2019, 2020]), rating: null, status: one(['collection', 'wishlist', 'tasted'] as const), quantity: 1, place_details: rnd(3) ? { wine_type: one(colours) } : null, sensory_attributes: one(flavours), grape_varieties: one([null, ['Tempranillo'], ['Viura']]) });
  // Como estaba en la 201 y como se busca ahora en MyWines.
  const whole = (item: W, read: W | undefined) => ({ ...item, sensory_attributes: item.sensory_attributes ?? read?.sensory_attributes });
  const among = (asked: W, rows: readonly W[], read: (id: string) => W | undefined) => { for (let left = rows; ;) { const twin = twinOf191(asked, left); if (!twin || !apart191(whole(asked, read(asked.id)), whole(twin, read(twin.id)))) return twin; left = left.filter(item => item !== twin); } };
  let cases = 0, found = 0; for (let turn = 0; turn < 60; turn += 1) { const all = Array.from({ length: 160 }, (_, id) => wine(id)), here = all.filter(() => rnd(2) === 0).map(item => rnd(3) ? item : { ...item, sensory_attributes: null }), shown = new Set(here.map(item => item.id)), rest = all.filter(item => !shown.has(item.id));
    const find = (id: string) => all.find(row => row.id === id), byName = sameName202(here), others = sameName202(rest), read = new Map(all.map(row => [row.id, row]));
    for (const asked of here) { cases += 1; const before = among(asked, here, find) ?? among(asked, rest, find), now = among(asked, byName(asked), id => read.get(id)) ?? among(asked, others(asked), id => read.get(id)); assert.equal(now, before); if (now) found += 1; } }
  assert.ok(found > 500 && found < cases); ok(`repetidos: el mismo en ${cases} vinos al azar (${found} con repetido)`); }

// 2. Hay un guardado pendiente mientras espera o mientras viaja, y deja de haberlo al guardarse.
{ const { isSettling202, settlePendingSave160, stashPendingSave160 } = await import('../src/utils/pendingSave160'); const wine = { name: 'Uno', producer: 'Casa', vintage: 2019 };
  assert.equal(isSettling202('u1'), false); stashPendingSave160(wine as never, 'collection', null); assert.equal(isSettling202('u1'), true);
  let end: (saved: boolean) => void = () => undefined; const sent = settlePendingSave160('u1', () => new Promise<boolean>(resolve => { end = resolve; })); await Promise.resolve(); assert.equal(isSettling202('u1'), true);
  end(true); assert.equal((await sent)?.wine.name, 'Uno'); assert.equal(isSettling202('u1'), false);
  stashPendingSave160(wine as never, 'collection', null); assert.equal(await settlePendingSave160('u1', async () => false), null); assert.equal(isSettling202('u1'), true); assert.equal(isSettling202('u2'), false, 'y solo es de esa persona');
  ok('el guardado pendiente se sabe antes de pedir nada'); }

// 3. La bodega vacía se recuerda una semana, es de esa cuenta y se va con ella.
{ const { DRAFT_PREFIXES198, keepCellar198, noteEmptyCellar202, readCellar198, wasEmptyCellar202 } = await import('../src/utils/privateDraft198'); const now = Date.now(), DAY = 86_400_000;
  noteEmptyCellar202('u1', now); assert.deepEqual([wasEmptyCellar202('u1', now + 6 * DAY), wasEmptyCellar202('u1', now + 8 * DAY), wasEmptyCellar202('u2', now)], [true, false, false]); assert.equal(readCellar198('u1', 'collection', now), null, 'y no es una lista');
  for (let index = 0; index < local.length; index += 1) if (local.key(index)?.includes('empty202')) assert.ok(DRAFT_PREFIXES198.some(prefix => local.key(index)?.startsWith(prefix)));
  keepCellar198('u1', 'collection', [{ id: 'a', name: 'Uno' }], now); assert.equal(readCellar198('u1', 'collection', now)?.at, now, 'la lista guardada lleva su hora'); ok('bodega vacía: una semana, de una sola cuenta, y se borra con ella'); }

// 4. Lo que no se puede perder en la pantalla.
{ const page = file('pages/MyWines.tsx'), item = file('components/NativeCellarItem98.tsx'), more = file('components/MoreWines199.tsx'), warm = file('components/WarmCellar202.tsx'), app = file('App.tsx');
  const has = (text: string, part: string, why: string) => assert.ok(text.includes(part), why);
  has(page, 'sheet={isNative ? () => { sheet202.current = wine.id; return nativeSheet141(wine); } : undefined}', 'la ficha se pide, no se construye para cada fila'); has(page, '{!isNative && <Card key={wine.id}', 'la tarjeta de la web no se crea en iOS');
  has(item, 'sheet = open ? build202?.() : undefined', 'solo con la ficha abierta'); has(item, '{open && <Dialog.Portal>', 'ni se prepara cerrada');
  assert.ok(!/setFilteredWines|applyFilters/.test(page), 'la lista se calcula al pintar'); has(page, '{!isNative && <DropdownMenu>', 'el filtro escondido no se calcula en iOS');
  has(page, "useState<'all' | 'favorites' | 'high_affinity'>('all');\n", 'la web sigue teniendo su filtro'); has(page, 'Alta Afinidad ({wines.filter(w => (w.matchrim_affinity ?? -1) >= 70).length})', 'y su recuento'); has(page, 'wines.filter(w => isHighCellarAffinity110(w, scoring202))', 'con la misma idea de afinidad alta que el resto de la app');
  assert.match(more, /STEP199 = 24, MORE202 = 80;/); has(page, 'count + MORE202', 'las siguientes, de 80 en 80'); has(page, 'drawn203(filteredWines, shown199, asked199) : filteredWines).map(', 'el vino que se busca siempre está entre los que se pintan (203: él solo, no todos los de antes)');
  has(page, 'useState<UserWine[]>(start202?.rows ?? [])', 'lo que hay en el teléfono, desde el primer pintado'); has(page, 'start202?.disk ?? null)', 'y si es la lista guardada, se sabe que lo es'); has(page, 'if (listed202.current) { setShown199(STEP199); sheet202.current = null; }', 'sin esconder al llegar el vino que buscaban');
  // La lista no espera al guardado pendiente, y una lista vacía sí: a quien estrena cuenta no se le dice que su bodega está vacía.
  const start = page.indexOf('if (isNative) { const turn = settleTurn202.current += 1;'), end = page.indexOf('} else void settlePendingSave160', start), flow = page.slice(start, end); assert.ok(start > 0 && end > start);
  assert.ok(flow.indexOf('void loadWines();') < flow.indexOf('settlePendingSave160('), 'primero la lista'); assert.match(flow, /'waits202' \}\);\s+void loadWines\(\); \}\);/, 'y otra vez al acabar el guardado, también si falló: pudo guardarse y perderse solo la respuesta'); has(flow, 'if (turn !== settleTurn202.current) return;', 'un solo aviso aunque cambien de sección');
  const held = page.indexOf('if (isNative && settling202.current && fresh174.length === 0 && loadedSection134.current !== sectionKey174) { held202.current = true; return; }'); assert.ok(held > 0 && held < page.indexOf('setWines(now => whole199'), 'antes de enseñarla'); has(page, 'if (isCurrent() && !held202.current) setLoading(false);', 'y sigue la rueda');
  has(page.slice(end, end + 400), 'loadWines(); });', 'en la web, como estaba');
  has(page, 'if (coming202.current !== statusFilter) return; coming202.current = null;', 'al cambiar de sección se pide solo la nueva');
  // La lectura en reposo: lo mismo que al entrar, con otra dirección (abajo, 5), solo sin copia, y nunca con algo guardado entremedias.
  const ask = page.slice(page.indexOf('export const warmCellar202'), page.indexOf('finally { window.removeEventListener(WRITTEN199, written)')); has(ask, "readCellar198(owner, 'collection') !== null", 'con copia no se pide'); has(ask, '|| changed || known()) return;', 'lo viejo no se apunta'); has(ask, 'localAccount198() !== owner', 'ni lo de otra cuenta');
  has(ask, 'keepCellar198(owner', 'se apunta como lista guardada, con su hora'); assert.ok(!ask.includes('lastSeenWines174.set'), 'nunca como si fuera de ahora'); has(warm, '}, 3000)', 'después del arranque'); has(app, '{Capacitor.isNativePlatform() && <WarmCellar202 />}', 'solo en iOS');
  ok('la pantalla'); }

// 5. La lectura en reposo, de verdad: el código de la pantalla con la red de mentira y la memoria de lecturas del teléfono.
{ const page = file('pages/MyWines.tsx'), from = page.indexOf('export const warmCellar202'), { transform } = await import('esbuild'), { PostgrestClient } = await import('@supabase/postgrest-js');
  const { createReadCache174 } = await import('../src/utils/readCache174'), { allRows199 } = await import('../src/utils/allRows199'), draft = await import('../src/utils/privateDraft198');
  const { code } = await transform(page.slice(from, page.indexOf('const MyWines = () =>', from)).replace('export const warmCellar202 =', 'const warm ='), { loader: 'ts' });
  const phone = (owner: string, many: number, hang: () => boolean) => { const asked: string[] = [], all = Array.from({ length: many }, (_, id) => ({ id: String(id).padStart(5, '0'), name: `Vino ${id}` }));
    const net = createReadCache174((async (input: RequestInfo | URL) => { const url = new URL(String(input instanceof Request ? input.url : input)); asked.push(url.search); if (hang()) return new Promise<Response>(() => undefined);
      const start = Number(url.searchParams.get('offset') ?? 0), size = Math.min(1000, Number(url.searchParams.get('limit') ?? 1000)); return new Response(JSON.stringify(all.slice(start, start + size)), { status: 200, headers: { 'content-type': 'application/json' } }); }) as typeof fetch);
    const supabase = new PostgrestClient('http://localhost/rest/v1', { fetch: net.fetch }), names = { Capacitor: { isNativePlatform: () => true }, offline198: () => false, localAccount198: () => owner, lastSeenWines174: new Map(), WRITTEN199: 'w', window: new EventTarget(), normalizeUserWine: <T,>(wine: T) => wine, allRows199, supabase, ...draft };
    const warm = new Function(...Object.keys(names), `${code}; return warm;`)(...Object.values(names)) as (owner: string) => Promise<void>;
    return { asked, warm: () => warm(owner), screen: () => supabase.from('user_wines').select('*').eq('user_id', owner).eq('status', 'collection').order('created_at', { ascending: false }) }; };
  const page199 = /supabase\.from\("user_wines"\)\.select\("\*"\)\.eq\("user_id", ownerId\);[\s\S]+?query\.eq\("status", "collection"\)[\s\S]+?await query\.order\("created_at", \{ ascending: false \}\)/; assert.match(page, page199, 'la pregunta de la pantalla es la que se prueba aquí');
  let mute = true; const stuck = phone('h1', 4, () => mute); void stuck.warm(); await new Promise(done => setTimeout(done, 20)); assert.equal(stuck.asked.length, 1); mute = false;
  const seen = await Promise.race([stuck.screen().then(({ data }) => data?.length), new Promise(done => setTimeout(done, 1000, 'colgada'))]); assert.equal(seen, 4, 'si se queda colgada, la pantalla no se cuelga con ella');
  for (const [many, asks] of [[24, 1], [999, 1], [1000, 3], [1200, 3]] as const) { const one = phone(`m${many}`, many, () => false); await one.warm(); assert.equal(draft.readCellar198(`m${many}`, 'collection')?.total, many, `${many}: el total es el de verdad`); assert.equal(one.asked.length, asks); }
  ok('la lectura en reposo: no cuelga la pantalla y cuenta todos los vinos'); }

// 6. Una ficha abierta sigue entre las que se pintan aunque la lista nueva la baje de puesto.
{ const [, at, asked] = file('pages/MyWines.tsx').match(/at202 = ([^,]+), asked199 = ([^;]+);/) ?? []; assert.ok(at && asked);
  const drawn = new Function('openOwn197', 'sheet202', 'filteredWines', 'shown199', 'rated204 = { current: null }', `const at202 = ${at}, asked199 = ${asked}; return Math.max(shown199, asked199);`) as (own: { current: string | null }, sheet: { current: string | null }, list: { id: string }[], shown: number) => number;
  const list = Array.from({ length: 180 }, (_, id) => ({ id: `w${id + 1}` })), more = (n: number) => [...Array.from({ length: n }, (_, id) => ({ id: `n${id}` })), ...list], none = { current: null };
  for (const place of [10, 24, 25, 50, 180]) for (const added of [0, 1, 30]) { const id = { current: `w${place}` }, shown = Math.max(24, place);
    assert.ok(drawn(id, none, list, 24) >= place, 'al llegar'); assert.ok(drawn(none, id, more(added), shown) >= place + added, `puesto ${place} y ${added} nuevos`); }
  assert.equal(drawn(none, none, list, 24), 24); assert.equal(drawn(none, { current: 'borrado' }, list, 24), 24); ok('la ficha abierta no se cierra al llegar vinos nuevos'); }
console.log('Mis vinos 202: todo bien'); };
main().catch(error => { console.error(error); process.exit(1); });
