// 209 (owner, 30-dic-2026: «Sí, solo si el precio es bueno»). A wine list says «Buen precio» next to a wine that costs clearly less than in other
// restaurants, and nothing at all next to the rest: the restaurants are Winerim's clients, and a wine is never called expensive here.
// What it is compared with are the bottle prices of the public store, one row per restaurant that sells the wine (see storeListing139).
// Measured on 29-dic with the single usual price of the batch: a glass of Bricco dell'Uccellone at 35 € passed for a bottle at a third of its price, and
// a wine sold by one restaurant was compared with itself. So: bottles of 75 cl in euros only, and at least eight restaurants.
export type UsualPrice209 = { /** the middle price */ usual: number; /** one restaurant in four is at or below it */ low: number; places: number; /** the middle price of a vintage that five or more have */ years?: Record<string, number>;
  /** a cheaper wine of the same winery whose name starts the same: the list may say «Protos» and mean its Roble */ rival?: number };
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
const TOO_LOW209 = .6;
/** With the usual price that came with the wine: whether it is worth asking the restaurants' prices at all. Most lines of a list never ask. */
export const maybeGood209 = (price: number | null | undefined, typical: number | null | undefined, spread?: { low: number | null; places: number } | null): price is number =>
  typeof price === 'number' && price >= 6 && (typeof typical !== 'number' || (price <= typical * .95 && price >= typical * .5)) && (!spread || worth214(price, typical, spread));
/** 214: the batch now tells the price one restaurant in four is at or below, and how many restaurants there are: a wine that cannot be told is not asked about. The margins are for
 *  the two ways of finding the middle. Measured on 4,684 prices of 73 wines: 30 % of the lines ask instead of 41 %, and none of the 954 «Buen precio» is lost. Each is still
 *  confirmed with the restaurants' own prices: with this alone, 188 of 1,107 would be false (the price of another vintage, or of a cheaper wine that starts the same). */
const worth214 = (price: number, typical: number | null | undefined, { low, places }: { low: number | null; places: number }) =>
  places >= 6 && low !== null && price <= low * 1.03 && (typeof typical !== 'number' || price <= typical * .93);

/** The usual price to tell next to «Buen precio», or null: nothing is said. A tenth and two euros less than usual, and among the cheapest fourth. */
export const goodPrice209 = (price: number | null | undefined, wine: UsualPrice209 | null | undefined, vintage?: number | string | null): number | null => {
  if (typeof price !== 'number' || !wine || wine.places < PLACES209) return null;
  const usual = Math.min(wine.usual, wine.years?.[String(vintage ?? '')] ?? Infinity, wine.rival ?? Infinity);
  return price >= wine.usual * TOO_LOW209 && price <= wine.low && price <= usual * .9 && usual - price >= 2 ? Math.round(usual) : null;
};

/** The prices are those of restaurants in Spain. Abroad, the same bottle costs something else and nothing is said. The phone's own time zone is enough: no permission is asked. */
export const inSpain209 = (zone: string | undefined = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone; } catch { return undefined; } })()): boolean =>
  /^(?:Europe\/Madrid|Atlantic\/Canary|Africa\/Ceuta)$/.test(zone ?? '');
/** A list photographed on a trip and opened at home, or one without its currency: when most of its wines are from elsewhere, nothing is compared. */
export const homeList209 = (countries: readonly (string | null | undefined)[]): boolean => { const known = countries.filter(Boolean);
  return known.length > 0 && known.filter(country => /^(?:es|esp|espana|españa|spain)$/i.test(country!.trim())).length * 2 >= known.length; };

