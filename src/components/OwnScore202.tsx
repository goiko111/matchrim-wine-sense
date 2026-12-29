import { createContext, useContext, useEffect, useRef, useState, type PointerEvent as Pointer, type SVGProps } from 'react';
import { toast } from 'sonner';
import { ChevronDown, Loader2, Minus, Plus } from 'lucide-react';
import { ScorePill150 } from '@/components/Relief150';
import { localAccount198 } from '@/utils/matchrimLocalOwner';
import { cleanScore202, STATES202, stateOfScore202, type Opinion202, type Said202, type State202 } from '@/utils/ownScore202';
import { matchrimLine202, ofYear202, ownTitle202, unsavedText202, WORDS202, yours202 } from '@/utils/ownShow202';
import { dropScore202, keepScore202, readScore202 } from '@/utils/privateDraft198';

// 202: a wine somebody loved, a 95 for them, stayed at the 61 that was calculated: a state was missing between «Correcto» and «Me encantó», and
// there was nowhere to write «para mí es un 95». These are the pieces for saying it and for showing it, the same ones wherever a wine is rated.

/** lucide's faces, line by line, each in one stroke: in a list of hundreds of bottles their five pieces were half of what the phone had to draw. */
const face202 = (mouth: string) => { const Face = (props: SVGProps<SVGSVGElement>) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}><path d={`M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0M9 9h.01M15 9h.01${mouth}`} /></svg>; return Face; };
/** The four states with their face: the same drawing in the list, in the sheet and on saving. */
const FACES202: Record<State202, { Icon: ReturnType<typeof face202>; ink: string; round: string; chip: string }> = {
  love: { Icon: face202('M18 13a6 6 0 0 1-6 5 6 6 0 0 1-6-5h12Z'), ink: 'text-emerald-700', round: 'bg-emerald-700 text-white', chip: 'bg-emerald-100 text-emerald-900' },
  liked: { Icon: face202('M8 14s1.5 2 4 2 4-2 4-2'), ink: 'text-emerald-600', round: 'bg-emerald-100 text-emerald-900', chip: 'bg-emerald-50 text-emerald-900' },
  ok: { Icon: face202('M8 15h8'), ink: 'text-amber-600', round: 'bg-amber-100 text-amber-900', chip: 'bg-stone-100 text-stone-800' },
  not_for_me: { Icon: face202('M16 16s-1.5-2-4-2-4 2-4 2'), ink: 'text-stone-500', round: 'bg-stone-200 text-stone-700', chip: 'bg-stone-100 text-stone-700' } };
const BEST202 = [...STATES202].reverse();
const label202 = (state: State202) => STATES202.find(item => item.state === state)!.label;

/** What Matchrim calculates for the wine being rated, given by whoever shows it: it is noted beside the number. */
// eslint-disable-next-line react-refresh/only-export-components -- the context of the pieces of this file
export const Estimate202 = createContext<number | null>(null);

/** The four faces, without words: for a gap in a list. Each says what it is out loud, and on holding it. */
export const QuickRate202 = ({ busy = false, onSay }: { busy?: boolean; onSay: (state: State202) => void }) => <span className="flex shrink-0 items-center gap-1 [html.matchrim-accessibility-text_&]:shrink [html.matchrim-accessibility-text_&]:flex-wrap [html.matchrim-accessibility-text_&]:gap-[8px]" data-testid="quick-rate202">
  {BEST202.map(({ state, label }) => { const { Icon, ink } = FACES202[state];
    return <button key={state} type="button" disabled={busy} aria-busy={busy} aria-label={label} title={label} onClick={() => onSay(state)} className={`flex h-11 w-11 items-center justify-center rounded-full border border-stone-200 bg-white active:bg-stone-100 disabled:opacity-50 [html.matchrim-accessibility-text_&]:h-[56px] [html.matchrim-accessibility-text_&]:w-[56px] ${ink}`}>
      <Icon className="h-6 w-6 [html.matchrim-accessibility-text_&]:h-[32px] [html.matchrim-accessibility-text_&]:w-[32px]" aria-hidden="true" /></button>; })}</span>;

