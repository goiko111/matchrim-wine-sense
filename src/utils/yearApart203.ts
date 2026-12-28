/** 203: «imperial2018», written with one hand, is «imperial 2018»: glued to the name, the year found nothing. */
export const yearApart203 = (text: string): string => text.replace(/(\p{L}{3,})((?:19[5-9]|20[0-4])\d)(?!\d)/gu, '$1 $2');
/** 203: the harvest written in a search, if there is one. */
export const askedYear203 = (text: string): string | null => /\b(?:19[5-9]|20[0-4])\d\b/.exec(yearApart203(text))?.[0] ?? null;
/** 203: «imperial 2011» showed the 2018 without a word, and it was saved as the 2018. What is said over the wines when none is of the year asked for; null if one is. */
export const otherYears203 = (text: string, wines: ReadonlyArray<{ name?: string; subname?: string | null; winery?: string | null; vintage?: string | number | null }>): string | null => { const asked = askedYear203(text);
  if (!asked || !wines.length || wines.some(wine => `${wine.name ?? ''} ${wine.subname ?? ''} ${wine.winery ?? ''} ${wine.vintage ?? ''}`.includes(asked))) return null;
  // Only of the ones in sight: the store has many more than the twenty it sends.
  const told = wines.filter(wine => wine.vintage).length; // the store often does not know the year: then it is not said that it is another one
  if (wines.length === 1) return told ? `Este no es de ${asked}: es de otra añada.` : `Este no dice su añada; no sabemos si es de ${asked}.`;
  return told === wines.length ? `Ninguno de estos es de ${asked}: son de otras añadas.` : told ? `Ninguno pone ${asked}: son de otras añadas o no dicen cuál.` : `Estos no dicen su añada; no sabemos si alguno es de ${asked}.`; };
