import { useEffect, useRef, useState } from 'react';
import { ChevronRight, Loader2, Users } from 'lucide-react';
import { CompanyBar206, CompanyForm206, TableFigures206 } from '@/components/Company206';
import { fitFor206, flavourOf206, sitWith206, useCompany206, type Flavour206 } from '@/utils/company206';
import { tableOf206 } from '@/utils/menuCompany206';
import { cellarAffinityView, type CellarAffinityWine } from '@/utils/bodegaAffinity';
import { readCellarReferenceStyle110 } from '@/utils/cellarReferenceStyle110';
import { cellarScore198 } from '@/utils/cellarScore198';
import { winerimRejected198 } from '@/utils/ownIdentity198';
import type { Opinion202 } from '@/utils/ownScore202';
import type { ScanProfileSnapshot } from '@/utils/scanProfile';
import { estimateListing139 } from '@/utils/storeListing139';
import { apart191 } from '@/utils/twinWines191';
import { kindOf195, rememberKind195, savedKind195 } from '@/utils/typeLeaning195';
import { winerimAnswers195 } from '@/utils/winerimAnswers195';

type Bottle = CellarAffinityWine & { id: string; producer?: string | null; vintage?: number | null; quantity?: number | null; grape_varieties?: string[] | null; place_details?: unknown };
type Taste = { flavour: Flavour206; type: string | null };
const key = (wine: Bottle) => JSON.stringify([wine.id, wine.name, wine.producer ?? null, wine.vintage ?? null]);
// What Winerim says of a wine, for as long as the app is open: closing the block, or changing tab, does not ask again.
const asked206 = new Map<string, Taste | null>();
const AT_ONCE = 75, SHOWN = 5, NAMES206: Record<string, string> = { tinto: 'Tinto', blanco: 'Blanco', rosado: 'Rosado', espumoso: 'Espumoso', dulce: 'Dulce', generoso: 'Generoso' };
/** «también 2011 y 2019»: the other harvests of the same wine there are at home. */
const harvests206 = (years: readonly (number | null | undefined)[]): string | null => { const known = [...new Set(years.filter(Boolean))].sort() as number[], some = known.slice(0, 3); if (!some.length) return null;
  return known.length > 3 ? `también ${some.join(', ')} y otras añadas` : `también ${some.length > 1 ? `${some.slice(0, -1).join(', ')} y ${some[some.length - 1]}` : some[0]}`; };
// By its grapes before its words: «Reserva» and «Crianza» are also said of a white Rioja and of a cava.
const kind206 = (wine: Bottle) => savedKind195(wine as Parameters<typeof savedKind195>[0]);
// A house may give the same name to its red and its white: they are two wines, each with its bottles and its line.
type Coloured = Parameters<typeof apart191>[0];
const called206 = (wine: Bottle) => `${wine.name}|${wine.producer ?? ''}`.toLowerCase();
const same206 = (one: Bottle, two: Bottle) => called206(one) === called206(two) && !apart191(one as Coloured, two as Coloured);
const saved = (wine: Bottle): Taste | null => { if (winerimRejected198(wine)) return null;
  const flavour = flavourOf206(cellarAffinityView(wine, null, true).attributes ?? readCellarReferenceStyle110(wine)?.attributes ?? null); return flavour && { flavour, type: kind206(wine) }; };

