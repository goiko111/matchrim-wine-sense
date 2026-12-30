import { COUNTRY210 } from './menuSummary210';
import { normalizeScanCurrency } from './scanMoney';
import { menuLineKey139, storeOptionName139 } from './menuEstimates139';
import type { PublicGlobalRow103 } from './nativeGlobalCatalogue103';
import { usableStoreSensory138, type StoreEstimate138 } from './storeEstimate138';
import type { MenuScanWine } from './wineMenuScan';
import { paced211 } from './winerimPace211';

// 210: the list of a restaurant that uses Winerim, asked of the same public address its own web page asks. Two short questions give every wine with its price by the bottle and
// by the glass, what is sold out and how each one tastes: nothing is read from a photo, nothing is supposed and no AI is used.
const API = 'https://app.winerim.com/api/v1/', PAGE = 200, MOST = 1000;
export type WinerimList210 = { name: string; wines: MenuScanWine[]; soldOut: number; more: boolean };
export class ListError210 extends Error { constructor(readonly code: 'not-found' | 'empty' | 'unavailable') { super(code); this.name = 'ListError210'; } }

const text = (value: unknown, most = 240) => typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, most) || null : null;
const TYPES: Record<string, string> = { tinto: 'tinto', blanco: 'blanco', rosado: 'rosado', espumoso: 'espumoso', fortificado: 'generoso', generoso: 'generoso', postre: 'dulce', dulce: 'dulce', naranja: 'naranja' };
const SIZES: Record<string, string> = { magnum: 'Magnum', 'doble-magnum': 'Doble magnum', 'media-botella': 'Media botella' };
const YEARS = /^(?:19|20)\d{2}(?:\s*[-–/,y]\s*(?:19|20)\d{2})+$/;
// A price in a coin that is not known would be read as euros: it is left out.
const COINS: ReadonlyArray<readonly [RegExp, string]> = [[/euro/, 'EUR'], [/peso mexicano/, 'MXN'], [/libra/, 'GBP'], [/franco suizo|^chf$/, 'CHF'], [/d[oó]lar (?:estadounidense|americano|de estados unidos)|^d[oó]lar$|us dollar/, 'USD']];
const coin = (value: unknown) => { const raw = value as { name?: unknown; symbol?: unknown } | null | undefined, name = typeof raw?.name === 'string' ? raw.name.toLowerCase().trim() : ''; return COINS.find(([word]) => word.test(name))?.[1] ?? (raw?.symbol === '€' ? 'EUR' : /^[a-z]{3}$/.test(name) ? normalizeScanCurrency(name) : null); };
const sizeSaid = (value: string | null): string | null => { const [, amount, unit] = /^(\d+(?:[.,]\d+)?)\s*(ml|cl|l)$/i.exec(value ?? '') ?? [], cl = amount ? Math.round(Number(amount.replace(',', '.')) * (/ml/i.test(unit) ? .1 : /cl/i.test(unit) ? 1 : 100) * 10) / 10 : 0;
  return cl === 150 ? 'Magnum' : cl === 37.5 ? 'Media botella' : cl ? `${String(cl).replace('.', ',')} cl` : value; };
const flat = (value: unknown): string[] => Array.isArray(value) ? value.flatMap(flat) : text(value, 80) ? [text(value, 80)!] : [];

/** What the shop says of the wine goes with its line, so that it is not looked for by name; `line` tells whether it is still the same wine after a correction.
 *  Only what the line does not say already: a long list has to fit, with the saved ones, in what the phone gives. */
