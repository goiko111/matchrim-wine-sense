import { useEffect, useMemo, useRef, useState, type PointerEvent } from 'react';
import { ChevronRight, Send } from 'lucide-react';
import { card150 } from '@/components/Relief150';
import type { RatedWine157 } from '@/utils/history157';
import { traitTitle190 } from '@/utils/levelWords190';
import type { TrainableWine } from '@/utils/matchrimLearningPlatform';
import type { MatchrimProfileLike } from '@/utils/matchrimPassport';
import { nativeTasteSummary240 } from '@/utils/nativeTasteSummary240';
import { opinion202, STATES202 } from '@/utils/ownScore202';
import { plainMove203, saidAt214 } from '@/utils/ownShow202';
import { toast } from '@/hooks/use-toast';
import { byKind214, canPull214, changes214, ends214, firsts214, heaviest214, inOrder214, kindsText214, LEAST214, monthText214, MOST214, pullOf214, span214, tally214, tasteWay214, towards214, tried214, year214, yearText214, type Change214, type Pull214, type Stop214, type Test214, type Tried214, type Year214 } from '@/utils/tasteStory214';
import { tasteStyles205 } from '@/utils/tasteStyles205';
import { lovedKind205, rejectedKinds205, type WineKind195 } from '@/utils/typeLeaning195';
import type { WineLevel188 } from '@/utils/wineLevel188';

