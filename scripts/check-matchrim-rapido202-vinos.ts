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

// 2. «Alta afinidad»: los mismos vinos y en el mismo orden, con los empates donde estaban.
{ const { cellarDisplayAffinity110, highCellarAffinity202, isHighCellarAffinity110 } = await import('../src/utils/cellarReferenceStyle110'); const { makeCellarCatalogEvidence } = await import('../src/utils/bodegaAffinity');
  type W = Parameters<typeof isHighCellarAffinity110>[0]; let chosen = 0; const level = () => rnd(51) / 10;
  for (let turn = 0; turn < 120; turn += 1) { const snapshot = { profile: { potente: level(), acidez: level(), dulce: level(), tanico: level(), afrutado: level() }, source: 'quiz', samples: null, status: 'ready' } as unknown as Parameters<typeof isHighCellarAffinity110>[1];
    const rows = Array.from({ length: 40 }, (_, id) => { const attributes = { scale: 'winerim-0-5', potencia: rnd(6), acidez: rnd(6), dulzura: rnd(6), taninos: rnd(6), afrutado: rnd(6) }, bare = { name: `Vino ${id}`, producer: 'Casa', vintage: 2019, region: null, country: null };
      return { ...bare, id: String(id), rating: one([null, 'love', 'not_for_me']), sensory_attributes: rnd(5) ? attributes : null, matchrim_affinity: null, place_details: { bodega_sensory_evidence: makeCellarCatalogEvidence(bare as W, 1000 + id, attributes as never) } } as unknown as W; });
    const before = rows.filter(wine => isHighCellarAffinity110(wine, snapshot)).sort((a, b) => (cellarDisplayAffinity110(b, snapshot) ?? 0) - (cellarDisplayAffinity110(a, snapshot) ?? 0)), now = highCellarAffinity202(rows, snapshot);
    assert.equal(now.length, before.length); now.forEach((wine, index) => assert.equal(wine, before[index])); chosen += now.length; }
  assert.ok(chosen > 200); ok(`alta afinidad: lo mismo en 120 bodegas al azar (${chosen} vinos elegidos)`); }

// 3. Hay un guardado pendiente mientras espera o mientras viaja, y deja de haberlo al guardarse.
{ const { isSettling202, settlePendingSave160, stashPendingSave160 } = await import('../src/utils/pendingSave160'); const wine = { name: 'Uno', producer: 'Casa', vintage: 2019 };
  assert.equal(isSettling202('u1'), false); stashPendingSave160(wine as never, 'collection', null); assert.equal(isSettling202('u1'), true);
  let end: (saved: boolean) => void = () => undefined; const sent = settlePendingSave160('u1', () => new Promise<boolean>(resolve => { end = resolve; })); await Promise.resolve(); assert.equal(isSettling202('u1'), true);
  end(true); assert.equal((await sent)?.wine.name, 'Uno'); assert.equal(isSettling202('u1'), false);
  stashPendingSave160(wine as never, 'collection', null); assert.equal(await settlePendingSave160('u1', async () => false), null); assert.equal(isSettling202('u1'), true); assert.equal(isSettling202('u2'), false, 'y solo es de esa persona');
  ok('el guardado pendiente se sabe antes de pedir nada'); }

// 4. La bodega vacía se recuerda una semana, es de esa cuenta y se va con ella.
{ const { DRAFT_PREFIXES198, keepCellar198, noteEmptyCellar202, readCellar198, wasEmptyCellar202 } = await import('../src/utils/privateDraft198'); const now = Date.now(), DAY = 86_400_000;
  noteEmptyCellar202('u1', now); assert.deepEqual([wasEmptyCellar202('u1', now + 6 * DAY), wasEmptyCellar202('u1', now + 8 * DAY), wasEmptyCellar202('u2', now)], [true, false, false]); assert.equal(readCellar198('u1', 'collection', now), null, 'y no es una lista');
  for (let index = 0; index < local.length; index += 1) if (local.key(index)?.includes('empty202')) assert.ok(DRAFT_PREFIXES198.some(prefix => local.key(index)?.startsWith(prefix)));
  keepCellar198('u1', 'collection', [{ id: 'a', name: 'Uno' }], now); assert.equal(readCellar198('u1', 'collection', now)?.at, now, 'la lista guardada lleva su hora'); ok('bodega vacía: una semana, de una sola cuenta, y se borra con ella'); }

