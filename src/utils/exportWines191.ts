// 191 (goal of 22-dec-2026): the person's wines and notes in a file of their own (it opens in Numbers or Excel). It is
// built on the phone and goes only where they choose in the system's share sheet.
import { dayKey199 } from './day199';
import { opinion202, STATES202 } from './ownScore202';
export type ExportWine191 = { name: string; producer?: string | null; vintage?: number | null; region?: string | null; country?: string | null; grape_varieties?: string[] | null; status?: string | null; quantity?: number | null;
  rating?: string | null; personal_note?: string | null; consumption_place?: string | null; consumption_date?: string | null; price?: number | null; is_favorite?: boolean | null; place_details?: unknown };
const PLACE: Record<string, string> = { collection: 'En bodega', wishlist: 'Por probar', tasted: 'Probado' };
/** 202: the person's own number, under a name no other application uses: only from here does it come back as theirs. */
export const SCORE202 = 'Mi puntuación (0-100)';
/** A cell starting with = + - @ would be run as a formula by a spreadsheet: it is written as text. */
export const cell191 = (value: unknown): string => { let text = String(value ?? '').replace(/\r\n?/g, '\n').trim(); if (/^[=+\-@\t]/.test(text)) text = `'${text}`; return /[";\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text; };
export const winesCsv191 = (wines: readonly ExportWine191[]): string => '\uFEFF' + [['Vino', 'Bodega', 'Añada', 'Zona', 'País', 'Uvas', 'Dónde está', 'Botellas', 'Valoración', 'Favorito', 'Mi nota', 'Lugar', 'Fecha', 'Precio', SCORE202],
  ...wines.map(wine => ({ wine, said: opinion202(wine) })).map(({ wine, said }) => [wine.name, wine.producer, wine.vintage, wine.region, wine.country, (wine.grape_varieties ?? []).join(', '), PLACE[wine.status ?? ''] ?? '', wine.status === 'collection' ? wine.quantity ?? 1 : '',
    STATES202.find(({ state }) => state === said.state)?.label ?? '', wine.is_favorite ? 'Sí' : '', wine.personal_note, wine.consumption_place, dayKey199(wine.consumption_date), typeof wine.price === 'number' ? String(wine.price).replace('.', ',') : '', said.score?.value])].map(row => row.map(cell191).join(';')).join('\r\n');
export const shareWines191 = async (wines: readonly ExportWine191[], day = dayKey199(new Date().toISOString())!): Promise<'shared' | 'cancelled' | 'unavailable'> => {
  const file = new File([winesCsv191(wines)], `mis-vinos-matchrim-${day}.csv`, { type: 'text/csv' });
  if (!navigator.canShare?.({ files: [file] })) return 'unavailable';
  try { await navigator.share({ files: [file] }); return 'shared'; } catch (error) { return (error as { name?: string })?.name === 'AbortError' ? 'cancelled' : 'unavailable'; } };
