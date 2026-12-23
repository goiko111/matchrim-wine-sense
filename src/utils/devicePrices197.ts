import type { MenuPosition143, OcrLine143 } from './menuPositions143';

// 197 (the real list of the owner's iPhone, 23-dec-2026): nine wines of twenty-four came back from the server without a
// price, and the price was printed on their line. The phone has already read that page to place the numbers on the
// photo, so a missing price is taken from the wine's own line. Pure and careful: a wrong price is worse than none.
// Nothing is filled unless the phone reads, for the wines whose price is known, the same figures the server read.
export type RowPrices197 = { copa: number | null; botella: number | null; single: number | null };
/** What was found for a wine without a price. `single`: the only figure of its line, on a list that does not say which format it is. */
export type FoundPrices197 = { copa?: number; botella?: number; single?: number };
/** `year`: a figure alone that may be a vintage («1990»): it counts only in line with a column of prices. */
/** `inline`: read at the end of the wine's own words. `money`: written as money (a currency or cents). */
type Cell = { value: number; x: number; year?: boolean; inline?: boolean; money?: boolean };
const FIGURE = /^[^\p{L}\d]*(\d{1,3}(?:[.\s]\d{3})+|\d{1,5})(?:[.,](\d{1,2}))?\s*(?:€|\$|£|eur(?:os?)?)?[^\p{L}\d]*$/iu;
const valueOf = (whole: string, cents: string | undefined) => Number(`${whole.replace(/[.\s]/g, '')}.${cents ?? '0'}`);
const yearly = (value: number, bare: boolean) => bare && value >= 1900 && value <= 2039;
const plausible = (value: number) => Number.isFinite(value) && value >= 2 && value <= 50_000;
/** The figures a piece of text ends with, from left to right; two at most («Chablis, Saint Antoine 650 3250»). */
const trailing = (line: OcrLine143): Cell[] => { const cells: Cell[] = []; let text = line.text.trimEnd(); const letter = line.box.width / Math.max(1, line.text.length);
  while (cells.length < 2) { const match = /(?:^|[\s.·…_|/–—-])(\d{1,5})(?:[.,](\d{1,2}))?\s*(?:€|\$|£|eur(?:os?)?)?$/iu.exec(text); if (!match) break;
    const value = valueOf(match[1], match[2]); if (!plausible(value) || yearly(value, !match[2] && !/[€$£]|eur/i.test(match[0]))) break;
    cells.unshift({ value, x: line.box.x + (text.length - match[0].trim().length / 2) * letter, inline: true, money: Boolean(match[2]) || /[€$£]|eur/i.test(match[0]) }); text = text.slice(0, match.index).trimEnd(); }
  return cells; };
const same = (a: number, b: number) => Math.abs(a - b) < 0.005;
const middle = (values: number[]) => { const sorted = [...values].sort((a, b) => a - b); return sorted[Math.floor(sorted.length / 2)]; };

/**
 * The prices printed on the line of each wine that has none, or null. `places` are the places matchMenuPositions143 gave
 * (in % of the page) and `prices` what the server read, both in the order of the wines.
 */
