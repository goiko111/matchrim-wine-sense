import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { Check, Frown, Meh, Pencil, Plus, Send, Smile, Users } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import type { MatchrimProfileLike } from '@/utils/matchrimPassport';
import { DISLIKES206, LIKES206, readCompany206, sameName206, MOST_PEOPLE206, NAME206, dropPerson206, fitFor206, fitWords206, flavourOf206, personWords206, readTaste206, SAID_WORDS207, saidWords207, tellTried207, type Named207, savePerson206, sitWith206, tasteMessage206, tidyName206, useCompany206,
  type Dislike206, type Like206, type Person206 } from '@/utils/company206';
import type { TableLine206 } from '@/utils/menuCompany206';
import { usedTaste211, useSharedTaste211 } from '@/utils/sharedList211';
import { yearAfter212 } from '@/utils/yearAfter212';

// 206: «Con quién bebes». The same pieces in the wine list, in Mis vinos, in the sheet of a wine and in Perfil.
const pill = (on: boolean) => `matchrim-pressable inline-flex min-h-[44px] max-w-full items-center gap-[6px] rounded-full border px-[14px] py-[8px] text-left text-sm font-semibold leading-5 ${on ? 'border-red-900 bg-red-900 text-white' : 'border-stone-300 bg-white text-stone-900'}`;
const box = 'min-w-0 rounded-2xl bg-white p-4 text-left ring-1 ring-stone-200 [html.matchrim-accessibility-text_&]:p-[12px]';
const underlined = 'min-h-[44px] text-left text-sm font-semibold text-red-900 underline underline-offset-4';

