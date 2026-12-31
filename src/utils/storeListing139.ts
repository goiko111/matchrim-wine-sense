import { withoutNote210 } from './lineNote210';
import { ocrNear166 } from './ocrNear166';
import { commaReadings191, ofWinery191, rowHasGrape191 } from './listGrapes191';
import type { PublicGlobalRow103 } from './nativeGlobalCatalogue103';
import { diskGet145, diskSet145, diskSetMany202 } from './storeDiskCache145';
import { buildConsumerAffinity, type ConsumerAffinityResult } from './consumerAffinity95';
import { calculateLocalMatchrimAffinity } from './wineAffinityExplanation';
import type { MatchrimProfileLike } from './matchrimPassport';
import { usableStoreSensory138, type StoreAttributes138, type StoreEstimate138 } from './storeEstimate138';
import { otherSize209, usualPrice209, type PlacePrice209, type UsualPrice209 } from './fairPrice209';
import { paced211 } from './winerimPace211';

// 139: on a real iPhone a wine list printed «RODA – Tempranillo» or «LUIS R.» and got no verdict at all, because
// only an exact name + winery reached Winerim. A list line is matched to the public store by exact name first and,
// when the list prints only the brand, to that winery's wines of the same colour: the verdict is then a range.
// Everything here is a labelled estimate (see storeEstimate138); it never feeds the profile.
export type ListingLine139 = { name: string; producer?: string | null; vintage?: number | string | null;
  type?: string | null; grapes?: readonly string[] | null };
export type ListingMatch139 = { kind: 'exact'; estimate: StoreEstimate138 } | { kind: 'range'; options: StoreEstimate138[] };

const key = (value: string) => value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const brandKey = (value: string) => key(value).replace(/^(bodegas?|vinedos|vinos|pago de|pagos de|dominio de) /, '');
// 191 (measured 22-dic-2026 against the store): Winerim writes one winery in several ways («CVNE» and «Cune (CVNE)»,
// «Marqués de Riscal» and «Herederos de Marqués de Riscal», «Pazo Señorans» for «Pazo de Señorans»), so «Imperial
// Reserva» or «Marqués de Riscal Reserva», found with their exact name, stayed between wines of «two» wineries. Two
// names are the same winery when one holds the other as whole words, the small words aside.
const plainWinery191 = (value: string) => brandKey(value).split(' ').filter(word => !/^(de|del|la|el|los|las|y|e|d|l|do|da|di|le|les)$/.test(word)).join(' ');
export const sameWinery191 = (one: string, other: string): boolean => { const a = plainWinery191(one), b = plainWinery191(other); if (!a || !b) return false; if (a === b) return true;
  const [long, short] = a.length >= b.length ? [a, b] : [b, a]; return short.length >= 4 && ` ${long} `.includes(` ${short} `); };
export const colour209 = (value?: string | null) => colour(value);
const colour = (value?: string | null) => { const text = key(value ?? '');
  return /tinto|red|rouge|negre/.test(text) ? 'tinto' : /blanc|white/.test(text) ? 'blanco' : /rosad|rose/.test(text) ? 'rosado'
    : /espumos|cava|champ|sparkl/.test(text) ? 'espumoso' : null; };
const rowName = (row: PublicGlobalRow103) => {
  const sub = row.subname && !(` ${key(row.name)} `).includes(` ${key(row.subname)} `) ? row.subname : '';
  // 192: some rows carry the vintage in the name («Pintia 2016»); the line never does (readListingLine139), so it comes off here too.
  const whole = key([row.name, sub].filter(Boolean).join(' ')), plain = whole.replace(/\b(?:19|20)\d{2}\b/g, ' ').replace(/\s+/g, ' ').trim();
  return plain.length >= 3 ? plain : whole;
};
/** 192: «Pintia 2016» is filed under 2021 in the store: the year of the name is the bottle's. */
const rowYear192 = (row: { name?: string | null; vintage?: unknown }) => row.name?.match(/\b(?:19|20)\d{2}\b/)?.[0] ?? String(row.vintage ?? '');
const FORMAT192 = /\s+(?:magnum|doble magnum|jeroboam|media botella|\d+(?: \d+)? ?(?:cl|ml|l))$/;

/** «MARCO REAL – Syrah 2021» → brand «marco real», grape hint «syrah», vintage «2021». */
// 166 (real list, 30-nov-2026): «Viña Alberdi CR», «Lopez de Haro RVA.» came back «no lo hemos encontrado»; the store
// has them as Crianza and Reserva. The ageing a list abbreviates at the end of a name is written out before asking.
const expand166 = (name: string) => name.replace(/\s+(?:g\.?\s?r|gran\s+r(?:va|sva|sv|es))\.?\s*$/i, ' Gran Reserva')
  .replace(/\s+(?:rva|rsva|rsv|res)\.?\s*$/i, ' Reserva').replace(/\s+(?:cr|cza|crza|crz)\.?\s*$/i, ' Crianza');
export const readListingLine139 = (line: ListingLine139) => {
  const printed = withoutNote210(line.name), year = printed.match(/\b((?:19|20)\d{2})\b/);
  const vintage = line.vintage == null || line.vintage === '' ? year?.[1] ?? '' : String(line.vintage);
  const [first, ...tail] = printed.replace(/\b(?:19|20)\d{2}\b/g, ' ').split(/\s+[–—-]\s+/);
  const head = expand166(first);
  const hints = [...tail, ...(line.grapes ?? [])].map(key).filter(Boolean);
  return { name: key(head), vintage, hints, query: head.replace(/[()]/g, ' ').replace(/\s+/g, ' ').trim() };
};

