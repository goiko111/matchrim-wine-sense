import { useEffect, useRef, useState } from 'react';
import { BellRing, Check, Frown, Meh, Smile, Wine } from 'lucide-react';
import { toast } from 'sonner';
import { card150 } from '@/components/Relief150';
import { Estimate202, RateOwn202, type Unsaved202 } from '@/components/OwnScore202';
import { useRatedWines157 } from '@/hooks/useRatedWines157';
import { supabase } from '@/integrations/supabase/client';
import { saveOrdered207, sendOrdered208 } from '@/services/ordered207';
import { tellMove202 } from '@/services/profileMove202';
import { flavourOf206, tellTried207, useCompany206, type Said207 } from '@/utils/company206';
import { localAccount198 } from '@/utils/matchrimLocalOwner';
import { after202, latest202, lostScore202, saidText202, type Opinion202, type Said202 } from '@/utils/ownScore202';
import { ownOpinion202, ownText202, savedLine202, unsavedText202 } from '@/utils/ownShow202';
import { answerOrder208, changeOrder207, dayOf207, dropOrder207, order207, remindWords207, useOrdered207, waiting207, when207, type Draft207, type Ordered207 } from '@/utils/ordered207';
import { dropScore202 } from '@/utils/privateDraft198';
import { useReminderChoice207 } from '@/utils/reminders207';
import { yearAfter212 } from '@/utils/yearAfter212';
import { savedIn212 } from '@/utils/cellarSection212';

// 207: «Hemos pedido este» in a wine list, and the question about it in Inicio (see utils/ordered207).
const link = 'min-h-[44px] text-left text-sm font-semibold underline underline-offset-4';

/** «¿Te avisamos mañana?»: offered once, right after asking for the wine, which is when it makes sense. The phone asks for its permission only if they say yes. */
const Reminder207 = ({ owner, at, dark }: { owner: string; at: number; dark: boolean }) => { const { state, wants, turnOn, openSettings } = useReminderChoice207(owner), ink = dark ? 'text-white' : 'text-red-900', when = remindWords207(at); if (!state || wants === false || !when) return null;
  if (!wants || state === 'ask') return <button type="button" data-testid="ordered-remind207" onClick={() => void turnOn()} className={`matchrim-pressable flex min-h-[44px] w-full items-center gap-2 rounded-2xl border px-[14px] py-[8px] text-left text-sm font-semibold ${dark ? 'border-white/50 text-white' : 'border-stone-300 bg-white text-stone-900'}`}>
    <BellRing className="shrink-0" style={{ width: 18, height: 18 }} aria-hidden="true" /><span className="min-w-0">Avísame {when}</span></button>;
  return state === 'yes' ? <p className={`text-sm leading-6 ${dark ? 'text-white' : 'text-stone-700'}`} data-testid="ordered-will207">Te avisaremos {when}.</p>
    : state === 'no' ? <p className={`text-sm leading-6 ${dark ? 'text-white' : 'text-stone-700'}`} data-testid="ordered-denied207">El iPhone tiene apagados los avisos de Matchrim. <button type="button" className={`${link} ${ink}`} onClick={openSettings}>Abrir Ajustes</button></p> : null; };

