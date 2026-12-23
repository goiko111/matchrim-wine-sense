import type { StoreEstimate138 } from './storeEstimate138';

// 197: which Winerim wine a line of a list is, when the person said so: the one they chose or looked for by hand, or
// «no es este vino». It was kept only while the list was on screen: saved and opened again, the list had the reader's
// mistake back. It travels inside the saved line and leaves it when the list is opened.
export type MenuChoice197 = { none: true } | { estimate: StoreEstimate138 };
type Line = Record<string, unknown>;
const FIELD = 'eleccion197';
export const choiceOf197 = (line: object): MenuChoice197 | null => { const choice = (line as Line)[FIELD] as { none?: unknown; estimate?: { row?: { id?: unknown }; attributes?: unknown } } | undefined;
  if (!choice || typeof choice !== 'object') return null; if (choice.none === true) return { none: true };
  return choice.estimate && choice.estimate.attributes && typeof choice.estimate.attributes === 'object' && typeof choice.estimate.row?.id === 'number' ? { estimate: choice.estimate as unknown as StoreEstimate138 } : null; };
export const withoutChoice197 = <T extends object>(line: T): T => { if (!(FIELD in line)) return line; const { [FIELD]: _choice, ...rest } = line as Line; return rest as T; };
export const withChoice197 = <T extends object>(line: T, choice: MenuChoice197 | null): T => choice ? { ...line, [FIELD]: choice } : withoutChoice197(line);
/** What changes when the person corrects a line: 'no', the wine's number, or null. */
export const choiceKey197 = (line: object): string | number | null => { const choice = choiceOf197(line); return !choice ? null : 'none' in choice ? 'no' : choice.estimate.row.id; };
