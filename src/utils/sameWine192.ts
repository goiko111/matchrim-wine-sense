import { sameWinery191, searchStore139 } from './storeListing139';
import { loadWinerimDetail142, type WinerimDetail142 } from './winerimDetail142';
import { textVintage191 } from './textVintage191';

// 192: Winerim keeps one sheet per vintage of a wine. The row a list or a label gives can open the sheet of another
// vintage although the right one exists, and nobody could see how a wine changes from one year to the next.
export type WineRow192 = { id?: number; slugname?: string; name?: string; winery?: string; vintage?: string | number | null };
const fold = (value: string | null | undefined) => (value ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const yearOf = (value: string | number | null | undefined) => /^(19|20)\d{2}$/.test(String(value ?? '')) ? Number(value) : 0;
/** The rows of the same wine that carry a vintage, one per vintage, newest first. */
export const vintagesOf192 = <Row extends WineRow192>(wine: WineRow192, rows: readonly Row[]): Row[] => { const seen = new Set<number>();
  return rows.filter(row => row.id && row.slugname && yearOf(row.vintage) && fold(row.name) === fold(wine.name) && sameWinery191(row.winery ?? '', wine.winery ?? ''))
    .sort((a, b) => yearOf(b.vintage) - yearOf(a.vintage)).filter(row => !seen.has(yearOf(row.vintage)) && Boolean(seen.add(yearOf(row.vintage)))); };
export const loadVintages192 = async (wine: WineRow192, signal?: AbortSignal) => vintagesOf192(wine, await searchStore139(wine.name ?? '', signal));
/** The sheet of the year asked for, when Winerim has it; null when it does not. */
export const sheetOfYear192 = async (wine: WineRow192, year: string | number, signal?: AbortSignal): Promise<WinerimDetail142 | null> => {
  const row = (await loadVintages192(wine, signal)).find(item => String(item.vintage) === String(year)); if (!row) return null;
  const detail = await loadWinerimDetail142(row.id!, row.slugname!); return detail && (!detail.vintage || detail.vintage === String(year)) ? detail : null; };
/** The first sentence about that year's weather, only when the text does speak of that year. */
// «D.O. Toro» does not end a sentence.
export const yearLine192 = (detail: Pick<WinerimDetail142, 'climate'>, name: string, year: string | number): string | null => { const climate = detail.climate ?? ''; if (!climate || textVintage191([climate], name, year)) return null;
  const line = climate.replace(/\b(D\. ?O\. ?(?:Ca\.|P\.)?|aprox\.|St\.)\s+/g, '$1\u00a0').split(/(?<=[.!?])[ \t\n]+/).find(text => text.includes(String(year))); return line && line.length <= 320 ? line : null; };
export type VintageLine192 = { year: string; alcohol: string | null; drink: string | null; climate: string | null; row: WineRow192 };
/** What Winerim says of up to five vintages, the bottle's own among them; a sheet of another year than its row is left out. */
export const compareVintages192 = async (wine: WineRow192, own: string | number | null | undefined, signal?: AbortSignal): Promise<VintageLine192[]> => {
  const all = await loadVintages192(wine, signal), mine = all.findIndex(row => String(row.vintage) === String(own ?? '')), from = Math.max(0, Math.min(mine < 0 ? 0 : mine - 2, all.length - 5));
  const lines = await Promise.all(all.slice(from, from + 5).map(async row => { const detail = await loadWinerimDetail142(row.id!, row.slugname!); if (!detail || (detail.vintage && detail.vintage !== String(row.vintage))) return null;
    return { year: String(row.vintage), alcohol: detail.alcohol, drink: detail.drink, climate: yearLine192(detail, wine.name ?? '', row.vintage!), row }; }));
  if (signal?.aborted) throw new DOMException('Cancelled', 'AbortError');
  return lines.filter((line): line is NonNullable<typeof line> => Boolean(line && (line.alcohol || line.drink || line.climate))); };
