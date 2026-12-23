import { onlyGrapes191 } from './listGrapes191';

// 197 (the owner's iPhone, 23-dec-2026): a line «Cabernet Sauvignon, 815, Joel Gott» came back as «Cabernet Sauvignon
// 2022», with its brand only in the printed text, and nobody could tell which wine it was. A name that is only a grape
// is completed with the winery or, without one, with what the list prints on that line.
export const menuName197 = (wine: { nombre: string; productor?: string | null; texto_fuente?: string | null }): string => {
  const name = wine.nombre.trim(); if (!name || !onlyGrapes191(name)) return wine.nombre;
  const winery = wine.productor?.replace(/\s+/g, ' ').trim(); if (winery && !onlyGrapes191(winery)) return `${name}, ${winery}`;
  const printed = (wine.texto_fuente ?? '').replace(/\b(?:19|20)\d{2}\b/g, ' ').replace(/[.·…_]{2,}/g, ' ')
    .replace(/(?:[\s|/–—-]*(?:€|\$|£)?\s*\d{1,5}(?:[.,]\d{1,2})?\s*(?:€|\$|£|eur(?:os?)?)?)+\s*$/i, ' ').replace(/\s+/g, ' ').replace(/[\s,;:·|-]+$/, '').trim();
  return printed.length > name.length + 2 && printed.length <= 90 && !/[\r\n]/.test(printed) && !onlyGrapes191(printed) ? printed : wine.nombre;
};
// Lines at the foot of a page that are not a wine: what its symbols mean, allergens, taxes.
const NOTE = /^\W*(?:denotes?|indica(?:n)?|\*+)\b|\bdenotes?\b|\b(?:organic|ecol[oó]gic\w+)\b.*\b(?:biodyn\w*|biodin\w*|natural|vegan\w*)\b|\bal[eé]rgenos?\b|\ballergens?\b|\bi\.?v\.?a\.? (?:no )?inclu|\bservice (?:charge|not included)\b|\bpregunte? a\b/i;
/** `price`: a line with a price is a wine whatever it says («Vino natural ecológico … 24 €»). */
export const isMenuNote197 = (text: string, price: number | null): boolean => price === null && NOTE.test(text);
