import type { MenuScanWine } from './wineMenuScan';
import { menuLineKey139 } from './menuEstimates139';
import { checkOwn198, type OwnDraft198 } from './ownIdentity198';
import { kindOf195, type WineKind195 } from './typeLeaning195';

// 198 (120): what was read wrong of a line of the list could only be corrected in «Más opciones › Guardar o corregir un
// vino › Editar y guardar › Editar». Now in the sheet of the wine itself.
type Line198 = Pick<MenuScanWine, 'nombre' | 'productor' | 'anada' | 'region' | 'tipo'>;
export type LineDraft198 = { name: string; producer: string; vintage: string; region: string; type: WineKind195 | '' };
export const lineDraft198 = (wine: Line198): LineDraft198 => ({ name: wine.nombre, producer: wine.productor ?? '', vintage: wine.anada ? String(wine.anada) : '', region: wine.region ?? '', type: kindOf195(wine.tipo) ?? '' });
export type LineCheck198 = { ok: true; fix: Partial<Line198> } | { ok: false; field: 'name' | 'vintage'; message: string };
/** Only what the person changed: the rest stays exactly as it was read. */
export const checkLine198 = (wine: Line198, draft: LineDraft198, now?: number): LineCheck198 => {
  const own: OwnDraft198 = { name: draft.name, producer: draft.producer, vintage: draft.vintage, region: draft.region, type: draft.type, country: '', grapes: '', store: null };
  const checked = checkOwn198({ name: wine.nombre, producer: null, vintage: null, region: null, country: null, grape_varieties: null }, own, now);
  if (checked.ok === false) return checked;
  const { identity } = checked, before = lineDraft198(wine);
  return { ok: true, fix: { ...(identity.name !== wine.nombre.trim() ? { nombre: identity.name } : {}), ...((identity.producer ?? '') !== before.producer.trim() ? { productor: identity.producer } : {}),
    ...((identity.vintage ?? null) !== (before.vintage ? Number(before.vintage) : null) ? { anada: identity.vintage } : {}), ...((identity.region ?? '') !== before.region.trim() ? { region: identity.region } : {}),
    ...(draft.type && draft.type !== before.type ? { tipo: draft.type } : {}) } };
};
/** The wine the person chose by hand is still that one when only its year, zone or colour had been misread. */
export const sameWineLine198 = (wine: Line198, fix: Partial<Line198>) => !('nombre' in fix) && !('productor' in fix) && menuLineKey139({ ...wine, ...fix }) !== menuLineKey139(wine);
