import { useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';
import { NOTE_PARTS191, noteWithParts191 } from '@/utils/noteParts191';
import { useWineLevel188 } from '@/utils/wineLevel188';
import { supabase } from '@/integrations/supabase/client';
import { dropNote198, keepNote198, readNote198 } from '@/utils/privateDraft198';

// 139: a place for the person's own words about a wine («lo tomamos en la boda de Ana», «mejor con carne»).
// It uses the existing personal_note column of their own row; nothing else reads it.
export const NativeWineNote139 = ({ wineId, initial, onSaved }: { wineId: string; initial?: string | null;
  /** 196: the list learns the note at once; reopening the sheet showed the old one, and saving over it lost the new. */
  onSaved?: (note: string | null) => void }) => {
  const { user } = useAuth(), owner = user?.id ?? null;
  // 198: a note left half written (the sheet closed, no network) is still there.
  const [saved, setSaved] = useState(initial ?? ''), [waiting198] = useState(() => readNote198(owner, wineId, (initial ?? '').trim()));
  const [text, setText] = useState(waiting198 ?? initial ?? '');
  const [state, setState] = useState<'idle' | 'saving' | 'done' | 'error'>('idle');
  const expert = useWineLevel188(user?.id) === 'expert', parts191 = NOTE_PARTS191.every(part => text.includes(`${part}:`));
  const write = async (value: string) => {
    const { data, error } = await supabase.from('user_wines').update({ personal_note: value || null }).eq('id', wineId).select('id').then(answer => answer, () => ({ data: null, error: true as const }));
    if (error || !data?.length) return false;
    dropNote198(owner, wineId); onSaved?.(value || null); return true; };
  const save = async () => {
    setState('saving');
    const value = text.trim(); if (!await write(value)) { setState('error'); return; }
    setSaved(value); setText(value); setState('done');
  };
  const change = (next: string) => { setText(next); if (next.trim() === saved) dropNote198(owner, wineId); else keepNote198(owner, wineId, next, saved.trim()); if (state !== 'saving') setState('idle'); };
  // 198: closing the sheet, or rating the wine (it moves to another section), threw the note away without a word. It is
  // saved on leaving; if that fails it waits in the sheet.
  const leave198 = useRef<(() => void) | null>(null);
  leave198.current = text.trim() === saved.trim() || state === 'saving' || text === waiting198 ? null : () => { const value = text.trim();
    void write(value).then(done => { if (done) toast.success('Nota guardada'); else toast.error('Tu nota no se ha podido guardar. La tienes escrita en la ficha del vino.'); }); };
  useEffect(() => () => leave198.current?.(), []);
  return <section className="border-b border-stone-200 px-4 py-3" aria-labelledby={`note139-${wineId}`} data-testid="native-wine-note139">
    <h3 id={`note139-${wineId}`} className="text-sm font-semibold">Mi nota</h3>
    <textarea value={text} maxLength={1000} rows={Math.min(8, Math.max(2, text.split('\n').length))} placeholder="Lo que quieras recordar de este vino" aria-labelledby={`note139-${wineId}`}
      onChange={event => change(event.target.value)}
      className="mt-2 w-full min-w-0 resize-none rounded-md border border-stone-300 bg-white px-3 py-2 text-base text-stone-950 outline-none focus:border-red-900" />
    {/* 191: «Sé bastante» can write it by parts; it is the same note, with the headings already there. */}
    {expert && !parts191 && <button type="button" className="mt-1 min-h-[44px] text-sm font-semibold text-red-900" data-testid="note-parts191" onClick={() => change(noteWithParts191(text))}>Escribirla por apartados</button>}
    <div className="mt-1 flex min-h-11 items-center justify-between gap-3">
      <p role="status" className={`text-xs ${state === 'error' ? 'text-red-800' : 'text-stone-500'}`}>{state === 'done' ? 'Nota guardada.' : state === 'error' ? 'No se pudo guardar. Inténtalo de nuevo.' : waiting198 !== null && text === waiting198 ? 'La dejaste sin guardar.' : ''}</p>
      {text.trim() !== saved.trim() && <button type="button" disabled={state === 'saving'} className="min-h-11 rounded-md bg-red-900 px-4 text-sm font-semibold text-white disabled:opacity-60" onClick={() => void save()}>{state === 'saving' ? 'Guardando…' : 'Guardar nota'}</button>}
    </div>
  </section>;
};
