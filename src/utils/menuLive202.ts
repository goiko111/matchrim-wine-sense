import type { WinerimWine } from '@/services/winerimApi';
import type { MatchrimProfileLike } from './matchrimPassport';
import { menuLineKey139, mergeMenuPages139 } from './menuEstimates139';
import { isLiteralWineStyle95 } from './menuLiteralStyle95';
import { menuCardIdentity } from './menuWineActions';
import { applyMenuWineEvidence } from './scanWineEvidence';
import { canResolveMenuCatalogIdentity, resolveMenuTileResults, sameMenuRow202, type MenuMergeOptions95, type MenuScanResponse, type MenuScanWine, type MenuTileResult } from './wineMenuScan';

// 202 (measured on a real list, 20-oct-2026): the four parts of a photo answered at 6, 20, 29 and 48 seconds and
// nothing was shown until the last one; then every wine was looked up in Winerim, three at a time, and the list was
// shown only after the last lookup. On the iPhone each part now shows its wines when it arrives, and Winerim's sheets
// come afterwards, each to its own row. The last part joins everything exactly as before.

/** Which row this is, whatever place it takes in the list: its photo and its line. It travels with the row (a symbol is
 *  neither saved nor compared) through every correction, and no other list has the same one. `read` is the row as it was read. */
export type RowId202 = { key: number; page: number; line: number; read: MenuScanWine };
export const ROW202: unique symbol = Symbol('row202');
/** `pendiente202`: its sheet has not been looked for yet. It is saved with the row: leaving half-way does not lose the sheet. */
export type LiveWine202 = MenuScanWine & { [ROW202]?: RowId202; pagina141?: number; pendiente202?: true };
let last202 = 0;
export const rowKey202 = (wine: MenuScanWine): number | null => (wine as LiveWine202)[ROW202]?.key ?? null;
/** The photo that put the row in the list. A row of a saved list was put by none: «Añadir otra página» starts again from photo 0. */
export const rowPage202 = (wine: MenuScanWine): number | null => (wine as LiveWine202)[ROW202]?.page ?? null;
export const rowRead202 = (wine: MenuScanWine) => (wine as LiveWine202)[ROW202]?.read;
export const tagRows202 = (wines: readonly MenuScanWine[], page: number): LiveWine202[] => wines.map((wine, line) => ({ ...wine, [ROW202]: { key: ++last202, page, line, read: wine } }));

/** What is already known of a photo. The narrow right-hand part gives cut names on its own: it waits for the whole page. */
export const readSoFar202 = (results: readonly MenuTileResult[], options: MenuMergeOptions95): MenuScanResponse | null => {
  const whole = results.some(({ tile }) => tile.id === 'full'), usable = results.filter(({ tile }) => whole || tile.id !== 'right-focus');
  return usable.length ? resolveMenuTileResults(usable, options) : null;
};

const same = (left: unknown, right: unknown) => left === right || JSON.stringify(left) === JSON.stringify(right);
/** What the person changed of a row: only that is carried to the final reading. */
export const changed202 = (before: MenuScanWine, after: MenuScanWine): Partial<MenuScanWine> => {
  const was = before as unknown as Record<string, unknown>, now = after as unknown as Record<string, unknown>;
  return Object.fromEntries([...new Set([...Object.keys(was), ...Object.keys(now)])].filter(field => field !== 'pendiente202' && field !== 'pagina141' && !same(was[field], now[field])).map(field => [field, now[field]])) as Partial<MenuScanWine>;
};
const withTouched = (wine: LiveWine202, touched: Partial<MenuScanWine> | undefined): LiveWine202 => {
  if (!touched) return wine;
  const next = { ...wine, ...touched } as unknown as Record<string, unknown>;
  Object.keys(touched).forEach(field => { if (next[field] === undefined) delete next[field]; });
  return next as unknown as LiveWine202;
};
const line202 = (wine: MenuScanWine) => `${menuLineKey139(wine)}|${wine.precio ?? ''}`;

/** The rows of a photo change for a newer reading of it. Untouched, they are exactly the new ones; each keeps the key of
 *  the row it was, so what is open stays open, and what the person changed is put on its row, or stays if it has none. */
export const placeRows202 = (current: readonly LiveWine202[], rows: readonly LiveWine202[], options: {
  page: number; append: boolean; touched: ReadonlyMap<number, Partial<MenuScanWine>>; merge: MenuMergeOptions95;
}): LiveWine202[] => {
  const mine = current.filter(wine => rowPage202(wine) === options.page), taken = new Map<number, LiveWine202>(), found = new Set<number>();
  const give = (test: (row: LiveWine202, old: LiveWine202) => boolean) => mine.forEach(old => {
    const id = old[ROW202]!; if (found.has(id.key)) return;
    const at = rows.map((row, index) => !taken.has(index) && test(row, { ...id.read }) ? index : -1).filter(index => index >= 0);
    if (at.length === 1 || (at.length > 1 && line202(rows[at[0]]) === line202(id.read))) { taken.set(at[0], old); found.add(id.key); }
  });
  give((row, old) => line202(row) === line202(old));
  give((row, old) => sameMenuRow202(row, old, options.merge));
  give((row, old) => menuLineKey139(row).split('|')[0] === menuLineKey139(old).split('|')[0]);
  const next = rows.map((row, index) => { const old = taken.get(index); if (!old) return row; const { key } = old[ROW202]!;
    return withTouched({ ...row, [ROW202]: { ...row[ROW202]!, key } }, options.touched.get(key)); });
  // A row the person touched that the newer reading does not have stays where it was, after the row before it.
  mine.forEach((old, at) => { const { key } = old[ROW202]!; if (found.has(key) || !options.touched.has(key)) return;
    const before = mine.slice(0, at).reverse().map(row => next.findIndex(item => rowKey202(item) === rowKey202(row))).find(index => index >= 0) ?? -1;
    next.splice(before + 1, 0, old); });
  return options.append ? mergeMenuPages139<LiveWine202>(current.filter(wine => rowPage202(wine) !== options.page), next) : next;
};
/** Where the row that was at `index` is now; null when it is no longer there. A row without a key keeps its place. */
export const movedIndex202 = (before: readonly (number | null)[], after: readonly (number | null)[], index: number | null): number | null => {
  const key = index === null ? null : before[index] ?? null; if (key === null) return index;
  const at = after.indexOf(key); return at < 0 ? null : at;
};
/** The order on screen while the list is being read or touched: what is shown keeps its place and the new goes last. */
export const steadyOrder202 = <Row,>(rows: readonly Row[], keyOf: (row: Row) => string, shown: readonly string[]): Row[] => {
  const place = new Map(shown.map((key, at) => [key, at])), at = (row: Row) => place.get(keyOf(row)) ?? Infinity;
  return rows.map((row, order) => ({ row, order, at: at(row) })).sort((a, b) => a.at === b.at ? a.order - b.order : a.at - b.at).map(({ row }) => row);
};