const BOX191 = /\b(?:case|pack|box)\s+of\s+\d+|\b(?:caja|pack|estuche)\s+(?:de\s+)?\d+/i;
const withoutBoxes191 = (rows: readonly PublicGlobalRow103[]) => { const single = rows.filter(row => !BOX191.test(`${row.name} ${row.subname ?? ''}`)); return single.length ? single : rows; };
export const matchListing139 = (line: ListingLine139, rows: readonly PublicGlobalRow103[]): ListingMatch139 | null => {
  const read = readListingLine139(line);
  if (read.name.length < 3) return null;
  // One entry per wine: the asked vintage if the store has it, otherwise the most recent one.
  // 191: «Whispering Angel Rosé Case of 6» is a box of the same wine, not another wine to choose from.
  rows = withoutBoxes191(rows);
  const wines = new Map<string, StoreEstimate138>(), prices = new Map<string, number[]>(), spreads = new Map<string, { low: number | null; places: number }>(), photos = new Map<string, string>();
  for (const row of rows) {
    const attributes = usableStoreSensory138(row); if (!attributes) continue;
    const id = `${rowName(row)}|${brandKey(row.winery)}`, previous = wines.get(id), year = rowYear192(row), before = previous ? rowYear192(previous.row) : '';
    const price = (row as { bottlePrice?: number | null }).bottlePrice;
    if (typeof price === 'number') prices.set(id, [...(prices.get(id) ?? []), price]);
    // 214: the same wine twice in the store: all its restaurants, and the higher of the two low prices. It only decides which wines are worth asking about.
    const told = (row as StoreRow140).spread214, sum = spreads.get(id); if (told) spreads.set(id, { places: told.places + (sum?.places ?? 0), low: told.low === null || !sum || sum.low === null ? told.low ?? sum?.low ?? null : Math.max(told.low, sum.low) });
    if (row.photo && !photos.has(id)) photos.set(id, row.photo);
    // 186: of two rows of the asked vintage the first stays (the store's own order, the row the search list opens).
    const better = !previous || (read.vintage && year === read.vintage && before !== read.vintage)
      || (before !== read.vintage && Number(year) > Number(before));
    if (better) wines.set(id, { row, attributes });
  }
  const all = [...wines.entries()].map(([id, item]) => ({ ...item, row: item.row.photo ? item.row : { ...item.row, photo: photos.get(id) ?? null },
    typicalPrice: median(prices.get(id) ?? []), ...(spreads.has(id) ? { spread214: spreads.get(id) } : {}) }));
  const producer = line.producer ? brandKey(line.producer) : '';
  // 157: a label reads «J. Chivite Family Estates» where the store says «Chivite» (the owner's video of 156: the wine
  // stayed «Pendiente» though Winerim has it). The winery also counts when one name holds the other as whole words;
  // the wine's own name must still match exactly below.
  const ofProducer = (item: StoreEstimate138) => { const winery = brandKey(item.row.winery);
    return !producer || winery === producer || sameWinery191(line.producer ?? '', item.row.winery) || (winery.length >= 4 && ` ${producer} `.includes(` ${winery} `)) || (producer.length >= 4 && ` ${winery} `.includes(` ${producer} `)); };
  // «PAGOS DE ANGUIX COSTALARA» is the wine «Costalara» of the winery «Pagos de Anguix».
  // 168 (owner's iPhone, 30-nov-2026): a label reads «Vallegarcía Syrah»; the store has «Syrah» of «Pago de Vallegarcía».
  // Only the winery's full name was taken off, so the line stayed between two wines of that winery and the row of a
  // several-bottles photo kept silent. The winery's short name («Vallegarcía») is taken off too.
  const withoutWinery = (item: StoreEstimate138) => { const winery = key(item.row.winery), brand = brandKey(item.row.winery);
    return read.name.startsWith(winery + ' ') ? read.name.slice(winery.length + 1)
      : brand.length >= 4 && read.name.startsWith(brand + ' ') ? read.name.slice(brand.length + 1) : null; };
  const exact = all.filter(item => ofProducer(item) && (rowName(item.row) === read.name || rowName(item.row) === `${producer} ${read.name}`.trim()
    || rowName(item.row) === withoutWinery(item)));
  // A wine called exactly like the line wins, unless a winery of that name exists and the wine is somebody else's.
  // 192: a «winery» whose only wine is that same name («Pintia» of «Pintia») is the wine's own brand, not another house.
  const homonym = all.some(item => brandKey(item.row.winery) === brandKey(read.name) && rowName(item.row).replace(FORMAT192, '') !== read.name) && exact.some(item => brandKey(item.row.winery) !== brandKey(read.name));
  // Brand only: the line names the winery (or the first words of its wines), not one wine.
  const padded = ` ${read.name} `;
  const wanted = colour(line.type);
  // 165: «OSTATU» under the whites is not the red called exactly «Ostatu» when that winery has whites: the colour the
  // list prints decides, and the line becomes that winery's wines of that colour. With no wine of that colour the name wins.
  const otherColour = (item: StoreEstimate138) => { const own = colour(item.row.type); return wanted !== null && own !== null && own !== wanted; };
  const sameColourKin = exact.length > 0 && exact.every(otherColour) && all.some(item => ofProducer(item) && colour(item.row.type) === wanted
    && (brandKey(item.row.winery) === brandKey(read.name) || ` ${rowName(item.row)} `.startsWith(padded) || ` ${key(item.row.winery)} `.includes(padded)));
  if (exact.length && !homonym && !sameColourKin && new Set(exact.map(item => brandKey(item.row.winery))).size === 1) return { kind: 'exact', estimate: exact[0] };
  // 191: the same wine under two spellings of its winery, or under its own brand as the winery («Imperial Gran Reserva»
  // of «Imperial» and of «Cune (CVNE)»): one wine, in the asked vintage or the most recent one.
  // 192: «Pintia» of «Pintia» too, only next to the same name of a real house, with the same region and colour.
  const sameOrigin192 = (one: StoreEstimate138, other: StoreEstimate138) => Boolean(one.row.region) && key(one.row.region) === key(other.row.region) && colour(one.row.type) !== null && colour(one.row.type) === colour(other.row.type);
  const ownBrand = (item: StoreEstimate138) => { const brand = plainWinery191(item.row.winery), name = rowName(item.row); if (brand.length < 4) return false;
    return name === brand ? exact.some(other => plainWinery191(other.row.winery) !== brand && sameOrigin192(item, other)) : ` ${name} `.startsWith(`${` ${brand} `}`); };
  const houses = exact.filter(item => !ownBrand(item)), house = [...houses].sort((a, b) => plainWinery191(a.row.winery).length - plainWinery191(b.row.winery).length)[0];
  if (exact.length > 1 && !homonym && !sameColourKin && (!house || houses.every(item => sameWinery191(item.row.winery, house.row.winery)))) {
    const year = (item: StoreEstimate138) => rowYear192(item.row);
    return { kind: 'exact', estimate: [...exact].sort((a, b) => Number(year(b) === read.vintage && !!read.vintage) - Number(year(a) === read.vintage && !!read.vintage) || Number(!ownBrand(b)) - Number(!ownBrand(a)) || Number(year(b)) - Number(year(a)))[0] };
  }
  let family = all.filter(item => ofProducer(item) && (brandKey(item.row.winery) === brandKey(read.name)
    || ` ${rowName(item.row)} `.startsWith(padded) || ` ${key(item.row.winery)} `.includes(padded)));
  if (new Set(family.map(item => brandKey(item.row.winery))).size > 1) {
    const own = family.filter(item => brandKey(item.row.winery) === brandKey(read.name));
    if (!own.length) return null;
    family = own;
  }
  if (wanted) { const same = family.filter(item => colour(item.row.type) === wanted); if (same.length) family = same;
    // 163: «JULIAN – Garnacha» (rosado) is not the Riesling of «Julian Haart»: a winery with no wine of that colour is no match.
    else if (family.length && family.every(item => { const own = colour(item.row.type); return own !== null && own !== wanted; })) return null; }
  // A grape printed on the list narrows the family only when a wine carries it in its name («Amaren Graciano»).
  if (read.hints.length) {
    const hinted = family.filter(item => read.hints.some(hint => ` ${rowName(item.row)} `.includes(` ${hint} `)));
    if (hinted.length) family = hinted;
  }
  family = family.filter((item, index) => family.findIndex(other => key(other.row.name) === key(item.row.name)) === index);
  if (!family.length || family.length > 8) return null;
  return family.length === 1 ? { kind: 'exact', estimate: family[0] } : { kind: 'range', options: family };
};

