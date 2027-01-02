import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, Loader2, RotateCcw } from 'lucide-react';
import { ExportWines191 } from '@/components/ExportWines191';
import Header from '@/components/Header';
import { card150, title150 } from '@/components/Relief150';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { useAuth } from '@/contexts/AuthContext';
import { begin216, enter216, goOn216, leaveIt216, look216, type End216, type Unbegun216, type Why216 } from '@/services/startOver216';
import { buildAuthRedirectPath } from '@/utils/navigation';
import { confirm135 } from '@/utils/nativeConfirm135';
import { allWords216, question216, readMark216, tasteWords216, type Choice216, type Counts216, type Here216 } from '@/utils/startOver216';

// 216 (owner: «quiero saber cómo resetear mi app y volver a empezar»): only inside the iOS app. Two things can be wanted: that Matchrim forgets what was said without having tasted the
// wine, or everything. Each one says what goes with the real numbers; it takes choosing and, apart, saying yes; and until the account says so it is not called deleted.
type Seen = { counts: Counts216; here: Here216 };
type Stage = { at: 'looking' } | { at: 'unseen'; why: Why216 } | { at: 'choosing'; seen: Seen } | { at: 'working'; left: number | null; checking?: boolean } | { at: 'stopped'; why: Why216 } | { at: 'stuck'; left: number } | { at: 'half' } | { at: 'done' };

const NOTHING = 'No se ha borrado nada.';
const unseen: Record<Why216, string> = { offline: 'Hace falta conexión para empezar de cero. No se ha borrado nada.', lost: 'No hemos podido ver qué tienes guardado. No se ha borrado nada.', account: 'Tu sesión ha terminado. Vuelve a entrar. No se ha borrado nada.',
  refused: 'Ahora mismo no se puede empezar de cero. No se ha borrado nada: prueba más tarde.', server: 'No hemos podido ver qué tienes guardado. No se ha borrado nada.' };
const unbegun: Record<Unbegun216['why'], string> = { offline: `${NOTHING} Hace falta conexión.`, importing: `${NOTHING} Se están trayendo vinos de un archivo: espera a que termine.`, room: `${NOTHING} Este iPhone no tiene espacio libre: haz un poco de sitio y vuelve a intentarlo.`, server: `${NOTHING} No hemos podido ver tus vinos: vuelve a intentarlo.` };
const LOST = 'Se ha cortado la conexión y no sabemos si se ha borrado. Lo comprobamos en cuanto vuelva.';
const stopped: Record<Why216, string> = { offline: LOST, lost: LOST, account: 'Tu sesión ha terminado. Vuelve a entrar y seguimos donde estaba.', refused: 'Ahora mismo no se puede terminar. Puede que una parte ya esté borrada.', server: 'No hemos podido terminar. Puede que una parte ya esté borrada: lo volvemos a intentar en un momento.' };
/** Seconds until it is looked at again by itself, each time a little later. */
const AGAIN = [4, 8, 15, 30, 60];
const button = 'h-auto min-h-[48px] w-full whitespace-normal py-2 text-base [html.matchrim-accessibility-text_&]:px-2';