/** Somebody new, or changing what was said of somebody. Closes itself with their id when it is kept. */
export const CompanyForm206 = ({ owner, person, sits = true, message = '', messageId, onDone }: { owner: string; person?: Person206; /** 211: the message with their tastes, when it came with «Compartir». */ message?: string; /** The same message sent again is another one. */ messageId?: string; /** They sit at the table as soon as they are added. */ sits?: boolean; onDone: (id: string | null) => void }) => {
  const id = useId(), form = useRef<HTMLFormElement>(null), [name, setName] = useState(person?.name ?? ''), [likes, setLikes] = useState<Like206[]>(person?.likes ?? []), [dislikes, setDislikes] = useState<Dislike206[]>(person?.dislikes ?? []);
  const [pasted, setPasted] = useState(message), [error, setError] = useState<{ at: 'name' | 'likes' | 'paste' | 'save'; text: string } | null>(null), [asked, setAsked] = useState(false), [sure, setSure] = useState<string | null>(null), [own, setOwn] = useState(person?.taste ?? null);
  const { people: people207 } = useCompany206(owner), tried207 = people207.find(item => item.id === person?.id)?.tried ?? [];
  useEffect(() => { form.current?.scrollIntoView({ block: 'nearest' }); }, []);
  // 211: with the name already written, their message only adds the tastes. A second message is of somebody else: the name was of the first.
  const heard211 = useRef(''); useEffect(() => { if (!message) return; setPasted(message); setError(null); setSure(null); if (heard211.current && heard211.current !== message) setName(''); heard211.current = message; }, [message, messageId]);
  const read = pasted.trim() ? readTaste206(pasted) : null, taste = read ?? own;
  const flip = <T extends string>(list: T[], item: T) => list.includes(item) ? list.filter(one => one !== item) : [...list, item];
  const choice = (item: { id: string; label: string; hint?: string }, on: boolean, onFlip: () => void) => <button key={item.id} type="button" aria-pressed={on} data-company-choice206={item.id} className={pill(on)} onClick={() => { setError(null); onFlip(); }}>
    {on && <Check className="shrink-0" style={{ width: 16, height: 16 }} aria-hidden="true" />}<span className="min-w-0">{item.label}{item.hint && <span className={`block text-xs font-normal leading-4 ${on ? 'text-white/85' : 'text-stone-600'}`}>{item.hint}</span>}</span></button>;
  const wrong = (at: NonNullable<typeof error>['at']) => error?.at === at && <p id={`${id}-${at}`} role="alert" className="mt-2 text-sm leading-5 text-red-800">{error.text}</p>;
  return <form ref={form} noValidate data-testid="company-form206" aria-labelledby={`${id}-title`} className={`${box} scroll-mt-24 space-y-4`} onSubmit={event => { event.preventDefault(); event.stopPropagation();
    if (!tidyName206(name)) { setError({ at: 'name', text: 'Escribe su nombre, o cómo le llamas.' }); form.current?.querySelector<HTMLInputElement>('input')?.focus(); return; }
    if (pasted.trim() && !read) { setError({ at: 'paste', text: 'Aquí no vemos los gustos de nadie. Copia el mensaje que te envió desde Matchrim, desde «Estos son mis gustos».' }); return; }
    if (!taste && !likes.length) { setError({ at: 'likes', text: 'Toca al menos una cosa que le guste.' }); return; }
    // Two people called the same could not be told apart in a list. If what comes is their tastes, it may be that person who has sent them: it is asked.
    const same = readCompany206(owner).people.find(item => item.id !== person?.id && sameName206(item.name, name));
    if (same && !(read && !person)) { setError({ at: 'name', text: `Ya tienes a alguien que se llama ${same.name}. Añade algo al nombre para distinguirlos.` }); form.current?.querySelector<HTMLInputElement>('input')?.focus(); return; }
    if (same && sure !== same.id) { setSure(same.id); setError({ at: 'save', text: `Ya tienes a ${same.name}. Si son sus gustos, toca «Guardar» otra vez y se cambiarán. Si es otra persona, añade algo al nombre.` }); return; }
    const kept = savePerson206(owner, { id: person?.id ?? same?.id, name, likes: taste ? [] : likes, dislikes: taste ? [] : dislikes, taste }, sits); if (!kept) { setError({ at: 'save', text: !person && !same && readCompany206(owner).people.length >= MOST_PEOPLE206 ? `Ya tienes a ${MOST_PEOPLE206} personas. Quita a alguien para añadir a otra.` : 'El teléfono no ha podido guardarlo. Vuelve a intentarlo.' }); return; } onDone(kept); }}>
    <h3 id={`${id}-title`} className="text-lg font-semibold leading-6 text-stone-950">{person ? `Los gustos de ${person.name}` : '¿Con quién bebes?'}</h3>
    <label className="block text-sm font-semibold text-stone-900" htmlFor={`${id}-field`}>Su nombre
      <input id={`${id}-field`} type="text" autoComplete="off" autoCapitalize="words" enterKeyHint="done" maxLength={NAME206} value={name} onChange={event => { setName(event.target.value); setSure(null); setError(null); }} onKeyDown={event => { if (event.key !== 'Enter' || event.nativeEvent.isComposing) return; event.preventDefault(); event.currentTarget.blur(); }} aria-invalid={error?.at === 'name' || undefined} aria-describedby={error?.at === 'name' ? `${id}-name` : undefined}
        className="mt-1 min-h-[44px] w-full min-w-0 rounded-md border border-stone-300 bg-white px-3 py-2 text-base font-normal text-stone-900" />{wrong('name')}</label>
    {taste ? <div className="space-y-1 rounded-xl bg-emerald-50 px-3 py-3 text-sm leading-6 text-emerald-950" data-testid="company-taste206"><p role="status">Tenemos sus gustos, los de su propio Matchrim. {tidyName206(name) ? 'No hace falta que digas nada más.' : 'Solo falta su nombre.'}</p>
      <button type="button" className={underlined} onClick={() => { setOwn(null); setPasted(''); setSure(null); setError(null); }}>Prefiero decirlos yo</button></div> : <>
      <fieldset className="m-0 min-w-0 border-0 p-0" aria-describedby={error?.at === 'likes' ? `${id}-likes` : undefined}><legend className="p-0 text-sm font-semibold text-stone-900">¿Qué le gusta? <span className="font-normal text-stone-600">Toca lo que suela pedir</span></legend>
        <div className="mt-2 flex flex-wrap gap-2">{LIKES206.map(item => choice(item, likes.includes(item.id), () => setLikes(list => flip(list, item.id))))}</div>{wrong('likes')}</fieldset>
      <fieldset className="m-0 min-w-0 border-0 p-0"><legend className="p-0 text-sm font-semibold text-stone-900">¿Algo que no le guste? <span className="font-normal text-stone-600">Si lo sabes</span></legend>
        <div className="mt-2 flex flex-wrap gap-2">{DISLIKES206.map(item => choice(item, dislikes.includes(item.id), () => setDislikes(list => flip(list, item.id))))}</div></fieldset>
      <details className="min-w-0 border-t border-stone-200 pt-2" data-testid="company-paste206"><summary className="flex min-h-[44px] cursor-pointer items-center text-sm font-semibold text-red-900">¿También usa Matchrim? Pega sus gustos</summary>
        <label className="block pb-1 text-sm leading-6 text-stone-700" htmlFor={`${id}-pasted`}>En su Perfil, en «Con quién bebes», tiene «Enviar mis gustos». Copia el mensaje que te llegue y pégalo aquí.
          <textarea id={`${id}-pasted`} rows={2} value={pasted} onChange={event => { setPasted(event.target.value); setSure(null); setError(null); }} aria-invalid={error?.at === 'paste' || undefined} aria-describedby={error?.at === 'paste' ? `${id}-paste` : undefined} className="mt-1 w-full min-w-0 rounded-md border border-stone-300 bg-white px-3 py-2 text-base text-stone-900" /></label>{wrong('paste')}</details></>}
    {person && tried207.length > 0 && <details className="min-w-0 border-t border-stone-200 pt-2" data-testid="company-tried207"><summary className="flex min-h-[44px] cursor-pointer items-center text-sm font-semibold text-red-900">{tried207.length === 1 ? 'El vino que ha probado contigo' : `Los ${tried207.length} vinos que ha probado contigo`}</summary>
      <ul className="divide-y divide-stone-100">{tried207.map(wine => <li key={`${wine.name}|${wine.producer}|${wine.vintage}`} className="flex items-center justify-between gap-3 py-1 text-sm leading-5 text-stone-700 [html.matchrim-accessibility-text_&]:flex-col [html.matchrim-accessibility-text_&]:items-start"><span className="min-w-0 [overflow-wrap:anywhere]"><span className="block font-semibold text-stone-950">{wine.name}{yearAfter212(wine.name, wine.vintage)}</span><span className="inline-block first-letter:uppercase">{SAID_WORDS207[wine.said]}</span></span>
        <button type="button" aria-label={`Quitar ${wine.name}: ${SAID_WORDS207[wine.said]}`} className={`${underlined} shrink-0`} onClick={() => { if (!tellTried207(owner, person.id, wine, null)) setError({ at: 'save', text: 'El teléfono no ha podido guardarlo. Vuelve a intentarlo.' }); }}>Quitar</button></li>)}</ul></details>}
    {wrong('save')}
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2"><button type="submit" className="matchrim-pressable min-h-[44px] rounded-full bg-red-900 px-[20px] py-[8px] text-sm font-semibold text-white" data-testid="company-save206">Guardar</button>
      <button type="button" className="min-h-[44px] text-sm font-semibold text-stone-700" onClick={() => onDone(null)}>Cancelar</button>
      {person && <button type="button" className="min-h-[44px] text-sm font-semibold text-red-800" data-testid="company-drop206" onClick={() => { if (!asked) { setAsked(true); return; } dropPerson206(owner, person.id); onDone(null); }}>{asked ? `Sí, quitar a ${person.name}` : `Quitar a ${person.name}`}</button>}</div>
    <p className="text-xs leading-5 text-stone-600">Se guarda solo en este teléfono.</p>
  </form>;
};

