// 201: guardar una sola vez, y la hora del teléfono. node --import tsx scripts/check-matchrim-guardar201.ts
import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
let count = 0, bad = 0; const same = (name: string, got: unknown, want: unknown) => { count += 1; try { assert.deepEqual(got, want); } catch { bad += 1; console.error(`FALLA ${name}: ${JSON.stringify(got)}`); } };
const file = (path: string) => readFileSync(new URL(`../src/${path}`, import.meta.url), 'utf8'), g = globalThis as unknown as Record<string, unknown>;
const box = () => { const kept = new Map<string, string>(); return { getItem: (key: string) => kept.get(key) ?? null, setItem: (key: string, value: string) => { kept.set(key, String(value)); }, removeItem: (key: string) => { kept.delete(key); }, clear: () => kept.clear() }; };
const local = box(), session = box(); Object.defineProperty(g, 'localStorage', { value: local, configurable: true }); Object.defineProperty(g, 'sessionStorage', { value: session, configurable: true });
const main = async () => {
  const { newId201 } = await import('../src/utils/newId201'), V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/, whole = globalThis.crypto;
  Object.defineProperty(g, 'crypto', { value: { getRandomValues: (list: Uint8Array) => whole.getRandomValues(list) }, configurable: true });
  const ids = Array.from({ length: 200 }, newId201); same('un identificador válido también sin randomUUID (iOS 15.0 a 15.3)', [ids.every(id => V4.test(id)), new Set(ids).size], [true, 200]);
  Object.defineProperty(g, 'crypto', { value: whole, configurable: true });
  same('nadie llama a randomUUID sin mirar antes si existe', ['pages/MyWines.tsx', 'pages/Restaurant.tsx', 'utils/restaurantSession91.ts', 'components/ImportWines199.tsx', 'components/NativeSaveChoice142.tsx'].filter(path => file(path).includes('randomUUID')), []);

  const { stashPendingSave160, peekPendingSave160, pendingLine196, savedLine201, settlePendingSave160 } = await import('../src/utils/pendingSave160');
  const wine = (name: string) => ({ name, producer: 'Casa', vintage: 2019 });
  stashPendingSave160(wine('Uno'), 'tasted', 'love'); stashPendingSave160(wine('Dos'), 'wishlist', null); stashPendingSave160(wine('Dos'), 'collection', null);
  same('elegidos sin cuenta: se guardan los dos, el repetido una vez y con lo último dicho', [peekPendingSave160()?.wine.name, JSON.parse(session.getItem('matchrim.pending_save160')!).map((item: { wine: { name: string }; place: string }) => `${item.wine.name}:${item.place}`)], ['Dos', ['Dos:collection', 'Uno:tasted']]);
  let during: unknown = null; const cut = await settlePendingSave160('u1', async () => { during = JSON.parse(local.getItem('matchrim.pending_retry196')!).length; return false; });
  same('mientras no conste guardado, sigue en el teléfono', [during, cut, pendingLine196('u1'), session.getItem('matchrim.pending_save160')], [2, null, '2 vinos aún no se han guardado. Lo volveremos a intentar al abrir Mis vinos.', null]);
  same('y solo es de esa persona', [pendingLine196('u2'), await settlePendingSave160('u2', async () => true)], [null, null]);
  const half = await settlePendingSave160('u1', async (_user, item) => item.wine.name === 'Uno'); same('uno llega y otro no: se dice de cada uno', [half && savedLine201(half), pendingLine196('u1')], ['«Uno» guardado en tus vinos', '«Dos» aún no se ha guardado. Lo volveremos a intentar al abrir Mis vinos.']);
  stashPendingSave160(wine('Tres'), 'wishlist', null); const all = await settlePendingSave160('u1', async () => true); same('guardados los dos, ya no queda nada', [all && savedLine201(all), pendingLine196('u1'), local.getItem('matchrim.pending_retry196')], ['«Tres» y 1 vino más guardados en tus vinos', null, null]);
  for (let turn = 0; turn < 14; turn += 1) stashPendingSave160(wine(`Vino ${turn}`), 'wishlist', null); same('como mucho diez', JSON.parse(session.getItem('matchrim.pending_save160')!).length, 10); await settlePendingSave160('u1', async () => true);

  // El mismo vino elegido dos veces, con y sin cuenta: una sola entrada y ninguna valoración perdida.
  const twice = async (before: ['wishlist' | 'tasted', 'love' | null], after: ['wishlist' | 'tasted', 'love' | null]) => { stashPendingSave160(wine('Doble'), ...before); await settlePendingSave160('u1', async () => false); stashPendingSave160(wine('Doble'), ...after);
    const sent: string[] = []; await settlePendingSave160('u1', async (_user, item) => { sent.push(`${item.place}:${item.rating}`); return true; }); return [sent, pendingLine196('u1')]; };
  same('esperaba en Por probar y luego gustó: se guarda la valoración', await twice(['wishlist', null], ['tasted', 'love']), [['tasted:love'], null]);
  same('ya gustó y luego se elige Por probar: la valoración no se pierde', await twice(['tasted', 'love'], ['wishlist', null]), [['tasted:love'], null]);
  stashPendingSave160({ ...wine('Casa'), type: 'tinto' }, 'wishlist', null); stashPendingSave160({ ...wine('Casa'), type: 'blanco' }, 'wishlist', null); const colours: unknown[] = []; await settlePendingSave160('u1', async (_user, item) => { colours.push(item.wine.type); return true; });
  same('el tinto y el blanco del mismo nombre son dos', colours.sort(), ['blanco', 'tinto']);

  // La hora: el servidor dice cuándo acaba la sesión con SU reloj.
  const { soon198, sameUser198 } = await import('../src/utils/keptSession198'), KEY = 'sb-prueba-auth-token', now = () => Math.floor(Date.now() / 1000), put = (left: number) => local.setItem(KEY, JSON.stringify({ access_token: 'a', refresh_token: 'r', expires_in: 3600, expires_at: now() + left, user: { id: 'u1' } })), left = () => JSON.parse(local.getItem(KEY)!).expires_at;
  put(3600); await soon198(async () => 1, 0, KEY)(); same('una sesión recién dada se queda como está', left() - now() > 3590, true);
  put(3600 + 7200); await soon198(async () => 1, 0, KEY)(); same('si le queda más de lo que dura, se dio con otra hora: se renueva', left(), 1);
  const me = { id: 'u1', updated_at: '1', user_metadata: { a: 1 } }; same('una renovación no es otra persona, y otra cuenta sí', [sameUser198(me as never, { ...me, updated_at: '2' } as never), sameUser198(me as never, { ...me, id: 'u2' } as never)], [true, false]);
  same('la duración se cuenta con el reloj del teléfono al entrar, al registrarse y al renovar', [/\(\?:token\|signup\|verify\)/.test(file('utils/keptSession198.ts')), /expires_at: Math\.floor\(Math\.min\(asked, Date\.now\(\)\) \/ 1000\) \+ given\.expires_in/.test(file('utils/keptSession198.ts'))], [true, true]);

  const cellar = file('pages/MyWines.tsx'), choice = file('components/NativeSaveChoice142.tsx'), menu = file('components/wine-import/WineMenuScanner.tsx'), dish = file('components/wine-import/FoodPairingScanner.tsx');
  same('el formulario guarda con un identificador propio y, si ya estaba, corrige esa misma fila', [/\.\.\.\(isNative \? \{ id: mine201 \} : \{\}\)/.test(cellar), /error\?\.code === '23505'/.test(cellar), /if \(sending201\.current === mine201\) return;/.test(cellar)], [true, true, true]);
  same('los guardados del mismo vino van en fila', [/inLine201\(userId, wine\.name/.test(choice), /turn201\(wineLine201\(ownerId/.test(menu), /turn201\(wineLine201\(user\.id/.test(dish), /inLine201\(turn, wine\.nombre/.test(file('components/wine-import/MultiWineLabelScanner.tsx'))], [true, true, true, true]);
  const { ends201, inLine201, turn201, wineLine201 } = await import('../src/utils/turn201'), order: string[] = [], wait = (ms: number) => new Promise<void>(done => { setTimeout(done, ms); });
  await Promise.all([inLine201('u1', 'Uno', async () => { order.push('a'); await wait(30); order.push('a fin'); }), inLine201('u1', ' Uno ', async () => { order.push('b'); }), inLine201('u1', 'Dos', async () => { order.push('c'); }), inLine201('u2', 'Uno', async () => { order.push('d'); })]);
  same('en fila los del mismo vino y persona; los demás no esperan', order, ['a', 'c', 'd', 'a fin', 'b']);
  same('uno que falla deja pasar al siguiente', [await inLine201('u1', 'Tres', async () => { throw new Error('x'); }).catch(() => 'falla'), await inLine201('u1', 'Tres', async () => 'pasa')], ['falla', 'pasa']);
  void turn201(wineLine201('u1', 'Colgado')); const since = Date.now(), end = await turn201(wineLine201('u1', 'Colgado'), 40); end(); same('uno colgado no hace esperar para siempre', Date.now() - since < 1000, true);
  const was201 = ends201(wineLine201('u1', 'Cuenta')); await inLine201('u1', 'Cuenta', async () => 1); await inLine201('u1', 'Cuenta', async () => { throw new Error('x'); }).catch(() => 0);
  same('se sabe cuántas veces ha terminado de guardarse un vino, y solo ese', [ends201(wineLine201('u1', 'Cuenta')) - was201, ends201(wineLine201('u2', 'Cuenta'))], [2, 0]);
  same('el lote vuelve a mirar la botella que se ha guardado mientras esperaba, aunque siga en pantalla', /!isCurrent\(\) \|\| ends\(wine\) !== before201\[index\]/.test(file('components/wine-import/MultiWineLabelScanner.tsx')), true);
  same('un guardado de fuera no corta la lista que viene de camino: se lee otra vez al llegar', [/if \(reading201\.current\) again201\.current = true; else reload198\.current\(\)/.test(cellar), /if \(again201\.current && isCurrent\(\)\) void loadWines\(\)/.test(cellar)], [true, true]);
  same('valorar no obliga a leer la lista dos veces', [/listed201 = true; await loadWines\(\)/.test(cellar), /action\.finish\(listed201\)/.test(cellar)], [true, true]);
  same('la carta y el plato miran primero si ya está, y sin conexión lo dicen', [menu, dish].map(text => [/Todavía no se ha guardado: no hay conexión/.test(text), /if \(isNative && !(?:saved|existingId)\)/.test(text)]), [[true, true], [true, true]]);
  same('en el restaurante quedan los tres botones, con el sitio y el precio', [/\{!Capacitor\.isNativePlatform\(\) && <Button\s+onClick=\{\(\) => saveWinerimWineToMyWines/.test(file('pages/UseMatchrim.tsx')), /seen201=\{\{ place/.test(file('pages/UseMatchrim.tsx')), /consumption_place: wine\.seen201\.place/.test(choice)], [true, true, true]);
  same('un toque en el aviso no llega a lo de debajo', /\[data-sonner-toast\]:not\(\[data-visible=\"false\"\]\) \{ pointer-events: auto; \}/.test(file('index.css')) && /stopPropagation/.test(file('components/AccountNotifications.tsx')), true);
  const scan = file('pages/Scan.tsx'), shelf = file('components/wine-import/MultiWineLabelScanner.tsx'), auth = file('contexts/AuthContext.tsx');
  same('sin cuenta, guardar una foto lleva a entrar', /localAccount198\(\) === \(user\?\.id \?\? null\)/.test(scan), true);
  same('un lote de la foto espera al anterior, y al salir se mira cada botella', [/batches201\.set\(turn/.test(shelf), /if \(!seen\) return \{ status: 'rejected' \}/.test(shelf)], [true, true]);
  same('la carta sigue guardando al salir, y apunta el color leído', [/if \(localAccount198\(\) !== ownerId\) return;/.test(menu), /scanned_type: wine\.tipo/.test(menu)], [true, true]);
  same('tras una renovación fallida o lenta se relee lo que faltaba', /waiting198\.current \|\| missed201\.current/.test(auth), true);
  same('el sitio y el precio, solo al querer probarlo o (207) si lo ha pedido', /wine\.seen201 && \(place === 'wishlist' \|\| wine\.drunk207\)/.test(choice), true);
  same('corregir el color mientras llega la ficha la descarta', /winerimRejected198\(now\) \|\| otherColour\(now\)/.test(cellar), true);
  if (bad) process.exit(1); console.log(`check-matchrim-guardar201: ${count} comprobaciones`); };
void main();
