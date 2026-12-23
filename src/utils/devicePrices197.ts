import type { MenuPosition143, OcrLine143 } from './menuPositions143';

// 197 (the real list of the owner's iPhone, 23-dec-2026): nine wines of twenty-four came back from the server without a
// price, and the price was printed on their line. The phone has already read that page to place the numbers on the
// photo, so a missing price is taken from the wine's own line. Pure and careful: a wrong price is worse than none.
// Nothing is filled unless the phone reads, for the wines whose price is known, the same figures the server read.
export type RowPrices197 = { copa: number | null; botella: number | null; single: number | null };
/** What was found for a wine without a price. `single`: the only figure of its line, on a list that does not say which format it is. */
export type FoundPrices197 = { copa?: number; botella?: number; single?: number };
/**
 * A figure of a wine's line. `left` and `right`: its edges. `year`: a figure alone that may be a vintage («1990»). `beside`:
 * right after the name, with no column. `money` and `cents`: how it is written. `letter`: the width of its characters.
 */
type Cell = { value: number; left: number; right: number; year: boolean; beside: boolean; money: boolean; cents: boolean; letter: number | null };
type Spot = { cell: Cell; x: number; y: number };
const MONEY = /[€$£]|eur/i, LETTERS = /[^\p{L}]/gu;
const FIGURE = /^[^\p{L}\d]*(\d{1,3}(?:[.\s]\d{3})+|\d{1,5})(?:[.,](\d{1,2}))?\s*(?:€|\$|£|eur(?:os?)?)?[^\p{L}\d]*$/iu;
const valueOf = (whole: string, cents: string | undefined) => Number(`${whole.replace(/[.\s]/g, '')}.${cents ?? '0'}`);
const plausible = (value: number) => Number.isFinite(value) && value >= 2 && value <= 50_000;
const cellOf = (value: number, text: string, cents: boolean, left: number, right: number, beside: boolean, letter: number | null): Cell =>
  ({ value, left, right, beside, letter, cents, money: MONEY.test(text), year: value >= 1900 && value <= 2039 && !cents && !MONEY.test(text) });
/** The figures a piece of text ends with, from left to right; two at most («Chablis, Saint Antoine 650 3250»), without those of the wine's own name. */
const trailing = (line: OcrLine143, name: string): Cell[] => { const cells: Cell[] = [], letter = line.box.width / Math.max(1, line.text.length); let text = line.text.trimEnd();
  while (cells.length < 2) { const match = /(?:^|[\s.·…_|/–—-])(\d{1,5})(?:[.,](\d{1,2}))?\s*(?:€|\$|£|eur(?:os?)?)?$/iu.exec(text); if (!match) break;
    const value = valueOf(match[1], match[2]), right = line.box.x + text.length * letter, cell = cellOf(value, match[0], Boolean(match[2]), right - match[0].trim().length * letter, right, true, null); if (!plausible(value) || cell.year) break;
    cells.unshift(cell); text = text.slice(0, match.index).trimEnd(); }
  // «Joel Gott 815»: a number the name has, printed once, is the name's; what is left of the last word is not looked at either.
  const numbers = (value: string): string[] => value.match(/\d+/g) ?? [], left = numbers(name); for (const figure of numbers(text)) { const at = left.indexOf(figure); if (at >= 0) left.splice(at, 1); }
  while (cells.length) { const at = cells[0].money || cells[0].cents ? -1 : left.indexOf(String(cells[0].value)); if (at < 0) break; left.splice(at, 1); cells.shift(); }
  return cells; };
const same = (a: number, b: number) => Math.abs(a - b) < 0.005;
const middle = (values: number[]) => { const sorted = [...values].sort((a, b) => a - b); return sorted[Math.floor(sorted.length / 2)]; };
const share = (cells: Cell[], has: (cell: Cell) => boolean) => cells.length ? cells.filter(has).length / cells.length : 0;

