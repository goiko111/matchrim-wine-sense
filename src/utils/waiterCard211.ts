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
const SIZES = /(?:\b(?:dobles?|double|doppi[oa]|duplo|dbl\.?)[\s-]*m[aá]gnums?|\bm[aá]gnums?|\bj[eé]roboam|\bmedias?\s+botellas?|\b(?:half|demi)[\s-]+(?:bottles?|bouteilles?)|\bmezz[ae]\s+bottigli[ae]|(?:\b1\/2|½)\s*bot(?:ellas?|\.)?|\b\d{1,4}(?:[.,]\d{1,3})?\s*(?:cl|ml|l|litros?))(?![a-záéíóúñ'’´])/gi;
const HALF = /\bmedias?\s+botellas?|\b(?:half|demi)[\s-]+(?:bottles?|bouteilles?)|\bmezz[ae]\s+bottigli[ae]|(?:\b1\/2|½)\s*bot(?:ellas?|\.)?/gi, PARTS = /\d\s*\/\s*\d+\s*(?:cl|ml|l|litros?)(?![a-z])/gi; // «1/2 l» is not 2 l, nor «75 / 150 cl» one size
const thousands = (value: string) => value.replace(/\b([1-9]\d{0,2})\.(?=\d{3}(?!\d))/g, '$1'); // «1.500 ml», «1.250 €»
const sizeIn = (value: string): string => { const named = new Map<string, number>(), litres = new Map<number, string>();
  for (const raw of thousands(value).replace(PARTS, ' ').match(SIZES) ?? []) { const text = tidy(raw), volume = /^(\d+(?:[.,]\d+)?)\s*(cl|ml|l)/i.exec(text);
    if (!volume) { const word = /^(?:medias?|half|demi|mezz|1\/2|½)/i.test(text) ? 'Media botella' : /^d/i.test(text) ? 'Doble magnum' : /^m/i.test(text) ? 'Magnum' : 'Jeroboam'; named.set(word, { 'Media botella': 37.5, Magnum: 150 }[word] ?? 300); continue; }
    const unit = volume[2].toLowerCase(), cl = Number(volume[1].replace(',', '.')) * (unit === 'ml' ? 0.1 : unit === 'l' ? 100 : 1); if (Math.abs(cl - 75) < 1) return ''; if (cl >= 35 && cl <= 1800) litres.set(cl, text); } // the usual bottle beside another size: nobody knows which
  if (named.size > 1 || litres.size > 1) return ''; const [word, cl] = [...named][0] ?? ['', 0], [given, text] = [...litres][0] ?? [0, ''];
  return word && (!text || Math.abs(cl - given) < 8) ? word : text; }; // «Magnum 1,5 l» is one size; of «medias botellas de 50 cl», the figure
/** The prices of a line: not its years (unless they carry a currency), nor the numbers of the wine's own name («904»). */
const pricesIn = (value: string, own: string): string[] => { const figures = (text: string): string[] => thousands(text).replace(/([€$£]\s*)?\b(?:19|20)\d{2}\b(?!\s*(?:€|\$|£|eur)(?!\s*\d))/gi, (all: string, coin?: string) => coin ? all : ' ').match(/\d+(?:[.,]\d+)?/g) ?? [];
  const mine = figures(own); return figures(value.replace(SIZES, ' ')).filter(figure => { const place = mine.indexOf(figure); if (place < 0) return true; mine.splice(place, 1); return false; }); };
const USUAL = /\b(?:bot\.|botellas?|bouteilles?|bottles?|bottigli[ae]|garrafas?)(?![a-z])(?!\s+(?:de\s+)?(?:doble|m[aá]gnum|j[eé]rob|\d))/i, JOIN = /[/|+&]|,(?!\s*\d)|\s(?:y|e|o|i|et|ou|and|or)\s/i;
/** Said of a size that there is besides, or not today. */
const ALSO = /agotad|dispon|tamb(?:i[eé]n|[eé])|\btb\b|\bhay\b|tenemos|pregunt|opci[oó]n|consult|encargo|pedido|demanda|s\/p|\balso\b|available|sold out|\brequest\b|\baussi\b|\bdemande\b|\banche\b|richiesta|\bexiste\b/i;
/** Nothing is said when the price may be of the usual bottle: two prices («38 € · Magnum 90 €»), the size after the price («38 € (también en magnum)») or a heading with both («Botella / Magnum»). */
const sizeOf = (wine: MenuScanWine, source: string): string => {
  if (thousands(source).match(SIZES)) { const mine = sizeIn(source), line = thousands(source.replace(/^\s*\d{1,3}\s*[.)-]\s+/, '')), own = `${tidy(wine.nombre)} ${tidy(wine.productor)}`, before = line.slice(0, Math.max(0, line.search(SIZES)));
    return !mine || pricesIn(line, own).length > 1 || pricesIn(before, own).length || /(?:\s(?:y|e|o|u|et|ou|or|and)|[/+&])\s*$/i.test(before) || USUAL.test(line.replace(HALF, ' ')) || ALSO.test(line) ? '' : mine; }
  const over = tidy(wine.seccion), both = [over.replace(/\([^)]*\)/g, ' '), ...(over.match(/\([^)]*\)/g) ?? [])].some(part => { const rest = part.replace(HALF, ' ').replace(PARTS, ' '), usual = USUAL.test(rest); // «Champagnes y magnums», not «Dulces y generosos (50 cl)»
    return (JOIN.test(rest) || ALSO.test(rest) || /\bcopas?\b/i.test(rest)) && (usual || part.search(SIZES) >= 0) || usual && /·|\s[-–—]\s/.test(rest); });
  const glass = wine.servicio === 'copa' || (typeof wine.precios?.copa === 'number' && typeof wine.precios?.botella !== 'number');
  return both || glass || guessed(wine, /^(?:seccion|sección|section)$/i) ? '' : sizeIn(over); };
