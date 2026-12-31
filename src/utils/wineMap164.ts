import { opinion202 } from './ownScore202';
import { Capacitor, registerPlugin } from '@capacitor/core';
// 164 (owner: «¿se te ocurre hacer algo con nuestro mapa?»). The Winerim map (map.winerim.wine, on Mapbox) draws every
// wine region and opens on one with ?region=<deeplink>. The app carries a compact index of its primary labels
// (src/assets/map164/regions164.json, built from the map's own europe_wwr_labels.geojson on 22-nov-2026: name,
// country, deeplink, tier 0 top / 1 denomination / 2 subzone, parent, lon, lat, extent in km) so it can tell which zone a wine
// comes from, link to it and name the neighbouring zones. Opening the map counts as a map load on Winerim's Mapbox
// account; the app itself draws no map.
export type Region164 = { name: string; country: string; deeplink: string; tier: 0 | 1 | 2; parent: string; lon: number; lat: number; /** widest span in km when the map knows it, else 0 */ extent: number };
let loading: Promise<Region164[]> | null = null;
export const loadRegions164 = (): Promise<Region164[]> => loading ??= import('@/assets/map164/regions164.json').then(module =>
  (module.default as unknown as Array<[string, string, string, 0 | 1 | 2, string, number, number, number]>).map(([name, country, deeplink, tier, parent, lon, lat, extent]) => ({ name, country, deeplink, tier, parent, lon, lat, extent })))
  .catch(() => { loading = null; return []; });
export const mapUrl164 = (region: Pick<Region164, 'deeplink'>) => `https://map.winerim.wine/?region=${encodeURIComponent(region.deeplink)}`;

const norm = (value: string) => value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const PREFIX = /^(d ?o ?c ?a|d ?o ?c ?g|d ?o ?c|d ?o ?p|d ?o ?q|d ?o|a ?o ?c|a ?o ?p|i ?g ?p|i ?g ?t|a ?v ?a|v ?t|denominacion de origen( calificada| protegida)?|vino de la tierra( de)?|vino de pago|appellation)\s+/;
const clean = (value: string) => { let text = norm(value); for (let i = 0; i < 2; i += 1) text = text.replace(PREFIX, ''); return text; };
const COUNTRY: Record<string, string> = { es: 'espana', spain: 'espana', espana: 'espana', fr: 'france', francia: 'france', france: 'france', it: 'italia', italy: 'italia', italia: 'italia',
  pt: 'portugal', portugal: 'portugal', de: 'germany', alemania: 'germany', germany: 'germany', us: 'united states', usa: 'united states', 'estados unidos': 'united states', 'united states': 'united states',
  ar: 'argentina', argentina: 'argentina', cl: 'chile', chile: 'chile', at: 'austria', austria: 'austria', au: 'australia', australia: 'australia', nz: 'new zealand', 'nueva zelanda': 'new zealand',
  za: 'south africa', sudafrica: 'south africa', 'south africa': 'south africa', gr: 'greece', grecia: 'greece', hu: 'hungary', hungria: 'hungary', ch: 'switzerland', suiza: 'switzerland' };
const country = (value: string | null | undefined) => value ? COUNTRY[norm(value)] ?? norm(value) : null;

// 204: how a wine list in Spanish names them; the map has them in their own language.
const SPANISH204: Record<string, string> = { jerez: 'jerez xeres sherry', sherry: 'jerez xeres sherry', 'jerez de la frontera': 'jerez xeres sherry', 'manzanilla sanlucar de barrameda': 'jerez xeres sherry', 'manzanilla sanlucar': 'jerez xeres sherry',
  madrid: 'vinos de madrid', canarias: 'las islas canarias', 'islas canarias': 'las islas canarias', 'txakoli de getaria': 'getariako txakolina txakoli de getaria', 'chacoli de getaria': 'getariako txakolina txakoli de getaria', 'txakoli de bizkaia': 'bizkaiko txakolina chacoli de bizkaia txakoli de bizkaia',
  borgona: 'bourgogne', burdeos: 'bordeaux', champana: 'champagne', alsacia: 'alsace', provenza: 'cotes de provence', mosela: 'mosel', piamonte: 'piemonte', 'valle de napa': 'napa valley' };

// 202: every name of the map was tidied again for every rated wine (0.7 s in Perfil with 300 of them). Once for each list of
// zones, kept by name and in the order of the list.
const names202 = new WeakMap<Region164[], Map<string, Region164[]>>();
const byName202 = (regions: Region164[]) => {
  let names = names202.get(regions);
  if (!names) {
    names = new Map();
    // 204: «Priorat / Priorato» and «Getariako Txakolina / Txakolí de Getaria» are two names of one zone, and a wine says one of them:
    // Priorat, Getaria, Bizkaia and Jerez were on no map. The whole name first, then each of its parts.
    const add = (name: string, region: Region164) => { const same = names!.get(name); if (!same) names!.set(name, [region]); else if (!same.includes(region)) same.push(region); };
    for (const region of regions) add(norm(region.name), region);
    for (const region of regions) if (region.name.includes('/')) for (const part of region.name.split('/')) { const name = norm(part); if (name.length >= 3 && !names.has(name)) add(name, region); }
    names202.set(regions, names);
  }
  return names;
};

