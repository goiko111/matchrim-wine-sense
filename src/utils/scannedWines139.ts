import { isMatchrimLocalOwner } from './matchrimLocalOwner';

// 139: a scanned bottle was kept only if the person tapped «Guardar»; leaving the screen lost it. The wines a scan
// identifies are remembered on this device (name, winery, vintage, score), per account, so Home can offer them again.
export interface ScannedWine139 { name: string; winery: string | null; vintage: string | null; score: number | null; at: number;
  /** 144: the person answered «¿Te gustó?» on Home and the wine was saved; remembered so the question is not asked again. */
  saved?: boolean;
  /** 144: the score came from the wine's linked catalogue sheet (not a store estimate): Home reopens it under that same comparison. */
  catalogue?: boolean }
const KEY = 'matchrim.scanned_wines.v1', MAX = 12;
export const SCANNED_WINES_EVENT139 = 'matchrim:scanned-wines-updated';
const read = (): Record<string, ScannedWine139[]> => {
  try { const parsed = JSON.parse(window.localStorage.getItem(KEY) || '{}'); return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {}; }
  catch { return {}; }
};
const valid = (item: unknown): item is ScannedWine139 => Boolean(item && typeof item === 'object'
  && typeof (item as ScannedWine139).name === 'string' && (item as ScannedWine139).name.trim() && typeof (item as ScannedWine139).at === 'number'
  && [(item as ScannedWine139).winery, (item as ScannedWine139).vintage].every(text => text == null || typeof text === 'string'));
const id = (wine: Pick<ScannedWine139, 'name' | 'winery' | 'vintage'>) => [wine.name, wine.winery ?? '', wine.vintage ?? ''].join('|').toLowerCase();

// 182: the same bottle scanned twice showed twice in «Escaneos anteriores» when one reading caught the winery or the
// vintage and the other did not («Remelluri Reserva» and «Remelluri Reserva · 2016»). Same name (accents and case
// aside) and nothing that contradicts — a different winery or a different vintage — is the same wine.
const fold = (text: string | null | undefined) => (text ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const agree = (a: string | null | undefined, b: string | null | undefined) => !fold(a) || !fold(b) || fold(a) === fold(b);
export const sameScannedWine182 = (a: Pick<ScannedWine139, 'name' | 'winery' | 'vintage'>, b: Pick<ScannedWine139, 'name' | 'winery' | 'vintage'>) =>
  id(a) === id(b) || (fold(a.name) === fold(b.name) && agree(a.winery, b.winery) && agree(a.vintage, b.vintage));
const unique = (list: ScannedWine139[]) => list.reduce<ScannedWine139[]>((kept, item) => {
  const first = kept.findIndex(other => sameScannedWine182(other, item));
  if (first < 0) return [...kept, item];
  // The newer reading stays; what only the older one knew (winery, vintage, that it was saved) is kept.
  const newer = kept[first];
  kept[first] = { ...newer, winery: newer.winery ?? item.winery, vintage: newer.vintage ?? item.vintage, ...(newer.saved || item.saved ? { saved: true } : {}) };
  return kept;
}, []);

export const getScannedWines139 = (ownerId: string | null): ScannedWine139[] => {
  if (typeof window === 'undefined') return [];
  const list = read()[ownerId ?? 'anonymous'];
  return Array.isArray(list) ? unique(list.filter(valid)).slice(0, MAX) : [];
};
export const recordScannedWine139 = (ownerId: string | null, wine: { name?: string | null; winery?: string | null; vintage?: string | number | null; score?: number | null; catalogue?: boolean }) => {
  if (typeof window === 'undefined' || !wine.name?.trim() || (ownerId !== null && !isMatchrimLocalOwner(ownerId))) return;
  const entry: ScannedWine139 = { name: wine.name.trim().slice(0, 200), winery: wine.winery?.trim().slice(0, 160) || null,
    vintage: wine.vintage == null || wine.vintage === '' ? null : String(wine.vintage).slice(0, 4),
    score: typeof wine.score === 'number' && Number.isFinite(wine.score) ? Math.round(wine.score) : null, at: Date.now() };
  if (wine.catalogue && entry.score !== null) entry.catalogue = true;
  try {
    const all = read(), owner = ownerId ?? 'anonymous';
    const before = Array.isArray(all[owner]) ? all[owner].filter(valid) : [];
    all[owner] = unique([entry, ...before]).slice(0, MAX);
    window.localStorage.setItem(KEY, JSON.stringify(all));
    window.dispatchEvent(new Event(SCANNED_WINES_EVENT139));
  } catch { /* Storage full or unavailable: the scan itself is unaffected. */ }
};
export const markScannedSaved144 = (ownerId: string | null, wine: Pick<ScannedWine139, 'name' | 'winery' | 'vintage'>) => {
  try { const all = read(), owner = ownerId ?? 'anonymous'; if (!Array.isArray(all[owner])) return;
    all[owner] = all[owner].filter(valid).map(item => sameScannedWine182(item, wine) ? { ...item, saved: true } : item);
    window.localStorage.setItem(KEY, JSON.stringify(all)); window.dispatchEvent(new Event(SCANNED_WINES_EVENT139));
  } catch { /* The wine is saved all the same; only the reminder is lost. */ }
};
// 178: a label read wrong and then corrected left the wrong name in Home's «Escaneos anteriores» for good. The entry
// of the wrong reading is forgotten when the person corrects it (never one they saved).
export const forgetScannedWine178 = (ownerId: string | null, wine: { name?: string | null; winery?: string | null; vintage?: string | number | null }) => {
  if (typeof window === 'undefined' || !wine.name?.trim()) return;
  const gone = id({ name: wine.name.trim().slice(0, 200), winery: wine.winery?.trim().slice(0, 160) || null,
    vintage: wine.vintage == null || wine.vintage === '' ? null : String(wine.vintage).slice(0, 4) });
  try { const all = read(), owner = ownerId ?? 'anonymous'; if (!Array.isArray(all[owner])) return;
    const kept = all[owner].filter(valid).filter(item => item.saved || id(item) !== gone);
    if (kept.length === all[owner].length) return;
    all[owner] = kept; window.localStorage.setItem(KEY, JSON.stringify(all)); window.dispatchEvent(new Event(SCANNED_WINES_EVENT139));
  } catch { /* Home keeps the old line; the correction itself is unaffected. */ }
};
export const clearScannedWines139 = (ownerId: string | null) => {
  try { const all = read(); delete all[ownerId ?? 'anonymous']; window.localStorage.setItem(KEY, JSON.stringify(all)); window.dispatchEvent(new Event(SCANNED_WINES_EVENT139)); }
  catch { /* nothing to clear */ }
};