/** Affinity for a store estimate. A tannin of 0 means «not applicable» (whites, rosés, sparkling): it is left out. */
export const storeAffinity139 = (profile: MatchrimProfileLike | null | undefined, attributes: StoreAttributes138): ConsumerAffinityResult => {
  const noTannin = attributes.tannin === 0 && typeof profile?.tanico === 'number';
  const compared = noTannin ? { ...attributes, tannin: Math.max(0, Math.min(5, profile!.tanico as number)) } : attributes;
  return buildConsumerAffinity({ catalogIdentityLinked: true, sensorySource: 'catalog', attributes: compared, profile,
    score: calculateLocalMatchrimAffinity(profile, compared), notApplicable: noTannin ? ['tanico'] : undefined });
};
export const storeScore139 = (profile: MatchrimProfileLike | null | undefined, attributes: StoreAttributes138) => {
  const result = storeAffinity139(profile, attributes); return result.state === 'ready' ? result.score : null;
};

// One store search per distinct query per session. Measured 2026-11-11: a request takes 3-5 s and the server
// starts timing out above roughly six at once, so six are in flight and only the first page (20 rows) is read.
// 140: the store is read here directly instead of through the scanner's strict catalogue client, which read up to
// four pages in sequence and dropped the prices. The public store lists one row per restaurant that sells a wine,
// so its prices are restaurant prices: their median says which wine of a winery a list line at 30 € most likely is.
const STORE139 = 'https://app.winerim.com/api/v1/restaurant/00000000-0000-0000-0000-000000000001/wines';
export type StoreRow140 = PublicGlobalRow103 & { bottlePrice: number | null; /** 214: published on 31-dec-2026 */ spread214?: { low: number | null; places: number } };
// 160: asked of development on 19-nov-2026 for the batch, which has no prices: one usual restaurant bottle price per wine.
const typical160 = (value: unknown): number | null => typeof value === 'number' && Number.isFinite(value) && value >= 6 && value <= 900 ? value : null;
const parseRow140 = (value: unknown): StoreRow140 | null => {
  if (!value || typeof value !== 'object') return null;
  const raw = value as Record<string, unknown>;
  const text = (field: unknown) => typeof field === 'string' && field.trim() && field.length <= 240 ? field.replace(/\s+/g, ' ').trim() : null;
  const name = text(raw.name), winery = text(raw.winery);
  if (typeof raw.id !== 'number' || !Number.isSafeInteger(raw.id) || raw.id <= 0 || !name || !winery) return null;
  const vintage = /^(19|20)\d{2}$/.test(String(raw.vintage ?? '')) ? String(raw.vintage) : null;
  const bottle = (Array.isArray(raw.prices) ? raw.prices : []).flatMap(price => {
    const item = price && typeof price === 'object' ? price as Record<string, unknown> : {};
    const amount = Number(item.price);
    return item.variant === 'botella' && Number.isFinite(amount) && amount >= 6 && amount <= 900 ? [amount] : [];
  })[0] ?? typical160(raw.typicalPrice);
  return { id: raw.id, name, winery, slugname: typeof raw.slugname === 'string' ? raw.slugname : '_', vintage, subname: text(raw.subname), type: text(raw.type),
    region: text(raw.region), country: text(raw.country), photo: typeof raw.photo === 'string' && /^https:\/\/app\.winerim\.com\//.test(raw.photo) ? raw.photo : null,
    grapes: Array.isArray(raw.grapes) ? raw.grapes.slice(0, 20) : [], tastingAttributes: raw.tastingAttributes, bottlePrice: bottle,
    ...(typeof raw.priceCount === 'number' && raw.priceCount >= 0 ? { spread214: { low: typical160(raw.lowPrice), places: raw.priceCount } } : {}) } as StoreRow140;
};
const cache = new Map<string, Promise<readonly StoreRow140[]>>();
const STORE_SEARCH_DISK145 = 'matchrim.store_search.v2'; // 165: v2, see BATCH_DISK160
let running = 0; const waiting: Array<() => void> = [];
const slot = async <T,>(work: () => Promise<T>): Promise<T> => {
  if (running >= 6) await new Promise<void>(resolve => waiting.push(resolve));
  running += 1;
  try { return await work(); } finally { running -= 1; waiting.shift()?.(); }
};
export const readPage140 = async (query: string, page: number, signal?: AbortSignal) => {
  const response = await paced211()(`${STORE139}?${new URLSearchParams({ page: String(page), text: query, store: '1' })}`,
    { method: 'GET', credentials: 'omit', redirect: 'error', referrerPolicy: 'no-referrer', headers: { Accept: 'application/json' }, signal });
  if (!response.ok) throw new Error('STORE_UNAVAILABLE');
  const body = await response.json() as { count?: unknown; results?: unknown };
  return { count: typeof body.count === 'number' ? body.count : 0, rows: Array.isArray(body.results) ? body.results.slice(0, 20).flatMap(row => parseRow140(row) ?? []) : [] };
};
/** 203: this text was already asked (in this session, or within the week that the phone keeps): the answer is here, so there is nothing to wait for. */
export const asked203 = (query: string): boolean => { const id = key(query); return id.length >= 2 && (cache.has(id) || Array.isArray(diskGet145(STORE_SEARCH_DISK145, id))); };
export const searchStore139 = (query: string, signal?: AbortSignal): Promise<readonly StoreRow140[]> => {
  const id = key(query); if (id.length < 2 || query.length > 120) return Promise.resolve([]);
  const cached = cache.get(id); if (cached) return cached;
  // 145: a search answered within the last week is on the phone already.
  const kept = diskGet145<StoreRow140[]>(STORE_SEARCH_DISK145, id);
  if (Array.isArray(kept)) { const ready = Promise.resolve(kept as readonly StoreRow140[]); cache.set(id, ready); return ready; }
  // The shared request is not tied to one caller's signal: another line of the same list may be waiting for it.
  const pending = slot(async () => {
    const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 15000);
    try {
      const first = await readPage140(query.trim(), 1, controller.signal);
      const seen = new Set<number>();
      return first.rows.filter(row => !seen.has(row.id) && seen.add(row.id) && !/\b\d+([.,]\d+)?\s*(euros?|€)/i.test(`${row.name} ${row.subname ?? ''}`));
    } finally { clearTimeout(timer); }
  });
  cache.set(id, pending); pending.then(rows => diskSet145(STORE_SEARCH_DISK145, id, rows, 40), () => cache.delete(id));
  return signal ? Promise.race([pending, new Promise<never>((_, reject) => signal.addEventListener('abort', () => reject(new DOMException('Cancelled', 'AbortError')), { once: true }))]) : pending;
};
/** 198: wines by type, zone, country or grape (each a list with commas), the best known first. The first time the store takes 5-8 s; then 0.4. */
export const readBrowse198 = (filters: Readonly<Record<string, string>>, limit: number, signal?: AbortSignal): Promise<StoreRow140[]> => slot(async () => {
  const controller = new AbortController(), stop = () => controller.abort(), timer = setTimeout(stop, 15000); signal?.addEventListener('abort', stop, { once: true }); if (signal?.aborted) stop();
  try {
    const response = await paced211()(`${STORE139}?${new URLSearchParams({ ...filters, limit: String(limit), store: '1' })}`,
      { method: 'GET', credentials: 'omit', redirect: 'error', referrerPolicy: 'no-referrer', headers: { Accept: 'application/json' }, signal: controller.signal });
    if (!response.ok) throw new Error('STORE_UNAVAILABLE');
    const body = await response.json() as { results?: unknown }; return Array.isArray(body.results) ? body.results.slice(0, limit).flatMap(row => parseRow140(row) ?? []) : [];
  } finally { clearTimeout(timer); signal?.removeEventListener('abort', stop); } });