/** The lines whose sheet is looked for: the same ones as when the list waited for them. */
export const wantsSheet202 = (wine: MenuScanWine) => !isLiteralWineStyle95(wine) && canResolveMenuCatalogIdentity(wine);
/** The rows whose sheet has not been asked for. It is noted by reading: a row that is read again is asked for again. */
export const unasked202 = (rows: readonly LiveWine202[], asked: ReadonlySet<MenuScanWine>) => rows.flatMap(wine => {
  const key = rowKey202(wine), read = rowRead202(wine); return wine.pendiente202 && key !== null && read && !asked.has(read) ? [{ key, wine, read }] : []; });
export type FoundSheet202 = { key: number; wine: LiveWine202; sheet: WinerimWine | null };
/** What a sheet is looked for with, and the sheets already found for these rows: a part of the photo that is asked again does not lose them. */
export const sheetQuery202 = (wine: MenuScanWine) => JSON.stringify([wine.nombre, wine.productor, wine.anada, wine.region, wine.pais, wine.campos_inferidos]);
export const knownSheets202 = (rows: readonly LiveWine202[], known: ReadonlyMap<string, WinerimWine>): FoundSheet202[] => rows.flatMap(wine => {
  const key = rowKey202(wine), sheet = wine.pendiente202 ? known.get(sheetQuery202(wine)) : undefined; return key !== null && sheet ? [{ key, wine, sheet }] : []; });
/** A late sheet gives its row the sheet and the note, nothing else. Not if the row is no longer that wine, already has a
 *  sheet, or `keeps` says the person chose or saved something there. A row read again since then waits for its own answer. */
export const giveSheets202 = (current: readonly LiveWine202[], found: readonly FoundSheet202[], profile: MatchrimProfileLike | null,
  keeps: (wine: LiveWine202, index: number) => boolean): LiveWine202[] => {
  const byKey = new Map(found.map(item => [item.key, item]));
  return current.map((wine, index) => {
    const item = byKey.get(rowKey202(wine) ?? -1); if (!item || !wine.pendiente202 || rowRead202(item.wine) !== rowRead202(wine)) return wine;
    const { pendiente202: _asked, ...settled } = wine, row = settled as LiveWine202;
    if (!item.sheet || wine.canonicalId || wine.originalSheet || menuCardIdentity(wine) !== menuCardIdentity(item.wine) || keeps(wine, index)) return row;
    return applyMenuWineEvidence(row, profile, item.sheet) as LiveWine202;
  });
};
/** At most six lookups at once for the whole list, their answers given to the list in lots. 211: one that could not be made goes to the end and is made once more;
 *  before, it counted as «Winerim does not have it». */
export const createSheetQueue202 = (options: { lookup: (wine: LiveWine202, signal: AbortSignal) => Promise<WinerimWine | null>;
  wanted: (key: number, wine: LiveWine202) => boolean; give: (found: FoundSheet202[]) => void; atOnce?: number; every?: number }) => {
  const controller = new AbortController(), waiting: { key: number; wine: LiveWine202 }[] = [], ready: FoundSheet202[] = [], again = new Set<LiveWine202>();
  let running = 0, timer: ReturnType<typeof setTimeout> | null = null;
  const flush = () => { timer = null; if (!controller.signal.aborted && ready.length) options.give(ready.splice(0)); };
  const next = () => {
    while (!controller.signal.aborted && running < (options.atOnce ?? 6) && waiting.length) {
      const item = waiting.shift()!; if (!options.wanted(item.key, item.wine)) continue;
      running += 1;
      void options.lookup(item.wine, controller.signal).catch(() => undefined).then(sheet => {
        running -= 1; if (controller.signal.aborted) return;
        if (sheet === undefined && !again.has(item.wine)) { again.add(item.wine); waiting.push(item); next(); return; }
        ready.push({ ...item, sheet: sheet ?? null }); timer ??= setTimeout(flush, options.every ?? 250); next();
      });
    }
  };
  return { add(items: readonly { key: number; wine: LiveWine202 }[]) { waiting.push(...items); next(); },
    stop() { controller.abort(); waiting.length = 0; ready.length = 0; if (timer) clearTimeout(timer); } };
};
