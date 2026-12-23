/** The server answers a thousand lines at most: every page is asked for. */
export const allRows199 = async <T,>(page: (from: number, to: number) => PromiseLike<{ data: unknown; error: unknown }>, most = 20_000): Promise<T[]> => { const all: T[] = [];
  for (let from = 0; from < most; from += 1000) { const { data, error } = await page(from, from + 999); if (error) throw error; const rows = (data ?? []) as T[]; all.push(...rows); if (rows.length < 1000) break; }
  return all; };
