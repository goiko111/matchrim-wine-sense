// 191 (goal of 22-dec-2026): two wines side by side with the same five traits of every sheet, and what sets them apart in
// one or two sentences. Only Winerim's data of both; with a difference under half a point nothing is claimed.
export type Traits191 = { power: number; acidity: number; sweetness: number; tannin: number; fruity: number };
export const TRAITS191: ReadonlyArray<[keyof Traits191, string, string, string]> = [['power', 'Cuerpo', 'tiene más cuerpo', 'es más ligero'], ['acidity', 'Frescura', 'es más fresco', 'es menos ácido'],
  ['tannin', 'Tanino', 'tiene más tanino', 'es más suave en boca'], ['fruity', 'Fruta', 'es más afrutado', 'es menos afrutado'], ['sweetness', 'Dulzor', 'es más dulce', 'es más seco']];
/** Tannin 0 is «not applicable» (whites, sparkling): the trait is not compared unless both have it. */
export const comparedTraits191 = (a: Traits191, b: Traits191) => TRAITS191.filter(([key]) => key !== 'tannin' || (a.tannin > 0 && b.tannin > 0));
export const difference191 = (nameA: string, nameB: string, a: Traits191, b: Traits191): string => {
  const gaps = comparedTraits191(a, b).map(([key, , more, less]) => ({ key, more, less, gap: b[key] - a[key] })).filter(item => Math.abs(item.gap) >= 0.5).sort((x, y) => Math.abs(y.gap) - Math.abs(x.gap)).slice(0, 2);
  if (!gaps.length) return `${nameA} y ${nameB} se parecen mucho en estos rasgos.`;
  const said = gaps.map(item => item.gap > 0 ? item.more : item.less).join(' y ');
  return `Frente a ${nameA}, ${nameB} ${said}.`; };
/** Which of the two fits the person better; under five points it is a tie. */
export const better191 = (nameA: string, nameB: string, a: number | null, b: number | null): string | null => a === null || b === null ? null
  : Math.abs(a - b) < 5 ? 'Los dos te van igual de bien o de mal: elige por la ocasión.'.replace('igual de bien o de mal', Math.max(a, b) >= 65 ? 'bien' : 'más o menos igual') : `${a > b ? nameA : nameB} va más con tus gustos.`;
