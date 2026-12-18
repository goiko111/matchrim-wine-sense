// 188: the same app for whoever is starting with wine and for whoever knows a lot. One question, answered when the
// person wants, changes how much is explained and with which words. It never changes the data shown nor the taste
// profile. The answer stays on this phone, per account.
import { useEffect, useState } from 'react';

export type WineLevel188 = 'starting' | 'some' | 'expert';
export const WINE_LEVELS188: ReadonlyArray<{ id: WineLevel188; label: string; detail: string }> = [
  { id: 'starting', label: 'Empiezo', detail: 'Te lo contamos con palabras de cada día y te explicamos las de vino.' },
  { id: 'some', label: 'Me defiendo', detail: 'Como hasta ahora: claro, con alguna palabra de cata explicada.' },
  { id: 'expert', label: 'Sé bastante', detail: 'Con las palabras de cata (taninos, acidez, crianza) y más detalle.' },
];
const EVENT = 'matchrim-level188';
const key = (ownerId: string | null | undefined) => `matchrim:level188:${ownerId || 'guest'}`;
const valid = (value: unknown): value is WineLevel188 => value === 'starting' || value === 'some' || value === 'expert';

/** `null` while the person has not answered: the app speaks as it did before the question existed («some»). */
// 189: the question is also on the first screen of the tour, which can be answered before signing in. That answer
// (kept under «guest») stands for the account until the account gives its own.
export const readLevel188 = (ownerId: string | null | undefined): WineLevel188 | null => {
  try { const value = localStorage.getItem(key(ownerId)); if (valid(value)) return value;
    const guest = ownerId ? localStorage.getItem(key(null)) : null; return valid(guest) ? guest : null; } catch { return null; }
};
export const saveLevel188 = (ownerId: string | null | undefined, level: WineLevel188) => {
  try { localStorage.setItem(key(ownerId), level); window.dispatchEvent(new CustomEvent(EVENT)); } catch { /* the choice lasts while the screen does */ }
};
// 190 (the 188 on the owner's iPhone): once a level was chosen there was no way back to «sin elegir». Touching the
// chosen one again takes it away, for the account and for the answer given in the tour before signing in.
export const clearLevel190 = (ownerId: string | null | undefined) => {
  try { localStorage.removeItem(key(ownerId)); localStorage.removeItem(key(null)); window.dispatchEvent(new CustomEvent(EVENT)); } catch { /* nothing kept, nothing to clear */ }
};
export const useWineLevel188 = (ownerId: string | null | undefined): WineLevel188 | null => {
  const [level, setLevel] = useState(() => readLevel188(ownerId));
  useEffect(() => { const sync = () => setLevel(readLevel188(ownerId)); sync(); window.addEventListener(EVENT, sync); return () => window.removeEventListener(EVENT, sync); }, [ownerId]);
  return level;
};

/** One more style rule for aiRIM, sent by the app with the question. Nothing for «some» or for no answer. */
export const airimLevelLine188 = (level: WineLevel188 | null): string => level === 'starting'
  ? 'La persona ha dicho que está empezando con el vino. No uses palabras de cata ni nombres de uvas sin decir en pocas palabras qué son. Cuando nombres una uva o una zona, di que lo es («mencía, una uva tinta»; «Bierzo, una zona de León»). Cuatro frases cortas como mucho. Dile exactamente qué pedir o qué buscar en la etiqueta, y una sola cosa en la que fijarse al probarlo.'
  : level === 'expert'
  ? 'La persona ha dicho que sabe bastante de vino. Puedes usar las palabras de cata, las variedades y las zonas sin explicarlas, y dar detalle de elaboración, crianza y añadas cuando lo tengas. No simplifiques. Sigue sin inventar datos que no tienes.'
  : '';
