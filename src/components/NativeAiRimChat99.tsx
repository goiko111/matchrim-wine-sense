import { ArrowLeft, ChevronRight, FileText, LoaderCircle, Send, ShoppingBag, UserRound } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import AiRimMark from '@/components/AiRimMark';
import { ScorePill150 } from '@/components/Relief150';
import { matchrimLine202, ownText202, ownTitle202, yours202 } from '@/utils/ownShow202';
import type { AiRimPick172 } from '@/utils/airimPicks172';
import { WordChips193 } from '@/components/WineWords191';
import type { WineWord191 } from '@/utils/wineWords191';

export type AiRimQuickAction99 = 'wine-for-dish' | 'dish-for-wine' | 'pairing-check' | 'special-moments';
type Message = { id: string; role: 'assistant' | 'user'; text: string };
interface Props {
  input: string;
  messages: Message[];
  loading: boolean;
  /** 202: the sentences already written of the answer on its way. */
  soFar?: string;
  canSend: boolean;
  memoryLabel: string;
  notice: string;
  /** 186: why the last question got no answer; stays until the next attempt. */
  problem?: string | null;
  contextSent: boolean;
  onInput: (value: string) => void;
  onSend: () => void;
  /** 166: asks a suggested question at once. */
  onAsk?: (text: string) => void;
  onCancel: () => void;
  onRestart?: () => void;
  onBack: () => void;
  onProfile: () => void;
  onScan: () => void;
  onRestaurant: () => void;
  onSelectFunction?: (action: AiRimQuickAction99) => void;
  /** 172: catalogue wines that fit the person, for an answer about choosing a wine. */
  /** 172: opens «Encontrar vino». */
  onFind?: () => void;
  /** 193: the grapes and wine words of the last answer, with their meaning. */
  words?: readonly WineWord191[];
  /** 194: opens the search with a grape of the answer. */
  onFindGrape?: (grape: string) => void;
  picks?: Array<Omit<AiRimPick172, 'score'> & { score: number | null; line?: string }>;
  /** 197: what the wines under the answer are, and the line under them. */
  picksTitle?: string; picksNote?: string; picksLoading?: boolean;
  onPick?: (id: string) => void;
}
const actions: ReadonlyArray<[AiRimQuickAction99, string]> = [
  ['wine-for-dish', 'Vino para un plato'], ['dish-for-wine', 'Plato para un vino'],
  ['pairing-check', 'Comprobar maridaje'], ['special-moments', 'Elegir para una ocasión'],
];

const examples137 = ['¿Qué vino pido con un entrecot?', 'Quiero un blanco fresco por menos de 25 €', 'No sé de vino, ¿por dónde empiezo?', '¿Qué llevo a una cena con amigos?'];

