import { CHOSEN211 } from './confirmedCatalogIdentity95';
import type { MenuScanWine } from './wineMenuScan';

// 211: a wine of the list that the person has looked for in Winerim keeps, beside the shop's data, what the list says (`lista211`).
const words = (value: string | null | undefined) => (value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const numbers = (value: string) => value.split(' ').filter(word => /^(?:\d+|[ivx]+)$/.test(word)).join(' ');
const distance = (one: string, other: string) => { let row = Array.from({ length: other.length + 1 }, (_, at) => at);
  for (let i = 1; i <= one.length; i += 1) { const next = [i]; for (let j = 1; j <= other.length; j += 1) next.push(Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (one[i - 1] === other[j - 1] ? 0 : 1))); row = next; }
  return row[other.length]; };
/** The same name with a letter mended («Rcda Reserva», «Roda Reserva»), and not another wine («Roda I», «Roda II»). */
export const sameName211 = (before: string, after: string): boolean => { const one = words(before), other = words(after); if (one === other) return true;
  return numbers(one) === numbers(other) && distance(one, other) <= Math.min(3, Math.max(1, Math.floor(Math.max(one.length, other.length) * 0.2))); };

/** The line as it was before that wine was chosen, with what has been corrected since. */
export const unchosen211 = (wine: MenuScanWine, listed: MenuScanWine['lista211'] = wine.lista211): Partial<MenuScanWine> | null => listed ? {
  nombre: listed.nombre, productor: listed.productor, anada: listed.anada, ...(listed.leido ?? {}),
  campos_inferidos: Array.from(new Set([...(wine.campos_inferidos ?? []), ...(Array.isArray(listed.campos_inferidos) ? listed.campos_inferidos : [])])),
  dudas: (wine.dudas ?? []).filter(doubt => !CHOSEN211.test(doubt)), lista211: undefined,
  canonicalId: null, originalSheet: null, sensorySource: 'inference', atributos: null, compatibilidad: null, affinity_calibrated: false, confidence: null, razon: null,
} : null;
