// 209 (owner, 30-dic-2026: «Sí, solo si el precio es bueno»). A wine list says «Buen precio» next to a wine that costs clearly less than in other
// restaurants, and nothing at all next to the rest: the restaurants are Winerim's clients, and a wine is never called expensive here.
// What it is compared with are the bottle prices of the public store, one row per restaurant that sells the wine (see storeListing139).
// Measured on 29-dic with the single usual price of the batch: a glass of Bricco dell'Uccellone at 35 € passed for a bottle at a third of its price, and
// a wine sold by one restaurant was compared with itself. So: bottles of 75 cl in euros only, and at least eight restaurants.
export type UsualPrice209 = { /** the middle price */ usual: number; /** one restaurant in four is at or below it */ low: number; places: number; /** the middle price of a vintage that five or more have */ years?: Record<string, number> };
export type PlacePrice209 = { price: number; year: string };

export const PLACES209 = 8;
const SAME_YEAR209 = 5;
const sorted = (values: readonly number[]) => [...values].sort((a, b) => a - b);
const at = (values: readonly number[], share: number) => values[Math.floor((values.length - 1) * share)];

/** What the wine usually costs, or null when too few restaurants have it to say so. */
export const usualPrice209 = (prices: readonly PlacePrice209[]): UsualPrice209 | null => {
  const valid = prices.filter(({ price }) => Number.isFinite(price) && price >= 6 && price <= 900); if (valid.length < PLACES209) return null;
  const middle = at(sorted(valid.map(({ price }) => price)), .5), near = valid.filter(({ price }) => price >= middle * .4 && price <= middle * 2.5);
  if (near.length < PLACES209) return null;
  const all = sorted(near.map(({ price }) => price)), byYear = new Map<string, number[]>();
  near.forEach(({ price, year }) => { if (year) byYear.set(year, [...(byYear.get(year) ?? []), price]); });
  const years = Object.fromEntries([...byYear].filter(([, own]) => own.length >= SAME_YEAR209).map(([year, own]) => [year, at(sorted(own), .5)]));
  return { usual: at(all, .5), low: at(all, .25), places: all.length, ...(Object.keys(years).length ? { years } : {}) };
};

/** Below this share of the usual price it is not a bargain: it is a glass, half a bottle or another wine. */
const TOO_LOW209 = .55;
/** With the usual price that came with the wine: whether it is worth asking the restaurants' prices at all. Most lines of a list never ask. */
export const maybeGood209 = (price: number | null | undefined, typical: number | null | undefined): price is number =>
  typeof price === 'number' && price >= 6 && (typeof typical !== 'number' || (price <= typical * .95 && price >= typical * .5));

/** The usual price to tell next to «Buen precio», or null: nothing is said. A tenth and two euros less than usual, and among the cheapest fourth. */
export const goodPrice209 = (price: number | null | undefined, wine: UsualPrice209 | null | undefined, vintage?: number | string | null): number | null => {
  if (typeof price !== 'number' || !wine || wine.places < PLACES209) return null;
  const own = wine.years?.[String(vintage ?? '')], usual = own === undefined ? wine.usual : Math.min(own, wine.usual);
  return price >= wine.usual * TOO_LOW209 && price <= wine.low && price <= usual * .9 && usual - price >= 2 ? Math.round(usual) : null;
};

/** The prices are those of restaurants in Spain. Abroad, the same bottle costs something else and nothing is said. The phone's own time zone is enough: no permission is asked. */
export const inSpain209 = (zone: string | undefined = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone; } catch { return undefined; } })()): boolean =>
  /^(?:Europe\/Madrid|Atlantic\/Canary|Africa\/Ceuta)$/.test(zone ?? '');
/** A list photographed on a trip and opened at home: when most of its wines are from elsewhere, only the Spanish ones are compared. */
export const comparable209 = (countries: readonly (string | null | undefined)[]): ((country: string | null | undefined) => boolean) => {
  const known = countries.filter(Boolean), home = known.filter(country => spanish209(country)).length, local = known.length > 0 && home * 2 >= known.length;
  return country => local || spanish209(country); };
const spanish209 = (country: string | null | undefined) => /^(?:es|esp|espana|españa|spain)$/i.test((country ?? '').trim());
/** The words a list uses for something that is not a bottle of 75 cl. */
export const otherSize209 = (text: string): boolean => /\b(?:magnum|m[aá]gnum|jeroboam|media botella|medias botellas|half bottle|benjam[ií]n|37[.,]?5|375|50\s?cl|500\s?ml|1[.,]5\s?l|150\s?cl|3\s?l)\b|(?:^|\s)1\/2(?:\s|$)/i.test(text);

const words209 = (value: string | null | undefined) => (value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().split(/[^a-z0-9]+/).filter(word => word && !/^(?:19|20)\d{2}$/.test(word));
const SMALL209 = new Set('de del la las los lo el y e i d l di du des le do da dos das a al en the of by chateau domaine bodega bodegas vino vinos vinedo vinedos tinto tinta blanco blanca rosado rosada red white doc doca docg aoc igp vt'.split(' '));
const CLASS209 = new Set('crianza crianzas reserva reservas gran roble barrica joven seleccion especial edicion aniversario vendimia parcela parcelas fermentado lias'.split(' ')), oneOf209 = (word: string) => /^(?:crianzas|reservas|parcelas)$/.test(word) ? word.slice(0, -1) : word;
/** For its affinity a line may be the only wine that starts like it: «Mar de Frades Albariño» found its Finca Valiñas, at twice the price of the wine on the list. For its price
 * the line has to say the whole name of the wine, and neither the line nor its section may say a class («Reserva», «Roble») that the wine does not have. */
export const sameWine209 = (line: { name: string; producer?: string | null; section?: string | null }, wine: { name: string; subname?: string | null; winery: string }): boolean => {
  const own = words209(`${wine.name} ${wine.subname ?? ''}`).map(oneOf209), said = words209(line.name).map(oneOf209), all = new Set([...said, ...words209(line.producer)]), classes = said.filter(word => CLASS209.has(word));
  return own.length > 0 && own.every(word => SMALL209.has(word) || all.has(word)) && (classes.length ? classes : words209(line.section).map(oneOf209).filter(word => CLASS209.has(word))).every(word => own.includes(word)); };
