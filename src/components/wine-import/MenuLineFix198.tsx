import { useEffect, useId, useRef, useState } from 'react';
import { Pencil } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MenuPriceEditor } from '@/components/wine-import/MenuPriceEditor';
import type { MenuScanWine } from '@/utils/wineMenuScan';
import { listed211 } from '@/utils/waiterCard211';
import { checkLine198, lineDraft198, type LineCheck198, type LineDraft198 } from '@/utils/menuLineFix198';
import { yearAfter212 } from '@/utils/yearAfter212';

const field = 'mt-1 min-h-11 w-full min-w-0 rounded-md border border-stone-300 bg-white px-3 py-2 text-base text-stone-900';
const TYPES = [['', 'Sin indicar'], ['tinto', 'Tinto'], ['blanco', 'Blanco'], ['rosado', 'Rosado'], ['espumoso', 'Espumoso'], ['dulce', 'Dulce'], ['generoso', 'Generoso']] as const;

const UNCHOSEN = 'Hemos quitado ese vino. Puedes buscar otro.';

/** 198 (120): a line of the list read wrong is corrected where it is seen, in its own sheet. */
export const MenuLineFix198 = ({ wine, index, locked, onFix, onPrice, onUnchoose }: { wine: MenuScanWine; index: number; locked: boolean; onFix: (fix: Extract<LineCheck198, { ok: true }>['fix']) => void; onPrice: (wine: MenuScanWine) => void; /** 211: the wine chosen in Winerim was not that one. */ onUnchoose?: () => void }) => {
  const id = useId(), [open, setOpen] = useState(false), [draft, setDraft] = useState<LineDraft198>(() => lineDraft198(listed211(wine))), [seen202, setSeen202] = useState(wine), [error, setError] = useState<{ field: string; message: string } | null>(null), [done, setDone] = useState('');
  const form = useRef<HTMLFormElement>(null), opener = useRef<HTMLButtonElement>(null), was = useRef(false);
  useEffect(() => { if (open) { form.current?.focus({ preventScroll: true }); form.current?.scrollIntoView({ block: 'nearest' }); } else if (was.current) opener.current?.focus({ preventScroll: true }); was.current = open; }, [open]);
  if (locked) return null;
  if (!open) return <div className="min-w-0"><button ref={opener} type="button" data-testid="menu-line-fix198" className="flex min-h-11 items-center gap-2 text-left text-sm font-semibold text-red-900 underline underline-offset-4"
    aria-label={`Corregir lo leído de ${wine.nombre}`} onClick={() => { setDraft(lineDraft198(listed211(wine))); setSeen202(wine); setError(null); setDone(''); setOpen(true); }}><Pencil className="h-4 w-4 shrink-0" aria-hidden="true" />¿Está mal leído? Corregir</button>
    {done && !(done === UNCHOSEN && wine.canonicalId) && <p role="status" className="text-sm leading-5 text-emerald-900" data-testid="menu-line-fixed198">{done}</p>}</div>;
  const text = (label: string, name: 'name' | 'producer' | 'vintage' | 'region', hint?: string) => <label className="block min-w-0 text-sm font-medium text-stone-800" htmlFor={`${id}-${name}`}>{label}
    <input id={`${id}-${name}`} name={`line-${name}`} type="text" autoComplete="off" value={draft[name]} maxLength={name === 'vintage' ? 4 : 200} inputMode={name === 'vintage' ? 'numeric' : undefined} placeholder={hint} aria-invalid={error?.field === name || undefined}
      aria-describedby={error?.field === name ? `${id}-error` : undefined} className={field} onChange={event => { setDraft({ ...draft, [name]: name === 'vintage' ? event.target.value.replace(/\D/g, '').slice(0, 4) : event.target.value }); setError(null); }} /></label>;
  return <div className="my-2 min-w-0 space-y-3 rounded-2xl bg-white p-4 ring-1 ring-stone-200 [html.matchrim-accessibility-text_&]:p-[12px]">
    <form ref={form} tabIndex={-1} noValidate data-testid="menu-line-form198" aria-label={`Corregir lo leído de ${wine.nombre}`} className="min-w-0 space-y-3 outline-none" onSubmit={event => { event.preventDefault(); const checked = checkLine198(listed211(seen202), draft); // 202: against what was on screen when it was opened: the rest of the reading may arrive meanwhile
      if (checked.ok === false) { setError(checked); form.current?.querySelector<HTMLInputElement>(`[name="line-${checked.field}"]`)?.focus(); return; }
      const changed = Object.keys(checked.fix).length > 0; if (changed) onFix(checked.fix); setDone(changed ? 'Corregido.' : ''); setOpen(false); }}>
      {onUnchoose && wine.lista211 && (wine.canonicalId || wine.nombre !== wine.lista211.nombre) && <div className="min-w-0 text-sm leading-6 text-stone-700 [overflow-wrap:anywhere]" data-testid="menu-line-chosen211"><p>Aquí corriges lo que pone tu carta. En Winerim elegiste «{wine.nombre}{wine.canonicalId ? yearAfter212(wine.nombre, wine.anada) : ''}».</p>
        <button type="button" className="min-h-11 text-left font-semibold text-red-900 underline underline-offset-4" onClick={() => { onUnchoose(); setError(null); setDone(UNCHOSEN); setOpen(false); }}>No es ese vino</button></div>}
      {text('Vino', 'name')}{text('Bodega', 'producer')}
      <div className="grid min-w-0 grid-cols-2 gap-3 [html.matchrim-accessibility-text_&]:grid-cols-1">{text('Añada', 'vintage', 'Sin añada')}
        <label className="block min-w-0 text-sm font-medium text-stone-800" htmlFor={`${id}-type`}>Tipo<select id={`${id}-type`} name="line-type" value={draft.type} onChange={event => setDraft({ ...draft, type: event.target.value as LineDraft198['type'] })} className={field}>
          {TYPES.filter(([value]) => value || !lineDraft198(listed211(wine)).type).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label></div>
      {text('Zona', 'region', 'Por ejemplo, Rioja')}
      {error && <p id={`${id}-error`} role="alert" className="text-sm leading-5 text-red-800">{error.message}</p>}
      <div className="flex flex-wrap gap-2"><Button type="submit" className="min-h-11 bg-red-900 hover:bg-red-950">Guardar</Button><Button type="button" variant="ghost" className="min-h-11" onClick={() => setOpen(false)}>Cancelar</Button></div>
    </form>
    <details className="min-w-0 text-sm"><summary className="flex min-h-11 cursor-pointer items-center font-semibold text-red-900 underline underline-offset-4">El precio está mal</summary>
      <MenuPriceEditor wine={wine} index={100000 + index} locked={false} onApply={onPrice} /></details>
  </div>;
};
