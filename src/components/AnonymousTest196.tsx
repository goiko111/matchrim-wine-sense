import { useLayoutEffect, useRef, useState } from 'react';
import { useQuizResults } from '@/hooks/useQuizResults';
import { dropAnonymousTest196, readAnonymousTest196 } from '@/utils/anonymousTest196';

/** 196: «Ya hiciste el test antes de entrar»: asked, never taken for granted (somebody else could have done it). */
export const AnonymousTest196 = ({ onDone }: { onDone?: () => void }) => {
  const { saveQuizResult } = useQuizResults(); const [test, setTest] = useState(() => readAnonymousTest196()), [state, setState] = useState<'idle' | 'saving' | 'error' | 'no'>('idle');
  // 203: it comes up when Home has finished reading, under a finger that was going somewhere else: the first 700 ms do not count, nor
  // the second tap of a double one. «No es mío» can be undone, and the test is only erased when the person leaves the screen.
  const no203 = useRef(false), since203 = useRef(Date.now()), sure = (run: () => void) => () => { if (Date.now() - since203.current >= 700) run(); };
  const say203 = (no: boolean) => { no203.current = no; since203.current = Date.now(); setState(no ? 'no' : 'idle'); };
  useLayoutEffect(() => { since203.current = Date.now(); if (!readAnonymousTest196()) setTest(null); return () => { if (no203.current) dropAnonymousTest196(); }; }, []);
  if (!test) return null;
  const use = async () => { setState('saving'); const id = await saveQuizResult(test.result, test.answers).catch(() => null); if (!id) { setState('error'); return; } dropAnonymousTest196(); setTest(null); onDone?.(); };
  return <section aria-label="Test hecho antes de entrar" className="mb-5 rounded-2xl border border-red-900/20 bg-white p-4 text-stone-950 [html.matchrim-accessibility-text_&]:p-[12px]" data-testid="anonymous-test196">
    <p className="text-base font-semibold leading-6">En este iPhone se hizo el test antes de entrar. ¿Es tuyo?</p>
    <p className="mt-1 text-sm leading-6 text-stone-600">Si lo es, no hace falta repetirlo: guardamos tu perfil en tu cuenta.</p>
    <div className="mt-3 flex flex-wrap gap-2 [html.matchrim-accessibility-text_&]:flex-col [html.matchrim-accessibility-text_&]:gap-[8px]">{state === 'no' ? <><p role="status" className="flex min-h-[48px] flex-1 items-center text-base leading-6">No lo usamos.</p>
      <button type="button" className="min-h-[48px] flex-1 rounded-full border border-stone-300 px-4 [html.matchrim-accessibility-text_&]:py-[10px] text-sm font-semibold" onClick={sure(() => say203(false))}>Deshacer</button></>
      : <><button type="button" disabled={state === 'saving'} className="min-h-[48px] flex-1 rounded-full bg-red-900 px-4 [html.matchrim-accessibility-text_&]:py-[10px] text-sm font-semibold text-white disabled:opacity-60" onClick={sure(() => void use())}>{state === 'saving' ? 'Guardando…' : 'Sí, usarlo'}</button>
      <button type="button" disabled={state === 'saving'} className="min-h-[48px] flex-1 rounded-full border border-stone-300 px-4 [html.matchrim-accessibility-text_&]:py-[10px] text-sm font-semibold" onClick={sure(() => say203(true))}>No es mío</button></>}</div>
    {state === 'error' && <p role="alert" className="mt-2 text-sm leading-6 text-red-800">No se ha podido guardar. Comprueba la conexión e inténtalo de nuevo.</p>}
  </section>;
};