// Presentation only. Profile ownership, requests and cancellation stay in the existing controller.
// 169 (owner's iPhone, 1-dic-2026): aiRIM's answers showed their formatting marks as typed («**tinto de cuerpo medio**»,
// «**Dato:**»). What is between two pairs of asterisks is shown in bold; a mark left alone, a heading's hashes or a
// list's leading asterisk are taken off. Only aiRIM's own text goes through here, never what the person wrote.
export const richParts169 = (text: string): Array<{ bold: boolean; text: string }> => {
  const clean = text.replace(/^#{1,6}\s+/gm, '').replace(/^\s*[*•]\s+/gm, '· ');
  const out: Array<{ bold: boolean; text: string }> = []; let rest = clean;
  for (;;) { const match = rest.match(/\*\*([^*\n][^*]*?)\*\*/); if (!match || match.index === undefined) break;
    if (match.index > 0) out.push({ bold: false, text: rest.slice(0, match.index) });
    out.push({ bold: true, text: match[1] }); rest = rest.slice(match.index + match[0].length); }
  if (rest) out.push({ bold: false, text: rest });
  return out.map(part => ({ ...part, text: part.text.replace(/\*\*/g, '') })).filter(part => part.text);
};
const rich169 = (text: string) => richParts169(text).map((part, index) => part.bold ? <strong key={index} className="font-semibold">{part.text}</strong> : <span key={index}>{part.text}</span>);

export const NativeAiRimChat99 = (props: Props) => {
  // 204: its header is white: so is the strip behind the clock while it is on screen.
  useEffect(() => { document.documentElement.classList.add('matchrim-white-top204'); return () => document.documentElement.classList.remove('matchrim-white-top204'); }, []);
  const messageBody = useRef<HTMLDivElement>(null);
  const followsLatest = useRef(true);
  // 202: an answer that arrives by sentences is read from its beginning and nothing moves under the eyes. With its first sentence the
  // question goes to the top once (room is kept below, so that it can); from there on, and when the answer is complete, nobody scrolls.
  const room202 = useRef<HTMLDivElement>(null), growing202 = useRef<string | null>(null);
  const question202 = props.messages.filter(message => message.role === 'user').at(-1)?.id ?? null;
  const lastQuestion = (body: HTMLElement) => [...body.querySelectorAll<HTMLElement>('[data-airim-role="user"]')].at(-1);
  const keepRoom202 = () => {
    const body = messageBody.current, room = room202.current; if (!body || !room) return;
    const asked = growing202.current !== null && growing202.current === question202 ? lastQuestion(body) : undefined, waiting = body.querySelector('[data-airim-wait202]');
    const leaves = waiting ? waiting.parentElement!.getBoundingClientRect().bottom - (waiting.previousElementSibling ?? waiting).getBoundingClientRect().bottom : 0; // that line goes when the answer is complete; measured by its section, since it may be held at the bottom
    room.style.height = asked ? `${Math.max(0, Math.ceil(body.clientHeight - (room.getBoundingClientRect().top - leaves - asked.getBoundingClientRect().top)))}px` : '0px';
  };
  useEffect(() => {
    const body = messageBody.current;
    const first = Boolean(props.soFar) && growing202.current !== question202; if (first) growing202.current = question202;
    const growing = growing202.current !== null && growing202.current === question202;
    keepRoom202();
    if (growing && !first) return;
    if (body && props.messages.length > 1 && (followsLatest.current || (!growing && props.messages.at(-1)?.role === 'user'))) {
      // 172: a long answer arrived with its end on screen and its beginning above (seen on the owner's phone: the
      // reply opened at «…de acidez marcada y cuerpo ligero»). With an answer last, the question stays at the top.
      const asked = props.messages.at(-1)?.role === 'user' && !growing ? null : lastQuestion(body);
      body.scrollTop = asked ? Math.min(body.scrollHeight, Math.max(0, body.scrollTop + asked.getBoundingClientRect().top - body.getBoundingClientRect().top - 8)) : body.scrollHeight;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.messages, props.loading, props.soFar]);
  // The words and the wines of the answer arrive below it, some later: they take the place of the room.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(keepRoom202, [props.words?.length, props.picks?.length, props.picksLoading]);
  return <section
  className="fixed inset-0 flex min-h-0 flex-col bg-[#f3efe9] pb-[var(--matchrim-bottom-nav-height,88px)] text-stone-950"
  data-testid="native-airim-chat99">
  <header className="flex shrink-0 items-center justify-between gap-3 border-b border-stone-200 bg-white pb-2 pl-[calc(12px+var(--matchrim-safe-left))] pr-[calc(12px+var(--matchrim-safe-right))] pt-[calc(8px+var(--matchrim-safe-top))]">
    <button type="button" onClick={props.onBack} aria-label="Volver desde aiRIM" title="Volver" className="matchrim-pressable flex h-[44px] w-[44px] shrink-0 items-center justify-center"><ArrowLeft className="h-[20px] w-[20px]" aria-hidden="true" /></button>
    <h1 className="flex min-w-0 items-center gap-2 whitespace-nowrap text-[24px] font-semibold" style={{ WebkitTextSizeAdjust: '100%' }}><AiRimMark className="h-[24px] w-[24px]" iconClassName="h-[24px] w-[24px]" />aiRIM</h1>
    <button type="button" onClick={props.onProfile} aria-label="Gestionar mis gustos" title="Mis gustos" className="matchrim-pressable flex h-[44px] w-[44px] shrink-0 items-center justify-center"><UserRound className="h-[20px] w-[20px]" aria-hidden="true" /></button>
  </header>
  <div ref={messageBody} onScroll={event => {
    const body = event.currentTarget;
    followsLatest.current = body.scrollHeight - body.scrollTop - body.clientHeight < 64;
  }} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-[16px] pb-4 pt-4 [overflow-anchor:none]" data-testid="native-airim-messages99">
    {/* 139: on a real phone nothing said this was a place to ask; the title and the framed box below do. */}
    {/* 148: the same visual language as the wine sheet and the profile: a soft header card, round bubbles with the aiRIM mark, and the examples as cards. */}
    {props.messages.every(message => message.id === 'welcome') && <h2 className="-mb-2 rounded-t-2xl bg-red-950 px-5 pb-2 pt-4 text-[22px] font-bold leading-7 text-white" data-testid="airim-title139" data-hero153>Pregúntame lo que quieras sobre vino</h2>}
    <section className="space-y-4" aria-label="Conversación con aiRIM" aria-live="polite">
      {/* 202: the sentences of the answer on its way look like the answer they will be, and are hidden from VoiceOver: it hears the
          answer once, when it is complete, as before. */}
      {(props.loading && props.soFar ? [...props.messages, { id: 'so-far202', role: 'assistant' as const, text: props.soFar }] : props.messages).map(message => message.id === 'welcome'
        ? <p key={message.id} className={props.messages.every(item => item.id === 'welcome') ? 'rounded-b-2xl bg-red-950 px-5 pb-4 pt-2 text-base leading-6 text-white/85 shadow-[0_10px_22px_-12px_rgba(69,10,10,.7)]' : 'rounded-2xl bg-white px-5 py-4 text-base leading-7 text-stone-700'}>{message.text}</p>
        : <div key={message.id} data-airim-role={message.role} aria-hidden={message.id === 'so-far202' || undefined} className={`flex items-end gap-2 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
          {message.role !== 'user' && <span className="mb-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-stone-200 [html.matchrim-accessibility-text_&]:hidden" aria-hidden="true"><AiRimMark className="h-[16px] w-[16px]" iconClassName="h-[16px] w-[16px]" /></span>}
          {/* 194: at the largest text the mark and the margins left the answer a narrow column cut on the right. */}<p className={`min-w-0 max-w-[86%] whitespace-pre-wrap break-words px-4 py-3 text-[15px] leading-6 [html.matchrim-accessibility-text_&]:max-w-full [html.matchrim-accessibility-text_&]:px-[14px] ${message.role === 'user' ? 'rounded-2xl rounded-br-md bg-red-900 text-white' : 'rounded-2xl rounded-bl-md border border-stone-200 bg-white text-stone-900'}`}>{message.role === 'user' ? message.text : rich169(message.text)}</p>
        </div>)}
      {!props.loading && props.words && props.words.length > 0 && <div className="ml-9 [html.matchrim-accessibility-text_&]:ml-0" data-testid="airim-words193"><WordChips193 key={props.messages.at(-1)?.id} title="Palabras de esta respuesta" words={props.words} onFind={props.onFindGrape} /></div>}
      {!props.loading && props.picks && props.picks.length > 0 && <div className="ml-9 rounded-2xl border border-stone-200 bg-white px-4 py-3 [html.matchrim-accessibility-text_&]:ml-0 [html.matchrim-accessibility-text_&]:px-[14px]" data-testid="airim-picks172">
        <h3 className="text-[15px] font-semibold leading-6 text-stone-950">{props.picksTitle ?? 'Del catálogo de Winerim, para tu paladar'}</h3>
        <ul className="mt-1 divide-y divide-stone-100">{props.picks.map(pick => <li key={pick.id}>
          <button type="button" onClick={() => props.onPick?.(pick.id)} aria-label={pick.score === null ? `Ver ${pick.name}${pick.line ? `. ${pick.line}` : ''}` : pick.own?.state ? `Ver ${pick.name}. ${ownTitle202(pick.own)}` : `Ver ${pick.name}. Afinidad orientativa ${pick.score} de 100`} className="matchrim-pressable flex min-h-14 w-full min-w-0 items-center gap-3 py-2 text-left [html.matchrim-accessibility-text_&]:flex-col [html.matchrim-accessibility-text_&]:items-start [html.matchrim-accessibility-text_&]:gap-[8px] [html.matchrim-accessibility-text_&]:[&>svg]:hidden">
            {pick.score !== null && <ScorePill150 score={pick.own?.score?.value ?? pick.score} />}
            <span className="block min-w-0 flex-1 break-words [html.matchrim-accessibility-text_&]:w-full [html.matchrim-accessibility-text_&]:flex-none"><span className="block text-[15px] font-semibold leading-5 text-stone-950">{pick.name}</span>
              <span className="block text-xs leading-5 text-stone-600">{pick.line ?? [pick.winery, pick.type, pick.region].filter(Boolean).join(' · ')}</span>
              {pick.own?.state && <span className="block text-xs font-semibold leading-5 text-stone-800" data-testid="airim-own202">{pick.own.score ? [yours202(pick.own), matchrimLine202(pick.own, pick.score)].filter(Boolean).join(' · ') : ownText202(pick.own).replace(/^y/, 'Y')}</span>}</span>
            <ChevronRight className="h-4 w-4 shrink-0 text-stone-400" aria-hidden="true" />
          </button></li>)}</ul>
        <p className="mt-1 text-xs leading-5 text-stone-500">{props.picksNote ?? 'Son los que más encajan con tus gustos. No sabemos su precio ni si los tiene el sitio donde estás.'}</p>
      </div>}
      {!props.loading && props.picksLoading && <p role="status" className="ml-9 flex items-center gap-2 text-sm leading-6 text-stone-600 [html.matchrim-accessibility-text_&]:ml-0" data-testid="airim-picks-loading197"><LoaderCircle className="h-[16px] w-[16px] shrink-0 animate-spin" aria-hidden="true" />Buscando vinos así en Winerim…</p>}
      {/* 202: under an answer that grows, this line went off the screen: half an answer looked like all of it, and the box was off with no
          reason in sight. From the first sentence it is a strip held at the bottom of the list; at the largest text it keeps to 18 px, so that
          the answer has room. */}
      {props.loading && <div data-airim-wait202="" className={`flex flex-wrap items-center gap-2 text-sm text-stone-600 ${props.soFar ? 'sticky -bottom-4 z-[1] -mx-[16px] !mt-2 justify-between bg-[#f3efe9] px-[16px] py-1 [html.matchrim-accessibility-text_&]:gap-0 [html.matchrim-accessibility-text_&]:text-[18px] [html.matchrim-accessibility-text_&]:[-webkit-text-size-adjust:100%]' : ''}`}>
        <span role="status" className={`flex items-center gap-2 ${props.soFar ? '' : 'rounded-2xl rounded-bl-md border border-stone-200 bg-white px-4 py-3'}`}><LoaderCircle className="h-[16px] w-[16px] shrink-0 animate-spin" aria-hidden="true" />{props.soFar ? 'Escribiendo la respuesta…' : 'Pensando la respuesta…'}</span>
        <Button type="button" variant="ghost" className={`min-h-11 ${props.soFar ? 'px-2 [html.matchrim-accessibility-text_&]:min-h-[44px] [html.matchrim-accessibility-text_&]:px-0 [html.matchrim-accessibility-text_&]:py-0 [html.matchrim-accessibility-text_&]:text-[18px]' : ''}`} onClick={props.onCancel}>Cancelar consulta</Button>
      </div>}
    </section>
    {/* 179 (the 178 on the owner's iPhone): after the first question the examples, the restaurant, «Encontrar vino» and the
        guided questions were gone for good, with no way back to them. */}
    {props.onRestart && !props.loading && props.messages.some(message => message.id !== 'welcome') && <Button type="button" variant="outline" data-testid="airim-restart179"
      className="mt-3 min-h-11 w-full whitespace-normal bg-white" onClick={props.onRestart}>Empezar otra conversación</Button>}
    {/* 137: an empty chat gave no idea what to ask; a tap writes the example so the person can edit or send it. */}
    {props.messages.every(message => message.id === 'welcome') && !props.input.trim() && <div className="mt-3" data-testid="airim-examples137">
      <p className="text-lg font-bold text-stone-950">Toca una pregunta o escribe la tuya abajo</p>
      <p className="sr-only">Al tocar una pregunta se envía.</p>
      <div className="mt-2 grid grid-cols-2 gap-2 [html.matchrim-accessibility-text_&]:grid-cols-1">{examples137.map(example => <button key={example} type="button" disabled={props.loading}
        className="matchrim-pressable flex min-h-[4.5rem] items-center rounded-2xl bg-white px-4 py-3 text-left text-sm font-semibold leading-5 text-stone-900 shadow-[0_1px_2px_rgba(41,37,36,.06),0_6px_16px_-8px_rgba(41,37,36,.18)] active:bg-stone-50" onClick={() => props.onAsk ? props.onAsk(example) : props.onInput(example)}>{example}</button>)}</div>
    </div>}
    {props.messages.every(message => message.id === 'welcome') && <div className="mt-3 rounded-2xl bg-white px-4 [html.matchrim-accessibility-text_&]:px-[12px] shadow-[0_1px_2px_rgba(41,37,36,.06),0_6px_16px_-8px_rgba(41,37,36,.18)]">
      <button type="button" onClick={props.onRestaurant} className="matchrim-pressable flex min-h-16 w-full items-center gap-3 py-3 text-left [html.matchrim-accessibility-text_&]:gap-[8px] [html.matchrim-accessibility-text_&]:[&>svg:last-child]:hidden" aria-label="Comida y vinos del restaurante">
        <FileText className="h-[22px] w-[22px] shrink-0 text-red-900" aria-hidden="true" /><span className="min-w-0 flex-1 font-medium [overflow-wrap:normal]">Elegir con las cartas del restaurante</span><ChevronRight className="h-[20px] w-[20px] shrink-0 text-stone-400" aria-hidden="true" />
      </button>
      {/* 172: «Encontrar vino» answers «qué botella compro o llevo» with styles, zones and prices, but lived three levels down in Escanear › Más. */}
      {props.onFind && <button type="button" onClick={props.onFind} data-testid="airim-find172" className="matchrim-pressable flex min-h-16 w-full items-center gap-3 border-t border-stone-200 py-3 text-left [html.matchrim-accessibility-text_&]:gap-[8px] [html.matchrim-accessibility-text_&]:[&>svg:last-child]:hidden">
        <ShoppingBag className="h-[22px] w-[22px] shrink-0 text-red-900" aria-hidden="true" /><span className="min-w-0 flex-1 font-medium [overflow-wrap:normal]">Encontrar una botella para comprar o regalar</span><ChevronRight className="h-[20px] w-[20px] shrink-0 text-stone-400" aria-hidden="true" />
      </button>}
      {props.onSelectFunction && <details className="group border-t border-stone-200">
        <summary aria-label="Consultas guiadas" className="matchrim-pressable flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-3 py-3 text-sm font-medium text-stone-700 [&::-webkit-details-marker]:hidden"><span aria-hidden="true">Consultas guiadas</span><ChevronRight className="h-[20px] w-[20px] shrink-0 group-open:rotate-90" aria-hidden="true" /></summary>
        <div className="divide-y divide-stone-100">{actions.map(([action, label]) => <button key={action} type="button" className="matchrim-pressable flex min-h-12 w-full items-center justify-between gap-3 py-3 text-left text-sm" onClick={() => props.onSelectFunction?.(action)}><span className="min-w-0 [overflow-wrap:normal]">{label}</span><ChevronRight className="h-[20px] w-[20px] shrink-0 text-stone-400" aria-hidden="true" /></button>)}</div>
      </details>}
    </div>}
    <details className="group mt-2 rounded-2xl border border-stone-200 bg-white px-4 pb-1 text-sm text-stone-600" data-testid="airim-consumer-context">
      <summary aria-label="Tu perfil y privacidad" className="matchrim-pressable flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-3 py-3 font-medium [&::-webkit-details-marker]:hidden"><span aria-hidden="true">Tu perfil y privacidad</span><ChevronRight className="h-[20px] w-[20px] shrink-0 group-open:rotate-90" aria-hidden="true" /></summary>
      {props.memoryLabel && <p className="mt-2 font-semibold">{props.memoryLabel}</p>}<p role="status" className="mt-2 leading-6">{props.notice}</p>
      <p className="mt-2 leading-6">Aquí te doy ideas generales, no una nota para una botella concreta.</p>
      <p className="mt-2 leading-6">Las fotos se hacen en Escanear. Lo que hablamos aquí no cambia tu perfil.</p>
      <p className="mt-2 leading-6">Si me preguntas por tus vinos, miro tu lista de Mis vinos: nombre, bodega, zona, añada, botellas y la nota que les diste. Lo que has escrito sobre ellos, no.</p>
      <Button type="button" variant="ghost" className="mt-2 min-h-11" onClick={props.onScan}>Escanear etiqueta o carta</Button>
    </details>
    <div ref={room202} aria-hidden="true" />
  </div>
  <div className="shrink-0 border-t border-stone-200 bg-white px-[16px] py-[8px]">
    <label htmlFor="airim-question" className="sr-only">Pregunta para aiRIM</label>
    {/* 191 (owner's iPhone, finding 11): the send button had a row of its own under the field and left an empty strip. */}
    <div className="flex items-end gap-[8px]" data-testid="airim-ask-row191">
      <Textarea id="airim-question" value={props.input} onChange={event => props.onInput(event.target.value)}
        onKeyDown={event => { if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) { event.preventDefault(); props.onSend(); } }}
        /* 182: at the largest text the box (rem paddings, a three-line placeholder) took the room the answer needs. */
        placeholder={typeof document !== 'undefined' && document.documentElement.classList.contains('matchrim-accessibility-text') ? 'Tu pregunta' : 'Escribe aquí tu pregunta: un plato, un vino, una ocasión…'} disabled={props.loading}
        className="h-[72px] min-w-0 flex-1 min-h-[64px] max-h-[22dvh] resize-none rounded-2xl border border-stone-300 bg-stone-50 px-4 py-3 text-base shadow-none placeholder:text-stone-500 focus-visible:border-red-900 focus-visible:ring-0 [html.matchrim-accessibility-text_&]:h-[92px] [html.matchrim-accessibility-text_&]:px-[12px] [html.matchrim-accessibility-text_&]:py-[8px] [html.matchrim-accessibility-text_&]:leading-[1.25]" />
      <Button type="button" size="icon" onClick={props.onSend} disabled={!props.input.trim() || props.loading || !props.canSend}
        className="matchrim-pressable mb-[4px] h-[44px] w-[44px] shrink-0 rounded-full bg-red-900 hover:bg-red-950" aria-label="Enviar pregunta" title="Enviar"><Send className="h-[20px] w-[20px]" style={{ width: 20, height: 20 }} aria-hidden="true" /></Button>
    </div>
    {!props.canSend && !props.loading && <p role="status" className="mt-[6px] min-w-0 text-xs text-stone-600">{props.memoryLabel}</p>}
    {props.problem && !props.loading && <p role="alert" className="mt-[6px] min-w-0 text-sm leading-5 text-red-900 [html.matchrim-accessibility-text_&]:text-[18px] [html.matchrim-accessibility-text_&]:leading-[24px]" data-testid="airim-problem186">{props.problem}</p>}
  </div>
</section>;
};
