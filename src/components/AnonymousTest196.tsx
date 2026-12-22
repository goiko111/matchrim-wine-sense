import { useState } from 'react';
import { useQuizResults } from '@/hooks/useQuizResults';
import { dropAnonymousTest196, readAnonymousTest196 } from '@/utils/anonymousTest196';

/** 196: «Ya hiciste el test antes de entrar»: asked, never taken for granted (somebody else could have done it). */
export const AnonymousTest196 = ({ onDone }: { onDone?: () => void }) => {
  const { saveQuizResult } = useQuizResults(); const [test, setTest] = useState(() => readAnonymousTest196()), [state, setState] = useState<'idle' | 'saving' | 'error'>('idle');
  if (!test) return null;
  const use = async () => { setState('saving'); const id = await saveQuizResult(test.result, test.answers).catch(() => null); if (!id) { setState('error'); return; } dropAnonymousTest196(); setTest(null); onDone?.(); };
  return <div className="mb-4 rounded-xl bg-white p-4 text-stone-950 [html.matchrim-accessibility-text_&]:p-[12px]" data-testid="anonymous-test196">
    <p className="text-base font-semibold leading-6">En este iPhone se hizo el test antes de entrar. ¿Es tuyo?</p>
    <div className="mt-2 flex flex-wrap gap-2"><button type="button" disabled={state === 'saving'} className="min-h-[48px] flex-1 rounded-full bg-red-900 px-4 text-sm font-semibold text-white disabled:opacity-60" onClick={() => void use()}>{state === 'saving' ? 'Guardando…' : 'Sí, usarlo'}</button>
      <button type="button" disabled={state === 'saving'} className="min-h-[48px] flex-1 rounded-full border border-stone-300 px-4 text-sm font-semibold" onClick={() => { dropAnonymousTest196(); setTest(null); }}>No es mío</button></div>
    {state === 'error' && <p role="alert" className="mt-2 text-sm leading-6 text-red-800">No se ha podido guardar. Comprueba la conexión e inténtalo de nuevo.</p>}
  </div>;
};
