// 202: a list that is still growing under the finger. The search shows its first wines before all of them are here, and
// what arrives later can go above: for four tenths of a second a wine that has changed place does not open, because the
// tap was meant for the one that was there. A wine that has not moved opens at once.
/** The first place of the list that is not what it was; Infinity when all that was shown stays where it was. */
export const movedFrom202 = (before: readonly string[], after: readonly string[]): number => { const at = before.findIndex((id, index) => after[index] !== id); return at < 0 ? Infinity : at; };
export const tapsAfterMove202 = (wait = 400, clock: () => number = Date.now) => {
  let above = '', rows: readonly string[] = [], top = -Infinity; const changed: number[] = []; // when each place of the list last held something else
  return {
    /** After every paint: what is drawn above the wines (any text that changes when it does) and the wines, in order. */
    shown: (nowAbove: string, now: readonly string[]) => {
      const pushed = rows.length > 0 && nowAbove !== above, from = !rows.length ? Infinity : pushed ? 0 : movedFrom202(rows, now), at = clock();
      if (pushed) top = at; for (let place = from; place < Math.max(rows.length, now.length); place += 1) changed[place] = at;
      above = nowAbove; rows = now;
    },
    /** Whether that wine (null: one drawn above the list) has been in its place long enough to be the one tapped. */
    still: (id: string | null): boolean => clock() - (id === null ? top : changed[rows.indexOf(id)] ?? -Infinity) >= wait,
  };
};
