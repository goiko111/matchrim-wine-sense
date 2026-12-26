import { Capacitor } from '@capacitor/core';

/** 201: something was saved after leaving the screen: «Mis vinos», if it is open, may have been read before it and reads again. */
export const LATE200 = 'matchrim:cellar-late200';
export const tellLate201 = () => { if (Capacitor.isNativePlatform()) window.dispatchEvent(new Event(LATE200)); };

const line = new Map<string, Promise<void>>(), ends = new Map<string, number>();
/** How many times something with that name has ended being saved: whoever looked before the last one looks again. */
export const ends201 = (key: string) => ends.get(key) ?? 0;
/** 201: the same wine asked for again waits for the first time (12 s at most), or it was looked for before being there and stayed twice.
 *  Gives back how to say that this one has ended. */
export const turn201 = async (key: string, patience = 12_000): Promise<() => void> => {
  const before = line.get(key); let end: () => void = () => undefined;
  const mine = new Promise<void>(done => { end = () => { ends.set(key, ends201(key) + 1); done(); }; }); line.set(key, mine); void mine.then(() => { if (line.get(key) === mine) line.delete(key); });
  if (before) await new Promise<void>(go => { const late = setTimeout(go, patience); void before.then(() => { clearTimeout(late); go(); }); });
  return end; };
/** One queue for the whole app: a photo, a list, a dish, the search or the sheet of a bottle do not add the same wine at once. */
export const wineLine201 = (userId: string, name: string) => `${userId}|${name.trim().slice(0, 200)}`;
export const inLine201 = async <T,>(userId: string, name: string, go: () => Promise<T>): Promise<T> => {
  const end = await turn201(wineLine201(userId, name)); try { return await go(); } finally { end(); } };