/** 209: the bottle prices of one wine, one per restaurant that sells it: 75 cl, in euros, and only from the restaurants that show their prices. */
export type PricedWine209 = { name: string; subname?: string | null; winery: string; type?: string | null };
const wineName209 = (wine: PricedWine209) => rowName(wine as PublicGlobalRow103).replace(FORMAT192, '');
export const priceQuery209 = (wine: PricedWine209) => { const brand = brandKey(wine.winery), name = [wine.name, wine.subname && !/^\W*(?:19|20)\d{2}\W*$/.test(wine.subname) ? wine.subname : ''].filter(Boolean).join(' ').replace(/\b(?:19|20)\d{2}\b/g, ' ').replace(/\s+/g, ' ').trim();
  return (` ${key(name)} `.includes(` ${brand} `) ? name : `${name} ${wine.winery}`).slice(0, 120); };
const bottles209 = (wine: PricedWine209, results: readonly unknown[]): Array<PlacePrice209 & { name: string }> => { const tint = colour(wine.type);
  return results.flatMap(value => { const raw = value && typeof value === 'object' ? value as Record<string, unknown> : {};
    if (typeof raw.name !== 'string' || typeof raw.winery !== 'string' || raw.showPrices === false || BOX191.test(`${raw.name} ${raw.subname ?? ''}`) || otherSize209(`${raw.name} ${raw.subname ?? ''}`)) return [];
    const row = { name: raw.name, subname: typeof raw.subname === 'string' ? raw.subname : null, winery: raw.winery, type: typeof raw.type === 'string' ? raw.type : null }, own = colour(row.type);
    if (!sameWinery191(row.winery, wine.winery) || (tint && own && tint !== own)) return [];
    const bottle = (Array.isArray(raw.prices) ? raw.prices : []).find(price => price?.variant === 'botella' && price.capacity === '750ml' && price.currency?.name === 'euro'), price = Number(bottle?.price);
    return bottle && Number.isFinite(price) ? [{ name: wineName209(row), price, year: rowYear192(row as PublicGlobalRow103) || (/^(?:19|20)\d{2}$/.test(String(raw.vintage ?? '')) ? String(raw.vintage) : '') }] : []; }); };
