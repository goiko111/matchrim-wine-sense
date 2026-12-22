const text = (value: unknown) => String(value ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

// 140: grapes a list prints next to the brand («MARCO REAL – Syrah»), with the names the store uses for the same
// grape. Names that are also a place or a surname (Cariñena, Mataró, Palomino) are left out on purpose: a false
// «no encontramos» is worse than a range.
export const GRAPES140: ReadonlyArray<readonly string[]> = [
  ['Tempranillo', 'Tinta Fina', 'Tinto Fino', 'Tinta de Toro', 'Tinta del País', 'Cencibel', 'Ull de Llebre'],
  ['Garnacha', 'Garnatxa', 'Grenache'], ['Syrah', 'Shiraz'], ['Cabernet Sauvignon'], ['Cabernet Franc'], ['Cabernet'], ['Merlot'], ['Malbec'],
  ['Graciano'], ['Mazuelo', 'Carignan', 'Samsó'], ['Monastrell', 'Mourvèdre'], ['Mencía'], ['Bobal'], ['Pinot Noir'], ['Petit Verdot'],
  ['Verdejo'], ['Albariño', 'Alvarinho'], ['Godello'], ['Viura', 'Macabeo'], ['Chardonnay'], ['Sauvignon Blanc'], ['Riesling'],
  ['Gewürztraminer'], ['Moscatel', 'Muscat', 'Moscato'], ['Xarel·lo'], ['Treixadura'], ['Pedro Ximénez'], ['Hondarrabi Zuri'],
  ['Pinot Grigio', 'Pinot Gris'], ['Primitivo', 'Zinfandel'],
  ['Prieto Picudo'], ['Callet'], ['Listán Negro'], ['Sumoll'], ['Trepat'], ['Nebbiolo'], ['Sangiovese'], ['Viognier']];
export const grapeGroups140 = (folded: string) => { const padded = ` ${folded} `;
  const found = GRAPES140.flatMap(group => { const name = group.find(grape => padded.includes(` ${text(grape)} `)); return name ? [{ group, name }] : []; });
  // «Cabernet Sauvignon» is not also a loose «Cabernet».
  return found.filter(item => item.group[0] !== 'Cabernet' || !found.some(other => other !== item && other.group[0].startsWith('Cabernet '))); };

// 191 (real list, 22-dec-2026): «Chardonnay, Les Noisetiers, Kistler», «Tempranillo-Garnacha Tinta, Reserva, Muga». A
// list written as «grape, wine, winery» was searched with its commas and its grape, and eighteen of twenty-four wines
// came back «no lo hemos encontrado». The parts are told apart here; each reading is still compared word by word.
const COLOUR191 = /\b(?:tint[oa]|blanc[oa]|negra?|noir|red|white|y|e|and|et|varietal)\b/g;
/** «Tempranillo-Garnacha Tinta» is only grapes; «Santiago Ruiz» or «Chardonnay Reserva» is not. */
export const onlyGrapes191 = (value: string): boolean => {
  let left = ` ${text(value)} `; if (!grapeGroups140(text(value)).length) return false;
  [...GRAPES140].flat().map(text).sort((a, b) => b.length - a.length).forEach(grape => { left = left.split(` ${grape} `).join('  '); });
  return !left.replace(COLOUR191, ' ').trim();
};
/** Whether a store wine is made with a grape the line prints: null when the store does not say. «Sauvignon» alone is Sauvignon Blanc. */
export const rowHasGrape191 = (row: { name?: string | null; grapes?: unknown }, grapes: readonly string[]): boolean | null => {
  const wanted = grapes.flatMap(grape => grapeGroups140(text(grape)).flatMap(({ group }) => [...group].map(text))); if (!wanted.length) return null;
  const listed = text(JSON.stringify(row.grapes ?? '')), known = ` ${text(row.name)} ${listed} `, whites = known.split(' cabernet sauvignon ').join('  ');
  if (wanted.some(grape => known.includes(` ${grape} `)) || (wanted.includes('sauvignon blanc') && whites.includes(' sauvignon '))) return true;
  return listed ? false : null;
};
const COUNTRY191 = new Set(['spain', 'espana', 'france', 'francia', 'italy', 'italia', 'portugal', 'germany', 'alemania', 'austria', 'usa', 'chile', 'argentina', 'australia', 'new zealand', 'nueva zelanda', 'south africa', 'sudafrica']);
export const isCountry191 = (part: string) => COUNTRY191.has(text(part));
/** `grape`: only the winery and the grape are printed, so a wine whose grape the store does not say is not taken for it. `winery`: this reading leaves a printed part out, so the wine must be of the winery it names («Villa Cornaro, Prosecco, Extra Dry» is not another house's Prosecco). */
export type ListReading191 = { query: string; names: Array<{ name: string; producer: string | null }>; winery?: string; grape?: true };
export const ofWinery191 = (winery: string, reading: ListReading191): boolean => { if (!reading.winery) return true;
  const known = ` ${text(winery)} `; return text(reading.winery).split(' ').some(word => word.length >= 4 && known.includes(` ${word} `)); };
/** The ways a line with commas may be read, most likely first. Empty for a line without commas. */
export const commaReadings191 = (line: string): { grapes: string[]; readings: ListReading191[] } => {
  const parts = line.replace(/\b(?:19|20)\d{2}\b/g, ' ').replace(/\bN\.?\s?V\.?(?=\s|,|$)/gi, ' ').replace(/[«»"“”*]/g, ' ').split(',').map(part => part.replace(/\s+/g, ' ').trim()).filter(Boolean);
  if (parts.length < 2) return { grapes: [], readings: [] };
  const grapes = parts.filter(onlyGrapes191);
  // «…, Marlborough, New Zealand»: when the line ends in a country, the part before it is the zone, not the winery.
  const country = parts.findIndex((part, index) => index > 0 && isCountry191(part));
  const zone = country > 0 && parts.slice(0, country - 1).some(part => !onlyGrapes191(part)) ? country - 1 : -1;
  const rest = parts.filter((part, index) => index !== zone && !onlyGrapes191(part) && !isCountry191(part) && !/\b(?:DO|DOCG?|DOCa|AOC|AOP|IGT|IGP|DOP|D\.O\.)(?=\W|$)/.test(part));
  const readings: ListReading191[] = [], add = (query: string, ...names: ListReading191['names']) => {
    if (text(query).replace(/ /g, '').length >= 4 && query.length <= 120 && !readings.some(item => text(item.query) === text(query))) readings.push({ query, names }); };
  const last = rest[rest.length - 1], both = (wine: string, winery: string) => add(`${winery} ${wine}`, { name: `${winery} ${wine}`, producer: null },
    { name: wine, producer: winery }, { name: winery, producer: wine }, { name: `${wine} ${winery}`, producer: null });
  if (rest.length === 1) { if (grapes[0]) add(`${last} ${grapes[0]}`, { name: `${last} ${grapes[0]}`, producer: null }, { name: grapes[0], producer: last });
    add(last, { name: last, producer: null }); if (grapes[0]) readings.forEach(item => { item.grape = true; }); }
  if (rest.length >= 2) both(rest.slice(0, -1).join(' '), last);
  if (rest.length >= 3) { const before = readings.length; both(rest.slice(1, -1).join(' '), last); if (readings.length > before) readings[readings.length - 1].winery = last; }
  // «Marques De Casa, Concha Y Toro» is the wine «Marqués de Casa Concha» of a winery the store files under that name.
  if (rest.length === 2 && grapes[0] && last.includes(' ')) { const name = `${rest[0]} ${last.split(' ')[0]} ${grapes[0]}`; add(name, { name, producer: null }); }
  return { grapes, readings: readings.slice(0, 3) };
};