/** Over a list: who it is chosen for. With nobody added yet it is one line. */
export const CompanyBar206 = ({ owner, children }: { owner: string; /** Said under the names when somebody else is at the table. */ children?: ReactNode }) => {
  const { people, seated } = useCompany206(owner), [adding, setAdding] = useState(false), here = seated.map(person => person.id);
  if (adding) return <CompanyForm206 owner={owner} onDone={() => setAdding(false)} />;
  if (!people.length) return <button type="button" data-testid="company-start206" onClick={() => setAdding(true)} className="matchrim-pressable flex min-h-[48px] w-full min-w-0 items-center gap-3 rounded-2xl bg-white px-4 py-3 text-left ring-1 ring-stone-200">
    <Users className="shrink-0 text-red-900" style={{ width: 22, height: 22 }} aria-hidden="true" /><span className="min-w-0"><span className="block text-sm font-semibold leading-5 text-stone-950">¿Bebes con alguien?</span><span className="block text-sm leading-5 text-stone-600">Di qué le gusta y elegimos para los dos</span></span></button>;
  return <section aria-label="Para quién eliges" data-testid="company-bar206" className="min-w-0 space-y-2">
    <div role="group" aria-label="¿Para quién eliges?" className="flex flex-wrap gap-2">
      <button type="button" aria-pressed={!here.length} className={pill(!here.length)} onClick={() => sitWith206(owner, [])}>Solo para mí</button>
      {people.map(person => { const on = here.includes(person.id); return <button key={person.id} type="button" aria-pressed={on} data-company206={person.id} className={pill(on)} onClick={() => sitWith206(owner, on ? here.filter(one => one !== person.id) : [...here, person.id])}>
        {on && <Check className="shrink-0" style={{ width: 16, height: 16 }} aria-hidden="true" />}<span className="min-w-0 break-words">Con {person.name}</span></button>; })}
      {people.length < MOST_PEOPLE206 && <button type="button" aria-label="Añadir a alguien más" data-testid="company-more206" className={`${pill(false)} px-[12px]`} onClick={() => setAdding(true)}><Plus style={{ width: 18, height: 18 }} aria-hidden="true" /></button>}</div>
    {here.length > 0 && children}
  </section>; };