type Shop210 = { line: string; id: number; name: string; sub?: string; slug: string; type?: string; country?: string; photo?: string; taste: number[] };
const PHOTOS = 'https://app.winerim.com/', TASTE = ['power', 'acidity', 'sweetness', 'tannin', 'fruity'] as const;
export const shopOf210 = (value: unknown): StoreEstimate138 | null => {
  const wine = value as (MenuScanWine & { tienda210?: Partial<Shop210> }) | null, shop = wine?.tienda210; if (!shop || typeof shop.id !== 'number' || typeof shop.name !== 'string' || !Array.isArray(shop.taste) || shop.line !== menuLineKey139(wine!)) return null;
  const type = shop.type ?? wine!.tipo, attributes = usableStoreSensory138({ type, tastingAttributes: Object.fromEntries(TASTE.map((key, index) => [key, shop.taste![index]])) });
  return attributes && { row: { id: shop.id, name: shop.name, winery: wine!.productor ?? '', slugname: shop.slug ?? '_', vintage: wine!.anada ? String(wine!.anada) : null, subname: shop.sub ?? null, type, region: wine!.region ?? null, country: shop.country ?? null, photo: shop.photo ? PHOTOS + shop.photo : null, grapes: wine!.uvas ?? [] } as PublicGlobalRow103, attributes };
};
/** The lines of a list that already know their own sheet. */
export const shopLines210 = (wines: readonly MenuScanWine[]) => wines.flatMap((wine): [string, StoreEstimate138][] => { const estimate = shopOf210(wine); return estimate ? [[menuLineKey139(wine), estimate]] : []; });

export const winerimLine210 = (value: unknown): MenuScanWine | null => {
  const raw = value as Record<string, unknown> | null; if (!raw || typeof raw !== 'object') return null;
  const name = text(raw.name), winery = text(raw.winery); if (typeof raw.id !== 'number' || !Number.isSafeInteger(raw.id) || !name) return null;
  const kind = text(raw.type, 40)?.toLowerCase() ?? '', type = TYPES[kind] ?? kind, vintage = /^(?:19|20)\d{2}$/.test(String(raw.vintage ?? '')) ? Number(raw.vintage) : null, country = text(raw.country, 60);
  const prices = raw.showPrices === false || !Array.isArray(raw.prices) ? [] : raw.prices.flatMap((item): { way: string; amount: number; currency: string; size: string | null }[] => { const price = item as Record<string, unknown> | null, amount = Number(price?.price), currency = coin(price?.currency);
    return price && typeof price.variant === 'string' && Number.isFinite(amount) && amount > 0 && currency ? [{ way: price.variant, amount, currency, size: text(price.capacity, 20) }] : []; });
  const whole = prices.find(price => price.way === 'botella' && (!price.size || /^75\s?cl$|^750\s?ml$/i.test(price.size))), glass = prices.find(price => price.way === 'copa'), home = prices.find(price => price.way === 'para-llevar' || price.way === 'botella-tienda');
  // A magnum or half a bottle is the price of the line only when there is no other, and it says so.
  const other = whole || glass ? undefined : prices.find(price => SIZES[price.way]) ?? prices.find(price => price.way === 'botella' || price.way === 'botella-pequena'), bottle = whole ?? other, first = bottle ?? glass;
  const photo = typeof raw.photo === 'string' && /^https:\/\/app\.winerim\.com\//.test(raw.photo) ? raw.photo : null, grapes = [...new Set(flat(raw.grapes))].slice(0, 12);
  const row = { id: raw.id, name, winery: winery ?? '', slugname: text(raw.slugname) ?? '_', vintage: vintage === null ? null : String(vintage), subname: text(raw.subname), type: kind || null, region: text(raw.region), country, photo, grapes } as PublicGlobalRow103;
  const attributes = winery ? usableStoreSensory138({ type: row.type, tastingAttributes: raw.tastingAttributes }) : null;
  // A magnum or half a bottle says so in its name, as printed lists do: its price would pass for that of a bottle.
  const size = !other ? null : SIZES[other.way] ?? sizeSaid(other.size) ?? (other.way === 'botella' ? null : 'Botella pequeña'), plain = storeOptionName139({ row } as StoreEstimate138) || name;
  // A wine of several years is told from its brothers only by them («Único Reserva Especial», four in the same list).
  const called = row.subname && YEARS.test(row.subname) && !plain.includes(row.subname) ? `${plain} (${row.subname.match(/\d{4}/g)!.join('-')})` : plain;
  const wine: MenuScanWine = { nombre: size && !called.toLowerCase().includes(size.toLowerCase()) ? `${called} (${size})` : called, productor: winery, anada: vintage, region: row.region ?? null, pais: country ? COUNTRY210[country.toLowerCase()] ?? country : null, tipo: type, uvas: grapes,
    precio: first?.amount ?? null, moneda: first?.currency ?? null, precios: { botella: bottle?.amount ?? null, copa: glass?.amount ?? null, llevar: home?.amount ?? null }, servicio: bottle && glass ? 'ambos' : glass ? 'copa' : bottle ? 'botella' : null,
    formato: size, descripcion: null, seccion: null, texto_fuente: null, dudas: [], campos_inferidos: [], confidence: 1 };
  return attributes ? { ...wine, tienda210: { line: menuLineKey139(wine), id: raw.id, name, ...(row.subname ? { sub: row.subname } : {}), slug: row.slugname, ...(kind !== type ? { type: kind } : {}), ...(country ? { country } : {}), ...(photo ? { photo: photo.slice(PHOTOS.length) } : {}), taste: TASTE.map(key => attributes[key]) } satisfies Shop210 } as MenuScanWine : wine;
};

