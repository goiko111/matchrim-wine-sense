// 186 (owner's iPhone, 17-dic-2026): «Roda I Reserva» 2020 rated from the search sheet opened in Mis vinos with the
// text, alcohol and drinking window of another vintage under the label «Añada 2020». The saved-wine sheet asked the
// store again by name and took whatever it answered (the batch search answers one row, of any vintage), although the
// wine keeps the public row it was saved from. The sheet now opens that same row; without it, it looks for the row of
// the bottle's own vintage; and when Winerim has no such row the sheet says which vintage its data belongs to.
import { estimateListing139, matchListing139, readListingLine139, searchStore139 } from './storeListing139';
import type { PublicGlobalRow103 } from './nativeGlobalCatalogue103';

export type SavedIdentity186 = { name: string; producer?: string | null; vintage?: string | number | null };
export type SavedReference186 = { id: number; slug: string } | null | undefined;

const yearOf = (value: string | number | null | undefined) => /^(19|20)\d{2}$/.test(String(value ?? '')) ? String(value) : '';

/** The row a saved wine shows: the one it was saved from, else the one of its vintage, else what the search estimated. */
export const pickSavedRow186 = <Row extends PublicGlobalRow103>(identity: SavedIdentity186, saved: SavedReference186,
  estimate: Row | null, rows: readonly Row[]): Row | null => {
  const own = saved ? rows.find(row => row.id === saved.id && row.slugname === saved.slug) : undefined;
  const year = yearOf(identity.vintage);
  // 187: the person can now correct the vintage of a saved wine, so the saved row is the answer only while it is of
  // the bottle's vintage (or one of the two carries none); otherwise the row of the corrected vintage is looked for.
  if (own && (!year || !yearOf(own.vintage) || yearOf(own.vintage) === year)) return own;
  if (!own && (!year || !estimate)) return estimate;
  if (year && estimate && yearOf(estimate.vintage) === year) return estimate;
  const again = matchListing139({ name: identity.name, producer: identity.producer, vintage: year }, rows);
  return again?.kind === 'exact' && yearOf(again.estimate.row.vintage) === year ? again.estimate.row as Row : own ?? estimate;
};

export const savedWinerimRow186 = async (identity: SavedIdentity186, saved: SavedReference186, signal?: AbortSignal): Promise<PublicGlobalRow103 | null> => {
  const match = await estimateListing139({ name: identity.name, producer: identity.producer, vintage: identity.vintage }, signal);
  const estimate = match?.kind === 'exact' ? match.estimate.row : null;
  const year = yearOf(identity.vintage);
  // One more search only when it can change the answer: a saved row to open, or an estimate of another vintage.
  if (!saved && !(year && estimate && yearOf(estimate.vintage) !== year)) return estimate;
  const rows = await searchStore139(readListingLine139({ name: identity.name }).query, signal).catch(() => [] as const);
  if (signal?.aborted) throw new DOMException('Cancelled', 'AbortError');
  return pickSavedRow186(identity, saved, estimate, rows);
};

/** What to tell the person when the bottle is of one vintage and Winerim's data of another (or of none). */
export const vintageGap186 = (bottle: string | number | null | undefined, sheet: string | number | null | undefined): string | null => {
  const mine = yearOf(bottle), theirs = yearOf(sheet);
  if (!mine || mine === theirs) return null;
  return theirs
    ? `Winerim no tiene la ficha de ${mine}. Estos datos son de su ficha de ${theirs}: el alcohol, la crianza y el clima pueden cambiar de una añada a otra.`
    : `Estos datos son de la ficha general de Winerim, sin añada. Pueden no coincidir del todo con tu ${mine}.`;
};
