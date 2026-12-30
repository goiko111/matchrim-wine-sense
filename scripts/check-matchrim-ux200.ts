// 200: lo que se abre al pie de la pantalla, se ve.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
let count = 0; const same = (name: string, got: unknown, want: unknown) => { count += 1; assert.deepEqual(got, want, name); };
const { moveToShow200, installShowOpened200 } = await import('../src/utils/showOpened200');

const view = { top: 60, bottom: 760 };
same('lo que ya se ve entero no mueve la página', moveToShow200({ top: 200, bottom: 700 }, { top: 200, bottom: 244 }, view), 0);
same('lo que queda debajo de las pestañas sube lo justo', moveToShow200({ top: 700, bottom: 960 }, { top: 700, bottom: 744 }, view), 200);
same('lo que no cabe entero deja arriba el botón que se tocó', moveToShow200({ top: 700, bottom: 2100 }, { top: 700, bottom: 744 }, view), 640);
same('un bloque alto con el botón al final no lo esconde por arriba', moveToShow200({ top: -300, bottom: 1300 }, { top: 640, bottom: 684 }, view), 540);
same('un botón ya pegado arriba no baja la página', moveToShow200({ top: 40, bottom: 1300 }, { top: 40, bottom: 84 }, view), 0);

// Un documento de mentira: el toque se mira antes de que nadie conteste, y solo se mueve por lo que crece.
type Fake = { offsetHeight: number; isConnected: boolean; parentElement: Fake | null; rect: { top: number; bottom: number }; tag: string; attributes: Record<string, string>; open?: boolean; scrollHeight: number; clientHeight: number; moved: number[]; overflow?: string };
const root = globalThis as Record<string, unknown>;
class FakeElement { offsetHeight = 0; isConnected = true; parentElement: Fake | null = null; rect = { top: 0, bottom: 0 }; tag = 'div'; attributes: Record<string, string> = {}; scrollHeight = 0; clientHeight = 0; moved: number[] = []; overflow = 'visible';
  closest(selector: string): unknown { if (selector.includes('dialog')) return this.attributes.dialog ? this : null; return this.tag === 'summary' || (this.tag === 'button' && this.attributes['aria-expanded'] === 'false') ? this : null; }
  getBoundingClientRect() { return this.rect; } scrollBy({ top }: { top: number }) { this.moved.push(top); } }
class FakeDetails extends FakeElement { open = false; }
const watching: { run: () => void; nodes: unknown[]; off: boolean }[] = [];
root.Element = FakeElement; root.HTMLDetailsElement = FakeDetails; root.innerHeight = 852; root.getComputedStyle = (node: FakeElement) => ({ overflowY: node.overflow, getPropertyValue: () => '0px' });
root.ResizeObserver = class { me; constructor(run: () => void) { this.me = { run, nodes: [] as unknown[], off: false }; watching.push(this.me); } observe(node: unknown) { this.me.nodes.push(node); } disconnect() { this.me.off = true; } };
const heard: Record<string, ((event: unknown) => void)[]> = {}, scrolling = new FakeElement(), body = new FakeElement(); let capture: unknown;
const page = { body, documentElement: new FakeElement(), scrollingElement: scrolling, querySelector: () => ({ getBoundingClientRect: () => ({ top: 772, height: 80 }) }),
  addEventListener: (type: string, run: (event: unknown) => void, how: unknown) => { (heard[type] ??= []).push(run); if (type === 'click') capture = how; }, removeEventListener: (type: string, run: (event: unknown) => void) => { heard[type] = (heard[type] ?? []).filter(item => item !== run); } };
installShowOpened200(page as unknown as Document); same('se mira el toque antes de que la pantalla conteste', capture, true);
const fold = new FakeDetails(), summary = new FakeElement(); summary.tag = 'summary'; summary.parentElement = fold as unknown as Fake; fold.parentElement = body as unknown as Fake; fold.offsetHeight = 44; fold.rect = { top: 720, bottom: 764 }; summary.rect = { top: 720, bottom: 764 };
const tap = (target: unknown) => heard.click.forEach(run => run({ target, defaultPrevented: false }));
tap(summary); same('un toque en un desplegable cerrado se sigue', watching.length, 1); watching[0].run(); same('si no crece, no se mueve nada', scrolling.moved, []);
fold.offsetHeight = 244; fold.rect = { top: 720, bottom: 964 }; watching[0].run(); same('si crece otra cosa y esto sigue cerrado, tampoco', scrolling.moved, []);
fold.open = true; watching[0].run(); same('al abrirse sube lo que queda debajo de las pestañas', scrolling.moved, [204]);
heard.touchstart.forEach(run => run({})); same('en cuanto la persona toca, se deja en paz', watching[0].off, true); same('y no queda nadie escuchando', heard.touchstart, []);
fold.open = true; tap(summary); same('cerrar un desplegable no mueve nada', watching.length, 1); tap(new FakeElement()); same('tocar otra cosa tampoco', watching.length, 1);
const main = readFileSync(new URL('../src/main.tsx', import.meta.url), 'utf8'); same('está puesto en la app', /if \(Capacitor\.isNativePlatform\(\)\) \{[^}]*installShowOpened200\(\)/.test(main), true);