const Panel = ({ owner }: { owner: string }) => { const navigate = useNavigate(), { user } = useAuth();
  const [stage, setStage] = useState<Stage>({ at: 'looking' }), [choice, setChoice] = useState<Choice216 | null>(null), [untasted, setUntasted] = useState(false), [note, setNote] = useState(''), /** It answers the last button, which is below: up there nobody saw it. */ [low, setLow] = useState(false), [asking, setAsking] = useState(false);
  const live = useRef(true), times = useRef(0), busy = useRef(false); useEffect(() => { live.current = true; return () => { live.current = false; }; }, []);
  // With the largest text, the answer to the last button was born under the tabs.
  useEffect(() => { if (note && low) document.querySelector('[data-testid=start-over216-note-low]')?.scrollIntoView({ block: 'nearest' }); }, [low, note]);
  const show = useCallback((next: Stage) => { if (live.current) setStage(next); }, []);

  const look = useCallback(async () => { show({ at: 'looking' }); const seen = await look216(owner); show(seen.ok === false ? { at: 'unseen', why: seen.why } : { at: 'choosing', seen: { counts: seen.counts, here: seen.here } }); }, [owner, show]);
  const ended = useCallback((end: End216 | Unbegun216) => { if (!live.current) return;
    if (end.at === 'done') show({ at: 'done' }); else if (end.at === 'half' || end.at === 'stuck') show(end);
    else if (end.at === 'stopped' && readMark216(owner)) show(end);
    else { setChoice(null); setLow(false); setNote(end.at === 'unbegun' ? unbegun[end.why] : end.at === 'stopped' ? `${NOTHING} ${end.why === 'offline' ? 'Hace falta conexión.' : end.why === 'account' ? 'Tu sesión ha terminado: vuelve a entrar.' : 'Ahora mismo no se puede: prueba más tarde.'}` : end.at === 'old' ? 'Lo que pediste la otra vez no llegó a terminar. Esto es lo que queda: elige otra vez.' : ''); void look(); } }, [look, owner, show]);
  const tell = useCallback((left: number) => show({ at: 'working', left }), [show]);
  const goOn = useCallback(async () => { if (busy.current) return; busy.current = true; show({ at: 'working', left: null, checking: true }); try { ended(await goOn216(owner, tell)); } finally { busy.current = false; } }, [ended, owner, show, tell]);
  useEffect(() => { void (readMark216(owner) ? goOn() : look()); }, [goOn, look, owner]);

  // It is not left to them to come back and look: as soon as there is network, or a little later each time.
  const waits = stage.at === 'stopped' && stage.why !== 'account' && stage.why !== 'refused';
  useEffect(() => { if (!waits) return; const again = () => { if (!document.hidden && navigator.onLine !== false) void goOn(); };
    const timer = window.setTimeout(again, AGAIN[Math.min(times.current, AGAIN.length - 1)] * 1000); times.current += 1;
    window.addEventListener('online', again); document.addEventListener('visibilitychange', again);
    return () => { window.clearTimeout(timer); window.removeEventListener('online', again); document.removeEventListener('visibilitychange', again); }; }, [goOn, stage, waits]);

  const erase = async () => { if (!choice || busy.current) return; busy.current = true; setAsking(true); setNote(''); setLow(true);
    try { // The numbers of the question are those of now: a wine may have been saved meanwhile from another phone.
      const seen = await look216(owner); if (!live.current) return;
      if (seen.ok === false) { setNote(seen.why === 'offline' ? unbegun.offline : unseen[seen.why]); return; }
      setStage({ at: 'choosing', seen }); if (!await confirm135(question216(choice, seen.counts, seen.here, untasted), { ok: choice === 'all' ? 'Borrar todo' : 'Borrar', cancel: 'Cancelar', destructive: true }) || !live.current) return;
      show({ at: 'working', left: null }); ended(await begin216(owner, choice, untasted, seen.counts, tell));
    } finally { busy.current = false; if (live.current) setAsking(false); } };
  const enter = async () => { if (busy.current) return; busy.current = true; let open = false; try { open = await enter216(owner); } finally { busy.current = false; } if (!live.current) return; if (!open) navigate(buildAuthRedirectPath('/account/start-over')); else if (readMark216(owner)) void goOn(); else { setNote(''); void look(); } };
  const leave = () => { if (busy.current) return; leaveIt216(owner); setChoice(null); setLow(false); setNote('Lo hemos dejado así. Lo que ya se haya borrado no vuelve.'); void look(); };

  const held = stage.at === 'working' || stage.at === 'stopped' || stage.at === 'stuck' || stage.at === 'half' || stage.at === 'done';
  const option = (value: Choice216, title: string, words: string) => <button type="button" role="radio" aria-checked={choice === value} data-testid={`start-over216-${value}`} disabled={asking} onClick={() => { setChoice(value); setNote(''); }}
    className={`${card150} flex w-full items-start gap-3 p-4 text-left disabled:opacity-60 [html.matchrim-accessibility-text_&]:flex-col [html.matchrim-accessibility-text_&]:p-3 ${choice === value ? 'ring-2 ring-red-900' : 'ring-1 ring-stone-200'}`}>
    <span aria-hidden="true" className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${choice === value ? 'border-red-900 bg-red-900 text-white' : 'border-stone-400'}`}>{choice === value && <Check className="h-4 w-4" />}</span>
    <span className="min-w-0 flex-1"><span className="block text-base font-semibold leading-6 text-stone-950">{title}</span><span className="mt-1 block text-sm leading-6 text-stone-700">{words}</span></span></button>;
  const said = (text: string, where: 'top' | 'low') => <p role="status" className={text ? `${where === 'top' ? 'mt-4 ' : 'scroll-mb-[calc(7rem+var(--matchrim-safe-bottom))] '}rounded-xl bg-amber-50 p-3 text-sm leading-6 text-amber-950` : 'sr-only'} data-testid={`start-over216-note-${where}`}>{text}</p>;
  const way = (text: string, run: () => void, quiet = false) => <Button type="button" variant={quiet ? 'outline' : 'default'} className={`${button} ${quiet ? '' : 'bg-red-900 text-white hover:bg-red-950'}`} onClick={run}>{text}</Button>;

  return <>
    {!held && <><Header /><Button asChild variant="ghost" className="mb-4 h-auto min-h-[44px] gap-2 px-2 text-red-900"><Link to="/profile"><ArrowLeft aria-hidden="true" className="h-4 w-4" />Volver a Perfil</Link></Button></>}
    <h1 className={title150}>{stage.at === 'done' ? 'Listo' : 'Empezar de cero'}</h1>
    {!held && <p className="mt-2 text-base leading-6 text-stone-700">Tu cuenta sigue, con el mismo correo. Elige qué quieres borrar.</p>}
    {said(note && !low ? note : '', 'top')}

    {stage.at === 'looking' && <p className="mt-6 flex items-center gap-2 text-sm leading-6 text-stone-700"><Loader2 aria-hidden="true" className="h-5 w-5 shrink-0 animate-spin text-red-900" />Mirando qué tienes guardado…</p>}
    {stage.at === 'unseen' && <div className="mt-6 space-y-4"><p role="alert" className="text-base leading-6 text-stone-900 [html.matchrim-accessibility-text_&]:!p-0">{unseen[stage.why]}</p>
      {stage.why === 'account' ? way('Entrar', () => void enter()) : way('Reintentar', () => { setNote(''); void look(); })}</div>}

    {stage.at === 'choosing' && <div className="mt-6 space-y-4">
      <div role="radiogroup" aria-label="Qué quieres borrar" className="space-y-3">
        {option('taste', 'Solo mis opiniones y mis gustos', tasteWords216(stage.seen.counts))}
        {option('all', 'Todo', allWords216(stage.seen.counts, stage.seen.here))}</div>
      {choice === 'taste' && stage.seen.counts.tasted > 0 && <label htmlFor="start-over216-untasted" className={`${card150} flex min-h-[44px] items-center justify-between gap-3 p-4 ring-1 ring-stone-200 [html.matchrim-accessibility-text_&]:flex-col [html.matchrim-accessibility-text_&]:items-start [html.matchrim-accessibility-text_&]:p-3`}>
        <span className="min-w-0 text-sm leading-6 text-stone-900"><span className="block font-semibold">{stage.seen.counts.tasted === 1 ? 'Pasar el vino de Probados a Por probar' : `Pasar los ${stage.seen.counts.tasted} de Probados a Por probar`}</span><span className="block text-stone-700">Por si marcaste vinos que no habías probado. Se quita también el día en que los bebiste.</span></span>
        <Switch id="start-over216-untasted" checked={untasted} disabled={asking} onCheckedChange={setUntasted} className="data-[state=checked]:bg-red-900" /></label>}
      {stage.seen.counts.wines > 0 && <section className={`${card150} p-4 ring-1 ring-stone-200 [html.matchrim-accessibility-text_&]:p-3`} aria-label="Guardar antes una copia"><h2 className="text-base font-semibold leading-6 text-stone-950">Antes, guarda una copia</h2>
        <p className="mt-1 text-sm leading-6 text-stone-700">Lleva tus vinos, tus notas y lo que te parecieron. No lleva el test, las fotos, tus sitios, tus cartas ni tus acompañantes, y no se puede volver a meter entera.</p><div className="-mt-3"><ExportWines191 ownerId={owner} /></div></section>}
      <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-stone-700">
        <li>Si usas Matchrim en otro teléfono, ábrelo antes con conexión: lo que tenga sin guardar podría volver. Allí y en la web puede seguir saliendo tu perfil de ahora hasta que repitas el test.</li>
        <li>Se queda el registro técnico de uso de la app. Para borrar también eso y la cuenta, usa <Link to="/account/delete" className="inline-block min-h-[44px] py-2.5 font-semibold text-red-900 underline">Eliminar cuenta</Link>.</li></ul>
      {said(low ? note : '', 'low')}
      <Button type="button" variant="destructive" className={button} disabled={!choice || asking} aria-busy={asking} data-testid="start-over216-erase" onClick={() => void erase()}>{asking ? <Loader2 aria-hidden="true" className="mr-2 h-4 w-4 shrink-0 animate-spin" /> : <RotateCcw aria-hidden="true" className="mr-2 h-4 w-4 shrink-0" />}
        {choice === 'all' ? 'Borrar todo y empezar de cero' : choice === 'taste' ? 'Borrar mis opiniones y mis gustos' : 'Elige qué borrar'}</Button></div>}

    {stage.at === 'working' && <div className={`${card150} mt-6 p-4`} role="status"><p className="flex items-center gap-2 text-base font-semibold leading-6 text-stone-950"><Loader2 aria-hidden="true" className="h-5 w-5 shrink-0 animate-spin text-red-900" />{stage.checking ? 'Comprobando cómo ha quedado…' : 'Borrando…'}</p>
      <p className="mt-2 text-sm leading-6 text-stone-700">{stage.left ? `Quedan ${stage.left} por borrar. ` : ''}No cierres la app: suele tardar unos segundos.</p></div>}
    {stage.at === 'stopped' && <div className="mt-6 space-y-3"><p role="alert" className="text-base leading-6 text-stone-900 [html.matchrim-accessibility-text_&]:!p-0">{stopped[stage.why]}</p>
      {stage.why === 'account' ? way('Entrar', () => void enter()) : way('Comprobar ahora', () => void goOn())}{way('Dejarlo así', leave, true)}
      <p className="text-sm leading-6 text-stone-700">Si lo dejas, lo que ya se haya borrado no vuelve. Puedes empezar otra vez desde Perfil.</p></div>}
    {stage.at === 'stuck' && <div className="mt-6 space-y-3"><p role="alert" className="text-base leading-6 text-stone-900 [html.matchrim-accessibility-text_&]:!p-0">Hemos borrado una parte{stage.left ? `, pero aún ${stage.left === 1 ? 'queda 1 cosa' : `quedan ${stage.left} cosas`}` : ''}. Puede que otro teléfono con tu cuenta esté guardando a la vez.</p>{way('Seguir', () => void goOn())}{way('Dejarlo así', leave, true)}</div>}
    {stage.at === 'half' && <div className="mt-6 space-y-3"><p role="alert" className="text-base leading-6 text-stone-900 [html.matchrim-accessibility-text_&]:!p-0">Ya está borrado de tu cuenta. Falta limpiar este iPhone: lo terminamos ahora o al abrir la app.</p>{way('Terminar ahora', () => void goOn())}</div>}
    {stage.at === 'done' && <p role="status" className="mt-4 text-base leading-6 text-stone-900">Abriendo Matchrim desde el principio…</p>}
    {user?.email && stage.at === 'choosing' && <p className="mt-6 text-xs leading-5 text-stone-500 [overflow-wrap:anywhere]">Cuenta: {user.email}</p>}
  </>; };

const StartOver216 = () => { const navigate = useNavigate(), { user, loading } = useAuth();
  return <div className="min-h-screen bg-stone-50"><main className="account-delete168 mx-auto max-w-3xl px-4 pb-[calc(8rem+var(--matchrim-safe-bottom))] pt-[calc(1rem+var(--matchrim-safe-top))]" data-testid="start-over216">
    {user ? <Panel key={user.id} owner={user.id} /> : loading ? <p role="status" className="text-sm leading-6 text-stone-700">Cargando…</p> : <><Header /><h1 className={title150}>Empezar de cero</h1><p className="mt-2 text-base leading-6 text-stone-700">Entra con tu cuenta para elegir qué quieres borrar.</p>
      <Button type="button" className={`${button} mt-4 bg-red-900 text-white hover:bg-red-950`} onClick={() => navigate(buildAuthRedirectPath('/account/start-over'))}>Entrar</Button></>}</main></div>; };

export default StartOver216;
