import { useEffect, useRef, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TAUGHT200, teachFromRating200, untaught200 } from '@/services/teach200';
import type { Why200 } from '@/utils/teach200';

// 200: wines rated before the app asked for their flavour, and the ones brought from another application. They count when
// the person says so, in Perfil, where they see what changes.
type Kind = 'own' | 'brought'; const EACH = 40;
type Step = { at: 'idle' } | { at: 'busy'; kind: Kind; done: number; of: number; stopping?: boolean } | { at: 'end'; kind: Kind; of: number; taught: number; missed: number; cut: boolean; half: boolean };
// The wines whose question failed go to the end, the last to fail the very last: two that always fail do not stand in the way of the
// others, not even after pressing several times without network.
const failed = new Map<string, number>(); let fails = 0;
const turn = (ids: string[]) => [...ids].sort((one, other) => (failed.get(one) ?? 0) - (failed.get(other) ?? 0)).slice(0, EACH);
const wines = (count: number) => `${count} vino${count === 1 ? '' : 's'}`;
export const TeachOlder200 = ({ ownerId, onTaught }: { ownerId: string; onTaught: () => void }) => {
  const [left, setLeft] = useState<{ own: string[]; brought: string[] }>({ own: [], brought: [] }), [step, setStep] = useState<Step>({ at: 'idle' });
  const live = useRef(true), stop = useRef(false), busy = useRef(false);
  useEffect(() => { live.current = true; void untaught200(ownerId).then(found => { if (live.current) setLeft(found); }).catch(() => undefined); return () => { live.current = false; }; }, [ownerId]);
  // One that starts to count meanwhile, because it has just been rated or its question was on its way, leaves the list. (Of the ones
  // rated the profile hears by itself; of one asked for here before leaving the screen, it hears now.)
  useEffect(() => { const heard = (event: Event) => { const { id, why } = (event as CustomEvent<{ id: string; why: Why200 }>).detail, rest = (ids: string[]) => ids.filter(item => item !== id);
      setLeft(now => ({ own: rest(now.own), brought: rest(now.brought) })); if (why === 'asked' && !busy.current) onTaught(); };
    window.addEventListener(TAUGHT200, heard); return () => window.removeEventListener(TAUGHT200, heard); }, [onTaught]);
  const run = async (kind: Kind) => {
    const ids = turn(left[kind]), settled = new Set<string>(); let taught = 0, missed = 0, away = 0, done = 0; stop.current = false; busy.current = true; setStep({ at: 'busy', kind, done, of: ids.length });
    for (const id of ids) { if (stop.current || !live.current) break;
      const result = await teachFromRating200(ownerId, id, 'asked'); done += 1;
      if (result === 'taught' || result === 'known') taught += 1; else if (result === 'nothing') missed += 1; else if (result === 'unavailable') away += 1;
      if (result !== 'unavailable') { away = 0; settled.add(id); failed.delete(id); } else { failed.set(id, ++fails); if (away > 1) break; } // no network, or Winerim asks to wait
      if (live.current) setStep({ at: 'busy', kind, done, of: ids.length, stopping: stop.current }); }
    busy.current = false; if (taught) onTaught();
    if (!live.current) return;
    // Without network the list cannot be read again: the ones still to be asked for stay, and so does the button that goes on.
    const still = (ids: string[]) => ids.filter(id => !settled.has(id)), next = await untaught200(ownerId).catch(() => null);
    if (!live.current) return;
    setLeft(now => next ?? { own: still(now.own), brought: still(now.brought) }); setStep({ at: 'end', kind, of: ids.length, taught, missed, cut: away > 0, half: stop.current && done < ids.length });
  };
  if (step.at === 'idle' && !left.own.length && !left.brought.length) return null;
  const again = step.at === 'end', alone = step.at !== 'idle' && step.of === 1;
  return <div className="mt-3 space-y-2 rounded-2xl border border-stone-200 bg-white p-4" data-testid="teach-older200">
    {step.at === 'busy' ? <><p className="flex items-center gap-2 text-sm font-semibold text-stone-900" role="status"><Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />Preguntando a Winerim a qué {alone ? 'sabe' : 'saben'}: {step.done} de {step.of}</p>
      <Button type="button" variant="outline" className="h-auto min-h-11 whitespace-normal rounded-full border-stone-300 bg-white px-5" disabled={step.stopping}
        onClick={() => { stop.current = true; setStep({ ...step, stopping: true }); }}>{step.stopping ? 'Parando…' : 'Parar'}</Button></> : <>
      {again && <p className="text-sm font-semibold leading-6 text-stone-900" role="status">{step.taught ? `${wines(step.taught)} más ya cuenta${step.taught === 1 ? '' : 'n'} para tu perfil.` : step.cut ? step.missed ? 'No hemos podido preguntar por todos.' : 'No hemos podido preguntar a Winerim.' : step.half ? 'Lo hemos dejado a medias.' : alone ? `Ese vino no ha podido contar${step.missed ? ': no hemos encontrado datos de sabor seguros' : ''}.` : 'Ninguno de esos ha podido contar.'}
        {step.missed > 0 && !alone && ` De ${step.missed === 1 ? 'uno' : step.missed} no hemos encontrado datos de sabor seguros.`}{step.cut && (step.taught ? ' No hemos podido preguntar por todos; prueba dentro de un rato.' : ' Lo que ya contaba sigue contando; prueba dentro de un rato.')}</p>}
      {left.own.length > 0 && <><p className="text-sm leading-6 text-stone-700">{left.own.length === 1 ? 'Uno de tus vinos valorados aún no cuenta en estos gustos.' : `${left.own.length} de tus vinos valorados aún no cuentan en estos gustos.`} Podemos preguntar a Winerim a qué sabe{left.own.length === 1 ? '' : 'n'}.</p>
        <Button type="button" className="h-auto min-h-11 whitespace-normal rounded-full bg-red-900 px-5 text-white hover:bg-red-950" onClick={() => void run('own')}>{again && step.kind === 'own' ? 'Seguir' : left.own.length === 1 ? 'Que cuente también' : 'Que cuenten también'}</Button></>}
      {left.brought.length > 0 && <div className={left.own.length > 0 ? 'space-y-2 border-t border-stone-200 pt-3' : 'space-y-2'}><p className="text-sm leading-6 text-stone-700">{left.brought.length === 1 ? 'Un vino traído de otra aplicación aún no cuenta en estos gustos. Si quieres, puede contar.' : `${left.brought.length} vinos traídos de otra aplicación aún no cuentan en estos gustos. Si quieres, pueden contar.`}</p>
        <Button type="button" variant="outline" className="h-auto min-h-11 whitespace-normal rounded-full border-stone-300 bg-white px-5" onClick={() => void run('brought')}>{left.brought.length > EACH ? `Que cuenten: empezar por ${EACH}` : left.brought.length === 1 ? 'Que cuente' : 'Que cuenten'}</Button></div>}
    </>}
  </div>;
};