/** «Tú ≈82 · Ana ≈74», with the lowest one told apart by its tone and never by its colour alone. */
export const TableFigures206 = ({ line, className = '' }: { line: TableLine206; className?: string }) => line.figures.length < 2 ? null : <span className={`flex flex-wrap gap-x-3 gap-y-1 text-sm font-semibold tabular-nums text-stone-950 ${className}`} data-testid="table-figures206">
  {line.figures.map(({ id, name, text }) => <span key={id} className="min-w-0 break-words">{name}<span className="font-normal text-stone-700">: </span>{text}</span>)}</span>;

const face = (score: number) => score >= 65 ? [Smile, 'text-emerald-700'] as const : score >= 45 ? [Meh, 'text-amber-600'] as const : [Frown, 'text-stone-500'] as const;
/** In the sheet of any wine: whether it goes with the people one drinks with. */
export const ForThem206 = ({ flavour, type, named207, className }: { flavour: Parameters<typeof flavourOf206>[0]; type?: string | null; /** 207: which wine it is, for what they have said of it. */ named207?: Named207 | null; className?: string }) => { const { user } = useAuth(), { people, seated } = useCompany206(user?.id), wine = people.length ? flavourOf206(flavour) : null; if (!wine && !people.some(person => person.tried)) return null;
  const lines = [...seated, ...people.filter(person => !seated.includes(person))].flatMap(person => { const fit = fitFor206(person, wine, type, named207); return fit ? [{ person, fit }] : []; }); if (!lines.length) return null;
  return <div data-testid="for-them206" className={className}><h4 className="pt-2 text-base font-semibold text-stone-950">Con quién bebes</h4>
    <ul className="divide-y divide-stone-100">{lines.map(({ person, fit }) => { const [Face, tone] = face(fit.score);
      return <li key={person.id} className="flex items-center gap-3 py-3 text-sm leading-5 text-stone-900 [html.matchrim-accessibility-text_&]:gap-[8px] [html.matchrim-accessibility-text_&]:leading-[1.3]"><Face className={`h-5 w-5 shrink-0 [html.matchrim-accessibility-text_&]:h-[24px] [html.matchrim-accessibility-text_&]:w-[24px] ${tone}`} aria-hidden="true" />
        <span className="min-w-0"><span className="font-semibold">{person.name}</span>: {fit.said ? `ya lo probó y ${saidWords207(fit)}.` : `${fitWords206(fit.score)} (≈${fit.score}).`}{fit.why ? ` ${fit.why[0].toUpperCase()}${fit.why.slice(1)}.` : ''}</span></li>; })}</ul></div>; };

