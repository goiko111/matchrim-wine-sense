// 191 (real list read on the owner's iPhone, 22-dec-2026): a list without a currency repeated «sin moneda en la carta»
// twice per wine and pushed the bottle price off the row; the wine chosen for him did not say it was a sparkling one;
// and «el que más encaja contigo de esta carta» was said having found six of its twenty-four wines. Words only.
const NO_CURRENCY191 = / · sin moneda en la carta/g;
/** «Copa 900,00 · sin moneda en la carta · Botella 4400,00 · sin moneda en la carta» → «Copa 900 · Botella 4400». */
export const plainPrice191 = (price: string): string => price.replace(/(\d),00(?= · sin moneda en la carta)/g, '$1').replace(NO_CURRENCY191, '');
/** True when no price of the list carries a currency: it is then said once, above the wines. */
export const withoutCurrency191 = (prices: readonly string[]): boolean => { const priced = prices.filter(price => /\d/.test(price));
  return priced.length > 0 && priced.every(price => price.includes('sin moneda en la carta')); };

const TYPES191: ReadonlyArray<[RegExp, string]> = [[/espumos|sparkl|cava|champ|prosecco/i, 'Espumoso'], [/tint|red|rouge/i, 'Tinto'], [/blanc|white/i, 'Blanco'],
  [/rosad|ros[eé]/i, 'Rosado'], [/dulce|postre|sweet|dessert/i, 'Dulce'], [/generos|fortif|jerez|sherry/i, 'Generoso']];
/** «Espumoso · Champagne»: what kind of wine it is, before why it fits. Empty when neither is known. */
export const kindOfWine191 = (type?: string | null, region?: string | null): string => {
  const kind = TYPES191.find(([pattern]) => pattern.test(type ?? ''))?.[1] ?? '', zone = (region ?? '').trim();
  return [kind, zone.length <= 48 && zone.toLowerCase() !== kind.toLowerCase() ? zone : ''].filter(Boolean).join(' · '); };

/** What the choice is made among. Null while wines are still being looked up, or when most of the list is known.
 *  206: `both`, how it is said when it is chosen for more than one («El que mejor os va a Ana y a ti»). */
export const choiceAmong191 = (known: number, total: number, pending: number, both?: string | null): { title: string; rest: string } | null => {
  const missing = total - known; if (pending > 0 || known < 1 || missing < 3 || known > total * 0.6) return null;
  return { title: known === 1 ? `El único de esta carta que podemos comparar con ${both ? 'vuestros' : 'tus'} gustos` : `${both ?? 'El que más encaja contigo'} de los ${known} que conocemos`,
    rest: `De los otros ${missing} de la carta no tenemos datos: puede haber alguno que ${both ? 'os vaya mejor' : 'te guste más'}.` }; };