/** In the sheet of a line of the list, and under the wine that goes best. One touch, also without coverage: it is kept on the phone. */
export const OrderedThis207 = ({ owner, order, draft, several, dark = false, disabled = false }: { owner: string; /** What they already asked for from that line. */ order: Ordered207 | null; draft: Draft207; /** Somebody else is at the table. */ several: boolean; dark?: boolean; disabled?: boolean }) => {
  const { people } = useCompany206(owner), body = dark ? 'text-white' : 'text-stone-700', left = order ? waiting207(order, people).map(person => person.name).join(' y a ') : '';
  if (!order) return <button type="button" data-keep154 data-testid="order-this207" disabled={disabled} onClick={() => { if (!order207(owner, draft)) toast.error('El teléfono no ha podido apuntarlo. Vuelve a intentarlo.'); }}
    className={`matchrim-pressable my-1 flex min-h-[48px] w-full min-w-0 items-center justify-center gap-2 rounded-full px-[16px] py-[10px] text-base font-semibold disabled:opacity-50 ${dark ? '!bg-white text-red-950' : 'bg-red-900 text-white'}`}><Wine className="shrink-0" style={{ width: 20, height: 20 }} aria-hidden="true" /><span className="min-w-0">{several ? 'Hemos pedido este' : 'He pedido este'}</span></button>;
  return <div data-keep154 data-testid="ordered-this207" className={`my-1 min-w-0 space-y-1 rounded-2xl px-[14px] py-[10px] ${dark ? 'bg-white/10' : 'bg-white ring-1 ring-stone-200'}`}>
    <p role="status" className={`matchrim-syllables flex items-start gap-2 text-sm leading-6 [html.matchrim-accessibility-text_&]:block ${body}`}><Check className="mt-[3px] shrink-0" style={{ width: 18, height: 18 }} aria-hidden="true" /><span className="min-w-0"><span className="font-semibold">Apuntado.</span> {order.said ? left ? `En Inicio te preguntaremos si le gustó a ${left}.` : 'Ya nos has dicho qué tal estaba.' : `En Inicio te preguntaremos qué tal estaba${left ? `, y si le gustó a ${left}` : ''}.`}</span></p>
    {(!order.said || left) && <Reminder207 owner={owner} at={order.at} dark={dark} />}
    {!order.said && <button type="button" data-testid="order-undo207" className={`${link} ${dark ? 'text-white' : 'text-red-900'}`} onClick={() => dropOrder207(owner, order.id)}>No, no es este</button>}
  </div>; };

const NOTHING: Opinion202 = { state: null, score: null };
const OTHERS: ReadonlyArray<[Said207, string, typeof Smile, string]> = [['liked', 'Le gustó', Smile, 'text-emerald-700'], ['ok', 'Ni fu ni fa', Meh, 'text-amber-600'], ['not', 'No le gustó', Frown, 'text-stone-500']];
/** Its flavour, for what it says of the taste of the others: if it was not known when it was asked for, it may be since it was rated. */
const flavourNow = async (owner: string, order: Ordered207, saved: string | null) => { if (order.flavour || !(saved ?? order.rowId)) return order.flavour;
  const { data } = await supabase.from('user_wines').select('sensory_attributes').eq('id', (saved ?? order.rowId)!).eq('user_id', owner).limit(1).retry(false); return flavourOf206(data?.[0]?.sensory_attributes as Parameters<typeof flavourOf206>[0]); };

/** 208: how long the question waits for the answer to reach Mis vinos. With a bad signal the phone took up to a minute to give up; it goes on by itself. */
const SOON208 = 8000, soon208 = <T,>(sent: Promise<T>, late: T): Promise<T> => Promise.race([sent, new Promise<T>(done => { setTimeout(() => done(late), SOON208); })]);
/** 208: what they have answered and is only on this phone. Until it is sent it can be changed or taken away. */
const Waits208 = ({ orders, busy, onChange, onDrop }: { orders: Ordered207[]; busy: boolean; onChange: (order: Ordered207) => void; onDrop: (order: Ordered207) => void }) => { const going = orders.filter(order => !order.waits!.refused).length;
  return <div className="min-w-0 space-y-1 rounded-2xl bg-stone-100 px-[14px] py-[10px]" data-testid="ordered-waits208">
    {going > 0 && <p role="status" className="text-sm font-semibold leading-6 text-stone-900">{going === 1 ? 'Apuntado en el iPhone. Pasará' : 'Apuntados en el iPhone. Pasarán'} a Mis vinos cuando vuelva la conexión.</p>}
    <ul>{orders.map(order => { const { said, refused } = order.waits!, wine = `${order.name}${yearAfter212(order.name, order.vintage)}`; return <li key={order.id} className="flex min-w-0 flex-wrap items-center justify-between gap-x-4">
      <p className="min-w-0 py-1 text-sm leading-6 text-stone-700 [overflow-wrap:anywhere]"><span className="font-semibold text-stone-950">{wine}</span>: {typeof said === 'object' ? `tu nota es ${saidText202(said)}` : saidText202(said)}.
        {refused && <span role="alert" className="block text-red-800" data-testid="ordered-refused208">No se ha podido guardar en Mis vinos, y no es por la conexión. Toca «Cambiar» para probar otra vez, o quítalo.</span>}</p>
      <span className="flex gap-x-5"><button type="button" disabled={busy} className={`${link} min-w-[44px] text-red-900 disabled:opacity-60`} aria-label={`Cambiar lo que has dicho de ${wine}`} data-testid="waits-change208" onClick={() => onChange(order)}>Cambiar</button>
        <button type="button" disabled={busy} className={`${link} min-w-[44px] text-red-900 disabled:opacity-60`} aria-label={`Quitar lo que has dicho de ${wine}`} data-testid="waits-drop208" onClick={() => onDrop(order)}>Quitar</button></span></li>; })}</ul></div>; };

