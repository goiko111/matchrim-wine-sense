// 166 (owner: «tras hacer el test, la carta no se recupera sola»). Someone without the test photographs a list, is
// sent to the test and must come back to that same list, now with its notes, without photographing it again and
// without having had to save it. The lines read are kept on the phone for a few hours, for that account only, and
// are removed when the list is opened again. Not a saved list: it has no restaurant and is not shown anywhere.
import { MAX_LINES162, menuLines199 } from './savedMenus162';
const KEY = (owner: string | null) => `matchrim.pending_menu166.${owner ?? 'anon'}`;
const HOURS = 6;
export const PENDING_MENU_ID166 = 'pendiente166';
export const PENDING_MENU_RETURN166 = `/escanear/carta?carta=${PENDING_MENU_ID166}`;
/** 216: which reading of the history it was, which saved list, and how the history called it if it was opened from there. Coming back from the test it is still that one: it was written over the last list read. */
export type PendingOf216 = { reading?: string | null; menu?: string | null; past?: { at: number; name: string } | null };
export const keepPendingMenu166 = (owner: string | null, wines: readonly Record<string, unknown>[], now = Date.now(), of?: PendingOf216) => {
  if (!wines.length) return false;
  try { globalThis.localStorage?.setItem(KEY(owner), JSON.stringify({ at: now, wines: wines.slice(0, MAX_LINES162), ...(of ? { of } : {}) })); return true; } catch { return false; }
};
export const readPendingMenu166 = (owner: string | null, now = Date.now()): Record<string, unknown>[] | null => {
  try { const parsed = JSON.parse(globalThis.localStorage?.getItem(KEY(owner)) || 'null') as { at?: unknown; wines?: unknown } | null;
    if (!parsed || typeof parsed.at !== 'number' || now - parsed.at > HOURS * 3_600_000 || now < parsed.at || !Array.isArray(parsed.wines) || !parsed.wines.length) return null;
    const wines = menuLines199(parsed.wines); return wines.length ? wines : null; } catch { return null; }
};
export const pendingOf216 = (owner: string | null): PendingOf216 => { try { const of = (JSON.parse(globalThis.localStorage?.getItem(KEY(owner)) || 'null') as { of?: PendingOf216 | null } | null)?.of, past = of?.past;
  return { reading: typeof of?.reading === 'string' ? of.reading : null, menu: typeof of?.menu === 'string' ? of.menu : null, past: typeof past?.at === 'number' && typeof past.name === 'string' ? { at: past.at, name: past.name } : null }; } catch { return {}; } };
export const clearPendingMenu166 = (owner: string | null) => { try { globalThis.localStorage?.removeItem(KEY(owner)); } catch { /* nothing kept */ } };