/** 214: «DOCa Rioja», «D.O.Ca. Rioja» and «Rioja, España» are one zone when zones are counted, and so are «Getariako Txakolina» and «Txakoli de Getaria». */
const TWICE214: Record<string, string> = { 'getariako txakolina': SPANISH204['txakoli de getaria'], 'bizkaiko txakolina': SPANISH204['txakoli de bizkaia'], 'arabako txakolina': 'txakoli de alava', priorato: 'priorat', 'la rioja': 'rioja', burgundy: 'bourgogne', tuscany: 'toscana', piedmont: 'piemonte', sicily: 'sicilia', catalunya: 'cataluna', catalonia: 'cataluna' };
const SUFFIX214 = / (?:d ?o ?c ?a|d ?o ?c ?g|d ?o ?c|d ?o ?p|d ?o ?q|d ?o|a ?o ?c|a ?o ?p|i ?g ?p|i ?g ?t)$/;
export const zoneKey214 = (region: string | null | undefined): string => { const parts = (region ?? '').replace(/\([^)]*\)/g, ' ').split(/[,;/>|·]/).map(part => clean(part).replace(SUFFIX214, '')).filter(Boolean), name = parts.find(part => !COUNTRY[part]) ?? parts[0] ?? ''; return TWICE214[name] ?? SPANISH204[name] ?? name; };

/** The map zone a wine's region text names, or null. A name shared by several zones needs the country to decide;
    among equals the denomination wins over the subzone and the wide area. */
export const matchRegion164 = (regions: Region164[], regionText: string | null | undefined, countryText?: string | null): Region164 | null => {
  if (!regionText) return null;
  const wanted = country(countryText);
  const order = (region: Region164) => region.tier === 1 ? 0 : region.tier === 2 ? 1 : 2;
  const names = byName202(regions);
  for (const part of [regionText, ...regionText.split(/[,;/>|·]/)].map(clean).filter(text => text.length >= 3)) {
    const same = names.get(part) ?? names.get(SPANISH204[part] ?? '') ?? [];
    const inCountry = wanted ? same.filter(region => norm(region.country) === wanted) : same;
    const pool = inCountry.length ? inCountry : wanted ? [] : same;
    if (!pool.length) continue;
    if (!wanted && new Set(pool.map(region => region.country)).size > 1) continue;
    return [...pool].sort((a, b) => order(a) - order(b))[0];
  }
  return null;
};

const km = (a: Region164, b: Region164) => { const rad = Math.PI / 180, dLat = (b.lat - a.lat) * rad, dLon = (b.lon - a.lon) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); };
/** Denominations around a zone (within 250 km), nearest first, leaving out the ones already known and the tiny ones
    (single-estate pagos, small IGP: under 25 km across), which say little to someone choosing where to look next. */
export const nearby164 = (regions: Region164[], from: Region164, known: ReadonlySet<string> = new Set(), limit = 3): Region164[] =>
  regions.filter(region => region.tier === 1 && !(region.extent > 0 && region.extent < 25) && region.deeplink !== from.deeplink && region.name !== from.parent && region.name !== from.name && !known.has(region.deeplink))
    .map(region => ({ region, distance: km(from, region) })).filter(item => item.distance <= 250)
    .sort((a, b) => a.distance - b.distance).slice(0, limit).map(item => item.region);

export type TastedZone164 = { region: Region164; wines: number; loved: number; disliked: number; /** 202: «Me gustó», if any. */ liked?: number };
/** «Tu mapa del vino»: the zones of the wines a person has rated, most tasted first, and where to look next. */
export const tastedMap164 = (regions: Region164[], wines: Array<{ region?: string | null; country?: string | null; rating?: string | null; place_details?: unknown }>) => {
  const zones = new Map<string, TastedZone164>();
  for (const wine of wines) {
    if (!wine.rating) continue;
    const region = matchRegion164(regions, wine.region, wine.country);
    if (!region) continue;
    const zone = zones.get(region.deeplink) ?? { region, wines: 0, loved: 0, disliked: 0 };
    zone.wines += 1; if (wine.rating === 'love') zone.loved += 1; if (opinion202(wine).state === 'liked') zone.liked = (zone.liked ?? 0) + 1; if (wine.rating === 'not_for_me') zone.disliked += 1;
    zones.set(region.deeplink, zone);
  }
  const tasted = [...zones.values()].sort((a, b) => b.wines - a.wines || b.loved - a.loved || (b.liked ?? 0) - (a.liked ?? 0) || a.region.name.localeCompare(b.region.name, 'es'));
  const favourite = [...tasted].filter(zone => zone.loved > 0 || zone.liked).sort((a, b) => b.loved - a.loved || (b.liked ?? 0) - (a.liked ?? 0) || b.wines - a.wines)[0] ?? null;
  const next = favourite ? nearby164(regions, favourite.region, new Set(zones.keys())) : [];
  return { tasted, favourite, next };
};

// 168 (owner's iPhone): a link to the map left the app for the default browser. Inside the iOS app the map opens
// over the app (native in-app browser); on the web, on a binary without the method or on any failure, the link
// behaves as before.
const mapNative168 = registerPlugin<{ openMap(input: { url: string }): Promise<unknown> }>('MatchrimPlaces');
export const openMap168 = (event: { preventDefault(): void }, url: string,
  open: ((url: string) => Promise<unknown>) | null = Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'ios' && Capacitor.isPluginAvailable('MatchrimPlaces')
    ? target => mapNative168.openMap({ url: target }) : null) => {
  if (!open) return;
  event.preventDefault();
  void open(url).catch(() => { window.open(url, '_blank', 'noopener,noreferrer'); });
};
