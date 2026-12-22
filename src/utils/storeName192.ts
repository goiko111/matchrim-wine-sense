import type { PublicGlobalRow103 } from './nativeGlobalCatalogue103';

// 192 (finding 8 of the iPhone QA): the search listed the same wine several times, because some restaurants write their
// own code, the appellation, the year or the usual bottle size as part of the name («T52-Pintia · D.O Toro», «Muga
// Reserva Tempranillo · BIN-3011», «Pintia · 2017», «Marqués de Riscal Reserva · 750 ml»). None of that is the wine's name.
type Row = Pick<PublicGlobalRow103, 'name' | 'subname'>;
// 193: «519) Gallo Family…» and «515a) Lyrarakis Rosé» are the numbers of somebody's list.
const CODE = /^(?:[A-Z]{1,2}\d{1,4}\s*-|\d{1,4}[a-z]?\))\s*(?=\p{L}{2})/u;
const NOT_NAME = /^(?:(?:19|20)\d{2}(?:\s*[,/-]\s*(?:19|20)\d{2})*|bin[- ]?\d+|[a-z]{1,2}\d{2,5}\s*\**|incluido .+|750|(?:750 ?ml|75 ?cl|0[.,]75 ?l)|(?:pocas|[uú]ltimas) unidades|agotado|d\.? ?o\.?(?: ?c(?:a)?\.?)?(?: ?p\.?)?\s.+|\p{L}[\p{L} ]+(?:\s*,\s*\p{L}[\p{L} ]+)+)$/iu;
export const isCoded192 = (row: Row) => CODE.test(row.name ?? '') || /^bin[- ]?\d+$/i.test(row.subname?.trim() ?? '');
const flat = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
export const cleanName192 = (row: Row): { name: string; subname: string | null } => { const name = (row.name ?? '').replace(CODE, '').trim(), subname = row.subname?.trim() || null;
  // 193: «Beronia Crianza · Crianza»: a surname that only repeats the name says nothing.
  const repeated = Boolean(subname) && flat(subname!).split(' ').every(word => ` ${flat(name)} `.includes(` ${word} `));
  return { name: name || (row.name ?? ''), subname: subname && !repeated && !NOT_NAME.test(subname) ? subname : null }; };
/** The name as it is shown and saved. */
export const wineTitle193 = (row: Row): string => Object.values(cleanName192(row)).filter(Boolean).join(' ');
/** What two rows of the search must share to be one wine: «Protos · Crianza» is «Protos crianza», «Mauro 2024» is «Mauro». */
export const nameKey192 = (row: Row): string => { const { name, subname } = cleanName192(row), whole = flat([name, subname].filter(Boolean).join(' '));
  const plain = whole.replace(/ (?:19[5-9]|20[0-4])\d$/, ''); return plain.length >= 3 ? plain : whole; };
