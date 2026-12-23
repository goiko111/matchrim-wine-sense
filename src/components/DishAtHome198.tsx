import { useRef, useState } from 'react';
import { MessageCircle, ScanLine, Wine } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { card150 } from '@/components/Relief150';

const wide = 'mt-2 h-auto min-h-[48px] w-full gap-2 whitespace-normal px-[12px] py-[10px] [overflow-wrap:anywhere]';
/** 198 (119): «¿Qué va con mi plato?» without a menu: write the dish and choose among the bottles at home, or a restaurant's list. */
export const DishAtHome198 = ({ written, home, busy, onAdd, onHome, onMenu, onAsk }: { written: readonly string[]; home: number | null; busy: boolean;
  onAdd: (dish: string) => void; onHome: (dish: string) => void; onMenu: (dish: string) => void; onAsk: (dishes: string) => void }) => {
  const [dish, setDish] = useState(''), [missing, setMissing] = useState(false), field = useRef<HTMLInputElement>(null);
  const go = (then: (dish: string) => void) => { const typed = dish.trim(); if (!typed && !written.length) { setMissing(true); field.current?.focus(); return; } setMissing(false); setDish(''); field.current?.blur(); then(typed); };
  return <section className={`mb-4 p-4 [html.matchrim-accessibility-text_&]:p-[12px] ${card150}`} aria-labelledby="dish198" data-testid="dish198">
    <h2 id="dish198" className="text-base font-semibold text-stone-950">¿Ya sabes qué vas a comer?</h2>
    <form className="mt-1 flex flex-wrap items-end gap-2" onSubmit={event => { event.preventDefault(); if (dish.trim()) { onAdd(dish.trim()); setDish(''); setMissing(false); field.current?.blur(); } else go(() => undefined); }}>
      <label className="min-w-0 flex-1 basis-44 text-sm leading-6 text-stone-600">{written.length ? 'Puedes añadir otro plato.' : 'Escribe el plato y te decimos qué vino le va.'}
        <Input ref={field} value={dish} onChange={event => { setDish(event.target.value); setMissing(false); }} placeholder={written.length ? 'Otro plato' : 'Ej. Cordero asado'} maxLength={200} enterKeyHint="done" disabled={busy} aria-invalid={missing || undefined} className="mt-1 h-auto min-h-11 bg-white text-base text-stone-950" /></label>
      <Button type="submit" variant="outline" disabled={busy} className="h-auto min-h-11 whitespace-normal px-[12px]">Añadir</Button>
    </form>
    {missing && <p role="alert" className="mt-2 text-sm text-red-800">Escribe antes qué vas a comer.</p>}
    {home !== null && home > 0 && <Button type="button" disabled={busy} data-testid="dish-home198" className={`${wide} mt-3 bg-red-900 text-white hover:bg-red-950`} onClick={() => go(onHome)}><Wine aria-hidden="true" className="h-4 w-4 shrink-0" />{home === 1 ? '¿Le va el vino que tengo en casa?' : `Elegir entre mis ${home} vinos de casa`}</Button>}
    <Button type="button" variant="outline" disabled={busy} data-testid="dish-menu198" className={wide} onClick={() => go(onMenu)}><ScanLine aria-hidden="true" className="h-4 w-4 shrink-0" />Elegir de la carta de un restaurante</Button>
    {home === 0 && <Button type="button" variant="outline" disabled={busy} data-testid="dish-ask198" className={wide} onClick={() => go(typed => onAsk([...written, typed].filter(Boolean).join(', ')))}><MessageCircle aria-hidden="true" className="h-4 w-4 shrink-0" />Preguntar a aiRIM qué vino comprar</Button>}
  </section>; };
