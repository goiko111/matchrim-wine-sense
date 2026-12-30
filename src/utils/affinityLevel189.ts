// 189: the one-line reasons of the restaurant list and of Inicio («Es suave en boca, sin aspereza, como prefieres»),
// by level. They were written in 137 for somebody who does not know what a tannin is, so «Empiezo» and «Me defiendo»
// read them as they are. «Sé bastante» gets the same fact with the tasting word and without the explanation.
// It is a sentence-for-sentence table: every sentence of consumerAffinity95 has its own here (check-matchrim-level189),
// so a level can change the words but cannot drop a reason nor add one.
import { AFFINITY_PHRASES95 } from './consumerAffinity95';
import type { WineLevel188 } from './wineLevel188';

type Key = keyof typeof AFFINITY_PHRASES95.higher;
const aligned: Record<Key, Record<'low' | 'mid' | 'high', string>> = {
  potente: { low: 'Cuerpo ligero, como te gusta.', mid: 'Cuerpo medio, como sueles preferir.', high: 'Cuerpo alto, como te gusta.' },
  acidez: { low: 'Acidez baja, como prefieres.', mid: 'Acidez media, como te gusta.', high: 'Acidez alta, como te gusta.' },
  dulce: { low: 'Seco, como sueles preferir.', mid: 'Algo de azúcar residual, como te gusta.', high: 'Dulce, como te gusta.' },
  tanico: { low: 'Tanino bajo, como prefieres.', mid: 'Tanino medio, como te gusta.', high: 'Tanino marcado, como te gusta.' },
  afrutado: { low: 'Poca fruta, como prefieres.', mid: 'Fruta media, como te gusta.', high: 'Mucha fruta, como te gusta.' },
};
const higher: Record<Key, string> = {
  potente: 'Más cuerpo del que sueles preferir.', acidez: 'Más acidez de la que sueles buscar.', dulce: 'Más azúcar del que sueles elegir.',
  tanico: 'Más tanino del que prefieres.', afrutado: 'Más fruta de la que sueles buscar.',
};
const lower: Record<Key, string> = {
  potente: 'Menos cuerpo del que sueles preferir.', acidez: 'Menos acidez de la que sueles buscar.', dulce: 'Más seco de lo que sueles elegir.',
  tanico: 'Menos tanino del que sueles preferir.', afrutado: 'Menos fruta de la que sueles buscar.',
};
const EXPERT = new Map<string, string>();
for (const key of Object.keys(higher) as Key[]) {
  for (const step of ['low', 'mid', 'high'] as const) EXPERT.set(AFFINITY_PHRASES95.aligned[key][step], aligned[key][step]);
  EXPERT.set(AFFINITY_PHRASES95.higher[key], higher[key]); EXPERT.set(AFFINITY_PHRASES95.lower[key], lower[key]);
}
export const EXPERT_PHRASES189: ReadonlyMap<string, string> = EXPERT;

/** One reason sentence as the person's level reads it. A sentence the table does not know is left as it is. */
export const levelPhrase189 = (text: string, level: WineLevel188 | null | undefined): string => level === 'expert' ? EXPERT.get(text) ?? text : text;
export const levelPhrases189 = (texts: readonly string[], level: WineLevel188 | null | undefined): string[] => texts.map(text => levelPhrase189(text, level));

/** 189, «Empiezo» in a restaurant: how to ask for the wine, with the words of the list in front of the waiter. 211: this screen has the person's figures and tastes;
 *  what is shown is the card with the wine alone. `card`: its button is under these words. */
export const askWaiter189 = (listed: string | null | undefined, card = true): string => {
  const name = (listed ?? '').replace(/\s+/g, ' ').trim();
  return name ? `Para pedirlo: «${name}, por favor».${card ? ' Si no lo encuentran, toca «Enseñar al camarero».' : ''}` : '';
};
