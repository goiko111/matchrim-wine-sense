import { useEffect, useRef } from 'react';

/** 202: what is drawn on opening, some four screens; the rest, by the eighty, once they start going down. */
export const STEP199 = 24, MORE202 = 80;
/** 199: a cellar of a thousand wines was drawn whole before showing the first one. The next ones come before the person
    reaches the end; the button is there for whoever moves with VoiceOver. */
export const MoreWines199 = ({ left, onMore }: { left: number; onMore: () => void }) => { const mark = useRef<HTMLButtonElement>(null);
  useEffect(() => { const node = mark.current; if (!node || typeof IntersectionObserver === 'undefined') return;
    const eye = new IntersectionObserver(entries => { if (entries.some(entry => entry.isIntersecting)) onMore(); }, { rootMargin: '1500px 0px' }); eye.observe(node); return () => eye.disconnect(); }, [left, onMore]);
  return <button ref={mark} type="button" data-testid="more-wines199" onClick={onMore} className="mt-3 min-h-[48px] w-full rounded-2xl border border-stone-300 bg-white px-4 text-base font-semibold text-stone-800">Ver más ({left.toLocaleString('es-ES')})</button>; };