export const devicePrices197 = (lines: ReadonlyArray<OcrLine143>, places: ReadonlyArray<MenuPosition143 | null>, prices: ReadonlyArray<RowPrices197>): (FoundPrices197 | null)[] => {
  const none = prices.map(() => null), known = prices.map(row => row.copa !== null || row.botella !== null || row.single !== null);
  if (!known.includes(false) || !known.includes(true)) return none;
  const cells = places.map((place): Cell[] => { if (!place) return [];
    const x = place.x / 100, y = place.y / 100, end = x + place.width / 100, height = place.height / 100, centre = y + height / 2;
    const own = lines.find(line => Math.abs(line.box.x - x) < 0.001 && Math.abs(line.box.y - y) < 0.001 && line.text.replace(/[^\p{L}]/gu, '').length >= 2);
    const found: Cell[] = [];
    // Level with the wine and to its right, nearest first, until the words of another column begin.
    for (const line of lines.filter(line => line !== own && line.box.x >= end - 0.02 && Math.abs(line.box.y + line.box.height / 2 - centre) <= Math.max(height, line.box.height) * 0.55).sort((a, b) => a.box.x - b.box.x)) {
      const figure = FIGURE.exec(line.text.trim());
      if (figure) { const value = valueOf(figure[1], figure[2]); if (plausible(value)) found.push({ value, x: line.box.x + line.box.width / 2, year: yearly(value, !figure[2] && !/[€$£]|eur/i.test(line.text)), money: Boolean(figure[2]) || /[€$£]|eur/i.test(line.text) }); continue; }
      const pair = trailing(line); if (pair.length === 2 && line.text.replace(/[^\p{L}]/gu, '').length === 0) { found.push(...pair); continue; }
      if (line.text.replace(/[^\p{L}]/gu, '').length >= 3) break;
    }
    // «…, 815, Joel Gott 815»: with figures of their own to the right, the one that ends the name may be the name's.
    const mine = own ? trailing(own) : []; return found.length > 1 ? found.slice(0, 4) : [...mine, ...found]; });
  // The phone is believed when it agrees with the server: at least three wines, and four of every five.
  let checked = 0, agreed = 0; const glassAt: number[] = [], bottleAt: number[] = [], priceAt: number[] = [];
  prices.forEach((row, index) => { const wanted = [row.copa, row.botella, row.single].filter((value): value is number => value !== null); if (!wanted.length || !cells[index].length) return;
    checked += 1; if (!wanted.every(value => cells[index].some(cell => same(cell.value, value)))) return; agreed += 1;
    for (const cell of cells[index]) if (wanted.some(value => same(cell.value, value))) priceAt.push(cell.x);
    if (row.copa !== null && row.copa !== row.botella) { const at = cells[index].find(cell => same(cell.value, row.copa!)); if (at) glassAt.push(at.x); }
    if (row.botella !== null && row.copa !== row.botella) { const at = cells[index].find(cell => same(cell.value, row.botella!)); if (at) bottleAt.push(at.x); } });
  if (agreed < 3 || agreed < checked * 0.8) return none;
  const glass = glassAt.length >= 2 ? middle(glassAt) : null, bottle = bottleAt.length >= 2 ? middle(bottleAt) : null;
  const twoColumns = glass !== null && bottle !== null && Math.abs(glass - bottle) > 0.03;
  return prices.map((_, index): FoundPrices197 | null => { const row = cells[index]; if (known[index] || !row.length) return null;
    if (twoColumns) { const near = (at: number, other: number) => row.filter(cell => Math.abs(cell.x - at) < Math.min(cell.year ? 0.03 : 0.06, Math.abs(glass! - bottle!) / 2) && Math.abs(cell.x - at) < Math.abs(cell.x - other));
      const copa = near(glass!, bottle!), botella = near(bottle!, glass!); if (copa.length > 1 || botella.length > 1 || (!copa.length && !botella.length)) return null;
      // A bottle costs more than its glass; if not, one of the two is misread.
      if (copa.length && botella.length && botella[0].value <= copa[0].value) return null;
      return { ...(copa.length ? { copa: copa[0].value } : {}), ...(botella.length ? { botella: botella[0].value } : {}) }; }
    // One price: in line with the others of the page, or written as money. The one of the column wins over the one in the name.
    const at = middle(priceAt), inLine = row.filter(cell => Math.abs(cell.x - at) < (cell.year ? 0.03 : 0.05)), single = inLine.length ? inLine : row.filter(cell => cell.money && !cell.year); if (single.length !== 1) return null; const { value, x } = single[0];
    if (bottle !== null && glass === null && Math.abs(x - bottle) < 0.08) return { botella: value };
    if (glass !== null && bottle === null && Math.abs(x - glass) < 0.08) return { copa: value };
    return glass === null && bottle === null ? { single: value } : null; }); };

type PricedWine = { precio: number | null; precios?: { copa?: number | null; botella?: number | null; llevar?: number | null } | null; servicio?: 'copa' | 'botella' | 'ambos' | null; moneda?: string | null;
  campos_inferidos?: string[] | null; precio_origen?: 'manual'; precio_manual_pendiente?: boolean; precio_manual_asignacion?: unknown };
/** Whether a line has no price at all. A price the person typed, even half done, is never touched. */
export const lacksPrice197 = (wine: PricedWine): boolean => wine.precio == null && wine.precios?.copa == null && wine.precios?.botella == null && wine.precios?.llevar == null
  && !wine.precio_origen && !wine.precio_manual_pendiente && !wine.precio_manual_asignacion;
/** The line with the price found; the currency is the one the rest of the list has. */
export const withDevicePrice197 = <T extends PricedWine>(wine: T, found: FoundPrices197, currency: string | null): T => {
  const copa = found.copa ?? null, botella = found.botella ?? null, format = copa !== null && botella !== null ? 'ambos' as const : copa !== null ? 'copa' as const : botella !== null ? 'botella' as const : null;
  return { ...wine, precio: botella ?? copa ?? found.single ?? null, moneda: wine.moneda ?? currency, ...(format ? { precios: { copa, botella, llevar: null }, servicio: format } : {}),
    campos_inferidos: (wine.campos_inferidos ?? []).filter(field => !(format ? /^(servicio|precio|precios)$/ : /^(precio|precios)$/).test(field)) }; };
export const rowPrices197 = (wine: PricedWine): RowPrices197 => { const copa = wine.precios?.copa ?? null, botella = wine.precios?.botella ?? null; return { copa, botella, single: copa === null && botella === null ? wine.precio ?? null : null }; };
