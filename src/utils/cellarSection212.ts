// 212: whoever was looking at «Probados», asked aiRIM something and came back with the tab «Mis vinos» was left in «En bodega», at the top. A tab of the iPhone
// comes back to where it was: the section is noted in memory, for that person, and where in its list they were is already kept by cellarPlace203.
let last: { owner: string; path: string; at: number } | null = null;
const LASTS_MS = 30 * 60_000, SECTION = /^\/my-wines(?:\/(?!add$)[a-z-]+)?$/;
export const keepSection212 = (owner: string, path: string, now = Date.now()) => { if (SECTION.test(path)) last = { owner, path, at: now }; };
export const sectionLeft212 = (owner: string, now = Date.now()): string | null => last && last.owner === owner && now - last.at >= 0 && now - last.at < LASTS_MS ? last.path : null;