// 5. Lo que no se puede perder en la pantalla.
{ const page = file('pages/MyWines.tsx'), item = file('components/NativeCellarItem98.tsx'), more = file('components/MoreWines199.tsx'), warm = file('components/WarmCellar202.tsx'), app = file('App.tsx');
  const has = (text: string, part: string, why: string) => assert.ok(text.includes(part), why);
  has(page, 'sheet={isNative ? () => nativeSheet141(wine) : undefined}', 'la ficha se pide, no se construye para cada fila'); has(page, '{!isNative && <Card key={wine.id}', 'la tarjeta de la web no se crea en iOS');
  has(item, 'sheet = open ? build202?.() : undefined', 'solo con la ficha abierta'); has(item, '{open && <Dialog.Portal>', 'ni se prepara cerrada');
  assert.ok(!/setFilteredWines|applyFilters/.test(page), 'la lista se calcula al pintar'); has(page, '{!isNative && <DropdownMenu>', 'el filtro escondido no se calcula en iOS');
  has(page, "useState<'all' | 'favorites' | 'high_affinity'>('all');\n", 'la web sigue teniendo su filtro'); has(page, 'Alta Afinidad ({wines.filter(w => (w.matchrim_affinity ?? -1) >= 70).length})', 'y su recuento');
  assert.match(more, /STEP199 = 24, MORE202 = 80;/); has(page, 'count + MORE202', 'las siguientes, de 80 en 80'); has(page, 'Math.max(shown199, asked199)', 'el vino que se busca siempre está entre los que se pintan');
  has(page, 'useState<UserWine[]>(start202?.rows ?? [])', 'lo que hay en el teléfono, desde el primer pintado'); has(page, 'start202?.disk ?? null)', 'y si es la lista guardada, se sabe que lo es'); has(page, 'if (listed202.current) setShown199(STEP199);', 'sin esconder al llegar el vino que buscaban');
  // La lista no espera al guardado pendiente, y una lista vacía sí: a quien estrena cuenta no se le dice que su bodega está vacía.
  const start = page.indexOf('if (isNative) { const turn = settleTurn202.current += 1;'), end = page.indexOf('} else void settlePendingSave160', start), flow = page.slice(start, end); assert.ok(start > 0 && end > start);
  assert.ok(flow.indexOf('void loadWines();') < flow.indexOf('settlePendingSave160('), 'primero la lista'); has(flow, 'if (done || held202.current) void loadWines();', 'y otra vez si se guardó algo'); has(flow, 'if (turn !== settleTurn202.current) return;', 'un solo aviso aunque cambien de sección');
  const held = page.indexOf('if (isNative && settling202.current && fresh174.length === 0 && loadedSection134.current !== sectionKey174) { held202.current = true; return; }'); assert.ok(held > 0 && held < page.indexOf('setWines(now => whole199'), 'antes de enseñarla'); has(page, 'if (isCurrent() && !held202.current) setLoading(false);', 'y sigue la rueda');
  has(page.slice(end, end + 400), 'loadWines(); });', 'en la web, como estaba');
  has(page, 'if (coming202.current !== statusFilter) return; coming202.current = null;', 'al cambiar de sección se pide solo la nueva');
  // La lectura en reposo: la misma pregunta que al entrar (para no hacerla dos veces), solo sin copia, y nunca con algo guardado entremedias.
  const ask = page.slice(page.indexOf('export const warmCellar202'), page.indexOf('finally { window.removeEventListener(WRITTEN199, written)')); has(ask, "select('*').eq('user_id', owner).eq('status', 'collection').order('created_at', { ascending: false })", 'la misma pregunta');
  has(page, 'supabase.from("user_wines").select("*").eq("user_id", ownerId)', 'que hace la pantalla'); has(ask, "readCellar198(owner, 'collection') !== null", 'con copia no se pide'); has(ask, '|| changed || known()) return;', 'lo viejo no se apunta'); has(ask, 'localAccount198() !== owner', 'ni lo de otra cuenta');
  has(ask, 'keepCellar198(owner', 'se apunta como lista guardada, con su hora'); assert.ok(!ask.includes('lastSeenWines174.set'), 'nunca como si fuera de ahora'); has(warm, '}, 3000)', 'después del arranque'); has(app, '{Capacitor.isNativePlatform() && <WarmCellar202 />}', 'solo en iOS');
  ok('la pantalla'); }
console.log('Mis vinos 202: todo bien'); };
main().catch(error => { console.error(error); process.exit(1); });
