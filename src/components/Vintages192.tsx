import { useEffect, useRef, useState } from 'react';
import { CalendarRange, Loader2 } from 'lucide-react';
import { compareVintages192, type VintageLine192, type WineRow192 } from '@/utils/sameWine192';

/** 192: what changes from one vintage to another, with what Winerim holds of each. It asks only when touched. */
export const Vintages192 = ({ wine, year }: { wine: WineRow192; year: string }) => {
  const [state, setState] = useState<'closed' | 'loading' | 'ready' | 'error'>('closed'), [lines, setLines] = useState<VintageLine192[]>([]), run = useRef<AbortController | null>(null);
  useEffect(() => () => run.current?.abort(), []);
  const load = async () => { run.current?.abort(); const controller = run.current = new AbortController(); setState('loading');
    try { const next = await compareVintages192(wine, year, controller.signal); if (controller.signal.aborted) return; setLines(next); setState('ready'); } catch { if (!controller.signal.aborted) setState('error'); } };
  if (state === 'closed') return <button type="button" className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-stone-300 bg-white px-4 text-sm font-semibold text-stone-900" onClick={() => void load()} data-testid="vintages-open192"><CalendarRange aria-hidden="true" className="shrink-0" style={{ width: 18, height: 18 }} />¿Qué cambia de una añada a otra?</button>;
  return <section className="rounded-2xl bg-white p-4 shadow-[0_1px_2px_rgba(41,37,36,.08)] [html.matchrim-accessibility-text_&]:p-[12px]" aria-label="Añadas de este vino" data-testid="vintages192">
    <div className="flex items-center justify-between gap-3"><h4 className="text-base font-semibold text-stone-950">De una añada a otra</h4><button type="button" className="min-h-[44px] min-w-[52px] shrink-0 text-right text-sm font-semibold text-red-900" onClick={() => { run.current?.abort(); setState('closed'); }}>Cerrar</button></div>
    {state === 'loading' ? <p role="status" className="flex min-h-[44px] items-center gap-2 text-sm text-stone-600"><Loader2 aria-hidden="true" className="h-4 w-4 shrink-0 animate-spin" />Buscando sus añadas en Winerim…</p>
      : state === 'error' ? <p role="status" className="text-sm leading-6 text-stone-700">No hemos podido leerlas. <button type="button" className="min-h-[44px] font-semibold text-red-900" onClick={() => void load()}>Reintentar</button></p>
        : lines.length < 2 ? <p role="status" className="text-sm leading-6 text-stone-700">Winerim solo tiene datos de una añada de este vino.</p>
          : <ul className="divide-y divide-stone-100">{lines.map(line => <li key={line.year} className="py-3 text-sm leading-6 text-stone-700"><span className="font-semibold text-stone-950">{line.year}{line.year === year && <span className="font-normal text-stone-600"> · la de esta ficha</span>}</span>
            <span className="block">{[line.drink, line.alcohol].filter(Boolean).join(' · ')}</span>{line.climate && <span className="block">{line.climate}</span>}</li>)}</ul>}
  </section>;
};
