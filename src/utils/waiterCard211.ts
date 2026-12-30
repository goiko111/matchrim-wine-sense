import { rowRead202 } from './menuLive202';
import { plainPrice191 } from './menuWords191';
import { literalMenuServingFormat95, type MenuScanWine } from './wineMenuScan';

// 211: the phone turned round to ask for the wine. It says what the LIST says, for whoever has that list in front: never the name the shop gives it, nor a price typed or
// guessed here, nor anything of the person (figures, tastes, who is at the table).
export type WaiterCard211 = { name: string; /** Winery and year, when the name does not say them. */ more: string; size: string; price: string; /** The line of the list, when the name shown is not the one it prints. */ line: string };
const tidy = (value: unknown) => typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : '';
const fold = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const has = (text: string, part: string) => Boolean(fold(part)) && ` ${fold(text)} `.includes(` ${fold(part)} `);
const guessed = (wine: MenuScanWine, names: RegExp) => (wine.campos_inferidos ?? []).some(field => names.test(field));
/** The line as it was read, without the prices at its end: only the ones read from it, so that «904» or a year stays. */
const lineOf = (wine: MenuScanWine) => {
  const amounts = [wine.precio, ...Object.values(wine.precios ?? {})].filter((value): value is number => typeof value === 'number'), words = tidy(tidy(wine.texto_fuente).replace(/[.·…_]{2,}/g, ' ').replace(/(\d)\s*([/|])\s*(?=\d)/g, '$1 $2 ')).split(' ');
  const price = (word: string) => /^(?:[€$£/|·.,…_-]+|copa|botella|eur|euros?|mxn|usd|gbp|chf)$/i.test(word) || /^[€$£]?\d{1,5}(?:[.,]\d{1,2})?[€$£]?$/.test(word) && amounts.includes(Number(word.replace(/[€$£]/g, '').replace(',', '.')));
  while (words.length && price(words[words.length - 1])) words.pop();
  return words.join(' ');
};

/** `price`: as the list on screen writes it («Copa 5,00 € · Botella 38,00 €»). */
export const waiterCard211 = (wine: MenuScanWine, price: string): WaiterCard211 | null => {
  // Saying which wine of Winerim it is puts the shop's name, winery and year on the row. The row as it was read travels with it; a list opened again no longer has it.
  const swapped = Boolean(wine.originalSheet && fold(wine.nombre) === fold(wine.originalSheet.name)), read = swapped ? rowRead202(wine) : undefined, said = read ?? wine;
  const name = tidy(said.nombre); if (!name) return null;
  const source = lineOf(wine), line = swapped && !read && source && source.length <= 240 && !has(source, name) ? source : '', unsure = Boolean(line);
  const winery = unsure || guessed(said, /^(?:producer|productor|winery|bodega)$/i) ? '' : tidy(said.productor), year = unsure || !said.anada || guessed(said, /^(?:vintage|anada|añada|year)$/i) ? '' : String(said.anada);
  const literal = literalMenuServingFormat95(wine), format = tidy(wine.formato), size = literal ?? (format && !guessed(wine, /^(?:format|formato|size|tamaño)$/i) && has(tidy(wine.texto_fuente), format) && !/^(?:copa|botella|ambos)$/i.test(format) ? format : '');
  const own = wine.precio_origen === 'manual' || Boolean(wine.precio_manual_asignacion) || wine.precio_manual_pendiente === true || guessed(wine, /^(?:precio|precios|moneda|price|prices|currency)$/i);
  return { name, more: [winery && !has(name, winery) ? winery : '', year && !has(name, year) ? year : ''].filter(Boolean).join(' · '), size: size && !has(name, size) ? size : '', price: own || !/\d/.test(price) ? '' : plainPrice191(price), line };
};