type Fetcher = typeof fetch;
const ask = async (path: string, signal: AbortSignal | undefined, fetcher: Fetcher): Promise<unknown> => {
  let response: Response; try { response = await paced211(fetcher)(`${API}${path}`, { method: 'GET', credentials: 'omit', redirect: 'error', referrerPolicy: 'no-referrer', headers: { Accept: 'application/json' }, signal }); }
  catch (error) { if (signal?.aborted) throw error; throw new ListError210('unavailable'); }
  if (response.status === 404) throw new ListError210('not-found'); if (!response.ok) throw new ListError210('unavailable');
  try { return await response.json(); } catch { throw new ListError210('unavailable'); }
};
export const readWinerimList210 = async (slug: string, signal?: AbortSignal, fetcher: Fetcher = fetch): Promise<WinerimList210> => {
  const who = (await ask(`whoami/slugname?${new URLSearchParams({ s: slug })}`, signal, fetcher) as { restaurant?: unknown } | null)?.restaurant;
  if (typeof who !== 'string' || !/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(who) || /^0{8}-/.test(who)) throw new ListError210('not-found');
  const page = async (number: number) => { const body = await ask(`restaurant/${who}/wines?${new URLSearchParams({ page: String(number), limit: String(PAGE) })}`, signal, fetcher) as { count?: unknown; results?: unknown } | null; return { count: typeof body?.count === 'number' ? body.count : 0, rows: Array.isArray(body?.results) ? body!.results as unknown[] : [] }; };
  // Its name is only for the heading: without it the list opens all the same.
  const [about, first] = await Promise.all([ask(`restaurant/${who}`, signal, fetcher).catch(error => { if (signal?.aborted) throw error; return null; }), page(1)]);
  const more = Math.min(Math.ceil(MOST / PAGE), Math.ceil(first.count / Math.max(1, first.rows.length || PAGE))), rest = first.rows.length ? await Promise.all(Array.from({ length: Math.max(0, more - 1) }, (_, index) => page(index + 2))) : [];
  const seen = new Set<number>(), rows = [first, ...rest].flatMap(({ rows }) => rows).filter(row => { const id = (row as { id?: unknown } | null)?.id; if (typeof id !== 'number' || seen.has(id)) return false; seen.add(id); return true; });
  // The same wine, year and prices put in twice is one line.
  const once = new Set<string>(), there = rows.filter(row => (row as { soldout?: unknown }).soldout !== true), wines = there.flatMap(row => winerimLine210(row) ?? []).filter(wine => { const key = JSON.stringify([menuLineKey139(wine), wine.precios, wine.moneda, wine.formato]); return !once.has(key) && Boolean(once.add(key)); });
  if (!wines.length) throw new ListError210('empty');
  const name = text((about as { name?: unknown } | null)?.name, 120);
  return { name: name ? name[0].toLocaleUpperCase('es') + name.slice(1) : '', wines, soldOut: rows.length - there.length, more: first.count > rows.length };
};
