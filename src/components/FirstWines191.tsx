import { useState } from 'react';
import { Check, ChevronDown, Search } from 'lucide-react';
import { FIRST_WINES191, nextFirst191, readFirst191, toggleFirst191 } from '@/utils/firstWines191';

/** 191: «Tus primeros vinos», only for «Empiezo». One row per style; the one to start with comes open. */
export const FirstWines191 = ({ ownerId, profile, onSearch }: { ownerId: string | null; profile: Parameters<typeof nextFirst191>[1]; onSearch: (query: string) => void }) => {
  const [done, setDone] = useState(() => readFirst191(ownerId)), next = nextFirst191(done, profile);
  // The one to start with goes first; the order then stays still while they are marked.
  const [list] = useState(() => next ? [next, ...FIRST_WINES191.filter(item => item.id !== next.id)] : [...FIRST_WINES191]);
  const [open, setOpen] = useState<string | null>(next?.id ?? null);
  return <section className="mt-7" aria-labelledby="first-wines191" data-testid="first-wines191">
    <h2 id="first-wines191" className="text-[22px] font-bold leading-7 tracking-tight text-stone-950">Tus primeros vinos</h2>
    <p className="mb-3 mt-1 text-sm leading-6 text-stone-600" role="status">{done.length === 0 ? 'Seis estilos para saber qué te gusta. Uno cada vez, sin prisa.' : done.length === FIRST_WINES191.length ? 'Ya has probado los seis. Valóralos en Mis vinos y afinaremos contigo.' : `Llevas ${done.length} de ${FIRST_WINES191.length}.`}</p>
    <ul className="divide-y divide-stone-100 rounded-2xl bg-white shadow-[0_1px_2px_rgba(41,37,36,.08)]">{list.map(item => { const tried = done.includes(item.id), shown = open === item.id;
      return <li key={item.id} className="px-4 [html.matchrim-accessibility-text_&]:px-[12px]">
        <button type="button" aria-expanded={shown} className="flex min-h-[52px] w-full items-center gap-3 py-2 text-left [html.matchrim-accessibility-text_&]:gap-[8px]" onClick={() => setOpen(shown ? null : item.id)}>
          <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border [html.matchrim-accessibility-text_&]:h-[28px] [html.matchrim-accessibility-text_&]:w-[28px] ${tried ? 'border-emerald-700 bg-emerald-700 text-white' : 'border-stone-300 bg-white'}`} aria-hidden="true">{tried && <Check style={{ width: 16, height: 16 }} />}</span>
          <span className="min-w-0 flex-1 text-base font-semibold text-stone-950 [overflow-wrap:anywhere]">{item.title}{tried && <span className="sr-only">, probado</span>}{next?.id === item.id && <span className="block text-xs font-medium text-red-900">{done.length ? 'El siguiente para ti' : 'Empieza por este'}</span>}</span>
          <ChevronDown aria-hidden="true" className={`shrink-0 text-stone-400 ${shown ? 'rotate-180' : ''}`} style={{ width: 20, height: 20 }} />
        </button>
        {shown && <div className="pb-4 text-sm leading-6 text-stone-700" data-testid="first-wine-open191">
          <p>{item.like}</p><p className="mt-1"><span className="font-semibold text-stone-950">Pide:</span> {item.ask}</p>
          <div className="mt-3 flex flex-wrap gap-2 [html.matchrim-accessibility-text_&]:gap-[8px]">
            <button type="button" className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-red-900 px-4 text-sm font-semibold text-white" onClick={() => onSearch(item.query)}><Search aria-hidden="true" style={{ width: 16, height: 16 }} />Ver ejemplos</button>
            <button type="button" aria-pressed={tried} className="min-h-[44px] rounded-full border border-stone-300 bg-white px-4 text-sm font-semibold text-stone-900" onClick={() => setDone(toggleFirst191(ownerId, item.id))}>{tried ? 'Quitar la marca' : 'Ya lo he probado'}</button>
          </div></div>}
      </li>; })}</ul>
  </section>;
};
