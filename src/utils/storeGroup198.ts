import { phoneCountry193 } from './homeWines193';
import { onlyGrapes191 } from './listGrapes191';
import { isCoded192, nameKey192 } from './storeName192';
import type { PublicGlobalRow103 } from './nativeGlobalCatalogue103';

// 139-194: how the rows of the store become one entry per wine. It lived in the search's component; 198 also needs it without a screen.
const key = (value: string) => value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const formats = /\b(magnum|doble magnum|jeroboam|media botella|1\/2|3\/8|37[.,]5 ?cl|50 ?cl|150 ?cl|1[.,]5 ?l(itros?)?|3 ?l(itros?)?)\b/i;
const whole = (row: PublicGlobalRow103) => [row.name, row.subname].filter(Boolean).join(' ');
const BOX193 = /\b(?:caja|case|estuche|pack) (?:de|of|con) \d+/i;
/** 194: «tempranillo» opened with four Mexican wines for a phone in Spain. Only when the search is just a grape: first those of the phone's country, in the order they came. */
export const grapeOrder194 = <Row extends PublicGlobalRow103>(rows: readonly Row[], query: string, country = phoneCountry193()): Row[] =>
  country && onlyGrapes191(query) ? [...rows.filter(row => row.country === country), ...rows.filter(row => row.country !== country)] : [...rows];
/** What makes two rows of the store the same wine, whatever the year of each one. */
export const wineKey202 = (row: PublicGlobalRow103): string => `${nameKey192(row)}|${key(row.winery)}`;
/** One entry per wine (name + winery), the one with a photo; other bottle sizes of a listed wine are dropped. */
export const groupStoreRows139 = (rows: readonly PublicGlobalRow103[], query = '') => {
  const wines = new Map<string, PublicGlobalRow103>();
  // 192: «Alión 2017» keeps the 2017 of that wine, not the most recent one, and the year is not part of the name asked for.
  const asked = query.match(/\b(?:19[5-9]|20[0-4])\d\b/)?.[0] ?? null, ofYear = (row: PublicGlobalRow103) => asked !== null && String(row.vintage ?? '') === asked;
  const single = rows.filter(row => !BOX193.test(whole(row)));
  for (const row of single.length ? single : rows) {
    // 192: codes, the year or the usual size in the name are not another wine; a row without a code stays before one with it.
    const id = wineKey202(row), previous = wines.get(id);
    if (previous && isCoded192(row) !== isCoded192(previous)) { if (isCoded192(previous)) wines.set(id, row); continue; }
    if (previous && ofYear(row) !== ofYear(previous)) { if (ofYear(row)) wines.set(id, row); continue; }
    if (!previous || (!previous.photo && row.photo) || (Boolean(previous.photo) === Boolean(row.photo) && Number(row.vintage ?? 0) > Number(previous.vintage ?? 0))) wines.set(id, row);
  }
  const all = [...wines.values()];
  const names = new Set(all.map(wineKey202));
  const base = (row: PublicGlobalRow103) => `${nameKey192({ name: row.name.replace(formats, ' ').replace(/\s+/g, ' ').trim(), subname: row.subname?.replace(formats, ' ').replace(/\s+/g, ' ').trim() || null })}|${key(row.winery)}`;
  // 140: «Ramón Bilbao» listed «Límite Sur» first; wines whose own name starts with the search go first.
  const wanted = key(asked ? query.replace(asked, ' ') : query), rank = (row: PublicGlobalRow103) => { const name = key(row.name);
    return !wanted ? 0 : name === wanted ? 0 : name.startsWith(wanted + ' ') ? 1 : ` ${name} `.includes(` ${wanted} `) ? 2 : 3; };
  return all.filter(row => !formats.test(whole(row)) || !names.has(base(row)))
    .map((row, index) => ({ row, index })).sort((a, b) => rank(a.row) - rank(b.row) || a.index - b.index).map(item => item.row);
};
