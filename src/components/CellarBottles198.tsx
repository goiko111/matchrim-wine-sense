import { useId, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

/** 198: the count of bottles only went down, one by one, and a slip of the finger could not be mended. */
export const CellarBottles198 = ({ name, count, busy, onSave }: { name: string; count: number; busy: boolean; onSave: (count: number) => Promise<boolean> }) => {
  const id = useId(), [draft, setDraft] = useState<number | null>(null);
  if (draft === null) return <button type="button" disabled={busy} data-testid="cellar-bottles198" className="flex min-h-11 w-full items-center justify-center rounded-2xl bg-stone-50 px-3 py-2 text-sm font-semibold text-red-900 underline underline-offset-4 disabled:opacity-50"
    aria-label={`Tienes ${count} ${count === 1 ? 'botella' : 'botellas'} de ${name}. Cambiar`} onClick={() => setDraft(Math.max(1, count))}>Tienes {count} {count === 1 ? 'botella' : 'botellas'} · Cambiar</button>;
  const step = 'flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-900 disabled:opacity-40 [html.matchrim-accessibility-text_&]:h-[56px] [html.matchrim-accessibility-text_&]:w-[56px]';
  return <form className="min-w-0 space-y-3 rounded-2xl bg-white p-3 text-stone-900" data-testid="cellar-bottles-form198" onSubmit={event => { event.preventDefault(); if (busy) return; if (draft === count) { setDraft(null); return; } void onSave(draft).then(done => { if (done) setDraft(null); }); }}>
    {/* Not a <p>: the panel of a wine still to be rated turns every paragraph white, and this one sits on white. */}
    <div id={`${id}-label`} className="text-center text-sm font-semibold text-stone-900">¿Cuántas botellas tienes en casa?</div>
    <div className="flex items-center justify-center gap-4">
      <button type="button" className={step} aria-label="Una menos" disabled={draft <= 1} onClick={() => setDraft(draft - 1)}><Minus className="h-5 w-5" aria-hidden="true" /></button>
      <output aria-live="polite" aria-labelledby={`${id}-label`} className="min-w-[3ch] text-center text-2xl font-bold tabular-nums">{draft}</output>
      <button type="button" className={step} aria-label="Una más" disabled={draft >= 999} onClick={() => setDraft(draft + 1)}><Plus className="h-5 w-5" aria-hidden="true" /></button>
    </div>
    <div className="flex flex-wrap justify-center gap-2"><Button type="submit" className="min-h-11 bg-red-900 hover:bg-red-950" disabled={busy} aria-busy={busy}>Guardar</Button>
      <Button type="button" variant="ghost" className="min-h-11 text-stone-800" onClick={() => setDraft(null)}>Cancelar</Button></div>
  </form>;
};
