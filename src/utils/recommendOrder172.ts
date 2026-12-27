import type { RatedWine157 } from '@/utils/history157';
import { opinion202, type State202 } from '@/utils/ownScore202';

// 172 (walk of the 171 on the owner's iPhone): the twenty wines of «Para tu paladar» all said 93, so the note did not
// help to choose between them. Wines with the same note are now ordered by what the person has already rated: a zone
// or a grape they loved goes first, one they did not like goes last, and the card says why. The note is not touched.
const fold = (text: string | null | undefined) => (text ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
// 202: what each wine says is read once for each list, not once more for every wine recommended.
const said202 = new WeakMap<object, Array<State202 | null>>();
const states202 = (rated: readonly RatedWine157[]) => { let known = said202.get(rated); if (!known) said202.set(rated, known = rated.map(item => opinion202(item).state)); return known; };
export const leaning172 = (rated: readonly RatedWine157[], wine: { region?: string | null; grapes?: readonly string[] | null }): { weight: number; hint: string | null } => {
  const region = fold(wine.region), grapes = (wine.grapes ?? []).map(grape => ({ name: grape.trim(), key: fold(grape) })).filter(grape => grape.key);
  let weight = 0, hint: string | null = null, liked202: string | null = null; // 202: a «Me gustó» counts half of a «Me encantó», and is the reason only without one
  const states = states202(rated);
  for (const [at, item] of rated.entries()) {
    const said = states[at]; if (said !== 'love' && said !== 'liked' && said !== 'not_for_me') continue;
    const sign = said === 'love' ? 1 : said === 'liked' ? 0.5 : -1;
    const sameRegion = Boolean(region) && fold(item.region) === region;
    const sameGrape = grapes.find(grape => (item.grape_varieties ?? []).some(value => fold(value) === grape.key));
    if (sameRegion) { weight += 2 * sign; if (sign === 0.5) liked202 = `De ${wine.region!.trim()}, una zona que te gustó`; else if (sign > 0) hint = `De ${wine.region!.trim()}, una zona que te encantó`; }
    else if (sameGrape) { weight += sign; if (sign === 0.5) liked202 ??= `Con ${sameGrape.name}, una uva que te gustó`; else if (sign > 0) hint ??= `Con ${sameGrape.name}, una uva que te encantó`; }
  }
  return { weight, hint: weight > 0 ? hint ?? liked202 : null };
};
/** Reorders only inside each run of wines that show the same note; the order between different notes is kept. */
export const orderByLeaning172 = <T>(wines: readonly T[], note: (wine: T) => number | null, weight: (wine: T) => number): T[] => {
  const out: T[] = [];
  for (let start = 0; start < wines.length;) {
    let end = start + 1; const shown = note(wines[start]);
    while (end < wines.length && shown !== null && note(wines[end]) === shown) end += 1;
    out.push(...wines.slice(start, end).map((wine, index) => ({ wine, index, weight: weight(wine) })).sort((a, b) => b.weight - a.weight || a.index - b.index).map(item => item.wine));
    start = end;
  }
  return out;
};
