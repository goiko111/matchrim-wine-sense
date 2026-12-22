import { useEffect, useRef, useState } from 'react';
import { Hourglass, Loader2 } from 'lucide-react';
import { openAdvice191, vintageShift191, type OpenAdvice191 } from '@/utils/openSoon191';
import { savedWinerimRow186 } from '@/utils/savedWinerimRow186';
import { loadWinerimDetail142 } from '@/utils/winerimDetail142';
import { readCellarPublicReference107 } from '@/utils/cellarPublicReference107';
import type { CellarAffinityWine } from '@/utils/bodegaAffinity';

type Bottle = { id: string; name: string; producer: string | null; vintage: number | null; place_details?: unknown };
type Found = { wine: Bottle; advice: OpenAdvice191; from: string | null };
/** 191: «¿Qué abro antes?», at the top of «En bodega». It asks Winerim only when touched, two wines at a time, thirty at most. */
export const CellarOpenSoon191 = ({ wines }: { wines: readonly Bottle[] }) => {
  const [state, setState] = useState<'closed' | 'loading' | 'ready'>('closed'), [found, setFound] = useState<Found[]>([]), run = useRef<AbortController | null>(null);
  useEffect(() => () => run.current?.abort(), []);
  const asked = wines.filter(wine => wine.vintage).slice(0, 30);
  if (asked.length < 2) return null;
  const load = async () => { run.current?.abort(); const controller = run.current = new AbortController(); setState('loading'); setFound([]);
    const queue = [...asked], out: Found[] = [];
    const worker = async () => { for (let wine = queue.shift(); wine && !controller.signal.aborted; wine = queue.shift()) { try {
      const saved = readCellarPublicReference107(wine as unknown as CellarAffinityWine), row = await savedWinerimRow186({ name: wine.name, producer: wine.producer, vintage: wine.vintage }, saved ? { id: saved.id, slug: saved.slug } : null, controller.signal);
      const shift = row ? vintageShift191(wine.vintage, row.vintage) : null; if (!row || shift === null) continue;
      const advice = openAdvice191((await loadWinerimDetail142(row.id, row.slugname))?.drink, undefined, shift); if (advice) out.push({ wine, advice, from: shift ? String(row.vintage) : null });
    } catch { /* this bottle stays without advice */ } } };
    await Promise.all([worker(), worker()]); if (controller.signal.aborted) return;
    setFound(out.sort((a, b) => a.advice.order - b.advice.order || a.wine.name.localeCompare(b.wine.name))); setState('ready'); };
  if (state === 'closed') return <button type="button" className="mb-3 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-900" onClick={() => void load()} data-testid="open-soon191"><Hourglass aria-hidden="true" className="shrink-0" style={{ width: 18, height: 18 }} />¿Qué botella abro antes?</button>;
  const missing = wines.length - found.length;
  return <section className="mb-3 rounded-2xl bg-white p-4 shadow-[0_1px_2px_rgba(41,37,36,.08)] [html.matchrim-accessibility-text_&]:p-[12px]" aria-label="Qué botella abrir antes" data-testid="open-soon-list191">
    <div className="flex items-center justify-between gap-3"><h3 className="text-base font-semibold text-stone-950">¿Qué botella abro antes?</h3><button type="button" className="min-h-[44px] min-w-[52px] shrink-0 text-right text-sm font-semibold text-red-900" onClick={() => { run.current?.abort(); setState('closed'); }}>Cerrar</button></div>
    {state === 'loading' ? <p role="status" className="flex min-h-[44px] items-center gap-2 text-sm text-stone-600"><Loader2 aria-hidden="true" className="h-4 w-4 shrink-0 animate-spin" />Mirando la añada de {asked.length} vinos en Winerim…</p>
    : <>{found.length > 0 && <ul className="divide-y divide-stone-100">{found.map(({ wine, advice, from }) => <li key={wine.id} className="py-3 text-sm leading-6"><span className="block font-semibold text-stone-950 [overflow-wrap:anywhere]">{wine.name} {wine.vintage}</span><span className={advice.tone === 'now' ? 'font-medium text-red-900' : 'text-stone-700'}>{advice.text}</span>{from && <span className="block text-xs leading-5 text-stone-500">Calculado con la ficha de la añada {from}.</span>}</li>)}</ul>}
      <p role="status" className="mt-1 text-xs leading-5 text-stone-500">{found.length === 0 ? 'Winerim no dice cuándo beber estos vinos en sus añadas.' : missing > 0 ? `De ${missing === 1 ? 'otro vino' : `otros ${missing} vinos`} Winerim no dice cuándo beberlo${missing === 1 ? '' : 's'} en su añada.` : ''}{found.length > 0 ? ' Es una orientación: depende de cómo se hayan guardado.' : ''}</p></>}
  </section>;
};
