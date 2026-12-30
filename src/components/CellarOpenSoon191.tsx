import { useEffect, useRef, useState } from 'react';
import { ChevronRight, Hourglass, Loader2 } from 'lucide-react';
import { bottleAdvice191 } from '@/utils/bottleAdvice191';
import type { OpenAdvice191 } from '@/utils/openSoon191';
import { readCellarPublicReference107 } from '@/utils/cellarPublicReference107';
import { winerimAnswers195 } from '@/utils/winerimAnswers195';
import type { CellarAffinityWine } from '@/utils/bodegaAffinity';
import { yearAfter212 } from '@/utils/yearAfter212';

type Bottle = { id: string; name: string; producer: string | null; vintage: number | null; quantity?: number | null; place_details?: unknown };
type Found = { wine: Bottle; advice: OpenAdvice191; from: string | null };
/** A bottle is asked about once for each harvest: with its year corrected, what was said of the other no longer counts. */
const key203 = (wine: Bottle) => `${wine.id}|${wine.vintage}`;
/** 191: «¿Qué abro antes?», at the top of «En bodega». It asks Winerim only when touched, two wines at a time, thirty at most.
 *  203: in a cellar of seven hundred it always looked at the same thirty, the last ones saved, and said «miramos 30 cada vez». Now it starts
 *  with the oldest harvests, goes on with the next thirty when asked to (by itself, up to ninety, while Winerim knows nothing of them:
 *  of the very old ones it often does not), keeps what it has found, and each bottle opens its sheet. */
