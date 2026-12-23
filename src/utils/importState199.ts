import { useSyncExternalStore } from 'react';
import type { Columns199, Draft199, Mine199, Table199, Where199 } from './importWines199';

// Bringing five hundred wines takes a while and the person moves on to another tab: the errand lives here, not on the
// screen that started it, and whoever comes back finds it where it is.
export type Fail199 = 'empty' | 'excel' | 'zip' | 'big' | 'net';
export type Step199 = { at: 'idle' | 'reading' | 'seen' | 'undoing' | 'undone' | 'none' | 'stuck' | 'looking' } | { at: 'failed'; why: Fail199 } | { at: 'saving'; done: number; total: number } | { at: 'cut'; left: number } | { at: 'saved'; count: number } | { at: 'sure'; count: number };
export type Loose199 = Where199 | 'skip' | '';
export interface Import199 { ownerId: string; open: boolean; step: Step199; files: string; tables: Table199[]; columns: Columns199[]; mine: Mine199[]; loose: Loose199; going: Array<[Draft199, Where199]>; id: string }
const EMPTY: Import199 = { ownerId: '', open: false, step: { at: 'idle' }, files: '', tables: [], columns: [], mine: [], loose: '', going: [], id: '' };
const jobs = new Map<string, Import199>(), heard = new Set<() => void>(), listen = (run: () => void) => { heard.add(run); return () => { heard.delete(run); }; };
/** Each account its own: one that is still saving does not touch the panel of whoever signs in next, nor shows them anything. */
export const import199 = (ownerId: string): Import199 => jobs.get(ownerId) ?? EMPTY;
export const setImport199 = (ownerId: string, change: Partial<Omit<Import199, 'ownerId'>>) => { jobs.set(ownerId, { ...import199(ownerId), ...change, ownerId }); heard.forEach(run => run()); };
export const useImport199 = (ownerId: string): Import199 => useSyncExternalStore(listen, () => import199(ownerId));
