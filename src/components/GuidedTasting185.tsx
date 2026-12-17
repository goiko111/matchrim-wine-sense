import { useEffect, useRef, useState } from 'react';
import { Check, HelpCircle, X } from 'lucide-react';
import { readTasting185, tastingSummary185, writeTasting185, type TastingAnswer185, type TastingAnswers185, type TastingStep185 } from '@/utils/guidedTasting185';

// 185: the guided tasting of a wine sheet (see guidedTasting185.ts). Closed it is one line and a button; open it
// shows one step at a time and moves on with the answer. Every answer can be changed afterwards: the summary lists
// the steps and a tap on one opens it again.
const ANSWERS: [TastingAnswer185, string, typeof Check][] = [['yes', 'Lo noto', Check], ['no', 'No lo noto', X], ['unsure', 'No sé', HelpCircle]];
const said: Record<TastingAnswer185, string> = { yes: 'Lo notas', no: 'No lo notas', unsure: 'Con dudas' };
const pill = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold [html.matchrim-accessibility-text_&]:w-full';

export const GuidedTasting185 = ({ steps, wineId }: { steps: TastingStep185[]; wineId: string }) => {
  const [answers, setAnswers] = useState<TastingAnswers185>(() => readTasting185(wineId));
  const [at, setAt] = useState<number | null>(null);
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => { setAnswers(readTasting185(wineId)); setAt(null); }, [wineId]);
  // The new step is announced to VoiceOver: focus goes to its title.
  useEffect(() => { if (at !== null) title.current?.focus({ preventScroll: true }); }, [at]);
  if (steps.length < 2) return null;
  const save = (next: TastingAnswers185) => { setAnswers(next); writeTasting185(wineId, next); };
  const summary = tastingSummary185(steps, answers), started = steps.some(step => answers[step.id]);
  const first = Math.max(0, steps.findIndex(step => !answers[step.id]));
  if (at === null) return <section className="mt-4 rounded-2xl bg-stone-100 px-4 py-3" aria-label="Cata guiada" data-testid="guided-tasting185">
    <h5 className="text-base font-semibold text-stone-950">Cata guiada</h5>
    {!started && <p className="mt-1 text-sm leading-6 text-stone-700">{steps.length === 3 ? 'Tres' : 'Dos'} pasos cortos mientras lo bebes: te digo qué buscar y tú me dices si lo notas.</p>}
    {started && <><p className="mt-1 text-sm font-semibold leading-6 text-stone-900" data-testid="guided-summary185">{summary ?? `Llevas ${steps.filter(step => answers[step.id]).length} de ${steps.length} pasos.`}</p>
      <ul className="mt-1 divide-y divide-stone-200">{steps.map((step, index) => { const answer = answers[step.id];
        return <li key={step.id}><button type="button" className="flex min-h-11 w-full flex-col items-start justify-center gap-1 py-2 text-left text-sm leading-6 text-stone-900" onClick={() => setAt(index)} data-testid={`guided-row185-${step.id}`}>
          <span className="min-w-0 [overflow-wrap:anywhere]"><span className="font-semibold">{step.title}.</span> {step.look}{answer === 'no' && <span className="block text-stone-600">Para la próxima: {step.tip.charAt(0).toLowerCase() + step.tip.slice(1)}</span>}</span>
          <span className={`text-xs font-semibold [overflow-wrap:anywhere] ${answer === 'yes' ? 'text-emerald-800' : 'text-stone-600'}`}>{answer ? said[answer] : 'Sin contestar'} · Cambiar</span>
        </button></li>; })}</ul></>}
    <div className="mt-2 flex flex-wrap gap-2">
      {!summary && <button type="button" className={`${pill} bg-red-900 text-white`} onClick={() => setAt(first)} data-testid="guided-start185">{started ? 'Seguir' : 'Empezar'}</button>}
      {started && <button type="button" className={`${pill} border border-stone-300 bg-white text-stone-900`} onClick={() => { save({}); setAt(0); }} data-testid="guided-again185">Repetir</button>}
    </div>
    {started && <p className="mt-2 text-xs leading-5 text-stone-500">Se guarda solo en este teléfono. No cambia tu perfil de gustos.</p>}
  </section>;
  const step = steps[at], current = answers[step.id];
  const answer = (value: TastingAnswer185) => { save({ ...answers, [step.id]: value }); setAt(at + 1 < steps.length ? at + 1 : null); };
  return <section className="mt-4 rounded-2xl bg-stone-100 px-4 py-3" aria-label="Cata guiada" data-testid="guided-tasting185">
    <p className="text-xs font-semibold uppercase tracking-wide text-stone-600">Paso {at + 1} de {steps.length}</p>
    <h5 ref={title} tabIndex={-1} className="mt-1 text-xl font-bold text-stone-950 outline-none" data-testid="guided-step185">{step.title}</h5>
    <p className="mt-1 text-sm leading-6 text-stone-700">{step.how}</p>
    <p className="mt-2 text-base font-semibold leading-6 text-stone-950" data-testid="guided-look185">{step.look}</p>
    {step.quote && <p className="mt-1 text-sm leading-6 text-stone-600">La nota dice: «{step.quote}»</p>}
    <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="¿Lo notas?">
      {ANSWERS.map(([value, label, Icon]) => <button key={value} type="button" aria-pressed={current === value} data-testid={`guided-answer185-${value}`} onClick={() => answer(value)}
        className={`${pill} ${current === value ? 'bg-stone-900 text-white' : 'border border-stone-300 bg-white text-stone-900'}`}><Icon className="h-4 w-4" aria-hidden="true" />{label}</button>)}
    </div>
    <div className="mt-1 flex flex-wrap justify-between gap-2">
      {at > 0 ? <button type="button" className="min-h-11 text-sm font-semibold text-stone-700" onClick={() => setAt(at - 1)} data-testid="guided-back185">Anterior</button> : <span />}
      <button type="button" className="min-h-11 text-sm font-semibold text-stone-700" onClick={() => setAt(null)} data-testid="guided-close185">Dejarlo para luego</button>
    </div>
  </section>;
};
