// 190 (the 188 on the owner's iPhone, 18-dic): with «Sé bastante» the sentences of «Por qué encaja contigo» said
// «acidez» and «tanino», but the scales of «Cómo es», the line of a wine that fits in everything and the detail of
// the affinity went on saying «Fresco y ácido», «frescura» and «Frescura». One table for those words, by level.
// Rule of 188: the level changes the words, never the data.
import type { WineLevel188 } from '@/utils/wineLevel188';

type Key = 'potente' | 'dulce' | 'acidez' | 'tanico' | 'afrutado';
const ENDS: Record<Key, [string, string]> = { potente: ['Ligero', 'Con cuerpo'], dulce: ['Seco', 'Dulce'], acidez: ['Suave', 'Fresco y ácido'], tanico: ['Sedoso', 'Tánico'], afrutado: ['Sobrio', 'Afrutado'] };
const ENDS_STARTING: Partial<Record<Key, [string, string]>> = { acidez: ['Suave', 'Fresco'], tanico: ['Sedoso', 'Áspero'] };
const ENDS_EXPERT: Partial<Record<Key, [string, string]>> = { acidez: ['Acidez baja', 'Acidez alta'], tanico: ['Tanino bajo', 'Tanino alto'] } // short: the track starts 88 px from each side;
/** The two ends of a flavour scale («Cómo es» in the sheet, «Tus gustos, rasgo a rasgo» in Perfil). */
export const scaleEnds190 = (key: string, level: WineLevel188 | null): [string, string] | null => {
  if (!(key in ENDS)) return null; const k = key as Key;
  return (level === 'starting' ? ENDS_STARTING[k] : level === 'expert' ? ENDS_EXPERT[k] : undefined) ?? ENDS[k];
};

const NOUNS: Record<Key, string> = { potente: 'cuerpo', acidez: 'frescura', dulce: 'dulzor', tanico: 'taninos', afrutado: 'fruta' };
/** The trait as a word inside a sentence («Es como te gusta en todo: cuerpo, acidez…»). */
export const traitNoun190 = (key: string, level: WineLevel188 | null): string => !(key in NOUNS) ? ''
  : level === 'expert' && key === 'acidez' ? 'acidez' : level === 'starting' && key === 'tanico' ? 'aspereza en boca' : NOUNS[key as Key];
/** The trait as a title (detail of the affinity). */
export const traitTitle190 = (key: string, level: WineLevel188 | null): string => { const noun = traitNoun190(key, level);
  return key === 'afrutado' ? 'Fruta' : noun ? noun.charAt(0).toUpperCase() + noun.slice(1) : ''; };
