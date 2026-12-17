import { useEffect, useId, useRef, useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const validVintage187 = (text: string, now = new Date().getFullYear()): number | null => {
  if (!/^\d{4}$/.test(text.trim())) return null;
  const year = Number(text.trim());
  return year >= 1900 && year <= now ? year : null;
};

// 187 (QA of the 185 on the owner's iPhone, finding 2): the vintage of a saved wine could not be corrected, and it is
// one of the things the label reader or the search gets wrong most. It is now one more option of the saved wine.
export const CellarVintage187 = ({ name, vintage, busy, onSave }: { name: string; vintage: number | null | undefined; busy: boolean; onSave: (vintage: number | null) => Promise<boolean> }) => {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const year = validVintage187(text);
  const save = async (next: number | null) => { if (await onSave(next)) setOpen(false); };
  // 188 (the 187 on the owner's iPhone): the form opened at the very bottom of the screen, and typing a year into a field
  // that already held one changed nothing (four digits is the limit). It now comes into view, and touching the field
  // selects what it holds, so what is typed replaces it.
  const form = useRef<HTMLDivElement>(null);
  useEffect(() => { if (open) form.current?.scrollIntoView({ block: 'center' }); }, [open]);
  const pick = (input: HTMLInputElement) => { window.setTimeout(() => { try { input.setSelectionRange(0, input.value.length); } catch { /* not selectable */ } }, 0); };
  if (!open) return <Button type="button" variant="outline" className="h-auto min-h-11 justify-start gap-2 whitespace-normal py-2" data-testid="cellar-vintage187"
    aria-label={vintage ? `Corregir la añada de ${name}: ahora ${vintage}` : `Poner la añada de ${name}`} onClick={() => { setText(vintage ? String(vintage) : ''); setOpen(true); }}>
    <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />{vintage ? `Corregir la añada (${vintage})` : 'Poner la añada'}</Button>;
  return <div ref={form} className="grid gap-2 rounded-md border border-stone-300 p-3" data-testid="cellar-vintage187-form">
    <label htmlFor={id} className="text-sm font-semibold text-stone-900">Añada de tu botella</label>
    <input id={id} type="text" inputMode="numeric" pattern="[0-9]*" maxLength={4} autoComplete="off" value={text} placeholder="Por ejemplo, 2019"
      onChange={event => setText(event.target.value.replace(/\D/g, '').slice(0, 4))} onFocus={event => pick(event.currentTarget)} aria-describedby={`${id}-hint`}
      className="min-h-11 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-base text-stone-900" />
    <p id={`${id}-hint`} className="text-sm leading-5 text-stone-600">{text && !year ? `Escribe un año de cuatro cifras, entre 1900 y ${new Date().getFullYear()}.` : 'Es el año que pone en la etiqueta. Los datos de Winerim se buscarán para esa añada.'}</p>
    <div className="flex flex-wrap gap-2">
      <Button type="button" className="min-h-11 bg-red-900 hover:bg-red-950" disabled={busy || !year || year === vintage} aria-busy={busy} onClick={() => void save(year)}>Guardar añada</Button>
      {vintage ? <Button type="button" variant="outline" className="min-h-11" disabled={busy} onClick={() => void save(null)}>No lleva añada</Button> : null}
      <Button type="button" variant="ghost" className="min-h-11" disabled={busy} onClick={() => setOpen(false)}>Cancelar</Button>
    </div>
  </div>;
};