/** 203: the colour of their number is the one of what they said, as on the bar where they put it: a 66 was «Correcto» there and green in the list, and a 47, «No me gustó», amber. */
const TONE203: Record<State202, number> = { love: 90, liked: 70, ok: 55, not_for_me: 20 };
/** What they said, small, for a list: their number («95/100 · tu nota») or the face and its words. */
export const OwnChip202 = ({ own }: { own: Opinion202 }) => { if (own.score) return <span className="inline-flex items-center gap-1.5 [html.matchrim-accessibility-text_&]:max-w-full [html.matchrim-accessibility-text_&]:flex-wrap [html.matchrim-accessibility-text_&]:gap-[6px]" data-testid="own-chip202"><ScorePill150 score={own.score.value} tone={TONE203[stateOfScore202(own.score.value)]} /><span className="text-xs font-semibold text-stone-700 [overflow-wrap:normal] [word-break:normal]"><span className="sr-only">{own.score.value} de 100, </span>tu nota{ofYear202(own)}</span></span>;
  if (!own.state) return null; const { Icon, chip } = FACES202[own.state];
  return <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${chip}`} data-testid="own-chip202"><Icon className="h-4 w-4 shrink-0" aria-hidden="true" />{WORDS202[own.state]}{own.year ? ` el ${own.year}` : ''}</span>; };

/** What they said, large, where the verdict goes: their number with what Matchrim calculated under it, or the face. */
export const OwnFigure202 = ({ own, calculated, other204 = false }: { own: Opinion202; calculated: number | null; /** 204: said of the other entry of the same wine, not of this one. */ other204?: boolean }) => { if (!own.state) return null;
  const { Icon, round } = FACES202[own.state], beside = matchrimLine202(own, calculated);
  if (!own.score) return <><span className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${round}`}><Icon className="h-10 w-10" aria-hidden="true" /></span>
    <p className="mt-3 text-lg font-semibold leading-6 text-stone-950">{WORDS202[own.state]}</p><p className="mt-1 text-xs text-stone-600">Tu valoración{other204 ? ' de la otra vez que lo guardaste' : ofYear202(own)}</p></>;
  return <div data-testid="own-figure202"><p className={`text-5xl font-bold tabular-nums leading-none ${own.score.value >= 70 ? 'text-emerald-800' : 'text-stone-800'}`} aria-label={ownTitle202(own) ?? undefined}><span aria-hidden="true">{own.score.value}<span className="text-lg font-semibold text-stone-500">/100</span></span></p>
    <p className="mt-2 text-lg font-semibold leading-6 text-stone-950"><span aria-hidden="true">{yours202(own)}</span><span className="sr-only">{WORDS202[own.state]}</span></p>
    {other204 && <p className="mt-1 text-xs leading-5 text-stone-600">De la otra vez que lo guardaste</p>}
    {beside && <p className="mt-1 text-xs leading-5 text-stone-600" data-testid="own-beside202">{beside}</p>}</div>; };

/** In the middle of the stretch of a state, where the bar waits. */
const middle202 = (state: State202 | null): number | null => { const known = STATES202.find(item => item.state === state); return known ? Math.round((known.from + known.to) / 2) : null; };
/** Where a finger is on the bar, from 0 to 100. */
const reach202 = (event: Pointer<HTMLDivElement>): number | null => { const { left, width } = event.currentTarget.getBoundingClientRect(); return width > 28 ? cleanScore202((event.clientX - left - 14) / (width - 28) * 100) : null; };
/** The bar as it is drawn: the four stretches and the knob. */
const Bar202 = ({ value, rest = 50 }: { value: number | null; rest?: number }) => <>
  <span className="absolute inset-x-[14px] top-1/2 flex h-2 -translate-y-1/2 overflow-hidden rounded-full" aria-hidden="true">
    {STATES202.map(item => <span key={item.state} className={`h-full ${item.state === 'love' ? 'bg-emerald-600' : item.state === 'liked' ? 'bg-emerald-300' : item.state === 'ok' ? 'bg-amber-300' : 'bg-stone-300'}`} style={{ width: `${item.to === 100 ? 15 : item.to + 1 - item.from}%` }} />)}</span>
  {/* 208: the finger and the colours are counted with a knob of 28 px; with the largest text it grew to three times that, hid «Me encantó» and went out of its box. */}
  <span className={`absolute top-1/2 h-[28px] w-[28px] -translate-y-1/2 rounded-full border-2 bg-white shadow-md ${value === null ? 'border-stone-400' : 'border-red-900'}`} style={{ left: `calc((100% - 28px) * ${(value ?? rest) / 100})` }} aria-hidden="true" /></>;