/** In Inicio: how the wine they asked for was, and whether those who drank it too liked it. The last evening first. */
export const AskOrdered207 = ({ owner }: { owner: string }) => { const orders = useOrdered207(owner), { people } = useCompany206(owner), rated = useRatedWines157(orders.length > 0);
  const [busy, setBusy] = useState(false), [failed, setFailed] = useState<string | null>(null), [told, setTold] = useState<string | null>(null), here = useRef(true), saved = useRef(new Map<string, string>());
  const [held, setHeld] = useState<Ordered207 | null>(null); // 208: the question that stays up: the one being saved, or whose answer, still on the phone, they are changing
  useEffect(() => { here.current = true; return () => { here.current = false; }; }, []);
  const left = orders.filter(order => order.id === held?.id || !order.said || waiting207(order, people).length > 0), day = left.reduce((last, order) => dayOf207(order.at) > last ? dayOf207(order.at) : last, ''), order = held ?? left.find(item => item.said) ?? left.find(item => dayOf207(item.at) === day) ?? null, id = order?.id ?? null, whom = order?.said ? waiting207(order, people)[0] : null;
  useEffect(() => { setFailed(null); }, [id]);
  const unsent = orders.filter(item => item.waits && item.id !== held?.id), notes = unsent.length > 0 && <Waits208 orders={unsent} busy={busy} onChange={item => { setTold(null); setHeld({ ...item, said: false }); }} onDrop={item => { setTold(null); dropScore202(owner, `ordered207|${item.id}`); dropOrder207(owner, item.id); }} />;
  if (!order) return told || notes ? <div className={`mb-7 min-w-0 space-y-2 px-4 py-3 [html.matchrim-accessibility-text_&]:px-[12px] ${card150}`}>{told && <p role="status" className="text-sm font-semibold leading-6 text-emerald-900" data-testid="ordered-told207">{told}</p>}{notes}</div> : null;
  const before = order.said ? null : ownOpinion202(rated, { name: order.name, producer: order.producer, vintage: order.vintage, type: order.type }), more = left.length - 1, when = when207(order.at), now = when === 'Hoy' || when === 'Esta noche';
  const own = order.waits ? after202(NOTHING, order.waits.said, '') : NOTHING;
  const answer = async (given: Said202, unsaved?: Unsaved202) => { if (busy) return; setBusy(true); setFailed(null); setTold(null); setHeld(order); const move = tellMove202(owner), said = latest202(order.waits?.said ?? null, given);
    // 208: first on the phone, and from there to Mis vinos. Only if the phone cannot keep it is the answer lost when it cannot be saved, and they are told.
    const noted = answerOrder208(owner, order.id, said); if (noted) dropScore202(owner, `ordered207|${order.id}`);
    const result: Awaited<ReturnType<typeof saveOrdered207>> = noted ? await soon208(sendOrdered208(owner, order.id), { ok: false }) : await saveOrdered207(owner, order, said).catch(() => ({ ok: false })); void move(result.ok ? result.id ?? null : null, result.was ?? null);
    if (result.ok) { savedIn212(owner, 'tasted'); if (result.id) saved.current.set(order.id, result.id); if (!noted) { changeOrder207(owner, order.id, { said: true }); dropScore202(owner, `ordered207|${order.id}`); } }
    if (!here.current) { if (!result.ok && !noted && localAccount198() === owner) toast.error(`No se ha guardado qué te pareció «${order.name}». Sigue en Inicio.`); return; }
    setBusy(false); if (result.ok || noted || result.gone) setHeld(null); const state = (result.own ?? after202(NOTHING, said, '')).state;
    if (result.ok) setTold(savedLine202(said, state, result.was ? lostScore202(result.was, said) : null, 'Está en Mis vinos, en Probados.', unsaved?.score ?? null));
    else if (noted) setTold(unsavedText202(unsaved?.score, '', state) || null);
    else if (result.gone) { dropOrder207(owner, order.id); setTold('Ese vino ya no está en Mis vinos.'); } else setFailed('No se ha podido guardar. Comprueba la conexión e inténtalo de nuevo.'); };
  const theirs = async (said: Said207 | null) => { if (!whom || busy) return; const { id: person, name } = whom, asked = [...order.asked, person];
    if (said) { setBusy(true); const flavour = await flavourNow(owner, order, saved.current.get(order.id) ?? null).catch(() => null); if (here.current) setBusy(false);
      if (!tellTried207(owner, person, { name: order.name, producer: order.producer, vintage: order.vintage, type: order.type, flavour }, said)) { setFailed('El teléfono no ha podido guardarlo. Vuelve a intentarlo.'); return; } }
    changeOrder207(owner, order.id, { asked }); setTold(said ? `Apuntado: lo tendremos en cuenta cuando elijas con ${name}.` : null); };
  return <section className={`mb-7 min-w-0 space-y-3 p-4 [html.matchrim-accessibility-text_&]:p-[12px] ${card150}`} aria-label="El vino que pediste" data-testid="ask-ordered207">
    {told && <p role="status" className="text-sm font-semibold leading-6 text-emerald-900" data-testid="ordered-told207">{told}</p>}
    {notes}
    <div className="min-w-0"><p className="text-[11px] font-bold uppercase leading-4 tracking-wider text-red-900 [overflow-wrap:anywhere]">{when}{order.place ? `, en ${order.place}` : order.rowId ? ', de tu bodega' : ''}</p>
      <h2 className="mt-1 text-lg font-semibold leading-6 text-stone-950 [overflow-wrap:anywhere]">{order.name}{yearAfter212(order.name, order.vintage)}</h2>{order.producer && <p className="text-sm leading-5 text-stone-600 [overflow-wrap:anywhere]">{order.producer}</p>}</div>
    {whom ? <div className="min-w-0"><p className="text-base font-semibold leading-6 text-stone-950" id={`ordered-${order.id}`}>¿Le gustó a {whom.name}?</p>
      <div role="group" aria-labelledby={`ordered-${order.id}`} className="mt-2 grid grid-cols-3 gap-2 [html.matchrim-accessibility-text_&]:grid-cols-1">{OTHERS.map(([said, label, Icon, tone]) => <button key={said} type="button" disabled={busy} data-testid={`theirs-${said}207`} onClick={() => void theirs(said)}
        className="flex min-h-[5.25rem] min-w-0 flex-col items-center justify-center gap-1.5 rounded-xl border border-stone-200 bg-white px-1 py-2 text-center text-xs font-semibold leading-4 text-stone-950 active:bg-stone-100 disabled:opacity-60 [html.matchrim-accessibility-text_&]:min-h-14 [html.matchrim-accessibility-text_&]:flex-row [html.matchrim-accessibility-text_&]:justify-start [html.matchrim-accessibility-text_&]:gap-[12px] [html.matchrim-accessibility-text_&]:px-[12px] [html.matchrim-accessibility-text_&]:text-left"><Icon className={`shrink-0 ${tone}`} style={{ width: 28, height: 28 }} aria-hidden="true" /><span className="min-w-0">{label}</span></button>)}</div>
      <button type="button" disabled={busy} className={`${link} mt-1 text-red-900`} data-testid="theirs-unknown207" onClick={() => void theirs(null)}>No lo sé</button></div>
      : <div className="min-w-0"><p className="mb-2 text-base font-semibold leading-6 text-stone-950">{now ? '¿Qué te parece?' : '¿Qué te pareció?'}</p>
        {before?.state && <p className="mb-2 text-sm leading-6 text-stone-700" data-testid="ordered-before207">La otra vez: {ownText202(before).replace(/^ya lo probaste y /, '')}.</p>}
        <Estimate202.Provider value={order.estimate}><RateOwn202 key={order.id} own={own} busy={busy} failed={false} again kept="en Inicio" draft={{ owner, id: `ordered207|${order.id}` }} onSay={(said, unsaved) => void answer(said, unsaved)} /></Estimate202.Provider>
        {order.waits ? <button type="button" disabled={busy} className={`${link} mt-1 text-red-900`} data-testid="waits-keep208" onClick={() => { dropScore202(owner, `ordered207|${order.id}`); setHeld(null); }}>Dejar lo que dije</button>
          : <button type="button" disabled={busy} className={`${link} mt-1 text-red-900`} data-testid="ordered-drop207" onClick={() => { dropScore202(owner, `ordered207|${order.id}`); dropOrder207(owner, order.id); setHeld(null); setTold(null); }}>{now ? order.rowId ? 'No la he abierto' : 'No lo he pedido' : 'No lo bebí, o no me acuerdo'}</button>}</div>}
    {failed && <p role="alert" className="text-sm leading-6 text-red-800" data-testid="ordered-failed207">{failed}</p>}
    {more > 0 && <p className="text-xs leading-5 text-stone-600">{more === 1 ? 'Después, otro vino.' : `Después, otros ${more} vinos.`}</p>}
  </section>; };

