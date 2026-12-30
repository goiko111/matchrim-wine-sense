import type { MenuScanTile, MenuScanWine, MenuTileResult } from './wineMenuScan';
import { menuLines199 } from './savedMenus162';
import { keepReading198, readingAge198, readReading198, type LastReading198 } from './lastReading198';
import { ROW202, rowPage202, rowRead202, tagRows202, type LiveWine202 } from './menuLive202';

// 203: a wine list left while it was being read (a call, another tab) lost the wines already on screen: coming back showed
// only the photo and «Analizar la carta», and everything was read again. What had been read stays on this phone with
// what is still missing of the photo, and only that is asked for, when the person asks.

/** A photo read in part: the parts that answered and those that did not. */
export type HalfPhoto203 = { file: File; successful: MenuTileResult[]; failed: MenuScanTile[] };
export const areHalf203 = (data: unknown): boolean => Array.isArray(data) && data.length > 0 && data.every(item => item && typeof item === 'object'
  && (item as HalfPhoto203).file instanceof Blob && Array.isArray((item as HalfPhoto203).successful) && Array.isArray((item as HalfPhoto203).failed) && (item as HalfPhoto203).failed.length > 0);
/** Null when nothing of the photo has been read: then it is read whole. */
export const halfPhoto203 = (file: File, before: readonly MenuTileResult[], parts: readonly { tile: MenuScanTile; response: MenuTileResult['response'] | null }[]): HalfPhoto203 | null => {
  const read = parts.flatMap(({ tile, response }) => response ? [{ tile, response }] : []), failed = parts.filter(({ response }) => !response).map(({ tile }) => tile);
  // The last answer takes a moment to join the list: leaving in that moment, it is not on it yet.
  if (read.length && !failed.length) failed.push(read.pop()!.tile);
  const successful = [...before, ...read];
  return successful.length && failed.length ? { file, successful, failed } : null;
};

/** Which rows belong to each unfinished photo (-1: none), and what the person had changed on them. `lost`: the photo could not be kept. `saved`: the saved list it already is, half-way. */
export type HalfRows203 = { left: number; rows: number[]; touched: [number, MenuScanWine, Partial<MenuScanWine>][]; lost?: boolean; saved?: string };
export const halfRows203 = (wines: readonly MenuScanWine[], pages: readonly number[], touched: (wine: MenuScanWine) => Partial<MenuScanWine> | undefined, now = Date.now()): HalfRows203 => {
  const rows = wines.map(wine => { const page = rowPage202(wine); return page === null ? -1 : pages.indexOf(page); });
  return { left: now, rows, touched: wines.flatMap((wine, index): HalfRows203['touched'] => { const change = rows[index] >= 0 ? touched(wine) : undefined, read = rowRead202(wine); return change && read ? [[index, read, change]] : []; }) };
};
export const validHalf203 = (half: unknown, lines: number): half is HalfRows203 => { const it = half as HalfRows203 | null | undefined;
  return Boolean(it) && typeof it!.left === 'number' && Array.isArray(it!.rows) && it!.rows.length === lines && it!.rows.every(page => Number.isInteger(page) && page >= -1) && Array.isArray(it!.touched); };
/** The rows as they were: those of an unfinished photo go back to it, so what is read now takes their place instead of repeating them. */
export const restoreRows203 = (wines: readonly MenuScanWine[], half: HalfRows203): { wines: LiveWine202[]; touched: Map<number, Partial<MenuScanWine>> } => {
  const change = new Map(half.touched.map(([index, read, fields]) => [index, { read, fields }])), touched = new Map<number, Partial<MenuScanWine>>();
  const rows = tagRows202(wines, -1).map((wine, index) => { const page = half.rows[index]; if (page < 0) return wine;
    const id = wine[ROW202]!, was = change.get(index); if (was) touched.set(id.key, was.fields);
    return { ...wine, pagina141: page, [ROW202]: { ...id, page, read: was?.read ?? id.read } }; });
  return { wines: rows, touched };
};
/** 210: whose list it is, when it came from its QR or its link. */
export type From210 = { name: string; host: string | null; soldOut: number };
const from210 = (value: unknown): From210 | undefined => { const it = value as From210 | null | undefined; return it && typeof it.name === 'string' && (it.host === null || typeof it.host === 'string') && Number.isInteger(it.soldOut) ? it : undefined; };
export type KeptMenu203 = Omit<LastReading198<Record<string, unknown>[]>, 'half' | 'from210'> & { half?: HalfRows203; from210?: From210 };
/** The last list read on this phone and not saved, whole or left half-way. */
export const keptMenu203 = (owner: string | null): KeptMenu203 | null => {
  const kept = readReading198<Record<string, unknown>[]>('wine-menu', owner, data => Array.isArray(data) && data.length > 0 && menuLines199(data).length === data.length);
  return kept && { ...kept, half: validHalf203(kept.half, kept.data.length) ? kept.half : undefined, from210: from210(kept.from210) };
};
/** The photo of that list could not be kept: its card must not promise to go on with it. */
export const photoLost203 = (owner: string | null, at: number) => { const kept = keptMenu203(owner); if (kept?.half && kept.at === at) keepReading198('wine-menu', owner, kept.data, at, { ...kept.half, lost: true }, at, kept.from210); };
export const keptMenuWords203 = ({ at, data, half, from210 }: KeptMenu203) => half?.lost
  ? { title: 'Volver a la carta que quedó a medias', detail: `${data.length === 1 ? '1 vino leído' : `${data.length} vinos leídos`} ${readingAge198(at)}. Para leer los que faltan hay que hacer otra foto.` }
  : half
  ? { title: 'Seguir con la carta que quedó a medias', detail: `${data.length === 1 ? '1 vino leído' : `${data.length} vinos leídos`} ${readingAge198(at)}. Faltan más por leer.` }
  : { title: from210?.name ? `Volver a la carta de ${from210.name}` : `Volver a la carta que leíste ${readingAge198(at)}`, detail: `${data.length === 1 ? '1 vino' : `${data.length} vinos`}, con lo que hayas corregido. No la has guardado.` };
/** 204: left in the first seconds, when only the phone had read something, the photo was kept and «Escanear» said nothing of it. */
export const waitingMenuWords204 = (photos: number, at: number) => ({ title: photos === 1 ? 'Leer la carta que fotografiaste' : `Leer las ${photos} fotos de tu carta`,
  detail: `${photos === 1 ? 'Hiciste la foto' : 'Hiciste las fotos'} ${readingAge198(at)} y ${photos === 1 ? 'se quedó' : 'se quedaron'} sin leer. ${photos === 1 ? 'Está guardada' : 'Están guardadas'}.` });
export const WAITING_MENU_ROUTE204 = '/escanear/carta-vinos';
/** Opens it at once, whatever its age: the way back from «Escanear». */
export const KEPT_MENU_ROUTE203 = '/escanear/carta-vinos?seguir=1';
/** For this long, coming back finds the list open; later, it is one tap away. */
export const HALF_OPEN_MS203 = 30 * 60_000;