// Una contraseña de las listas de robadas: si el servidor la rechaza, se dice por qué.
const { authErrorText135, leakedPassword200, LEAKED_PASSWORD200 } = await import('../src/utils/authErrorText135'), leaked = 'Password is known to be weak and easy to guess, please choose a different one.';
same('se dice en llano', authErrorText135(leaked, 'x'), LEAKED_PASSWORD200);
same('una corta no se confunde con una robada', leakedPassword200('Password should be at least 6 characters.'), false);
const signUp = readFileSync(new URL('../src/contexts/AuthContext.tsx', import.meta.url), 'utf8'), reset = readFileSync(new URL('../src/pages/ResetPassword.tsx', import.meta.url), 'utf8');
same('al crear la cuenta', /leakedPassword200\(raw\)\) \{\s*errorMessage = LEAKED_PASSWORD200;/.test(signUp), true);
same('y al cambiarla', /leakedPassword200\(error\.message\) \? LEAKED_PASSWORD200/.test(reset), true);
same('ni otro motivo del servidor, aunque un correo lleve esa palabra', leakedPassword200('Email address "pwned@example.invalid" cannot be used.'), false);
// El correo de «¿Olvidaste tu contraseña?» pedido desde el iPhone vuelve a una página que el servidor acepta y que tiene el formulario.
const { buildPasswordResetRedirect } = await import('../src/utils/authRedirect'), prepare = readFileSync(new URL('./prepare-matchrim-native102.mjs', import.meta.url), 'utf8');
same('el enlace para cambiarla lleva a la web de Matchrim', /VITE_AUTH_REDIRECT_ORIGIN: 'https:\/\/matchrim-wine-sense\.lovable\.app'/.test(prepare) && /return trimSlash\(fromEnv \|\| 'https:\/\/matchrim-wine-sense\.lovable\.app'\);/.test(readFileSync(new URL('../src/utils/authRedirect.ts', import.meta.url), 'utf8')), true);
same('a la página que la cambia', typeof buildPasswordResetRedirect === 'function' && /`\$\{origin\}\/reset-password\?mode=recovery`/.test(buildPasswordResetRedirect.toString()), true);

// «Empezar de cero» sigue a mano si queda algo que quitar, y la web no se mueve de sitio.
const restaurant = readFileSync(new URL('../src/pages/Restaurant.tsx', import.meta.url), 'utf8');
same('lo quitado, el servicio y la moneda también cuentan como empezado', /state\.removed198\?\.length \|\| service !== 'any' \|\| currency !== 'EUR'\)/.test(restaurant), true);
same('y volver al primer paso es de la app', /if \(native\) \{ setTab\('food'\); window\.scrollTo\(\{ top: 0 \}\); onFresh210\?\.\(\); \}/.test(restaurant), true);

// Perfil: lo que ya se ve no se borra por un corte, y se entera del sabor que llega tarde.
const profile = readFileSync(new URL('../src/pages/Profile.tsx', import.meta.url), 'utf8'), older = readFileSync(new URL('../src/components/TeachOlder200.tsx', import.meta.url), 'utf8');
same('un fallo al leer deja lo que había', [/console\.error\('Error loading training wines:', error\);[^\n]*\n\s+return;/.test(profile), /if \(!cancelled && !error\) \{ setEvolutionNote164/.test(profile)], [true, true]);
same('el sabor de un vino valorado justo antes lo pone al día', /detail\.why === 'asked'\) return;/.test(profile) && /window\.addEventListener\(TAUGHT200, taught\)/.test(profile), true);
same('parar se nota al tocarlo, y se dice que ha quedado a medias', /step\.stopping \? 'Parando…' : 'Parar'/.test(older) && /step\.half \? 'Lo hemos dejado a medias\.'/.test(older), true);
same('sin red, «Seguir» no desaparece', /setLeft\(now => next \?\? \{ own: still\(now\.own\), brought: still\(now\.brought\) \}\)/.test(older), true);
console.log(`ux200: ${count} comprobaciones correctas`); process.exit(0);