// 214: Perfil › Evolución. How their tastes have moved since the test, wine by wine or month by month, what kinds of wine they try and like, which
// wines weigh the most in it, and what they have been finding out. It was a list of the tests they had done.
const heading = 'text-[20px] font-bold leading-7 tracking-tight text-stone-950', card = `${card150} px-4 py-5 [html.matchrim-accessibility-text_&]:px-[14px]`;
const STEP: Record<Change214['step'], string> = { 2: 'bastante más', 1: 'algo más', 0: 'casi igual', [-1]: 'algo menos', [-2]: 'bastante menos' };
const one = (value: number) => value.toLocaleString('es-ES', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const INSET = 14; // half the ring of the slider: each stop is right under its point
const across = (index: number, count: number) => `calc(${INSET}px + ${count > 1 ? index / (count - 1) : 0} * (100% - ${2 * INSET}px))`;

const ROW = 52, EDGE = 10; // the height of a row, and what the rings need above and below
/** One taste along the way: the line, where the test left it, and where it is in the stop that is being looked at. A point is as tall in the five rows (`unit`), so that they can be compared. */
const Trait = ({ change, values, at, level, unit }: { change: Change214; values: number[]; at: number; level: WineLevel188 | null; unit: number }) => { const middle = (Math.min(...values) + Math.max(...values)) / 2, y = (value: number) => ROW / 2 - (value - middle) * unit, count = values.length, points = values.map((value, index) => `${index / Math.max(1, count - 1) * 100},${y(value)}`).join(' ');
  return <li className="pt-4 first:pt-0" data-testid={`trait214-${change.key}`} data-step={change.step}>
    <p className="flex flex-wrap items-baseline justify-between gap-x-3 text-sm leading-5"><span className="font-semibold text-stone-950">{traitTitle190(change.key, level)}</span>
      <span className={change.step ? 'text-stone-950' : 'text-stone-600'}>{STEP[change.step]}{level === 'expert' && <span className="text-stone-600"> · de {one(change.from)} a {one(change.to)}</span>}</span></p>
    <div className="relative" style={{ height: ROW }} aria-hidden="true">
      <svg className="absolute inset-y-0" style={{ left: INSET, width: `calc(100% - ${2 * INSET}px)`, height: ROW }} viewBox={`0 0 100 ${ROW}`} preserveAspectRatio="none">
        <polygon points={`0,${y(values[0])} ${points} 100,${y(values[0])}`} fill="#7f1d1d" fillOpacity=".1" />
        <line x1="0" x2="100" y1={y(values[0])} y2={y(values[0])} stroke="#d6d3d1" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <polyline points={points} fill="none" stroke="#7f1d1d" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="absolute inset-y-0 w-px -translate-x-1/2 bg-stone-300" style={{ left: across(at, count) }} />
      <span className="absolute h-[10px] w-[10px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-stone-400 ring-2 ring-white" style={{ left: across(0, count), top: y(values[0]) }} />
      <span className="absolute h-[18px] w-[18px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-stone-950 bg-white" style={{ left: across(at, count), top: y(values[at]) }} />
    </div></li>; };

const said = (wine: TrainableWine) => { const { state, score } = opinion202(wine); return score ? String(score.value) : `«${STATES202.find(item => item.state === state)?.label ?? ''}»`; };
const names = (wines: TrainableWine[]) => { const told = wines.slice(-3).reverse().map(wine => `${(wine as { name?: string | null }).name?.trim() || 'Un vino sin nombre'} (${said(wine)})`), more = wines.length - told.length; return `${told.join(', ')}${more ? ` y ${more} más` : ''}`; };

const GLASS: Record<WineKind195, [back: string, ink: string, letter: string]> = { tinto: ['#7a1f2e', '#fff', 'T'], blanco: ['#e3cb6a', '#1c1917', 'B'], rosado: ['#eba0af', '#1c1917', 'R'], espumoso: ['#2f5d3a', '#fff', 'E'], dulce: ['#b0702c', '#fff', 'D'], generoso: ['#5b3a1a', '#fff', 'G'] };
/** Ten wines, one circle each: its letter and its colour say the kind; full, that they liked it. */
const Glasses = ({ title, wines }: { title: string; wines: Tried214[] }) => <li><p className="text-sm font-semibold text-stone-950">{title}</p>
  <span className="mt-2 flex flex-wrap gap-[6px]" aria-hidden="true">{byKind214(wines).map((wine, index) => { const [back, ink, letter] = wine.kind ? GLASS[wine.kind] : ['#a8a29e', '#1c1917', '?'];
    return <span key={wine.id || index} data-liked={wine.liked} className="flex h-[25px] w-[25px] items-center justify-center rounded-full text-[12px] font-bold leading-none [html.matchrim-accessibility-text_&]:h-[44px] [html.matchrim-accessibility-text_&]:w-[44px] [html.matchrim-accessibility-text_&]:text-[22px]" style={{ WebkitTextSizeAdjust: '100%', ...(wine.liked ? { background: back, color: ink } : { boxShadow: `inset 0 0 0 2px ${back}`, color: '#44403c' }) }}>{letter}</span>; })}</span>
  <p className="mt-2 text-sm leading-6 text-stone-700">{kindsText214(wines)}</p></li>;

/** In December and January: the year in figures, to look at and to send. */
const Year = ({ year }: { year: Year214 }) => { const figures: [string, string][] = [[String(year.wines), 'vinos valorados'], [String(year.loved), year.loved === 1 ? 'te encantó' : 'te encantaron'], ...(year.zones ? [[String(year.zones), year.zones === 1 ? 'zona nueva' : 'zonas nuevas'] as [string, string]] : [])];
  const send = async () => { const text = yearText214(year); try { if (typeof navigator.share === 'function') try { await navigator.share({ text }); return; } catch (failure) { if ((failure as { name?: string })?.name === 'AbortError') return; }
    await navigator.clipboard.writeText(text); toast({ title: 'Copiado', description: 'Pégalo en el mensaje que quieras.' }); } catch { toast({ title: 'No se ha podido enviar', description: 'Vuelve a intentarlo.', variant: 'destructive' }); } };
  return <section className="rounded-2xl bg-red-950 px-5 py-6 text-white shadow-[0_10px_22px_-12px_rgba(69,10,10,.7)] [html.matchrim-accessibility-text_&]:px-[16px] [html.matchrim-accessibility-text_&]:py-[20px]" aria-labelledby="taste-year214" data-testid="story-year214"><h2 id="taste-year214" className="text-[20px] font-bold leading-7 tracking-tight">Tu {year.year} en vinos</h2>
    <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-3">{figures.map(([figure, label]) => <div key={label} className="flex flex-col-reverse"><dt className="text-sm leading-5 text-white/80">{label}</dt><dd className="text-[2rem] font-bold leading-[1.15]">{figure}</dd></div>)}</dl>
    {(year.top || year.kind) && <p className="mt-4 break-words text-base leading-6">{year.top && <>Tu favorito: <strong className="font-semibold">{year.top.name}</strong>{year.top.score === null ? '' : `, con un ${year.top.score}`}. </>}{year.kind && `Lo que más has probado: ${year.kind}.`}</p>}
    <button type="button" className="mt-4 flex min-h-[44px] items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-red-950 [html.matchrim-accessibility-text_&]:w-full [html.matchrim-accessibility-text_&]:justify-center [html.matchrim-accessibility-text_&]:rounded-[24px] [html.matchrim-accessibility-text_&]:px-[12px] [html.matchrim-accessibility-text_&]:[&>svg]:hidden" onClick={() => void send()}><Send className="shrink-0" style={{ width: 18, height: 18 }} aria-hidden="true" />Compartir mi {year.year}</button></section>; };

interface Props {
  tests: readonly Test214[]; training: readonly TrainableWine[]; today: { profile: MatchrimProfileLike; lowScale?: number } | null;
  /** All the wines they have rated, also the ones whose taste is not known. */
  rated: readonly RatedWine157[]; /** Whether the wines that teach have been read: with none yet, or without a connection, nothing is said of how many are missing. */ read: 'waiting' | 'read' | 'failed'; level: WineLevel188 | null;
  onOpen: (id: string) => void; canOpen: (id: string) => boolean; onRate: () => void; onRetry: () => void }

export const TasteStory214 = ({ tests, training, today, rated, read, level, onOpen, canOpen, onRate, onRetry }: Props) => {
  // The stop they chose, by what it is: a wine that arrives meanwhile adds stops, and its place in the way would be another one.
  const ready = read === 'read', [by, setBy] = useState<'wines' | 'time'>('wines'), [picked, setPicked] = useState<Pick<Stop214, 'kind' | 'wines'> | null>(null), [pulls, setPulls] = useState<Pull214[]>([]), [all, setAll] = useState(false);
  const held = useRef<{ picked: typeof picked } | null>(null);
  // The day of each wine: what it notes itself or, for one from the web, what the list of rated wines says.
  const day = useMemo(() => { const known = new Map(rated.flatMap(wine => { const at = saidAt214(wine); return wine.id && at !== null ? [[wine.id, at] as const] : []; })); return (wine: TrainableWine) => (wine.id ? known.get(wine.id) : undefined) ?? saidAt214(wine); }, [rated]);
  const order = useMemo(() => inOrder214(training, day), [training, day]), time = useMemo(() => span214(order.map(({ at }) => at)) !== null, [order]), mode = time ? by : 'wines';
  const way = useMemo(() => today && ready ? tasteWay214(tests, training, today, day, mode) : null, [tests, training, today, day, mode, ready]);
  const whole = rated.length < MOST214, tried = useMemo(() => tried214(rated), [rated]), ends = useMemo(() => whole ? ends214(tried) : null, [tried, whole]), firsts = useMemo(() => whole ? firsts214(tried, rated) : [], [tried, rated, whole]), year = useMemo(() => year214(rated), [rated]);
  // Each of them is the whole sum again without one wine: once the page is there, a few at a time.
  useEffect(() => { if (!today || !ready || !tests.length || !canPull214(training)) { setPulls([]); return; } const found: (Pull214 | null)[] = []; let timer = 0;
    const some = () => { for (let turn = 0; turn < 6 && found.length < training.length; turn += 1) found.push(pullOf214(tests[0], training, today.profile, training[found.length])); if (found.length < training.length) timer = window.setTimeout(some, 0); else setPulls(heaviest214(found)); };
    timer = window.setTimeout(some, 300); return () => window.clearTimeout(timer); }, [tests, training, today, ready]);
  if (!tests.length) return null;
  const begins = tests.length > 1 ? 'Tu primer test' : 'Tu test', plain = (text: string) => level === 'starting' ? plainMove203(text) : text;
  const near = way && picked ? way.findIndex(({ kind, wines }) => kind === picked.kind && wines === picked.wines) : -1, after = way && picked && near < 0 ? way.findIndex(({ wines }) => wines >= picked.wines) : near;
  const at = way ? after < 0 ? way.length - 1 : after : 0, pick = (index: number) => { if (way) setPicked(index >= way.length - 1 ? null : { kind: way[index].kind, wines: way[index].wines }); }, stop = way?.[at], now = way ? at === way.length - 1 : true, start = way?.[0], last = way?.[way.length - 1], moved = start && last ? towards214(start.taste, last.taste) : null;
  const words = stop ? nativeTasteSummary240(stop.taste) : null, until = stop ? order.slice(0, stop.wines) : [], before = way && at > 0 ? way[at - 1].wines : 0, here = until.slice(before).map(({ wine }) => wine);
  const then = stop && !now ? rated.filter(wine => { const its = saidAt214(wine); return stop.at !== null && its !== null && its <= stop.at; }) : rated;
  const styles = stop ? tasteStyles205(stop.taste, { without: rejectedKinds205(then, stop.points), loved: lovedKind205(then, stop.points) }) : [];
  const many = !stop ? '' : `${stop.wines} ${stop.wines === 1 ? 'vino' : 'vinos'}`, title = !stop ? '' : stop.kind === 'test' ? begins : stop.kind === 'retest' ? 'Repetiste el test' : `Con ${many}`, when = stop ? monthText214(stop.at) : null;
  // A finger anywhere on the bar takes it there, as in the score (202): on the iPhone only the knob answered. Up and down still moves the page.
  const reach = (event: PointerEvent<HTMLDivElement>) => { const { left: from, width } = event.currentTarget.getBoundingClientRect(); if (way && width > 2 * INSET) pick(Math.max(0, Math.min(way.length - 1, Math.round((event.clientX - from - INSET) / (width - 2 * INSET) * (way.length - 1))))); };
  // The widest of the five fills its row; under a point and a half all of them are small, and are seen so.
  const unit = way ? (ROW - 2 * EDGE) / Math.max(1.5, ...(['potente', 'acidez', 'dulce', 'tanico', 'afrutado'] as const).map(key => { const values = way.map(({ taste }) => taste[key]); return Math.max(...values) - Math.min(...values); })) : 0;
  const left = LEAST214 - training.length, untold = rated.length - training.length;
  return <div className="space-y-6" data-testid="taste-story214">
    <section className={card} aria-labelledby="taste-story214-title"><h2 id="taste-story214-title" className={heading}>Cómo se ha movido tu perfil</h2>
      {read === 'failed' ? <><p className="mt-2 text-sm leading-6 text-stone-700" role="status" data-testid="story-failed214">No hemos podido leer tus vinos. Comprueba la conexión.</p><button type="button" className="mt-3 min-h-[44px] text-left text-sm font-semibold text-red-900" onClick={onRetry}>Volver a intentarlo</button></>
      : !ready || !today ? <p className="mt-2 text-sm leading-6 text-stone-700" role="status" data-testid="story-waiting214">Leyendo tus vinos…</p>
      : !way ? <><p className="mt-2 text-sm leading-6 text-stone-700" data-testid="story-empty214">Ahora mismo tu perfil es, sobre todo, el de tu test. Con {left === 1 ? 'un vino valorado más' : `${left} vinos valorados más`} empezarás a ver aquí hacia dónde van tus gustos.{untold > 0 ? ` (Has valorado ${rated.length}, pero solo cuentan los vinos de los que conocemos el sabor a fondo: ${training.length === 0 ? 'todavía ninguno' : training.length}.)` : ''}</p>
        <button type="button" className="mt-3 min-h-[44px] text-left text-sm font-semibold text-red-900" onClick={onRate}>Valorar un vino</button></>
      : <><p className="mt-2 text-base leading-6 text-stone-800" data-testid="story-moved214">{moved ? <>{tests.length > 1 ? 'Desde tu primer test, tu perfil se ha movido' : 'Desde tu test, tus vinos te han llevado'} <strong className="font-semibold text-stone-950">{plain(moved)}</strong>.</> : `Con los vinos que has valorado, tu perfil casi no se ha movido desde tu ${tests.length > 1 ? 'primer ' : ''}test.`}</p>
        {time && <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Cómo ver el camino">{(['wines', 'time'] as const).map(kind => <button key={kind} type="button" aria-pressed={mode === kind} data-testid={`story-by214-${kind}`} onClick={() => { setBy(kind); setPicked(null); }}
          className={`min-h-[44px] rounded-full px-4 text-sm font-semibold ${mode === kind ? 'bg-stone-950 text-white' : 'border border-stone-300 bg-white text-stone-900'}`}>{kind === 'wines' ? 'Por vinos' : 'Por fechas'}</button>)}</div>}
        <ul className="mt-5" aria-label="Cada rasgo, desde tu test hasta hoy">{changes214(start!.taste, last!.taste).map(change => <Trait key={change.key} change={change} values={way.map(({ taste }) => taste[change.key])} at={at} level={level} unit={unit} />)}</ul>
        <div className="relative mt-1 h-[44px] cursor-pointer select-none" style={{ touchAction: 'pan-y' }} data-vaul-no-drag data-testid="story-bar214" onPointerDown={event => { if (event.button > 0) return; held.current = { picked }; event.currentTarget.setPointerCapture?.(event.pointerId); reach(event); }}
          onPointerMove={event => { if (held.current) reach(event); }} onPointerUp={() => { held.current = null; }} onPointerCancel={() => { if (held.current) setPicked(held.current.picked); held.current = null; /* they were moving the page */ }}>
        <input type="range" min={0} max={way.length - 1} step={1} value={at} onChange={event => pick(Number(event.target.value))} aria-label="Desliza para ver tu perfil en otro momento" aria-valuetext={now ? `Hoy, con ${many}` : [title, when].filter(Boolean).join(', ')} data-testid="story-slider214"
          className="pointer-events-none block h-[44px] w-full appearance-none bg-transparent [&::-webkit-slider-runnable-track]:h-[4px] [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-stone-300 [&::-webkit-slider-thumb]:-mt-[12px] [&::-webkit-slider-thumb]:h-[28px] [&::-webkit-slider-thumb]:w-[28px] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-[3px] [&::-webkit-slider-thumb]:border-solid [&::-webkit-slider-thumb]:border-stone-950 [&::-webkit-slider-thumb]:bg-white" /></div>
        <p className="flex justify-between text-xs leading-5 text-stone-600" aria-hidden="true"><span>{begins}</span><span>Hoy</span></p>
        <div className="mt-3 border-t border-stone-200 pt-3" data-testid="story-stop214" data-at={at}>
          <p className="text-base font-semibold leading-6 text-stone-950">{now ? 'Hoy' : title}<span className="font-normal text-stone-600">{now ? ` · con ${many}` : when ? ` · ${when}` : ''}</span></p>
          {now && stop?.kind === 'retest' && <p className="mt-1 text-sm leading-6 text-stone-700">Repetiste el test{when ? ` en ${when}` : ''}.</p>}
          {words && <p className="mt-1 text-sm leading-6 text-stone-800">{now ? 'Te gustan' : 'Te gustaban'} los vinos {words.rows[0].phrase}, con {words.rows[1].phrase} y {words.rows[4].phrase}.</p>}
          {styles.length > 0 && <p className="mt-1 text-sm leading-6 text-stone-700">Estilos: {styles.join(', ')}.</p>}
          {here.length > 0 && <p className="mt-1 text-sm leading-6 text-stone-700" data-testid="story-here214">En este tramo: {names(here)}.</p>}</div>
        <p className="mt-3 text-xs leading-5 text-stone-600">Por encima de la raya gris, más que en tu {tests.length > 1 ? 'primer ' : ''}test; por debajo, menos. Cuentan los {training.length} vinos valorados de los que conocemos el sabor a fondo. Al principio se mueve más porque te vamos conociendo; después, con cada vino distinto que valoras.</p></>}
    </section>

    {year && <Year year={year} />}

    {pulls.length > 0 && <section className={card} aria-labelledby="taste-pulls214" data-testid="story-pulls214"><h2 id="taste-pulls214" className={heading}>{pulls.length === 1 ? 'El vino que más pesa en tu perfil' : 'Los vinos que más pesan en tu perfil'}</h2>
      <ul className="mt-2 divide-y divide-stone-100">{pulls.map(pull => { const line = <span className="min-w-0 flex-1"><span className="block break-words text-base font-semibold leading-6 text-stone-950">{pull.name}</span><span className="block text-sm leading-6 text-stone-700">{pull.said[0].toUpperCase()}{pull.said.slice(1)}. Te lleva {plain(pull.towards)}.</span></span>;
        return <li key={pull.id}>{canOpen(pull.id) ? <button type="button" className="flex min-h-[56px] w-full items-center gap-3 py-3 text-left" onClick={() => onOpen(pull.id)}>{line}<ChevronRight className="shrink-0 text-stone-400" style={{ width: 20, height: 20 }} aria-hidden="true" /></button> : <p className="flex py-3">{line}</p>}</li>; })}</ul>
      <p className="mt-2 text-xs leading-5 text-stone-600">{pulls.length === 1 ? 'Si ya no te representa, ábrelo' : 'Si alguno ya no te representa, ábrelo'} y cambia lo que dijiste: tu perfil se ajusta solo.</p></section>}

    {tried.length > 0 && <section className={card} aria-labelledby="taste-kinds214" data-testid="story-kinds214"><h2 id="taste-kinds214" className={heading}>Qué vinos pruebas</h2>
      <p className="mt-2 text-sm leading-6 text-stone-700">{tally214(rated)}: {kindsText214(tried)}.</p>
      {ends && <>{ends.kinds && <p className="mt-3 text-base leading-6 text-stone-900">{ends.kinds}</p>}<ul className="mt-4 space-y-5"><Glasses title={`Tus ${ends.size} primeros`} wines={ends.first} /><Glasses title={`Tus ${ends.size} últimos`} wines={ends.last} /></ul>
        <p className="mt-4 text-base leading-6 text-stone-900" data-testid="story-liked214">{ends.liked}</p><p className="mt-2 text-xs leading-5 text-stone-600">Cada círculo es un vino, con la letra de su tipo. Relleno, te gustó; solo el borde, no tanto. Si vuelves a valorar un vino, cuenta desde ese día.</p></>}</section>}

    {firsts.length > 1 && <section className={card} aria-labelledby="taste-firsts214" data-testid="story-firsts214"><h2 id="taste-firsts214" className={heading}>Lo que has ido descubriendo</h2><p className="mt-1 text-sm leading-6 text-stone-700">Desde que valoras tus vinos en Matchrim.</p>
      <ol className="mt-3 space-y-4 border-l-2 border-stone-200 pl-4 [html.matchrim-accessibility-text_&]:pl-[12px]">{(all ? firsts : firsts.slice(-5)).map(item => <li key={item.id || item.titles[0]} className="text-sm leading-6"><p className="text-stone-600">{monthText214(item.at) ?? 'Sin fecha'}</p>
        <p className="text-base font-semibold leading-6 text-stone-950">{item.titles.join(' · ')}</p><p className="break-words text-stone-700">{item.name}</p></li>)}</ol>
      {firsts.length > 5 && !all && <button type="button" className="mt-3 min-h-[44px] text-sm font-semibold text-red-900" onClick={() => setAll(true)}>Ver desde el principio</button>}</section>}
  </div>; };