export const placePrices209 = (wine: PricedWine209, results: readonly unknown[]): PlacePrice209[] => { const own = wineName209(wine); return bottles209(wine, results).filter(({ name }) => name === own).map(({ price, year }) => ({ price, year })); };
/** The cheapest of the wines of that winery whose name holds this one («Protos Roble», 19 €, for «Protos», 30 €), when five restaurants have it. */
export const rivalPrice209 = (wine: PricedWine209, results: readonly unknown[]): number | null => { const own = wineName209(wine), others = new Map<string, number[]>();
  bottles209(wine, results).forEach(({ name, price }) => { if (name !== own && ` ${name} `.includes(` ${own} `)) others.set(name, [...(others.get(name) ?? []), price]); });
  const usual = [...others.values()].filter(prices => prices.length >= 5).map(prices => prices.sort((a, b) => a - b)[Math.floor((prices.length - 1) / 2)]); return usual.length ? Math.min(...usual) : null; };
/** The answer weighs 100 KB: two at a time, whatever asks for them. */
const two209 = (() => { let busy = 0; const waiting: Array<() => void> = [];
  return async <T,>(work: () => Promise<T>): Promise<T> => { if (busy >= 2) await new Promise<void>(go => waiting.push(go)); else busy += 1; try { return await work(); } finally { const next = waiting.shift(); if (next) next(); else busy -= 1; } }; })();
const PRICES_DISK209 = 'matchrim.usual_price.v1', prices209 = new Map<string, Promise<UsualPrice209 | null>>();
export const usualPriceId209 = (wine: PricedWine209): string => [wineName209(wine), brandKey(wine.winery), colour(wine.type) ?? ''].join('|');
export const askUsualPrice209 = (wine: PricedWine209): Promise<UsualPrice209 | null> => {
  const id = usualPriceId209(wine), known = prices209.get(id); if (known) return known;
  const kept = diskGet145<{ found: UsualPrice209 | null }>(PRICES_DISK209, id); if (kept && typeof kept === 'object' && 'found' in kept) return Promise.resolve(kept.found);
  const asking = two209(async () => { const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 12000);
    try { const response = await paced211(undefined, true)(`${STORE139}?${new URLSearchParams({ page: '1', text: priceQuery209(wine), store: '1', limit: '100' })}`,
        { method: 'GET', credentials: 'omit', redirect: 'error', referrerPolicy: 'no-referrer', headers: { Accept: 'application/json' }, signal: controller.signal });
      if (!response.ok) throw new Error('STORE_UNAVAILABLE');
      const body = await response.json() as { results?: unknown }, rows = Array.isArray(body.results) ? body.results : [], usual = usualPrice209(placePrices209(wine, rows)), rival = usual && rivalPrice209(wine, rows), found = usual && { ...usual, ...(rival ? { rival } : {}) };
      diskSet145(PRICES_DISK209, id, { found }, 120); return found;
    } finally { clearTimeout(timer); } });
  prices209.set(id, asking); asking.catch(() => prices209.delete(id)); return asking; };