/** In Perfil: turning the notice on or off. */
export const ReminderSwitch207 = ({ owner }: { owner: string }) => { const { state, wants, turnOn, turnOff, openSettings } = useReminderChoice207(owner); if (!state) return null; const on = wants === true && state === 'yes';
  return <section aria-labelledby="profile-reminders207" data-testid="profile-reminders207" className="rounded-2xl bg-white p-4 ring-1 ring-stone-200 [html.matchrim-accessibility-text_&]:p-[12px]">
    <div className="flex items-start justify-between gap-3 [html.matchrim-accessibility-text_&]:flex-col"><p className="min-w-0 text-sm leading-6 text-stone-700"><span id="profile-reminders207" className="block text-base font-semibold text-stone-950">Pregúntame qué tal estaba</span>Un aviso del iPhone cuando apuntes el vino que has pedido o te bebas una botella tuya: si fue a mediodía, esa tarde; si fue de noche, al día siguiente.</p>
      <button type="button" role="switch" aria-checked={on} aria-labelledby="profile-reminders207" data-testid="profile-remind-switch207" onClick={() => { if (on) turnOff(); else void turnOn(); }} className="flex h-[44px] w-[56px] shrink-0 items-center justify-center"><span className={`flex h-[32px] w-[52px] items-center rounded-full p-[3px] transition-colors ${on ? 'justify-end bg-red-900' : 'justify-start bg-stone-400'}`}><span className="h-[26px] w-[26px] rounded-full bg-white shadow" /></span></button></div>
    {wants === true && state === 'no' && <p role="status" className="mt-2 text-sm leading-6 text-stone-700">El iPhone tiene apagados los avisos de Matchrim. <button type="button" className={`${link} text-red-900`} onClick={openSettings}>Abrir Ajustes</button></p>}
  </section>; };