/** The number: written, with − and +, or sliding a finger. A finger anywhere on the bar takes it there; up and down still moves the page. */
const Number202 = ({ text, setText, left, sending, failed, onSave, onDrop, onClose }: { text: string; setText: (text: string) => void; left: boolean; sending: boolean; failed: boolean; onSave: (score: number) => void; onDrop?: () => void; onClose: () => void }) => {
  const value = text === '' ? null : Number(text), state = value === null ? null : stateOfScore202(value), field = useRef<HTMLInputElement>(null), box = useRef<HTMLDivElement>(null), dragging = useRef<string | null>(null);
  const set = (next: number) => setText(String(cleanScore202(next))), step = (by: number) => set(value === null ? 75 : value + by);
  const at = (event: Pointer<HTMLDivElement>) => { const next = reach202(event); if (next !== null) set(next); };
  // With the keyboard up, what they write and its button stay in sight.
  useEffect(() => { const reveal = () => { if (document.activeElement === field.current) box.current?.scrollIntoView({ block: 'center' }); };
    window.addEventListener('resize', reveal); return () => window.removeEventListener('resize', reveal); }, []);
  // One left from another time opens on its own: the sheet stays where they are looking.
  const quiet = useRef(left); useEffect(() => { if (quiet.current) return; box.current?.focus?.({ preventScroll: true }); box.current?.scrollIntoView?.({ block: 'nearest' }); }, []);
  const round = 'flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-900 active:bg-stone-100 disabled:opacity-40 [html.matchrim-accessibility-text_&]:h-[56px] [html.matchrim-accessibility-text_&]:w-[56px]';
  // These lines are never <p>: the wine-red block paints every <p> inside it white, and this is a white card.
  return <div ref={box} data-vaul-no-drag tabIndex={-1} role="group" aria-label="Tu nota" className="mt-2 rounded-xl outline-none bg-white p-3 text-stone-950 ring-1 ring-stone-200" data-testid="own-number202">
    {left && <div role="status" className="mb-2 text-center text-sm leading-5 text-stone-700" data-testid="own-left202">Lo dejaste sin guardar.</div>}
    <div className="flex items-center justify-center gap-4 [html.matchrim-accessibility-text_&]:gap-[10px]">
      <button type="button" className={round} aria-label="Un punto menos" disabled={value === 0} onClick={() => step(-1)}><Minus className="h-5 w-5" aria-hidden="true" /></button>
      <input ref={field} type="text" inputMode="numeric" pattern="[0-9]*" enterKeyHint="done" autoComplete="off" maxLength={3} value={text} placeholder="–" aria-label="Tu nota, de 0 a 100"
        onFocus={event => { const input = event.currentTarget; window.setTimeout(() => { if (document.activeElement === input) { input.setSelectionRange(0, 3); box.current?.scrollIntoView({ block: 'center' }); } }, 60); }}
        onChange={event => { const digits = event.target.value.replace(/\D/g, ''); setText(digits === '' ? '' : String(Math.min(100, Number(digits)))); }}
        onKeyDown={event => { if (event.key === 'Enter') { event.preventDefault(); event.currentTarget.blur(); } }}
        className="h-[60px] w-[108px] rounded-xl border border-stone-300 bg-white text-center text-[40px] font-bold leading-none tabular-nums text-stone-950 outline-none focus:border-red-900 focus:ring-2 focus:ring-red-900/30 [html.matchrim-accessibility-text_&]:h-auto [html.matchrim-accessibility-text_&]:min-h-[60px] [html.matchrim-accessibility-text_&]:w-[140px] [html.matchrim-accessibility-text_&]:text-[22px]" />
      <button type="button" className={round} aria-label="Un punto más" disabled={value === 100} onClick={() => step(1)}><Plus className="h-5 w-5" aria-hidden="true" /></button>
    </div>
    <div className="mt-2 text-center text-sm font-semibold text-stone-800" data-testid="own-state202">{state ? label202(state) : 'Desliza o escribe tu número'}</div>
    <div className="relative mt-1 h-12 cursor-pointer select-none" style={{ touchAction: 'pan-y', WebkitUserSelect: 'none' }} data-testid="own-slider202"
      onPointerDown={event => { if (event.button > 0) return; dragging.current = text; event.currentTarget.setPointerCapture?.(event.pointerId); field.current?.blur(); at(event); }}
      onPointerMove={event => { if (dragging.current !== null) at(event); }} onPointerUp={() => { dragging.current = null; }}
      onPointerCancel={() => { if (dragging.current !== null) setText(dragging.current); dragging.current = null; /* they were moving the page */ }}>
      <Bar202 value={value} />
      <input type="range" min={0} max={100} step={1} value={value ?? 50} aria-label="Desliza para poner tu nota" aria-valuetext={value === null ? 'Sin nota' : `${value} de 100, ${label202(state!)}`} onChange={event => set(Number(event.target.value))}
        className="peer pointer-events-none absolute inset-0 h-full w-full opacity-0" />
      <span className="pointer-events-none absolute inset-0 rounded-lg peer-focus-visible:ring-2 peer-focus-visible:ring-red-900/50" aria-hidden="true" />
    </div>
    {failed && <div role="alert" className="mt-1 text-sm leading-5 text-red-800">No se ha podido guardar. Tu número sigue aquí: prueba otra vez.</div>}
    <button type="button" disabled={value === null || sending} aria-busy={sending} onClick={() => { if (value !== null) onSave(value); }} data-testid="own-save202"
      className="mt-1 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-red-900 px-4 py-2 text-base font-semibold text-white active:bg-red-950 disabled:opacity-50">{sending && <Loader2 className="h-5 w-5 shrink-0 animate-spin" aria-hidden="true" />}{value === null ? 'Guardar mi nota' : `Guardar ${value}`}</button>
    <div className="flex flex-wrap items-center justify-between gap-x-4">
      <button type="button" className="min-h-11 text-sm font-medium text-stone-700 underline underline-offset-4" onClick={onClose}>Dejarlo como estaba</button>
      {onDrop && <button type="button" disabled={sending} className="min-h-11 text-sm font-medium text-red-900 underline underline-offset-4 disabled:opacity-50" onClick={onDrop} data-testid="own-drop202">Quitar mi número</button>}</div>
  </div>; };

