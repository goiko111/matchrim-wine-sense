import { useSyncExternalStore } from 'react';

// 212: whoever was looking at «Probados», asked aiRIM something and came back with the tab «Mis vinos» was left in «En bodega», at the top. A tab of the iPhone
// comes back to where it was: the section is noted in memory, for that person, and where in its list they were is already kept by cellarPlace203.
let last: { owner: string; path: string; /** null while they are in it: the half hour is counted from leaving, as with the place of the list. */ at: number | null } | null = null;
const LASTS_MS = 30 * 60_000, SECTION = /^\/my-wines(?:\/(?!add$)[a-z-]+)?$/, heard = new Set<() => void>();
/** They are in this section; what comes back is for when they leave it. */
export const keepSection212 = (owner: string, path: string) => { if (!SECTION.test(path)) return undefined;
  const here = { owner, path, at: null as number | null }; last = here; return (now = Date.now()) => { here.at = now; }; };
/** What has just been saved from another screen is what they go to look at: the tab leads to its section, not to the one they were in before. */
export const savedIn212 = (owner: string, status: string, now = Date.now()) => { if (last?.at === null && last.owner === owner) return;
  last = { owner, path: status === 'collection' ? '/my-wines' : `/my-wines/${status}`, at: now }; heard.forEach(run => run()); };
export const sectionLeft212 = (owner: string, now = Date.now()): string | null => last && last.owner === owner && (last.at === null || (now - last.at >= 0 && now - last.at < LASTS_MS)) ? last.path : null;
const listen = (run: () => void) => { heard.add(run); return () => { heard.delete(run); }; };
/** For the tab bar, which stays on screen while something is saved. */
export const useSectionLeft212 = (owner: string | null): string | null => useSyncExternalStore(listen, () => owner ? sectionLeft212(owner) : null, () => null);
