import { menuName197 } from './menuName197';
import { plainPrice191 } from './menuWords191';
import { literalMenuServingFormat95, type MenuScanWine } from './wineMenuScan';

// 211: the phone turned round to ask for the wine. It says what the LIST says, for whoever has that list in front: never the name the shop gives it, nor a price typed or
// guessed here, nor anything of the person (figures, tastes, who is at the table).
export type WaiterCard211 = { name: string; /** Winery and year, when the name does not say them. */ more: string; size: string; price: string; /** The line of the list, when the name shown is not the one it prints. */ line: string };
const tidy = (value: unknown) => typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : '';
const fold = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const has = (text: string, part: string) => Boolean(fold(part)) && ` ${fold(text)} `.includes(` ${fold(part)} `);
const guessed = (wine: Pick<MenuScanWine, 'campos_inferidos'>, names: RegExp) => (wine.campos_inferidos ?? []).some(field => names.test(field));
/** The line as it was read, without the prices at its end: only the ones read from it, so that «904» or a year stays. */
const lineOf = (wine: MenuScanWine) => {
  const amounts = [wine.precio, ...Object.values(wine.precios ?? {})].filter((value): value is number => typeof value === 'number'), words = tidy(tidy(wine.texto_fuente).replace(/[.·…_]{2,}/g, ' ').replace(/(\d)\s*([/|])\s*(?=\d)/g, '$1 $2 ')).split(' ');
  const price = (word: string) => /^(?:[€$£/|·.,…_-]+|copa|botella|eur|euros?|mxn|usd|gbp|chf)$/i.test(word) || /^[€$£]?\d{1,5}(?:[.,]\d{1,2})?[€$£]?$/.test(word) && amounts.includes(Number(word.replace(/[€$£]/g, '').replace(',', '.')));
  while (words.length && price(words[words.length - 1])) words.pop();
  return words.join(' ');
};

// Lists saved before the 211 say that the shop's wine was chosen, and no longer what the row was: only what its line has is said, and the line goes below.
const CHOSEN = /^Referencia de catálogo elegida por ti/;
const WINERY = /^(?:producer|productor|winery|bodega)$/i, YEAR = /^(?:vintage|anada|añada|year)$/i, SIZE = /^(?:format|formato|size|tamaño)$/i, PRICE = /^(?:precio|precios|moneda|price|prices|currency)$/i;

/** `price`: with its format, as the list on screen writes it without filters («Copa 5,00 € · Botella 38,00 €»). */
export const waiterCard211 = (wine: MenuScanWine, price: string): WaiterCard211 | null => {
  const kept = wine.lista211 && tidy(wine.lista211.nombre) ? wine.lista211 : null, chosen = !kept && (wine.dudas ?? []).some(doubt => CHOSEN.test(doubt));
  const said = kept ? { ...wine, nombre: kept.nombre, productor: kept.productor, anada: kept.anada, campos_inferidos: Array.isArray(kept.campos_inferidos) ? kept.campos_inferidos : [] } : wine, source = tidy(wine.texto_fuente);
  const written = (part: string) => !chosen || has(source, part), maker = tidy(said.productor), winery = maker && !guessed(said, WINERY) && written(maker) ? maker : '', year = said.anada && !guessed(said, YEAR) && written(String(said.anada)) ? String(said.anada) : '';
  // «Cabernet Sauvignon» alone is not a wine: the list on screen says the rest of its line too.
  const name = tidy(chosen ? said.nombre : menuName197({ nombre: tidy(said.nombre), productor: winery || null, texto_fuente: wine.texto_fuente })); if (!name) return null;
  const printed = chosen ? lineOf(wine) : '', line = printed && printed.length <= 240 && fold(printed) !== fold(name) ? printed : '';
  const literal = literalMenuServingFormat95(wine), format = tidy(wine.formato), size = literal ?? (format && !guessed(wine, SIZE) && (!source || has(source, format)) && !/^(?:copa|botella|ambos)$/i.test(format) ? format : '');
  const own = wine.precio_origen === 'manual' || Boolean(wine.precio_manual_asignacion) || wine.precio_manual_pendiente === true || guessed(wine, PRICE);
  return { name, more: [winery && !has(name, winery) ? winery : '', year && !has(name, year) ? year : ''].filter(Boolean).join(' · '), size: size && !has(name, size) ? size : '', price: own || !/\d/.test(price) ? '' : plainPrice191(price), line };
};
