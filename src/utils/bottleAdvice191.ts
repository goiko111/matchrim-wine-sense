import { sameWinery191, searchStore139 } from './storeListing139';
import { loadWinerimDetail142 } from './winerimDetail142';
import { openAdvice191, vintageShift191, type OpenAdvice191 } from './openSoon191';
import { savedWinerimRow186, type SavedReference186 } from './savedWinerimRow186';

// 191: when to open one bottle of the cellar. The row the store answers first often has no drinking window, or its sheet
// is of a far vintage under a recent label (measured 22-dic: the row «Pazo de Señorans 2025» opens the sheet of 2003).
// The vintage that counts is the sheet's own; when it does not serve, the same wine's nearest vintages are read.
export type BottleAdvice191 = { advice: OpenAdvice191; from: string | null };
type Bottle = { name: string; producer: string | null; vintage: number | null };
const fold = (value: string) => value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
export const bottleAdvice191 = async (bottle: Bottle, saved: SavedReference186, signal?: AbortSignal, now?: number): Promise<BottleAdvice191 | null> => {
  const row = await savedWinerimRow186(bottle, saved, signal); if (!row) return null;
  const read = async (one: { id?: number; slugname?: string; vintage?: string | number | null }): Promise<BottleAdvice191 | null> => { const detail = one.id && one.slugname ? await loadWinerimDetail142(one.id, one.slugname) : null; if (!detail?.drink) return null;
    const sheet = detail.vintage ?? one.vintage ?? null, shift = vintageShift191(bottle.vintage, sheet); if (shift === null) return null;
    const advice = openAdvice191(detail.drink, now, shift); return advice && { advice, from: shift ? String(sheet) : null }; };
  const first = await read(row); if (first && !first.from) return first;
  const rows = await searchStore139(row.name, signal).catch(() => []); if (signal?.aborted) throw new DOMException('Cancelled', 'AbortError');
  const gap = (value: string | number | null | undefined) => Math.abs(Number(value) - Number(bottle.vintage));
  const near = rows.filter(item => item.id !== row.id && fold(item.name) === fold(row.name) && sameWinery191(item.winery, row.winery) && item.vintage && gap(item.vintage) <= 4)
    .sort((a, b) => gap(a.vintage) - gap(b.vintage)).slice(0, 3);
  let best = first;
  for (const item of near) { if (best?.from && gap(item.vintage) >= gap(best.from)) break; const next = await read(item); if (next) { best = next; if (!next.from) break; } }
  return best;
};
