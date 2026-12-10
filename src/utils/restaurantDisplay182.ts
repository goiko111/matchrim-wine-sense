// 182: how a pairing reads on the card. The server makes the model write both names literally, and the model did it
// as a title in front of every sentence («Paella de Marisco. Con Martín Códax: el albariño…») right under a card
// that already shows both. Display only: the stored pair keeps the model's text.
import { readingJargon182, restaurantNoRows183 } from '../../supabase/functions/_shared/matchrim-restaurant91';

const escape = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const bare = (name: string) => name.trim().replace(/[.\s]+$/, '');

/** A name read from the carta, without the full stop some cartas end each line with. */
export const tidyRestaurantName182 = (name: string) => bare(name) || name;

export const pairReason182 = (text: string, foodName: string, wineName: string): string => {
  const food = bare(foodName), wine = bare(wineName);
  if (!food || !wine) return text;
  const title = new RegExp(`^\\s*(?:${escape(food)}\\s*[.,:;–—-]?\\s*(?:con|y)\\s+(?:el\\s+|la\\s+)?${escape(wine)}`
    + `|${escape(wine)}\\s*[.,:;–—-]?\\s*(?:con|y)\\s+(?:el\\s+|la\\s+|los\\s+|las\\s+)?${escape(food)})\\s*[.:;,–—-]\\s*`, 'i');
  const rest = text.replace(title, '');
  // Only when a real sentence is left; otherwise the names were the sentence.
  if (rest === text || rest.trim().length < 20) return text;
  return rest.charAt(0).toLocaleUpperCase('es') + rest.slice(1);
};

/** Notes kept with a page read before 182: the model's remarks about its own reading are not shown; ours and the carta's are.
 *  183: the old «no hemos encontrado líneas» of a page without wine (or dishes) reads as what it is when the kind is known. */
export const pageNotes182 = (warnings: readonly string[], kind?: 'food' | 'wine') => warnings.filter(note =>
  /^Esta página tiene más de \d+ líneas|^No hemos encontrado líneas|^En esta página no hemos visto|precios no cuadraban/.test(note) || !readingJargon182.test(note))
  .map(note => kind && /^No hemos encontrado líneas/.test(note) ? restaurantNoRows183(kind) : note);
