import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';
import { NOTE_PARTS191, noteWithParts191 } from '@/utils/noteParts191';
import { useWineLevel188 } from '@/utils/wineLevel188';
import { supabase } from '@/integrations/supabase/client';
import { readSoon200 } from '@/services/teach200';
import { localAccount198 } from '@/utils/matchrimLocalOwner';
import { dropNote198, isNoteGone198, joinNotes198, keepNote198, readNote198 } from '@/utils/privateDraft198';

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
  const latest = useRef(text), base = useRef(saved.trim()), pending = useRef<Promise<unknown>>(Promise.resolve()); latest.current = text;
  // 198: the note of the server is read first: one written on another phone is joined, not replaced.
  const write = (value: string): Promise<string | null> => { const run = pending.current.then(async () => { try {
    const { data: row, error: unread } = await readSoon200(() => supabase.from('user_wines').select('id, personal_note').eq('id', wineId).single().retry(false)); if (unread || !row) return null;
    const there = (row.personal_note ?? '').trim(), whole = there === base.current || there === value ? value : joinNotes198(there, value);
    const { data, error } = await supabase.from('user_wines').update({ personal_note: whole || null }).eq('id', wineId).select('id'); if (error || !data?.length) return null;
    base.current = whole; if (latest.current.trim() === value) dropNote198(owner, wineId); else keepNote198(owner, wineId, latest.current, whole);
    onSaved?.(whole || null); return whole; } catch { return null; } }); pending.current = run; return run; };
  // 200: only to whoever wrote it, and not if it has been saved since from the sheet opened again (its draft is gone).
  const live = useRef(true), held = useRef(waiting198 !== null), mine = () => !isNoteGone198(wineId) && localAccount198() === owner;
  const lost = () => { if (mine() && !(held.current && readNote198(owner, wineId, base.current) === null)) toast.error(`Tus apuntes no se han podido guardar.${held.current ? ' Los tienes escritos en la ficha del vino.' : ''}`); };
  const save = async () => {
    const value = text.trim(); sending.current = value; setState('saving');
    const whole = await write(value); if (whole === null) { setState('error'); if (!live.current && latest.current.trim() === value) lost(); return; } // what was written after it is saved, and told, on leaving
    setSaved(whole); if (latest.current.trim() === value) { setText(whole); setState('done'); } else setState('idle'); // still writing
  };
  const change = (next: string) => { setText(next); if (next.trim() === saved.trim()) dropNote198(owner, wineId); else held.current = keepNote198(owner, wineId, next, base.current); if (state !== 'saving') setState('idle'); };
  // A newer list brings a newer note: it is shown unless this one is being written.
  useEffect(() => { const next = initial ?? ''; if (next.trim() === base.current || latest.current.trim() !== base.current) return; base.current = next.trim(); setSaved(next); setText(next); }, [initial]);
  // 198: closing the sheet, or rating the wine (it moves to another section), threw the note away without a word. It is
  // saved on leaving; if that fails it waits in the sheet.
  const sending = useRef<string | null>(null), leave198 = useRef<(() => void) | null>(null); sending.current = state === 'saving' ? sending.current : null;
  leave198.current = text.trim() === saved.trim() || text === waiting198 || text.trim() === sending.current ? null : () => { if (isNoteGone198(wineId)) return; const value = text.trim();
    void write(value).then(done => { if (done === null) lost(); else if (mine()) toast.success('Apuntes guardados'); }); };
  useEffect(() => { live.current = true; return () => { live.current = false; leave198.current?.(); }; }, []);
  // 204: `rows` counted the line breaks, not the lines the text takes: a note of five lines showed two and a half and nothing said there was more.
  const box204 = useRef<HTMLTextAreaElement>(null);
  useLayoutEffect(() => { const box = box204.current; if (!box) return; const fit = () => {
    // Measuring it makes it short for an instant and the sheet jumped with each letter: its place is put back, and the line being written stays in sight.
    let sheet = box.parentElement; while (sheet && !/auto|scroll/.test(getComputedStyle(sheet).overflowY)) sheet = sheet.parentElement; const at = sheet?.scrollTop ?? 0, tall = box.offsetHeight;
    box.style.height = 'auto'; if (box.scrollHeight) box.style.height = `${box.scrollHeight + 2}px`; if (!sheet) return; if (sheet.scrollTop !== at) sheet.scrollTop = at;
    if (document.activeElement !== box || box.offsetHeight <= tall || box.selectionEnd !== box.value.length) return;
    const view = window.visualViewport, under = box.getBoundingClientRect().bottom + 12 - (view ? view.offsetTop + view.height : window.innerHeight); if (under > 0) sheet.scrollTop = at + under; }; fit(); const later = requestAnimationFrame(fit); return () => cancelAnimationFrame(later); }, [text]);
  return <section className="border-b border-stone-200 px-4 py-3" aria-labelledby={`note139-${wineId}`} data-testid="native-wine-note139">
    {/* 202: «tu nota» is now their number for the wine; their words are «mis apuntes». */}
    <h3 id={`note139-${wineId}`} className="text-sm font-semibold">Mis apuntes</h3>
    <textarea ref={box204} value={text} maxLength={1000} rows={2} placeholder="Lo que quieras recordar de este vino" aria-labelledby={`note139-${wineId}`}
      onChange={event => change(event.target.value)}
      className="mt-2 w-full min-w-0 resize-none overflow-hidden rounded-md border border-stone-300 bg-white px-3 py-2 text-base text-stone-950 outline-none focus:border-red-900" />
    {/* 191: «Sé bastante» can write it by parts; it is the same note, with the headings already there. */}
    {expert && !parts191 && <button type="button" className="mt-1 min-h-[44px] text-sm font-semibold text-red-900" data-testid="note-parts191" onClick={() => change(noteWithParts191(text))}>Escribirlos por apartados</button>}
    <div className={`flex items-center justify-between gap-3 ${text.trim() !== saved.trim() || state === 'done' || state === 'error' || waiting198 !== null ? 'mt-1 min-h-11' : ''}`}>
      <p role="status" className={`text-xs ${state === 'error' ? 'text-red-800' : 'text-stone-500'}`}>{state === 'done' ? 'Apuntes guardados.' : state === 'error' ? 'No se pudo guardar. Inténtalo de nuevo.' : waiting198 !== null && text === waiting198 ? 'Los dejaste sin guardar.' : ''}</p>
      {text.trim() !== saved.trim() && <button type="button" disabled={state === 'saving'} className="min-h-11 rounded-md bg-red-900 px-4 text-sm font-semibold text-white disabled:opacity-60" onClick={() => void save()}>{state === 'saving' ? 'Guardando…' : 'Guardar apuntes'}</button>}
    </div>
  </section>;
};