/**
 * The prices printed on the line of each wine that has none, or null. `places` are the places matchMenuPositions143 gave
 * (in % of the page), `prices` what the server read and `names` how each wine is called, all in the order of the wines.
 */
export const devicePrices197 = (lines: ReadonlyArray<OcrLine143>, places: ReadonlyArray<MenuPosition143 | null>, prices: ReadonlyArray<RowPrices197>, names: ReadonlyArray<string> = []): (FoundPrices197 | null)[] => {
  const none = prices.map(() => null), wanted = prices.map(row => [row.copa, row.botella, row.single].filter((value): value is number => value !== null));
  if (!wanted.some(values => !values.length) || !wanted.some(values => values.length)) return none;
  const spots = places.map(place => place && { x: place.x / 100, end: (place.x + place.width) / 100, mid: (place.x + place.width / 2) / 100, y: (place.y + place.height / 2) / 100, height: place.height / 100 });
  // What each line of the page is, once: a figure, words, or neither.
  const page = lines.map(line => { const text = line.text.trim(), figure = FIGURE.exec(text), value = figure ? valueOf(figure[1], figure[2]) : NaN, letters = text.replace(LETTERS, '').length, { x, width } = line.box;
    return { line, x, mid: x + width / 2, y: line.box.y + line.box.height / 2, height: line.box.height, words: letters >= 3,
      cells: figure ? plausible(value) ? [cellOf(value, text, Boolean(figure[2]), x, x + width, false, width / text.length)] : [] : letters ? [] : trailing(line, '') }; }).sort((a, b) => a.x - b.x);
  const own = places.map(place => place ? lines.find(line => Math.abs(line.box.x - place.x / 100) < 0.001 && Math.abs(line.box.y - place.y / 100) < 0.001 && line.text.replace(LETTERS, '').length >= 2) ?? null : null);
  const mine = own.map((line, index) => line ? trailing(line, names[index] ?? '') : []);
  /** Level with the wine on a page this much askew and to its right, nearest first, until the words of another column begin. */
  const level = (index: number, tilt: number): Cell[] => { const spot = spots[index]; if (!spot) return []; const found: Cell[] = [];
    for (const item of page) { if (item.line === own[index] || item.x < spot.end - 0.02 || Math.abs(item.y - spot.y - tilt * (item.mid - spot.mid)) > Math.min(spot.height, item.height) * 0.6) continue;
      if (item.cells.length) found.push(...item.cells.map(cell => ({ ...cell, beside: cell.left - spot.end < 0.03 }))); else if (item.words) break; }
    return found.length > 1 ? found.slice(0, 4) : [...mine[index], ...found]; };
  const agrees = (index: number, cells: Cell[]) => wanted[index].every(value => cells.some(cell => same(cell.value, value)));
  // A photo is seldom straight: at one degree the price is half a line above its wine. The tilt is the one that puts the prices the
  // server did read level with their wines; with a wrong one the price of the next line would be taken.
  const tilts = [0]; spots.forEach((spot, index) => { if (!spot || !wanted[index].length) return; const value = wanted[index][wanted[index].length - 1];
    for (const item of page) if (item.x > spot.end && item.cells.some(cell => same(cell.value, value))) { const tilt = (item.y - spot.y) / Math.max(0.05, item.mid - spot.mid); if (Math.abs(tilt) < 0.08) tilts.push(tilt); } });
  const known = wanted.flatMap((values, index) => values.length && spots[index] ? [index] : []);
  const agreeing = (tilt: number) => known.filter(index => agrees(index, level(index, tilt))).length;
  let tilt = 0, best = agreeing(0); const flat = [...new Set(tilts.map(value => Math.round(value * 500) / 500))].sort((a, b) => Math.abs(a) - Math.abs(b));
  for (const value of flat) { const count = agreeing(value); if (count > best) { best = count; tilt = value; } }
  const near = flat.filter(value => agreeing(value) === best); if (near.length) tilt = middle(near);
  const cells = spots.map((_, index) => level(index, tilt));
  // The phone is believed when it agrees with the server: at least three wines, and four of every five.
  const checked = known.filter(index => cells[index].length), agreed = checked.filter(index => agrees(index, cells[index]));
  if (agreed.length < 3 || agreed.length < checked.length * 0.8) return none;
  const glass: Spot[] = [], bottle: Spot[] = [], single: Spot[] = [];
  for (const index of agreed) { const { x, y } = spots[index]!, { copa, botella } = prices[index]; const add = (list: Spot[], value: number) => { const cell = cells[index].find(item => same(item.value, value)); if (cell) list.push({ cell, x, y }); };
    if (copa === botella || (copa === null && botella === null)) add(single, wanted[index][0]); else { if (copa !== null) add(glass, copa); if (botella !== null) add(bottle, botella); } }
  const seen = [...glass, ...bottle, ...single].map(spot => spot.cell), letter = middle(seen.flatMap(cell => cell.letter ?? []));
  // «119€» read as «1196», «117,90» as «17,90»: a figure written in another way than those of its page is not believed. `stuck`: it has
  // happened to a wine whose price is known, so on this page a figure without its sign is not believed either.
  const stuck = known.some(index => wanted[index].some(value => cells[index].some(cell => !cell.money && new RegExp(`^${value}\\d$`).test(String(cell.value)))));
  const written = (cell: Cell) => (cell.money || (!stuck && share(seen, item => item.money) < 0.6)) && (cell.cents || share(seen, item => item.cents) < 0.6)
    && (cell.letter === null || !letter || (cell.letter > letter * 0.72 && cell.letter < letter * 1.4));
  /** How far a figure is from the column these prices make next to it: the five nearest of the same column of wines. */
  const off = (list: Spot[], cell: Cell, x: number, y: number): number => { const close = list.filter(spot => Math.abs(spot.x - x) < 0.15).sort((a, b) => Math.abs(a.y - y) - Math.abs(b.y - y)).slice(0, 5); if (close.length < 2) return Infinity;
    const gap = (edge: (item: Cell) => number) => Math.abs(edge(cell) - middle(close.map(spot => edge(spot.cell)))); return Math.min(gap(item => item.right), gap(item => item.left), gap(item => (item.left + item.right) / 2)); };
  const besides = seen.filter(cell => cell.beside).length;
  return prices.map((_, index): FoundPrices197 | null => { const spot = spots[index], row = cells[index]; if (wanted[index].length || !spot || !row.length) return null;
    const at = (list: Spot[], cell: Cell) => { const gap = off(list, cell, spot.x, spot.y); return gap < (cell.year ? 0.02 : 0.035) ? gap : Infinity; };
    const placed = row.map(cell => ({ cell, copa: at(glass, cell), botella: at(bottle, cell), single: at(single, cell) }));
    const copa = placed.filter(item => item.copa < item.botella && item.copa <= item.single), botella = placed.filter(item => item.botella < item.copa && item.botella <= item.single), one = placed.filter(item => item.single < Math.min(item.copa, item.botella));
    if (copa.length > 1 || botella.length > 1 || one.length > 1) return null;
    if (copa.length || botella.length) { if (one.length || ![...copa, ...botella].every(item => written(item.cell))) return null;
      // A bottle costs more than its glass; if not, one of the two is misread.
      if (copa.length && botella.length && botella[0].cell.value <= copa[0].cell.value) return null;
      return { ...(copa.length ? { copa: copa[0].cell.value } : {}), ...(botella.length ? { botella: botella[0].cell.value } : {}) }; }
    if (one.length) return written(one[0].cell) ? { single: one[0].cell.value } : null;
    // No column: each price right after its wine («Viña Ardanza 28 €»), and so are those the server read.
    const next = row.filter(cell => cell.beside && !cell.year); if (glass.length || bottle.length || besides < 3 || besides < seen.length * 0.6 || row.length !== 1 || next.length !== 1 || !written(next[0])) return null;
    return { single: next[0].value }; }); };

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