/** The number they had put when they touched a state that is not its own, ready to be saved. */
export type Unsaved202 = { score: number; estimate: number | null };
/** Saying what a wine was like: the four states and, under them, their own number. `dark` when it sits on the wine-red block.
 *  The number written stays there until it is saved, also if saving it fails or the sheet is closed (`draft`: of whom and of which wine).
 *  `onSay`: what they say and, if they had put a number and touched a state that is not its own, that number, which is not saved.
 *  `start`: the number they gave to another entry of this wine. `again`: here the same number is saved too. `asked`: with the number already open. */
export const RateOwn202 = ({ own, busy = false, failed = false, dark = false, draft = null, start = null, again = false, asked = false, kept = 'en la ficha del vino', onSay }: { /** Where they will find the number they left without saving. */ kept?: string; own: Opinion202; busy?: boolean; failed?: boolean; dark?: boolean; draft?: { owner: string | null; id: string } | null; start?: number | null; again?: boolean; asked?: boolean;
  onSay: (said: Said202, unsaved?: Unsaved202) => void }) => {
  // `text`: what they have put in the box or on the bar, and is not saved. Null while they have not touched it.
  const [open, setOpen] = useState(asked), [text, setText] = useState<string | null>(null), [left, setLeft] = useState<number | null>(null), sent = useRef<number | null | undefined>(undefined), [missed, setMissed] = useState(false), estimate = useContext(Estimate202), number = own.score?.value ?? null, wasBusy = useRef(busy), opener = useRef<HTMLButtonElement>(null), wasOpen = useRef(asked);
  const written = text === null ? open && number === null ? start : null : text === '' ? null : Number(text), put = written === number ? null : written, shown = put === null ? own.state : stateOfScore202(put), base = `${own.state ?? ''}|${number ?? ''}`, owner = draft?.owner ?? null, id = draft?.id ?? null;
  const forget = () => { if (id !== null) dropScore202(owner, id); setText(null); setLeft(null); };
  useEffect(() => { if (wasOpen.current && !open) opener.current?.focus({ preventScroll: true }); wasOpen.current = open; }, [open]);
  useEffect(() => { if (sent.current !== undefined && sent.current === number) { sent.current = undefined; setMissed(false); if (id !== null) dropScore202(owner, id); setText(null); setLeft(null); setOpen(false); } }, [number, owner, id]);
  // What was put another time and not saved is still there, unless something else has been said since.
  useEffect(() => { const kept = id === null || sent.current !== undefined ? null : readScore202(owner, id, base); if (kept === null) return; setText(String(kept)); setLeft(kept); setOpen(true); }, [owner, id, base]);
  const write = (next: string | null) => { setText(next); const value = next === null || next === '' ? null : Number(next); if (id === null) return; if (value === null || value === number) dropScore202(owner, id); else keepScore202(owner, id, value, base); };
  // Closing the sheet on it loses nothing, and is not done in silence.
  // What has been sent is looked at on leaving, not when this was painted: saving without an account leaves in the same touch, and said that it was not saved.
  const leave = useRef<(() => void) | null>(null); leave.current = put === null || put === left || id === null ? null
    : () => { if ((sent.current === undefined || failed || missed) && localAccount198() === owner && readScore202(owner, id, base) === put) toast.message(`${unsavedText202(put)} Lo tienes puesto ${kept}.`, { duration: 7000 }); };
  useEffect(() => () => leave.current?.(), []);
  // The list may say it has finished a moment before it shows the new number: only what has not arrived by then was not saved.
  useEffect(() => { const ended = wasBusy.current && !busy && sent.current !== undefined; wasBusy.current = busy; if (!ended) return;
    const wait = window.setTimeout(() => { if (sent.current !== undefined) setMissed(true); }, 400); return () => window.clearTimeout(wait); }, [busy]);
  const reach = (event: Pointer<HTMLDivElement>) => { const next = reach202(event); if (next !== null) write(String(next)); };
  const close = () => { sent.current = undefined; setMissed(false); forget(); setOpen(false); };
  const save = (score: number) => { if (score === number && !again) { close(); return; } setMissed(false); sent.current = score; onSay({ score, estimate: cleanScore202(estimate) }); };
  // With a 95 in the box, «Me encantó» is saying that 95. A state that is not its own is another answer, and the number is told as not saved.
  const say = (state: State202) => { if (put !== null && stateOfScore202(put) === state) { save(put); return; } const unsaved = put; close(); if (unsaved === null) onSay(state); else onSay(state, { score: unsaved, estimate: cleanScore202(estimate) }); };
  return <div className="min-w-0" data-testid="rate-own202">
    <div role="group" aria-label="Qué te pareció" className="grid grid-cols-4 gap-1.5 [html.matchrim-accessibility-text_&]:grid-cols-1 [html.matchrim-accessibility-text_&]:gap-[8px]">{BEST202.map(({ state, label }) => { const { Icon, round } = FACES202[state], on = shown === state;
      return <button key={state} type="button" disabled={busy} aria-pressed={on} onClick={() => say(state)} data-testid={`rate-${state}202`}
        className={`flex min-h-[5.25rem] min-w-0 flex-col items-center justify-start gap-1.5 rounded-xl border px-0.5 pb-1.5 pt-2 text-center text-xs font-semibold leading-4 disabled:opacity-60 [html.matchrim-accessibility-text_&]:min-h-14 [html.matchrim-accessibility-text_&]:flex-row [html.matchrim-accessibility-text_&]:gap-[12px] [html.matchrim-accessibility-text_&]:px-[12px] [html.matchrim-accessibility-text_&]:py-[10px] [html.matchrim-accessibility-text_&]:text-left ${on ? 'border-red-900 bg-red-50 text-red-950 ring-1 ring-red-900' : 'border-stone-200 bg-white text-stone-950 active:bg-stone-100'}`}>
        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full [html.matchrim-accessibility-text_&]:h-[40px] [html.matchrim-accessibility-text_&]:w-[40px] ${round}`}><Icon className="h-6 w-6 [html.matchrim-accessibility-text_&]:h-[24px] [html.matchrim-accessibility-text_&]:w-[24px]" aria-hidden="true" /></span><span className="min-w-0 break-words">{label}</span></button>; })}</div>
    {open ? <Number202 text={text ?? String(number ?? start ?? middle202(own.state) ?? '')} setText={write} left={left !== null && put === left} sending={busy} failed={failed || missed} onSave={save} onDrop={own.score ? () => { sent.current = null; setMissed(false); onSay({ score: null }); } : undefined} onClose={close} />
      : <>{failed && <div role="alert" className="mt-2 rounded-lg bg-white px-3 py-2 text-sm text-red-800">No se ha podido guardar. Comprueba la conexión e inténtalo de nuevo.</div>}
      {/* The bar is here already: a finger on it opens the number where it was left, so a 95 is one touch and «Guardar». For whoever listens to the screen, the button does it. */}
      <div className={`mt-2 rounded-xl border ${dark ? 'border-white/40' : 'border-stone-300 bg-white'}`}>
        <button ref={opener} type="button" disabled={busy} onClick={() => { write(null); setOpen(true); }} data-testid="own-open202" className={`flex min-h-12 w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm font-semibold disabled:opacity-60 [html.matchrim-accessibility-text_&]:flex-col [html.matchrim-accessibility-text_&]:items-start [html.matchrim-accessibility-text_&]:gap-[4px] ${dark ? 'text-white active:bg-white/10' : 'text-stone-950 active:bg-stone-50'}`}>
          <span className="min-w-0">{own.score ? `Para mí es un ${own.score.value}` : written !== null ? `Para mí es un ${written}` : 'Para mí es un…'}</span>
          <span className={`flex shrink-0 items-center gap-1 text-xs font-medium ${dark ? 'text-white/85' : 'text-red-900'}`}>{own.score ? 'Cambiar' : 'Poner mi número'}<ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" /></span></button>
        {!own.score && !busy && <div data-vaul-no-drag aria-hidden="true" className="relative mx-3 -mt-1 mb-1 h-11 cursor-pointer select-none" style={{ touchAction: 'pan-y', WebkitUserSelect: 'none' }} data-testid="own-bar202"
          onPointerDown={event => { if (event.button > 0) return; event.currentTarget.setPointerCapture?.(event.pointerId); reach(event); }} onPointerMove={event => { if (written !== null) reach(event); }}
          onPointerUp={() => { if (written !== null) setOpen(true); }} onPointerCancel={() => write(null) /* they were moving the page */}><Bar202 value={written} rest={start ?? middle202(own.state) ?? 50} /></div>}
      </div></>}
  </div>; };
