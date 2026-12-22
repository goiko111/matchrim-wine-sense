import { useState } from 'react';
import { tasteMemory191 } from '@/utils/tasteMemory191';

/** 191: what the person notices when tasting, added up from the aromas they touched on each sheet. */
export const TasteMemory191 = () => {
  const [memory] = useState(() => tasteMemory191()); if (!memory) return null;
  return <section className="rounded-2xl bg-white px-4 py-4 shadow-[0_1px_2px_rgba(41,37,36,.08)] [html.matchrim-accessibility-text_&]:px-[12px]" aria-labelledby="taste-memory191" data-testid="taste-memory191">
    <h2 id="taste-memory191" className="text-[20px] font-bold leading-7 tracking-tight text-stone-950">Lo que notas al catar</h2>
    {memory.often.length > 0 && <><p className="mt-2 text-sm leading-6 text-stone-600">En los {memory.wines} vinos en los que has marcado aromas:</p>
      <ul className="mt-1 divide-y divide-stone-100">{memory.often.map(item => <li key={item.id} className="flex flex-wrap items-center justify-between gap-x-3 py-2 text-base text-stone-950"><span className="font-medium first-letter:uppercase">{item.name}</span>
        <span className="text-sm text-stone-600">{item.found} {item.found === 1 ? 'vez' : 'veces'}{item.offered > item.found ? ` de ${item.offered}` : ''}</span></li>)}</ul></>}
    {memory.escapes && <p className="mt-3 text-sm leading-6 text-stone-800" data-testid="taste-escapes191"><strong className="font-semibold text-stone-950">Se te resiste: {memory.escapes.name}.</strong> {memory.escapes.offered} fichas lo nombraban y no lo has marcado. Antes de la próxima copa, {memory.escapes.tip} y búscalo.</p>}
    <p className="mt-3 text-xs leading-5 text-stone-500">Se guarda solo en este teléfono. No cambia tu perfil de gustos.</p>
  </section>;
};
