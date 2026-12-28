import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { Loader2, MapPin, Search } from 'lucide-react';
import { searchPlaces162, type Place162 } from '@/utils/places162';

// 162: one field to name a place. It searches Apple's maps as the person types and lets them pick the real place
// (name and address); if nothing is picked, what was typed is what is kept.
// 204: `children` (its buttons) go between the field and the places: the list arrived where «Guardar» was, and the tap took a restaurant of Mexico.
export const PlaceField162 = ({ id, placeholder, typed, onTyped, picked, onPicked, children }: { children?: ReactNode; id: string; placeholder: string; typed: string; onTyped: (value: string) => void;
  picked: Place162 | null; onPicked: (place: Place162 | null) => void }) => {
  const [found, setFound] = useState<Place162[]>([]), [searching, setSearching] = useState(false);
  const turn = useRef(0), arrived204 = useRef(-Infinity);
  // A finger already on its way when the places arrive was going to what was there.
  useLayoutEffect(() => { if (found.length) arrived204.current = performance.now(); }, [found]);
  useEffect(() => {
    const mine = ++turn.current;
    if (picked || typed.trim().length < 3) { setFound([]); setSearching(false); return; }
    setSearching(true);
    const timer = setTimeout(() => { void searchPlaces162(typed).then(places => { if (turn.current === mine) { setFound(places); setSearching(false); } }); }, 450);
    return () => clearTimeout(timer);
  }, [typed, picked]);
  if (picked) return <><div className="flex items-start gap-3 rounded-2xl bg-emerald-50 p-3 [html.matchrim-accessibility-text_&]:flex-wrap [html.matchrim-accessibility-text_&]:p-[12px]" data-testid="where-picked162">
    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-emerald-800" aria-hidden="true" />
    <p className="min-w-0 flex-1 [html.matchrim-accessibility-text_&]:basis-[70%] text-base font-semibold leading-6 text-stone-950 [overflow-wrap:anywhere]">{picked.name}{picked.address && <span className="block text-sm font-normal text-stone-600">{picked.address}</span>}</p>
    <button type="button" className="min-h-11 shrink-0 px-2 text-sm font-semibold text-red-900 underline underline-offset-4" onClick={() => onPicked(null)}>Cambiar</button>
  </div>{children}</>;
  return <>
    <div className="relative">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-400 [html.matchrim-accessibility-text_&]:h-[24px] [html.matchrim-accessibility-text_&]:w-[24px]" aria-hidden="true" />
      <input id={id} type="text" inputMode="text" autoComplete="off" autoCorrect="off" enterKeyHint="search" maxLength={80} value={typed} onChange={event => onTyped(event.target.value)}
        placeholder={placeholder} className="min-h-12 w-full rounded-xl border border-stone-300 bg-white pl-10 pr-3 text-base text-stone-950 [html.matchrim-accessibility-text_&]:pl-[44px]" />
      {searching && <Loader2 className="absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 animate-spin text-stone-400" aria-hidden="true" />}
    </div>
    {children}
    {found.length > 0 && children && <p className="text-sm font-semibold leading-5 text-stone-800">Si es uno de estos, tócalo:</p>}
    {found.length > 0 && <ul className="divide-y divide-stone-100 overflow-hidden rounded-2xl bg-white ring-1 ring-stone-200" data-testid="where-results162">
      {found.map(place => <li key={`${place.name}|${place.address}`}><button type="button" onClick={() => { if (performance.now() - arrived204.current > 450) onPicked(place); }}
        className="flex min-h-14 w-full items-start gap-3 px-3 py-2 text-left"><MapPin className="mt-1 h-4 w-4 shrink-0 text-stone-500 [html.matchrim-accessibility-text_&]:h-[24px] [html.matchrim-accessibility-text_&]:w-[24px]" aria-hidden="true" />
        <span className="min-w-0 flex-1 text-base font-semibold leading-5 text-stone-950 [overflow-wrap:anywhere]">{place.name}<span className="block text-sm font-normal leading-5 text-stone-600">{place.address}</span></span></button></li>)}
    </ul>}
    {typed.trim().length >= 3 && !searching && found.length === 0 && <p className="text-sm leading-5 text-stone-600" role="status">Si no aparece en la lista, lo guardamos tal como lo has escrito.</p>}
  </>;
};