// 160: Winerim's batch search (announced by development on 19-nov-2026, not yet published that day: 404). Up to 25
// texts in one call, five wines per text, one row per wine, no prices. Lines asked within the same instant (a wine
// list, several bottles) travel together. While the endpoint is missing or answers something this code does not
// recognise, every caller gets `null` and uses the one-by-one search, so nothing depends on the day it is published.
const BATCH160 = 'https://app.winerim.com/api/v1/matchrim/wines/search-batch';
// 165: v2 — the answers kept on the phone from before the server learnt typos (21-nov-2026) said «nothing» for lines it now finds.
const BATCH_OFF160 = 'matchrim.store_batch_off.v1', BATCH_DISK160 = 'matchrim.store_batch.v2';
/** The rows of each text, in the order sent; null when the answer is not the shape announced. Accepts the list bare or under results/data/items, and each text as a list or as an object holding one. */
export const parseBatch160 = (body: unknown, count: number): StoreRow140[][] | null => {
  const list = (value: unknown, keys: readonly string[]): unknown[] | null => Array.isArray(value) ? value
    : value && typeof value === 'object' ? keys.map(name => (value as Record<string, unknown>)[name]).find(Array.isArray) as unknown[] | undefined ?? null : null;
  const groups = list(body, ['results', 'data', 'items']);
  if (!groups || groups.length !== count) return null;
  const out: StoreRow140[][] = [];
  for (const group of groups) {
    const rows = list(group, ['wines', 'results', 'items', 'matches']);
    if (!rows) return null;
    const seen = new Set<number>();
    out.push(rows.slice(0, 5).flatMap(row => parseRow140(row) ?? []).filter(row => !seen.has(row.id) && seen.add(row.id)));
  }
  return out;
};
let batchOffUntil160: number | null = null;
const batchOff160 = () => {
  if (batchOffUntil160 === null) batchOffUntil160 = Number(diskGet145<number>(BATCH_OFF160, 'until')) || 0;
  return Date.now() < batchOffUntil160;
};
const pauseBatch160 = (ms: number, remember: boolean) => {
  batchOffUntil160 = Date.now() + ms;
  if (remember) diskSet145(BATCH_OFF160, 'until', batchOffUntil160, 1); // the same public-data shortcut as the searches; nothing about the person
};
// 165: since 21-nov-2026 each text of a lot may carry the grape and the type the list prints; the server uses them
// only to order («la mar» + Caíño + blanco → Terras Gauda La Mar first), never to filter.
export type BatchHint165 = { grape?: string; type?: 'tinto' | 'blanco' | 'rosado' | 'espumoso' };
const hintOf165 = (hint?: BatchHint165 | null): BatchHint165 | null => { const grape = hint?.grape?.trim().slice(0, 60) || undefined, type = hint?.type;
  return grape || type ? { ...(grape ? { grape } : {}), ...(type ? { type } : {}) } : null; };
