// 196: which saved wine is «this one». The vintage decides: an entry with the same vintage (or both without one) is the
// same wine. When only one side has a vintage it is taken for the same wine if there is a single candidate and nothing the
// person said is overwritten; if not, it is saved apart (the sheet of Mis vinos offers to join two copies).
type Row = { producer?: string | null; vintage?: number | null; rating?: string | null };
const same = (value: string | null | undefined, other: string | null | undefined) => (value ?? '').trim().toLowerCase() === (other ?? '').trim().toLowerCase();
export const yearOf196 = (vintage: string | number | null | undefined): number | null => /^(19|20)\d{2}$/.test(String(vintage ?? '')) ? Number(vintage) : null;
export const sameSaved196 = <R extends Row>(rows: readonly R[], wine: { producer?: string | null; vintage?: string | number | null }, rating: string | null = null): R | null => {
  const year = yearOf196(wine.vintage), list = rows.filter(row => same(row.producer, wine.producer?.slice(0, 160)));
  const exact = list.find(row => (row.vintage ?? null) === year); if (exact) return exact;
  const loose = list.filter(row => row.vintage == null || year === null); if (loose.length !== 1) return null;
  return rating && loose[0].rating && loose[0].rating !== rating ? null : loose[0];
};