const FORMATS = /[\s·|,(–-]*\b(?:copa|botella|glass|bottle)\b\s*[€$£]?\s*\d.*$/i; // «Verdejo copa 3 € botella 15 €»: the prices go below, once; with a winery after them it is left whole
/** The row with the name, winery, year, area and type of the list, when it has taken those of the shop: what is asked for aloud, and what is corrected. */
export const listed211 = <T extends MenuScanWine>(wine: T): T => wine.lista211 && tidy(wine.lista211.nombre) ? { ...wine, nombre: wine.lista211.nombre, productor: wine.lista211.productor, anada: wine.lista211.anada, ...(wine.lista211.leido ? { region: wine.lista211.leido.region, tipo: wine.lista211.leido.tipo } : {}) } : wine;

/** `price`: with its format, as the list on screen writes it without filters («Copa 5,00 € · Botella 38,00 €»). */
export const waiterCard211 = (wine: MenuScanWine, price: string): WaiterCard211 | null => {
  const kept = wine.lista211 && tidy(wine.lista211.nombre) ? wine.lista211 : null, chosen = !kept && (wine.dudas ?? []).some(doubt => CHOSEN211.test(doubt));
  const said = kept ? { ...wine, nombre: kept.nombre, productor: kept.productor, anada: kept.anada, campos_inferidos: Array.isArray(kept.campos_inferidos) ? kept.campos_inferidos : [] } : wine, source = tidy(wine.texto_fuente);
  const written = (part: string) => !chosen || has(source, part), maker = tidy(said.productor), winery = maker && !guessed(said, WINERY) && written(maker) ? maker : '', year = said.anada && !guessed(said, YEAR) && written(String(said.anada)) ? String(said.anada) : '';
  // «Cabernet Sauvignon» alone is not a wine: the list on screen says the rest of its line too.
  const whole = tidy(chosen ? said.nombre : menuName197({ nombre: tidy(said.nombre), productor: winery || null, texto_fuente: wine.texto_fuente })), name = whole === tidy(said.nombre) ? whole : whole.replace(FORMATS, cut => /\p{L}{3,}/u.test(cut.replace(/\b(?:copa|botella|glass|bottle|euros?|eur)\b/gi, '')) ? cut : '') || tidy(said.nombre); if (!name) return null;
  const printed = chosen ? lineOf(wine) : '', line = printed && printed.length <= 240 && fold(printed) !== fold(name) ? printed : '';
  const literal = literalMenuServingFormat95(said), format = tidy(wine.formato), size = literal ?? (format && !guessed(wine, SIZE) && (!source || has(source, format)) && !/^(?:copa|botella|ambos)$/i.test(format) ? format : sizeOf(said, source));
  const other = (thousands([source, tidy(wine.seccion), tidy(said.nombre)].join(' · ')).match(SIZES) ?? []).some(one => !/^(?:75\s*cl|750\s*ml|0[.,]750?\s*l)/i.test(one));
  const amount = plainPrice191(price), cost = (size || other) && /^Botella [^·]+$/.test(amount) ? amount.slice(8) : amount; // «Magnum», «90,00 €»; nor is «Botella» said when another size is written and nobody knows which
  const own = wine.precio_origen === 'manual' || Boolean(wine.precio_manual_asignacion) || wine.precio_manual_pendiente === true || guessed(wine, PRICE);
  return { name, more: [winery && !has(name, winery) ? winery : '', year && !has(name, year) ? year : ''].filter(Boolean).join(' · '), size: size && !has(name, size) && !sizeIn(name) ? size : '', price: own || !/\d/.test(price) ? '' : cost, line };
};