/** In Perfil: who they are, and sending one's own tastes to somebody. */
export const CompanyProfile206 = ({ taste }: { /** The tastes of today, with what has been learned. */ taste: MatchrimProfileLike | null }) => {
  const { user } = useAuth(), owner = user?.id, { people } = useCompany206(owner), [editing, setEditing] = useState<string | null>(null), busy = useRef(false), section = useRef<HTMLElement>(null);
  // 211: the tastes of a friend, shared from their message: only the name is missing.
  const taste211 = useSharedTaste211(), message211 = taste211?.text ?? null;
  // The page goes to its top for half a second on opening, and what is over the form comes later and pushes it down: it stays in view until the person touches.
  useEffect(() => { if (!message211) return; setEditing(now => now ?? 'new'); let ready = false; const show = () => { if (ready) section.current?.querySelector('form')?.scrollIntoView({ block: 'start' }); };
    const first = window.setTimeout(() => { ready = true; show(); }, 700), grows = new ResizeObserver(show), touches = ['touchstart', 'pointerdown', 'wheel', 'keydown'] as const;
    const stop = () => { window.clearTimeout(first); window.clearTimeout(last); grows.disconnect(); touches.forEach(kind => window.removeEventListener(kind, stop, true)); }, last = window.setTimeout(stop, 8_000);
    grows.observe(document.body); touches.forEach(kind => window.addEventListener(kind, stop, { capture: true, passive: true })); return stop; }, [taste211, message211]);
  if (!owner) return null;
  const send = async () => { if (!taste || busy.current) return; busy.current = true;
    try { const { text, url } = tasteMessage206(taste);
      if (typeof navigator.share === 'function') try { await navigator.share({ title: 'Mis gustos de vino', text, url }); return; } catch (failure) { if ((failure as { name?: string })?.name === 'AbortError') return; }
      await navigator.clipboard.writeText(`${text} ${url}`); toast({ title: 'Copiado', description: 'Pégalo en el mensaje que quieras.' });
    } catch { toast({ title: 'No se ha podido enviar', description: 'Vuelve a intentarlo.', variant: 'destructive' }); } finally { busy.current = false; } };
  return <section ref={section} aria-labelledby="profile-company206" data-testid="profile-company206"><h2 id="profile-company206" className="text-[20px] font-bold leading-7 tracking-tight text-stone-950">Con quién bebes</h2>
    <p className="mt-1 text-sm leading-6 text-stone-600">Dinos qué le gusta a quien bebe contigo. En las cartas y en Mis vinos podrás elegir para los dos.</p>
    <div className="mt-3 space-y-3">{people.map(person => editing === person.id ? <CompanyForm206 key={person.id} owner={owner} person={person} sits={false} onDone={() => setEditing(message211 ? 'new' : null)} />
      : <div key={person.id} className={`${box} flex items-start justify-between gap-3 [html.matchrim-accessibility-text_&]:flex-col`} data-testid="profile-person206"><p className="min-w-0 text-sm leading-6 text-stone-700"><span className="block break-words text-base font-semibold text-stone-950">{person.name}</span>{personWords206(person)}{person.tried && <span className="block" data-testid="person-tried207">{person.tried.length === 1 ? 'Sabemos qué le pareció un vino.' : `Sabemos qué le parecieron ${person.tried.length} vinos.`}</span>}</p>
        <button type="button" aria-label={`Cambiar los gustos de ${person.name}`} className="flex min-h-[44px] shrink-0 items-center gap-2 text-sm font-semibold text-red-900" onClick={() => setEditing(person.id)}><Pencil style={{ width: 16, height: 16 }} aria-hidden="true" />Cambiar</button></div>)}
      {editing === 'new' ? <CompanyForm206 owner={owner} sits={false} message={message211 ?? ''} messageId={taste211?.id} onDone={() => { setEditing(null); usedTaste211(); }} />
        : people.length < MOST_PEOPLE206 && <button type="button" data-testid="profile-add206" className="matchrim-pressable flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-3 text-sm font-semibold text-stone-900" onClick={() => setEditing('new')}><Plus style={{ width: 18, height: 18 }} aria-hidden="true" />{people.length ? 'Añadir a alguien más' : 'Añadir a alguien'}</button>}
      {taste && <button type="button" data-testid="profile-send206" className="flex min-h-[44px] items-center gap-2 text-left text-sm font-semibold text-red-900" onClick={() => void send()}><Send className="shrink-0" style={{ width: 18, height: 18 }} aria-hidden="true" /><span className="min-w-0 flex-1">Enviar mis gustos a quien bebe conmigo</span></button>}</div>
  </section>; };