export const CellarOpenSoon191 = ({ wines, onOpen }: { wines: readonly Bottle[]; onOpen?: (wine: Bottle) => void }) => {
  const [open, setOpen] = useState(false), [state, setState] = useState<'loading' | 'ready' | 'failed'>('ready'), [seen, setSeen] = useState<ReadonlyMap<string, Found | null>>(new Map()), [asking, setAsking] = useState(0), run = useRef<AbortController | null>(null);
  useEffect(() => () => run.current?.abort(), []);
  const dated = wines.filter(wine => wine.vintage);
  if (dated.length < 2) return null;
  const waiting = dated.filter(wine => !seen.has(key203(wine)));
  const load = async () => { run.current?.abort(); const controller = run.current = new AbortController(); setOpen(true); setState('loading');
    const oldest = [...waiting].sort((a, b) => Number(a.vintage) - Number(b.vintage)); let some = 0;
    for (let round = 0; round < 3 && !some && oldest.length; round += 1) {
      const asked = oldest.splice(0, 30), queue = [...asked], out = new Map<string, Found | null>(asked.map(wine => [key203(wine), null])); setAsking(asked.length);
      const worker = async () => { for (let wine = queue.shift(); wine && !controller.signal.aborted; wine = queue.shift()) { try {
        const saved = readCellarPublicReference107(wine as unknown as CellarAffinityWine), found = await bottleAdvice191({ name: wine.name, producer: wine.producer, vintage: wine.vintage }, saved ? { id: saved.id, slug: saved.slug } : null, controller.signal);
        if (found) { out.set(key203(wine), { wine, ...found }); some += 1; }
      } catch { /* this bottle stays without advice */ } } };
      await Promise.all([worker(), worker()]); if (controller.signal.aborted) return;
      // 195: without network the bottles come back empty, and that was told as «Winerim no dice…».
      if (some < asked.length && !(await winerimAnswers195())) { if (!controller.signal.aborted) setState('failed'); return; }
      if (controller.signal.aborted) return;
      setSeen(before => new Map([...before, ...out])); }
    setState('ready'); };
  if (!open) return <button type="button" className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl border border-stone-300 bg-white px-3 py-2 text-sm font-semibold text-stone-900" onClick={() => { if (seen.size) { setOpen(true); setState('ready'); } else void load(); }} data-testid="open-soon191"><Hourglass aria-hidden="true" className="shrink-0" style={{ width: 18, height: 18 }} /><span className="min-w-0 text-left">¿Qué botella abro antes?</span></button>;
  // Only what is still at home: the last bottle of one, once drunk, goes from here too.
  const looked = dated.filter(wine => seen.has(key203(wine))), found = looked.flatMap(wine => { const its = seen.get(key203(wine)); return its ? [{ ...its, wine }] : []; }).sort((a, b) => a.advice.order - b.advice.order || a.wine.name.localeCompare(b.wine.name));
  const missing = looked.length - found.length, noYear = wines.length - dated.length, later = waiting.length;
  return <section className="col-span-full rounded-2xl bg-white p-4 shadow-[0_1px_2px_rgba(41,37,36,.08)] [html.matchrim-accessibility-text_&]:p-[12px]" aria-label="Qué botella abrir antes" data-testid="open-soon-list191">
    <div className="flex items-center justify-between gap-3"><h3 className="text-base font-semibold text-stone-950">¿Qué botella abro antes?</h3><button type="button" className="min-h-[44px] min-w-[52px] shrink-0 text-right text-sm font-semibold text-red-900" onClick={() => { run.current?.abort(); setOpen(false); }}>Cerrar</button></div>
    {found.length > 0 && <ul className="divide-y divide-stone-100">{found.map(({ wine, advice, from }) => { const about = [wine.producer, `${wine.quantity ?? 1} ${(wine.quantity ?? 1) === 1 ? 'botella' : 'botellas'}`].filter(Boolean).join(' · ');
      const lines = <span className="min-w-0 flex-1"><span className="block font-semibold text-stone-950 [overflow-wrap:anywhere]">{wine.name}{yearAfter212(wine.name, wine.vintage)}</span><span className="block text-xs leading-5 text-stone-500 [overflow-wrap:anywhere]">{about}</span><span className={advice.tone === 'now' ? 'font-medium text-red-900' : 'text-stone-700'}>{advice.text}</span>{from && <span className="block text-xs leading-5 text-stone-500">Calculado con la ficha de la añada {from}.</span>}</span>;
      return <li key={wine.id} className="text-sm leading-6">{onOpen ? <button type="button" className="flex w-full items-center gap-2 py-3 text-left active:bg-stone-50" onClick={() => onOpen(wine)}>{lines}<ChevronRight aria-hidden="true" className="h-5 w-5 shrink-0 text-stone-400" /></button> : <div className="py-3">{lines}</div>}</li>; })}</ul>}
    {state === 'loading' ? <p role="status" className="flex min-h-[44px] items-center gap-2 text-sm text-stone-600"><Loader2 aria-hidden="true" className="h-4 w-4 shrink-0 animate-spin" />Mirando la añada de {asking} vinos en Winerim…{looked.length > 0 ? ` Ya van ${looked.length}.` : ''}</p>
    : state === 'failed' ? <div role="alert" className="text-sm leading-6 text-stone-700" data-testid="open-soon-failed195"><p>No hemos podido preguntar a Winerim. Comprueba la conexión.</p><button type="button" className="min-h-[44px] font-semibold text-red-900" onClick={() => void load()}>Volver a intentarlo</button></div>
    : <><p role="status" className="mt-1 text-xs leading-5 text-stone-500">{found.length === 0 ? 'Winerim no dice cuándo beber estos vinos en sus añadas.' : missing > 0 ? `De ${missing === 1 ? 'otro vino' : `otros ${missing} vinos`} Winerim no dice cuándo beberlo${missing === 1 ? '' : 's'} en su añada.` : ''}{found.length > 0 ? ' Es una orientación: depende de cómo se hayan guardado.' : ''}{noYear > 0 ? ` ${noYear === 1 ? 'Queda' : 'Quedan'} fuera ${noYear} sin añada.` : ''}{later > 0 ? ` Hemos mirado ${looked.length} vinos, empezando por las añadas más antiguas.` : ''}</p>
      {later > 0 && <button type="button" data-testid="open-soon-more203" className="mt-3 min-h-[48px] w-full rounded-2xl border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-900" onClick={() => void load()}>{later > 30 ? `Mirar otros 30 (quedan ${later})` : later === 1 ? 'Mirar el que queda' : `Mirar los ${later} que quedan`}</button>}</>}
  </section>;
};
