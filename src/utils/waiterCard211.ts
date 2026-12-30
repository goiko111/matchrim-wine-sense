import { CHOSEN211 } from './confirmedCatalogIdentity95';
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
const WINERY = /^(?:producer|productor|winery|bodega)$/i, YEAR = /^(?:vintage|anada|añada|year)$/i, SIZE = /^(?:format|formato|size|tamaño)$/i, PRICE = /^(?:precios?|prices?|moneda|currency)(?!.*llevar)/i;
// No reader gives the size apart: it is in the line («… Magnum 90 €») or over it («Medias botellas (37,5 cl)»). A glass of 12 cl is not a size, nor 75 cl.
const SIZES = /(?:(?:\bdobles?|\bdouble)[\s-]+m[aá]gnums?|\bm[aá]gnums?|\bj[eé]roboam|\bmedias?\s+botellas?|(?:\b1\/2|½)\s*bot(?:ellas?|\.)?|\b\d{1,4}(?:[.,]\d{1,2})?\s*(?:cl|ml|l|litros?))(?![a-záéíóúñ'’´])/gi;
const sizeIn = (value: string): string => { const named = new Map<string, number>(), litres = new Map<number, string>();
  for (const raw of value.match(SIZES) ?? []) { const text = tidy(raw), volume = /^(\d+(?:[.,]\d+)?)\s*(cl|ml|l)/i.exec(text);
    if (!volume) { const word = /^(?:medias?|1\/2|½)/i.test(text) ? 'Media botella' : /^do/i.test(text) ? 'Doble magnum' : /^m/i.test(text) ? 'Magnum' : 'Jeroboam'; named.set(word, { 'Media botella': 37.5, Magnum: 150 }[word] ?? 300); continue; }
    const unit = volume[2].toLowerCase(), cl = Number(volume[1].replace(',', '.')) * (unit === 'ml' ? 0.1 : unit === 'l' ? 100 : 1); if (cl >= 35 && cl <= 1800 && Math.abs(cl - 75) >= 1) litres.set(cl, text); }
  if (named.size > 1 || litres.size > 1) return ''; const [word, cl] = [...named][0] ?? ['', 0], [given, text] = [...litres][0] ?? [0, ''];
  return word && (!text || Math.abs(cl - given) < 8) ? word : text; }; // «Magnum 1,5 l» is one size; of «medias botellas de 50 cl», the figure
const figures = (value: string): string[] => value.replace(/\b(?:19|20)\d{2}\b/g, ' ').replace(/(\d)\.(?=\d{3}(?:\D|$))/g, '$1').match(/\d+(?:[.,]\d+)?/g) ?? [];
/** Of a line with two prices («38 € · Magnum 90 €») nobody knows which one is of that size: nothing is said. The numbers of its name («904») are not prices. */
const sizeOf = (wine: MenuScanWine, source: string): string => {
  const mine = sizeIn(source); if (mine) { const own = figures(`${tidy(wine.nombre)} ${tidy(wine.productor)}`); return figures(source.replace(SIZES, ' ').replace(/^\s*\d{1,3}\s*[.)-]\s+/, '')).filter(figure => { const place = own.indexOf(figure); if (place < 0) return true; own.splice(place, 1); return false; }).length > 1 ? '' : mine; }
  const glass = wine.servicio === 'copa' || (typeof wine.precios?.copa === 'number' && typeof wine.precios?.botella !== 'number');
  return glass || guessed(wine, /^(?:seccion|sección|section)$/i) ? '' : sizeIn(tidy(wine.seccion)); };
/** The row with the name, winery and year of the list, when it has taken those of the shop: what is asked for aloud, and what is corrected. */
export const listed211 = <T extends MenuScanWine>(wine: T): T => wine.lista211 && tidy(wine.lista211.nombre) ? { ...wine, nombre: wine.lista211.nombre, productor: wine.lista211.productor, anada: wine.lista211.anada } : wine;

/** `price`: with its format, as the list on screen writes it without filters («Copa 5,00 € · Botella 38,00 €»). */
export const waiterCard211 = (wine: MenuScanWine, price: string): WaiterCard211 | null => {
  const kept = wine.lista211 && tidy(wine.lista211.nombre) ? wine.lista211 : null, chosen = !kept && (wine.dudas ?? []).some(doubt => CHOSEN211.test(doubt));
  const said = kept ? { ...wine, nombre: kept.nombre, productor: kept.productor, anada: kept.anada, campos_inferidos: Array.isArray(kept.campos_inferidos) ? kept.campos_inferidos : [] } : wine, source = tidy(wine.texto_fuente);
  const written = (part: string) => !chosen || has(source, part), maker = tidy(said.productor), winery = maker && !guessed(said, WINERY) && written(maker) ? maker : '', year = said.anada && !guessed(said, YEAR) && written(String(said.anada)) ? String(said.anada) : '';
  // «Cabernet Sauvignon» alone is not a wine: the list on screen says the rest of its line too.
  const name = tidy(chosen ? said.nombre : menuName197({ nombre: tidy(said.nombre), productor: winery || null, texto_fuente: wine.texto_fuente })); if (!name) return null;
  const printed = chosen ? lineOf(wine) : '', line = printed && printed.length <= 240 && fold(printed) !== fold(name) ? printed : '';
  const literal = literalMenuServingFormat95(said), format = tidy(wine.formato), size = literal ?? (format && !guessed(wine, SIZE) && (!source || has(source, format)) && !/^(?:copa|botella|ambos)$/i.test(format) ? format : sizeOf(said, source));
  const amount = plainPrice191(price), cost = size && /^Botella [^·]+$/.test(amount) ? amount.slice(8) : amount; // «Magnum», «90,00 €»
  const own = wine.precio_origen === 'manual' || Boolean(wine.precio_manual_asignacion) || wine.precio_manual_pendiente === true || guessed(wine, PRICE);
  return { name, more: [winery && !has(name, winery) ? winery : '', year && !has(name, year) ? year : ''].filter(Boolean).join(' · '), size: size && !has(name, size) && !sizeIn(name) ? size : '', price: own || !/\d/.test(price) ? '' : cost, line };
};