/** What is known of a wine: its own flavour, else what Winerim said. Its kind may come from the other one. */
const known206 = (wine: Bottle): Taste | null => { const own = saved(wine), told = asked206.get(key(wine)) ?? null; return own ? { flavour: own.flavour, type: own.type ?? told?.type ?? null } : told; };
/** 206: «¿Qué abro?», for oneself or for everybody at the table, among what there is at home. It asks Winerim only when touched. */
export const CellarTogether206 = ({ owner, wines, snapshot, said, onOpen }: { owner: string; wines: readonly Bottle[]; snapshot: ScanProfileSnapshot | null; /** What they think of a wine, in any of its bottles. */ said: (wine: Bottle) => Opinion202 | null; onOpen: (wine: Bottle) => void }) => {
  const { people, seated } = useCompany206(owner), [open, setOpen] = useState(false), [adding, setAdding] = useState(false), [state, setState] = useState<'loading' | 'ready' | 'failed'>('ready'), [shown, setShown] = useState(SHOWN), [, again] = useState(0), run = useRef<AbortController | null>(null);
  useEffect(() => () => run.current?.abort(), []);
  const profile = snapshot?.profile ?? null; if (wines.length < 2 || !profile) return null;
  // Asked also when its flavour is known and its kind is not: a white was told as good for somebody who only drinks reds. Those, the last.
  const pending = () => { const left = wines.filter(wine => !winerimRejected198(wine) && !asked206.has(key(wine))); return [...left.filter(wine => !saved(wine)), ...left.filter(wine => { const own = saved(wine); return own && !own.type; })]; };
  const waiting = pending(), dark = waiting.filter(wine => !saved(wine)).length;
  const load = async () => { run.current?.abort(); const controller = run.current = new AbortController(), asking = pending().slice(0, AT_ONCE); if (!asking.length) { setState('ready'); return; } setState('loading');
    // Asked in the same instant, they travel twenty-five by twenty-five.
    const ask = (some: readonly Bottle[]) => Promise.all(some.map(async wine => { try { const twins = wines.some(other => called206(other) === called206(wine) && !same206(other, wine));
      const match = await estimateListing139({ name: wine.name, producer: wine.producer, vintage: wine.vintage, ...(twins ? { type: kind206(wine) } : {}) }, controller.signal), found = match?.kind === 'exact' ? match.estimate : null, row = found && !apart191(wine as Coloured, { place_details: { wine_type: found.row.type } } as Coloured) ? found : null, flavour = row && flavourOf206(row.attributes);
      if (row && !twins) rememberKind195(wine, row.row.type); if (flavour) asked206.set(key(wine), { flavour, type: row!.row.type ?? kind206(wine) }); } catch { /* asked again below */ } }));
    await ask(asking); if (controller.signal.aborted) return;
    // «No lo sabe» and «no ha contestado» come back the same: it is written down only when Winerim is answering and after asking twice (what it did
    // answer is on the phone and costs nothing), and only until the block is opened again.
    const nothing = () => asking.filter(wine => !asked206.get(key(wine))), answers = !nothing().length || await winerimAnswers195(); if (controller.signal.aborted) return;
    if (!answers) { setState('failed'); return; } if (nothing().length) await ask(nothing()); if (controller.signal.aborted) return;
    nothing().forEach(wine => asked206.set(key(wine), null)); setState('ready'); again(turn => turn + 1); };
  const reopen = () => { wines.forEach(wine => { if (asked206.get(key(wine)) === null) asked206.delete(key(wine)); }); setOpen(true); setShown(SHOWN); void load(); };
  const start = () => { if (!people.length) { setAdding(true); return; } if (!seated.length && people.length === 1) sitWith206(owner, [people[0].id]); reopen(); };
  const title = seated.length === 1 ? `¿Qué abro con ${seated[0].name}?` : seated.length ? '¿Qué abro para todos?' : people.length === 1 ? `¿Qué abro con ${people[0].name}?` : '¿Qué abro con alguien?';
  if (adding) return <section className="col-span-full"><CompanyForm206 owner={owner} onDone={id => { setAdding(false); if (id) reopen(); }} /></section>;
  if (!open) return <button type="button" className="col-span-full flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl border border-stone-300 bg-white px-3 py-2 text-sm font-semibold text-stone-900" onClick={start} data-testid="together206"><Users aria-hidden="true" className="shrink-0" style={{ width: 18, height: 18 }} /><span className="min-w-0 text-left [overflow-wrap:anywhere]">{title}</span></button>;
  const lines = wines.flatMap((wine, at) => { const taste = known206(wine); if (!taste) return [];
    const mine = cellarScore198(wine, snapshot) ?? fitFor206({ likes: [], dislikes: [], taste: profile }, taste.flavour)?.score; return typeof mine === 'number' ? [{ wine, at, line: tableOf206([{ mine, wine: taste.flavour, kind: taste.type }], said(wine), seated) }] : []; })
    .sort((a, b) => b.line.rank - a.line.rank || a.at - b.at);
  // One line for each wine: with three harvests of the same one at home, it is said under the first instead of taking three places.
  const first = lines.filter((item, at) => lines.findIndex(other => same206(other.wine, item.wine)) === at), also = (wine: Bottle) => lines.filter(item => item.wine !== wine && same206(item.wine, wine)).map(item => item.wine.vintage);
  // Kept in two entries of the same harvest, its bottles are the ones of both.
  const bottles206 = (wine: Bottle) => { const all = wines.filter(item => same206(item, wine) && (item.vintage ?? null) === (wine.vintage ?? null)).reduce((sum, item) => sum + (item.quantity ?? 1), 0); return `${all} ${all === 1 ? 'botella' : 'botellas'}`; };
  const unknown = wines.length - lines.length - dark;
  return <section className="col-span-full min-w-0 space-y-3 rounded-2xl bg-white p-4 shadow-[0_1px_2px_rgba(41,37,36,.08)] [html.matchrim-accessibility-text_&]:p-[12px]" aria-label="Qué abrir" data-testid="together-list206">
    <div className="flex items-center justify-between gap-3"><h3 className="min-w-0 text-base font-semibold text-stone-950">¿Qué abro?</h3><button type="button" className="min-h-[44px] min-w-[52px] shrink-0 text-right text-sm font-semibold text-red-900" onClick={() => { run.current?.abort(); setState('ready'); setOpen(false); }}>Cerrar</button></div>
    <CompanyBar206 owner={owner} />
    {lines.length > 0 && <ul className="divide-y divide-stone-100">{first.slice(0, shown).map(({ wine, line }) => <li key={wine.id}><button type="button" className="flex w-full items-center gap-2 py-3 text-left text-sm leading-6 active:bg-stone-50" onClick={() => onOpen(wine)}>
      <span className="min-w-0 flex-1"><span className="block font-semibold text-stone-950 [overflow-wrap:anywhere]">{wine.name}{wine.vintage ? ` ${wine.vintage}` : ''}</span>
        <span className="block text-xs leading-5 text-stone-600 [overflow-wrap:anywhere]">{[first.some(item => item.wine !== wine && called206(item.wine) === called206(wine)) ? NAMES206[known206(wine)?.type ? kindOf195(known206(wine)!.type) ?? '' : ''] : null, wine.producer, bottles206(wine), harvests206(also(wine).filter(year => year !== wine.vintage))].filter(Boolean).join(' · ')}</span>
        {line.figures.length > 1 ? <TableFigures206 line={line} className="mt-1" /> : <span className="mt-1 block font-semibold tabular-nums text-stone-950">{/^[≈\d]/.test(line.figures[0].text) ? <>{line.figures[0].text}<span className="font-normal text-stone-700"> para ti</span></> : <span className="inline-block first-letter:uppercase">{line.figures[0].text}</span>}</span>}</span>
      <ChevronRight aria-hidden="true" className="h-5 w-5 shrink-0 text-stone-400" /></button></li>)}</ul>}
    {first.length > shown && <button type="button" className="min-h-[44px] text-sm font-semibold text-red-900" data-testid="together-more206" onClick={() => setShown(count => count + 10)}>Ver más</button>}
    {state === 'loading' ? <p role="status" className="flex min-h-[44px] items-center gap-2 text-sm text-stone-600"><Loader2 aria-hidden="true" className="h-4 w-4 shrink-0 animate-spin" />Preguntando a Winerim cómo son tus vinos…</p>
      : state === 'failed' ? <div role="alert" className="text-sm leading-6 text-stone-700" data-testid="together-failed206"><p>No hemos podido preguntar a Winerim{dark > 0 && lines.length > 0 ? ` por ${dark === 1 ? 'otro vino' : `otros ${dark} vinos`}: puede haber alguno mejor` : ''}. Comprueba la conexión.</p><button type="button" className="min-h-[44px] font-semibold text-red-900" onClick={() => void load()}>Volver a intentarlo</button></div>
      : <>{seated.length > 0 && lines.length > 0 && <p className="text-xs leading-5 text-stone-600">{(lines[0].line.worst ?? 0) < 65 ? `Ninguno de los que conocemos os encaja del todo ${seated.length === 1 ? 'a los dos' : 'a todos'}: el primero es el más cercano.` : `Primero, el que os va bien ${seated.length === 1 ? 'a los dos' : 'a todos'}: decide a quien menos le gustaría.`}</p>}
        {(unknown > 0 || !lines.length) && <p role="status" className="text-xs leading-5 text-stone-600">{!lines.length ? 'Winerim no tiene los datos de sabor de estos vinos.' : unknown === 1 ? 'De otro vino no tenemos datos de sabor.' : `De otros ${unknown} vinos no tenemos datos de sabor.`}</p>}
        {waiting.length > 0 && <button type="button" data-testid="together-ask206" className="min-h-[48px] w-full rounded-2xl border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-900" onClick={() => void load()}>{waiting.length > AT_ONCE ? `Mirar otros ${AT_ONCE} (quedan ${waiting.length})` : waiting.length === 1 ? 'Mirar el que queda' : `Mirar los ${waiting.length} que quedan`}</button>}</>}
  </section>; };