const plain209 = (value: string | null | undefined) => (value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
/** Whether the text says something that is not a bottle of 75 cl. Half a bottle of Muga costs from 16 to 25 €: compared with the whole one it was always a bargain. */
export const otherSize209 = (value: string): boolean => { const text = plain209(value).replace(/(\d),(\d)/g, '$1.$2');
  if (/\b(?:magnums?|jeroboam|matusalen|methuselah|nabucodonosor|medi[ao]s?|pequen[ao]s?|botellitas?|half|demi|mitja|mitges|benjamin|botellin|botellines|piccolo|split|375)\b|½|¼|(?:^|[^\d./])(?:1\/2|1\/4|3\/8)(?![\d/])|(?:^|[^\d.])0\.(?:2|20|25|35|37|375|5|50)(?!\d)|(?:^|[^\d.])37\.5(?!\d|\s*(?:€|eur))/.test(text)) return true;
  return [...text.matchAll(/(\d+(?:\.\d+)?)\s*(cl|ml|cc|litros?|lts?|l)(?![a-z])/g)].some(([, amount, unit]) => Math.abs(Number(amount) * (unit === 'ml' || unit === 'cc' ? 1 : unit === 'cl' ? 10 : 1000) - 750) > 1); };
/** To take away: the price of a shop, whatever the reader took it for. */
export const takeaway209 = (value: string): boolean => /\b(?:llevar|tienda|take ?away)\b/.test(plain209(value));
/** By the glass, or to take away. */
export const otherWay209 = (value: string): boolean => takeaway209(value) || /\b(?:copas?|copeo|glass|glasses)\b/.test(plain209(value));

const ONE209: Record<string, string> = { crianzas: 'crianza', reservas: 'reserva', parcelas: 'parcela', robles: 'roble', jovenes: 'joven', barricas: 'barrica', rosados: 'rosado', tintos: 'tinto', blancos: 'blanco' };
const words209 = (value: string | null | undefined) => plain209(value).split(/[^a-z0-9]+/).filter(word => word && !/^(?:19|20)\d{2}$/.test(word)).map(word => ONE209[word] ?? word);
const SMALL209 = new Set('a al and blanc blanca blanco bodega bodegas botella by c ca chateau cl d da das de del di do doc doca docg domaine dos du e el en i igp l la las le lo los o of red rosada rosado rose rosso rouge s the tinta tinto v vino vinos vinedo vinedos vt white y aoc 75'.split(' '));
const CLASS209 = new Set('crianza reserva gran roble barrica joven seleccion especial edicion aniversario vendimia parcela fermentado lias'.split(' '));
/** What a heading says of all its wines. «Nuestra selección» is not a class. */
const HEADING209 = new Set('crianza reserva gran roble barrica joven'.split(' '));
/** Beside the wine, the printed row may also carry these: they say nothing of which wine it is. */
const PRINTED209 = new Set('copa copas botellas bot bt btl ml eur euro euros espana spain zona uva uvas sl sa'.split(' '));
const ZONES209 = ['rioja', 'ribera duero', 'rueda', 'toro', 'bierzo', 'priorat', 'montsant', 'penedes', 'jumilla', 'yecla', 'navarra', 'somontano', 'carinena', 'borja', 'calatayud', 'cigales', 'arlanza', 'rias baixas', 'ribeiro', 'ribeira sacra', 'valdeorras', 'monterrei', 'terra alta', 'emporda', 'alella', 'mancha', 'valdepenas', 'manchuela', 'almansa', 'utiel requena', 'alicante', 'bullas', 'jerez', 'montilla', 'malaga', 'madrid', 'gredos', 'mentrida', 'mallorca', 'txakoli', 'getaria', 'cava', 'champagne', 'bourgogne', 'borgona'];
export type SaidLine209 = { name: string; producer?: string | null; region?: string | null; section?: string | null; /** the row as it is printed */ source?: string | null };
export type NamedWine209 = { name: string; subname?: string | null; winery: string; region?: string | null; grapes?: readonly unknown[] | null };
const big209 = (value: string | null | undefined) => words209(value).filter(word => !SMALL209.has(word));
const inside209 = (some: readonly string[], all: readonly string[]) => some.every(word => all.includes(word));
/**
 * For its affinity a line may be the only wine that starts like it: «Mar de Frades Albariño» found its Finca Valiñas, at twice the price of the wine on the list, and
 * «Emilio Moro – Finca Resalso» found the Emilio Moro. For its price the line has to say the whole name and nothing else: a word that is not in the name, the winery, the
 * region or the grapes of the wine is another wine, in the name and in the printed row alike («Emilio Moro 6 meses», read as «Emilio Moro»). Another region or another winery,
 * said by the line or by its heading, is another wine too, and so is one grape of a blend: only Tempranillo, the main one of Rioja and Ribera, tells nothing apart.
 */
export const sameWine209 = (line: SaidLine209, wine: NamedWine209): boolean => {
  const own = new Set(words209(`${wine.name} ${wine.subname ?? ''}`)), said = words209(line.name), printed = words209(line.source), producer = big209(line.producer), winery = big209(wine.winery), all = new Set([...said, ...producer]);
  const zone = big209(wine.region), told = big209(line.region), heading = big209(line.section), zones = ZONES209.map(name => name.split(' ')).filter(name => inside209(name, heading));
  if (zone.length && ((told.length > 0 && !inside209(told, zone) && !inside209(zone, told)) || (zones.length > 0 && !zones.some(name => inside209(name, zone) || inside209(zone, name))))) return false;
  if (producer.length && !inside209(producer, [...winery, ...own]) && !(winery.length && inside209(winery, producer))) return false;
  const grapes = (wine.grapes ?? []).flat(2).map(grape => big209(typeof grape === 'string' ? grape : (grape as { name?: unknown } | null)?.name as string | undefined)).filter(grape => grape.length > 0);
  const poured = grapes.filter(grape => grape.some(word => !own.has(word) && (said.includes(word) || printed.includes(word))));
  if (poured.length > 0 && poured.length < grapes.length && !poured.some(grape => grape.includes('tempranillo'))) return false;
  const known = new Set([...own, ...SMALL209, ...winery, ...producer, ...zone, ...told, ...grapes.flat()]);
  const named = said.some(word => CLASS209.has(word)), beside = [...printed.filter(word => CLASS209.has(word)), ...(named ? [] : heading.filter(word => HEADING209.has(word)))];
  return own.size > 0 && [...own].every(word => SMALL209.has(word) || all.has(word)) && said.every(word => known.has(word)) && printed.every(word => known.has(word) || PRINTED209.has(word) || /^\d+$/.test(word))
    && beside.every(word => own.has(word)); };
