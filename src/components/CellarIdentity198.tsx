import { useEffect, useId, useRef, useState } from 'react';
import { Pencil, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { NativeStoreSearch139 } from '@/components/NativeStoreSearch139';
import { checkOwn198, draftFromStore198, ownDraft198, type OwnCheck198, type OwnDraft198, type OwnIdentity198 } from '@/utils/ownIdentity198';
import { wineTitle193 } from '@/utils/storeName192';

/** `touched`: what the person has written; the rest of the wine stays as it is when it is saved. */
export type OwnChange198 = Extract<OwnCheck198, { ok: true }> & { store: OwnDraft198['store']; touched: Partial<OwnDraft198> };
const field = 'mt-1 min-h-11 w-full min-w-0 rounded-md border border-stone-300 bg-white px-3 py-2 text-base text-stone-900';
const TYPES = [['', 'Sin indicar'], ['tinto', 'Tinto'], ['blanco', 'Blanco'], ['rosado', 'Rosado'], ['espumoso', 'Espumoso'], ['dulce', 'Dulce'], ['generoso', 'Generoso']] as const;

// A form closed half way (a tap outside the sheet) is still there when it is opened again, for as long as the app is open.
// Only what was touched: the rest is as the wine is now. A wine chosen in Winerim goes whole: its name without its winery is another one.
const halfway198 = new Map<string, Partial<OwnDraft198>>();
const touched198 = (from: OwnDraft198, to: OwnDraft198) => Object.fromEntries(Object.entries(to).filter(([key, value]) => key === 'store' ? value : (to.store && key !== 'vintage') || value !== from[key as keyof OwnDraft198])) as Partial<OwnDraft198>;

/** 198: whatever was read wrong of a wine already saved is corrected here, by hand or by choosing the wine in Winerim. */
export const CellarIdentity198 = ({ wine, busy, onSave }: { wine: OwnIdentity198 & { id?: string; place_details?: unknown }; busy: boolean; onSave: (change: OwnChange198) => Promise<boolean> }) => {
  const id = useId(), [open, setOpen] = useState(false), part = wine.id ? halfway198.get(wine.id) : undefined, half = part && Object.keys(part).length ? part : undefined, [touched, setTouched] = useState<Partial<OwnDraft198>>(() => half ?? {}), [error, setError] = useState<{ field: string; message: string } | null>(null);
  const [query, setQuery] = useState<string | null>(null), form = useRef<HTMLFormElement>(null), [sending, setSending] = useState(false);
  useEffect(() => { if (open) form.current?.scrollIntoView({ block: 'start' }); }, [open]);
  // 200: what was not touched follows the wine: the form sent back the year it had copied on opening, over the one just corrected.
  const draft: OwnDraft198 = { ...ownDraft198(wine), ...touched };
  const put = (next: OwnDraft198) => { const mine = touched198(ownDraft198(wine), next); if (wine.id) halfway198.set(wine.id, mine); setTouched(mine); setError(null); }, set = (patch: Partial<OwnDraft198>) => put({ ...draft, ...patch }), forget = () => { if (wine.id) halfway198.delete(wine.id); };
  if (!open) return <button type="button" data-testid="cellar-fix198" className="mt-1 flex min-h-11 items-center gap-2 text-left text-sm font-semibold text-red-900 underline underline-offset-4"
    aria-label={`Corregir los datos de ${wine.name}`} onClick={() => { setTouched(half ?? {}); setError(null); setQuery(null); setOpen(true); }}><Pencil className="h-4 w-4 shrink-0" aria-hidden="true" />{half ? 'Seguir corrigiendo' : '¿Algo está mal? Corregir'}</button>;
  const text = (label: string, name: 'name' | 'producer' | 'vintage' | 'region' | 'country' | 'grapes', hint?: string) => <label className="block min-w-0 text-sm font-medium text-stone-800" htmlFor={`${id}-${name}`}>{label}
    <input id={`${id}-${name}`} name={`own-${name}`} type="text" autoComplete="off" value={draft[name]} maxLength={name === 'vintage' ? 4 : name === 'grapes' ? 300 : 200} inputMode={name === 'vintage' ? 'numeric' : undefined} placeholder={hint}
      aria-invalid={error?.field === name || undefined} aria-describedby={error?.field === name ? `${id}-error` : undefined} className={field}
      onChange={event => set({ [name]: name === 'vintage' ? event.target.value.replace(/\D/g, '').slice(0, 4) : event.target.value,
        // Another name written by hand is another wine: it is no longer the one touched in Winerim.
        ...(name === 'name' || name === 'producer' ? { store: null } : {}) })} /></label>;
  return <form ref={form} noValidate data-testid="cellar-fix-form198" aria-label={`Corregir los datos de ${wine.name}`} className="mt-2 min-w-0 scroll-mt-2 space-y-3 rounded-2xl bg-white p-4 ring-1 ring-stone-200 [html.matchrim-accessibility-text_&]:p-[12px]"
    onSubmit={event => { event.preventDefault(); if (busy || sending) return; const checked = checkOwn198(wine, draft);
      if (checked.ok === false) { setError(checked); form.current?.querySelector<HTMLInputElement>(`[name="own-${checked.field}"]`)?.focus(); return; }
      setSending(true); void onSave({ ...checked, store: draft.store, touched }).finally(() => setSending(false)).then(done => { if (done) { forget(); setOpen(false); } }); }}>
    <fieldset disabled={sending} className="m-0 min-w-0 space-y-3 border-0 p-0 disabled:opacity-60">{query === null ? <Button type="button" variant="outline" className="h-auto min-h-11 w-full justify-start gap-2 whitespace-normal py-2 text-left" data-testid="cellar-fix-search198" onClick={() => { const read = ownDraft198(wine); // with another name, the winery read with the wrong one only gets in the way
      setQuery([draft.name, draft.name.trim() !== read.name.trim() && draft.producer === read.producer ? '' : draft.producer].filter(Boolean).join(' ').slice(0, 80)); }}>
      <Search className="h-4 w-4 shrink-0" aria-hidden="true" />Buscarlo en Winerim y copiar sus datos</Button>
      : <section aria-label="Buscar el vino en Winerim" className="min-w-0 space-y-2" data-testid="cellar-fix-results198"><p className="text-sm leading-5 text-stone-600">Toca tu vino y copiamos sus datos. La añada sigue siendo la de tu botella.</p>
        <NativeStoreSearch139 quiet inSheet query={query} onQuery={setQuery} onSelect={row => { put(draftFromStore198(draft, row, wineTitle193(row))); setQuery(null); }} />
        <Button type="button" variant="ghost" className="min-h-11" onClick={() => setQuery(null)}>Escribirlo a mano</Button></section>}
    {query === null && <>
      {draft.store && <p role="status" className="text-sm leading-5 text-emerald-900" data-testid="cellar-fix-copied198">Datos copiados de Winerim. Compruébalos y guarda.</p>}
      {text('Vino', 'name')}{text('Bodega', 'producer')}
      <div className="grid min-w-0 grid-cols-2 gap-3 [html.matchrim-accessibility-text_&]:grid-cols-1">{text('Añada', 'vintage', 'Sin añada')}
        <label className="block min-w-0 text-sm font-medium text-stone-800" htmlFor={`${id}-type`}>Tipo<select id={`${id}-type`} name="own-type" value={draft.type} onChange={event => set({ type: event.target.value as OwnDraft198['type'] })} className={field}>{TYPES.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label></div>
      {text('Zona', 'region', 'Por ejemplo, Rioja')}{text('País', 'country')}{text('Uvas, separadas por comas', 'grapes', 'Por ejemplo, Tempranillo, Graciano')}
      {error && <p id={`${id}-error`} role="alert" className="text-sm leading-5 text-red-800">{error.message}</p>}
      <div className="flex flex-wrap gap-2"><Button type="submit" className="min-h-11 bg-red-900 hover:bg-red-950" disabled={busy} aria-busy={busy}>Guardar</Button>
        <Button type="button" variant="ghost" className="min-h-11" disabled={busy} onClick={() => { forget(); setOpen(false); }}>Cancelar</Button></div></>}</fieldset>
  </form>;
};
