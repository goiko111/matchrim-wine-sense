import { CHOSEN211 } from './confirmedCatalogIdentity95';
import { canonicalProducerKey } from './winerimLabelIdentity';
import { toldByHand211 } from './scanWineEvidence';
import type { MenuScanWine } from './wineMenuScan';

// 211: a wine of the list that the person has looked for in Winerim keeps, beside the shop's data, what the list says (`lista211`).
const words = (value: string | null | undefined) => (value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const numbers = (value: string) => value.split(' ').filter(word => /^(?:\d+|[ivx]+)$/.test(word)).join(' ');
const distance = (one: string, other: string) => { let row = Array.from({ length: other.length + 1 }, (_, at) => at);
  for (let i = 1; i <= one.length; i += 1) { const next = [i]; for (let j = 1; j <= other.length; j += 1) next.push(Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (one[i - 1] === other[j - 1] ? 0 : 1))); row = next; }
  return row[other.length]; };
/** The same name with a letter mended («Rcda Reserva», «Roda Reserva»), and not another wine («Roda I», «Roda II»). */
export const sameName211 = (before: string, after: string): boolean => { const one = words(before), other = words(after); if (one === other) return true;
  return numbers(one) === numbers(other) && distance(one, other) <= Math.min(3, Math.max(1, Math.floor(Math.max(one.length, other.length) * 0.2))); };

const inside = (one: string[], other: string[]) => one.some(word => word.length > 2) && one.every(word => other.includes(word));
/** The same winery, however short it is written: «Muga», «Bodegas Muga»; «Torres», «Familia Torres». */
const sameMaker211 = (one: string, other: string): boolean => { const [a, b] = [one, other].map(name => words(canonicalProducerKey(name)));
  return a && b ? sameName211(a, b) || inside(a.split(' '), b.split(' ')) || inside(b.split(' '), a.split(' ')) : sameName211(one, other); };

/** The line as it was before that wine was chosen, with what has been corrected since. */
export const unchosen211 = (wine: MenuScanWine, listed: MenuScanWine['lista211'] = wine.lista211): Partial<MenuScanWine> | null => listed ? {
  nombre: listed.nombre, productor: listed.productor, anada: listed.anada, ...(listed.leido ?? {}),
  campos_inferidos: Array.from(new Set([...(wine.campos_inferidos ?? []), ...(Array.isArray(listed.campos_inferidos) ? listed.campos_inferidos : [])])),
  dudas: (wine.dudas ?? []).filter(doubt => !CHOSEN211.test(doubt)), lista211: undefined,
  canonicalId: null, originalSheet: null, sensorySource: 'inference', atributos: null, compatibilidad: null, affinity_calibrated: false, confidence: null, razon: null,
} : null;

/** Some word of the wine chosen was in the list, well or badly read, and what is written now is further from it. The rest of the line does not count: the shop may call the wine shorter. */
const away211 = (chosen: string, before: string, after: string) => { const near = (word: string, text: string) => Math.min(...words(text).split(' ').map(one => distance(word, one)));
  return words(chosen).split(' ').some(word => { const was = near(word, before); return was <= Math.floor(word.length / 3) && near(word, after) > was; }); };
/** Mended or completed towards the wine that was chosen («Rcda» → «Roda»; «Vega Sic» → «Vega Sicilia», when it is «Vega Sicilia Único»), and not away from it («Ardanza» → «Arana», when the one chosen is Ardanza). */
const mended211 = (chosen: string, before: string, after: string) => ([before, chosen].some(name => sameName211(name, after)) || inside(words(after).split(' '), words(chosen).split(' '))) && !away211(chosen, before, after);
const only = (given: Partial<MenuScanWine>, fields: ReadonlyArray<keyof MenuScanWine>) => Object.fromEntries(fields.flatMap(field => field in given ? [[field, given[field] ?? null]] : [])) as Partial<MenuScanWine>;
/** What a correction made in the sheet does to the row. It corrects what the LIST says: the wine chosen stays, unless what is written is not that wine, and then the line goes
 *  back to the list. Another year is the same wine without that sheet, as it always was. A row whose name has been written over by hand is corrected as any other. */
export const fixListed211 = (wine: MenuScanWine, given: Partial<MenuScanWine>): Partial<MenuScanWine> => {
  const was = wine.lista211; if (!was) return given;
  const listed = { ...was, ...only(given, ['nombre', 'productor', 'anada']), campos_inferidos: toldByHand211(was.campos_inferidos, given), leido: { ...was.leido, ...only(given, ['region', 'tipo']) } } as NonNullable<MenuScanWine['lista211']>;
  const chosen = Boolean(wine.canonicalId), another = chosen || wine.nombre === was.vino
    ? !mended211(wine.nombre, was.nombre, listed.nombre) || Boolean(given.productor) && ![was.productor, wine.productor].some(maker => maker && sameMaker211(maker, given.productor!))
    : 'nombre' in given || 'productor' in given;
  if (another) return { ...unchosen211(wine, listed), ...only(given, ['region', 'tipo']) };
  const year = 'anada' in given && (given.anada ?? null) !== (wine.anada ?? null) && (given.anada || !chosen) ? { anada: given.anada ?? null } : null; // taken away from the list, the sheet keeps its own
  return { ...year, ...(chosen && !year ? null : only(given, ['region', 'tipo'])), lista211: listed };
};