type Waiting160 = { id: string; text: string; hint: BatchHint165 | null; resolve: (rows: readonly StoreRow140[] | null) => void };
const queue160: Waiting160[] = []; let timer160: ReturnType<typeof setTimeout> | null = null;
const batchCache160 = new Map<string, Promise<readonly StoreRow140[] | null>>();
const flush160 = async () => {
  timer160 = null;
  const sent = queue160.splice(0, 25);
  if (queue160.length) timer160 = setTimeout(() => void flush160(), 0);
  const fail = () => sent.forEach(item => { batchCache160.delete(item.id); item.resolve(null); });
  if (!sent.length) return;
  if (batchOff160()) { fail(); return; }
  const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 15000);
  try {
    const ask = (plain: boolean) => paced211()(BATCH160, { method: 'POST', credentials: 'omit', redirect: 'error', referrerPolicy: 'no-referrer',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ texts: sent.map(item => plain || !item.hint ? item.text : { text: item.text, ...item.hint }) }), signal: controller.signal });
    let response = await ask(false);
    // A lot with a text object the server rejects (400) is sent once more as plain texts: the hints only order.
    if (response.status === 400 && sent.some(item => item.hint)) response = await ask(true);
    // Not published (404/405/501): do not ask again for half an hour. Too many lots from this network (429): one minute.
    if (!response.ok) { if (response.status === 429) pauseBatch160(60_000, false); else if ([404, 405, 501].includes(response.status)) pauseBatch160(30 * 60_000, true); fail(); return; }
    const groups = parseBatch160(await response.json(), sent.length);
    if (!groups) { pauseBatch160(30 * 60_000, true); fail(); return; }
    diskSetMany202(BATCH_DISK160, sent.map((item, index) => [item.id, groups[index]] as const), 40); // 202: 25 answers, one write
    sent.forEach((item, index) => item.resolve(groups[index]));
  } catch { fail(); } finally { clearTimeout(timer); }
};
/** Up to five store wines for a text through the batch search; null when the batch cannot be used (then search one by one). */
export const batchRows160 = (query: string, hinted?: BatchHint165 | null): Promise<readonly StoreRow140[] | null> => {
  const hint = hintOf165(hinted);
  const base = key(query); if (base.length < 2 || query.length > 120) return Promise.resolve([]);
  const id = hint ? `${base}|${key(hint.grape ?? '')}|${hint.type ?? ''}` : base;
  const known = batchCache160.get(id); if (known) return known;
  const kept = diskGet145<StoreRow140[]>(BATCH_DISK160, id);
  if (Array.isArray(kept)) { const ready = Promise.resolve(kept as readonly StoreRow140[]); batchCache160.set(id, ready); return ready; }
  if (batchOff160()) return Promise.resolve(null);
  const pending = new Promise<readonly StoreRow140[] | null>(resolve => { queue160.push({ id, text: query.trim(), hint, resolve }); });
  batchCache160.set(id, pending);
  if (queue160.length >= 25) { if (timer160) clearTimeout(timer160); void flush160(); }
  else if (!timer160) timer160 = setTimeout(() => void flush160(), 40);
  return pending;
};
const median = (values: number[]) => { const sorted = [...values].sort((a, b) => a - b); return sorted.length ? sorted[Math.floor((sorted.length - 1) / 2)] : null; };
/** Which option a list price points at: the wine whose usual restaurant price is closest, when one clearly is. */
export const likelyByPrice140 = (options: readonly StoreEstimate138[], listPrice: number | null | undefined): StoreEstimate138 | null => {
  if (typeof listPrice !== 'number' || !Number.isFinite(listPrice) || listPrice <= 0) return null;
  const ranked = options.filter(item => typeof item.typicalPrice === 'number' && item.typicalPrice > 0)
    .map(item => ({ item, gap: Math.abs(Math.log(listPrice / (item.typicalPrice as number))) })).sort((a, b) => a.gap - b.gap);
  if (!ranked.length || ranked[0].gap > 0.36) return null;
  return ranked.length === 1 || ranked[1].gap - ranked[0].gap >= 0.12 ? ranked[0].item : null;
};
// 162 (owner, 20-nov-2026: «esos 22 vinos te aseguro que están en Winerim»). He was right: nine lines of a client's
// list came back «No lo hemos encontrado» although the store has them. The store search only finds a text that
// appears as written, so «ONDARRE MILENIUM» (Millenium), «LALIER» (Lallier), «IRACHE 18.91» (1891) and «FINCA DE LA
// MOTA» (Finca la Mota) found nothing. A line without a match is asked again by its words, with the usual slips
// repaired, and compared word by word allowing one wrong letter. The answer is the same labelled estimate.
const SMALL162 = new Set(['de', 'del', 'la', 'el', 'los', 'las', 'y', 'e', 'd', 'l', 'do', 'da', 'di', 'le', 'les', 'the', 'of']);
const words162 = (value: string) => key(value.replace(/(\d)[.,](\d)/g, '$1$2')).split(' ').filter(Boolean);
const near162 = (a: string, b: string) => {
  if (a === b) return true;
  if (/^\d+$/.test(a) || /^\d+$/.test(b)) return /^\d+$/.test(a) && /^\d+$/.test(b) && Number(a) === Number(b);
  if (Math.min(a.length, b.length) < 5 || Math.abs(a.length - b.length) > 1) return a.length >= 4 && b.length >= 4 && (a === b + 's' || b === a + 's');
  let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i += 1;
  const [long, short] = a.length >= b.length ? [a, b] : [b, a];
  return long.length === short.length ? long.slice(i + 1) === short.slice(i + 1) : long.slice(i + 1) === short.slice(i);
};
/** Rows whose name and winery hold every word of the line, one wrong letter allowed. One wine, or a short range. */
export const looseMatch162 = (line: ListingLine139, rows: readonly PublicGlobalRow103[]): ListingMatch139 | null => {
  const read = readListingLine139(line), all = words162(read.query); rows = withoutBoxes191(rows);
  const wanted = all.filter(word => !SMALL162.has(word) && (word.length >= 2 || /^\d+$/.test(word)));
  // One short word («La Mar», «Julian») is not enough to tell a wine from its neighbours.
  if (!wanted.length || wanted.join('').length < 6 || !wanted.some(word => word.length >= 5)) {
    // 163: a short name («LA MAR – Caíño») is accepted only when one single wine of that colour carries it as whole words.
    const phrase = ` ${all.join(' ')} `, tint = colour(line.type);
    if (all.join('').length < 4 || !tint) return null;
    let own = rows.filter(row => colour(row.type) === tint && ` ${rowName(row)} `.includes(phrase));
    const wines = () => new Set(own.map(row => `${key(row.name)}|${brandKey(row.winery)}`)).size;
    // 165: several whites are called «… La Mar»; the grape the list prints («Caíño») tells which, when exactly one is made with it.
    if (wines() > 1 && read.hints.length) { const grapes = (row: PublicGlobalRow103) => (row.grapes ?? []).flat(2).map(grape => key(typeof grape === 'string' ? grape
        : grape && typeof grape === 'object' && typeof (grape as { name?: unknown }).name === 'string' ? (grape as { name: string }).name : ''));
      const made = own.filter(row => grapes(row).some(grape => grape.length >= 3 && read.hints.some(hint => hint.length >= 3 && (` ${grape} `.includes(` ${hint} `) || ` ${hint} `.includes(` ${grape} `)))));
      if (made.length) own = made; }
    if (!own.length || wines() > 4) return null;
    // One wine: that one. Up to four («La Mar» is a white of Terras Gauda, Gramona, Art Laietà and Zuccardi): a short
    // range, which the price on the list then narrows (likelyByPrice140), instead of «no lo hemos encontrado».
    const ids = [...new Set(own.map(row => `${key(row.name)}|${brandKey(row.winery)}`))];
    const options = ids.flatMap(id => { const mine = own.filter(row => `${key(row.name)}|${brandKey(row.winery)}` === id);
      const match = matchListing139({ ...line, name: mine[0].name, producer: mine[0].winery, grapes: null }, mine);
      return match?.kind === 'exact' ? [match.estimate] : []; });
    return options.length === 1 ? { kind: 'exact', estimate: options[0] } : options.length > 1 ? { kind: 'range', options } : null;
  }
  const fitting = (near: (a: string, b: string) => boolean) => rows.filter(row => { const have = words162(`${row.name} ${row.subname ?? ''} ${row.winery}`);
    return wanted.every(word => have.some(other => near(word, other))); });
  let fits = fitting(near162);
  // 166: a long word misread by two letters («Remellor» for Remelluri) still names the wine, when every wine that fits
  // is of one winery; entries the store repeats with an internal code («T92-…», «… N269 **») give way to the clean one.
  if (!fits.length) { const misread = fitting((a, b) => near162(a, b) || ocrNear166(a, b));
    if (new Set(misread.map(row => brandKey(row.winery))).size === 1) { const clean = misread.filter(row => !/(?:^|\s)[A-Z]{1,2}\d{2,4}(?:-|\s|$)|\*\*/.test(row.name)); fits = clean.length ? clean : misread; } }
  if (!fits.length) return null;
  const wantedColour = colour(line.type);
  let kept = fits; if (wantedColour) { const same = fits.filter(row => colour(row.type) === wantedColour); if (same.length) kept = same;
    // 165: «JULIAN – Garnacha» (rosado) is none of the reds called «San Julián»: wines that are all of another colour are no match.
    else if (fits.every(row => { const own = colour(row.type); return own !== null && own !== wantedColour; })) return null; }
  // The same wines the strict path would build (vintage, usual price, photo), from the rows that fit.
  const names = new Set(kept.map(row => key(row.name)));
  const wines = [...names].flatMap(name => { const own = kept.filter(row => key(row.name) === name);
    const match = matchListing139({ ...line, name: own[0].name, producer: own[0].winery, grapes: null }, own);
    return match?.kind === 'exact' ? [match.estimate] : match?.kind === 'range' ? match.options.slice(0, 1) : []; });
  if (!wines.length || wines.length > 6) return null;
  return wines.length === 1 ? { kind: 'exact', estimate: wines[0] } : { kind: 'range', options: wines };
};
/** What the list prints besides the name: its colour and the grape after the dash («LA MAR – Caíño»). */
export const lineHint165 = (line: ListingLine139): BatchHint165 | null => {
  const type = colour(line.type), tail = line.name.replace(/\b(?:19|20)\d{2}\b/g, ' ').split(/\s+[–—-]\s+/).slice(1).map(text => text.trim()).filter(Boolean);
  const grape = line.grapes?.find(name => name.trim().length >= 3) ?? tail.find(text => text.length >= 3 && !/\d/.test(text));
  return hintOf165({ grape, type: type ?? undefined });
};
const estimateOne139 = async (line: ListingLine139, signal?: AbortSignal): Promise<ListingMatch139 | null> => {
  const read = readListingLine139(line);
  if (read.query.length < 2) return null;
  try {
    // 160: a search already answered one by one is on the phone and has prices: it is used as it is. Otherwise the
    // batch answers first; only a line it leaves between several wines of a winery is asked again one by one,
    // because that search brings the restaurant prices that tell those wines apart.
    // 165: since 21-nov-2026 the server itself separates the words, forgives one wrong letter and normalises signs
    // («ondare milenium», «lalier r-20», «irache 18.91»), and orders by the grape and type sent with the text. The
    // app's own second attempt (up to six more ways of asking each unfound line) repeated that work, so it is gone:
    // what the batch answers is compared strictly and then loosely, and a line it does not find is not asked again.
    if (!cache.has(key(read.query)) && !Array.isArray(diskGet145<StoreRow140[]>(STORE_SEARCH_DISK145, key(read.query)))) {
      const rows = await batchRows160(read.query, lineHint165(line));
      if (signal?.aborted) throw new DOMException('Cancelled', 'AbortError');
      if (rows) {
        const match = matchListing139(line, rows) ?? looseMatch162(line, rows);
        if (!match) return null;
        if (match.kind !== 'range' || rows.some(row => row.bottlePrice !== null)) return match;
      }
    }
    // The batch cannot be used (or left a range without prices): the one-by-one search, compared the same two ways.
    const first = await searchStore139(read.query, signal);
    return matchListing139(line, first) ?? looseMatch162(line, first);
  }
  catch { if (signal?.aborted) throw new DOMException('Cancelled', 'AbortError'); return null; }
};

/** 191: a line printed as «grape, wine, winery» that was not found as written is read again by its parts. */
export const estimateListing139 = async (printed: ListingLine139, signal?: AbortSignal): Promise<ListingMatch139 | null> => {
  const line = { ...printed, name: withoutNote210(printed.name) };
  const found = await estimateOne139(line, signal); if (found) return found;
  const { grapes, readings } = commaReadings191(line.name); if (!readings.length) return null;
  const base: ListingLine139 = { ...line, vintage: readListingLine139(line).vintage, grapes: line.grapes?.length ? line.grapes : grapes, producer: null };
  const answers = await Promise.all(readings.map(async reading => { const rows = await batchRows160(reading.query, lineHint165({ ...base, name: reading.query }));
    return rows ?? await searchStore139(reading.query, signal).catch(() => [] as readonly StoreRow140[]); }));
  if (signal?.aborted) throw new DOMException('Cancelled', 'AbortError');
  for (const [index, reading] of readings.entries()) { const rows = answers[index].filter(row => ofWinery191(row.winery, reading) && (reading.grape ? rowHasGrape191(row, grapes) === true : rowHasGrape191(row, grapes) !== false)); if (!rows.length) continue;
    for (const name of reading.names) { const match = matchListing139({ ...base, ...name }, rows); if (match) return match; }
    const loose = looseMatch162({ ...base, name: reading.query }, rows); if (loose) return loose; }
  return null;
};

// 166: the hand search had its own second attempt (the text respelt, word by word: up to five more calls). Measured on
// 24-nov-2026 against the store with thirty searches, slips included («ondare milenium», «vina ardansa», «marqes de
// riscal»): it added no wine the server had not already answered, so the hand search is the store search as it is.
