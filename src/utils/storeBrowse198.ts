import { groupStoreRows139 } from './storeGroup198';
import { grapeGroups140 } from './listGrapes191';
import { phoneCountry193 } from './homeWines193';
import { diskGet145, diskSet145 } from './storeDiskCache145';
import { readBrowse198, storeScore139, type StoreRow140 } from './storeListing139';
import { order202, ownOpinion202 } from './ownShow202';
import { wineTitle193 } from './storeName192';
import { usableStoreSensory138 } from './storeEstimate138';
import { isNonWineIdentity } from './wineCategory';
import { COUNTRY_NAMES } from './wineFormatters';
import type { MatchrimProfileLike } from './matchrimPassport';
import type { PublicGlobalRow103 } from './nativeGlobalCatalogue103';

// 198 (50 searches measured on 23-dec-2026): someone who knows no wine by its name writes «rioja», «rosado», «vino
// argentino» or «borgoña». The store looks those words up in the names: «rioja» gave twenty rows of one Murua, «borgoña»
// a txakoli called Artizar Borgoña and «burdeos» nothing. The store also filters by type, zone, country and grape, the
// best-known wines first. When EVERY word is one of those, the wines of that kind are shown, the ones that suit the
// person most first; what has the words in its name stays below. One unknown word and it is a name, as before.
export type BrowseAsk198 = { label: string; zone: boolean; types?: string; regions?: string; countries?: string; grapes?: string; age?: string; taste?: readonly string[] };
const fold = (value: string) => value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const TYPES: ReadonlyArray<readonly [string, string, RegExp]> = [['tinto', 'Tintos', /^(?:tintos?|tinta|red)$/], ['blanco', 'Blancos', /^(?:blancos?|white)$/], ['rosado', 'Rosados', /^(?:rosados?|rose)$/],
  ['espumoso', 'Espumosos', /^(?:espumosos?|burbujas|sparkling)$/], ['postre', 'Vinos dulces', /^(?:dulces?|postres?)$/], ['fortificado', 'Generosos', /^(?:generosos?|fortificados?)$/]];
/** How each zone is asked for, how it is shown, and how the store calls it (measured names; several are one search). */
const ZONES: ReadonlyArray<readonly [string, string, string?]> = [
  ['rioja alavesa|rioja', 'Rioja'], ['ribera del duero|ribera', 'Ribera del Duero'], ['rueda', 'Rueda'], ['rias baixas|rias bajas', 'Rías Baixas'], ['priorat|priorato', 'Priorat'], ['bierzo', 'Bierzo'], ['toro', 'Toro'], ['cigales', 'Cigales'], ['arlanza', 'Arlanza'],
  ['jumilla', 'Jumilla'], ['yecla', 'Yecla'], ['bullas', 'Bullas'], ['alicante', 'Alicante'], ['valencia', 'Valencia'], ['utiel requena|utiel', 'Utiel-Requena'], ['navarra', 'Navarra'], ['somontano', 'Somontano'], ['carinena', 'Cariñena'],
  ['calatayud', 'Calatayud'], ['campo de borja|borja', 'Campo de Borja'], ['penedes', 'Penedès'], ['corpinnat', 'Corpinnat'], ['cava|cavas', 'Cava'], ['montsant', 'Montsant'], ['emporda|ampurdan', 'Empordà'], ['terra alta', 'Terra Alta'], ['costers del segre', 'Costers del Segre'],
  ['conca de barbera', 'Conca de Barberà'], ['mallorca', 'Mallorca', 'Mallorca,Binissalem,Pla i Llevant'], ['valdeorras', 'Valdeorras'], ['ribeiro', 'Ribeiro'], ['ribeira sacra', 'Ribeira Sacra'], ['monterrei', 'Monterrei'],
  ['galicia|gallego|gallegos', 'Galicia', 'Rías Baixas,Valdeorras,Ribeiro,Ribeira Sacra,Monterrei,Galicia'], ['cataluna|catalan|catalanes', 'Cataluña', 'Penedès,Priorat,Montsant,Empordà,Terra Alta,Costers del Segre,Conca de Barberà,Alella,Tarragona,Pla de Bages,Cataluña,Catalunya'],
  ['lanzarote', 'Lanzarote'], ['tenerife', 'Tenerife', 'Valle de la Orotava,Tacoronte-Acentejo,Ycoden-Daute-Isora,Abona'],
  ['canarias|canario|canarios', 'Canarias', 'Islas Canarias,Lanzarote,Abona,Valle de la Orotava,Tacoronte-Acentejo,Ycoden-Daute-Isora,Gran Canaria,La Palma'], ['aragon|aragones', 'Aragón', 'Somontano,Cariñena,Calatayud,Campo de Borja,Valdejalón'],
  ['jerez|sherry', 'Jerez', 'Jerez-Xérès-Sherry,Manzanilla-Sanlúcar de Barrameda'], ['montilla moriles|montilla', 'Montilla-Moriles'], ['malaga', 'Málaga', 'Málaga,Sierras de Málaga'], ['cadiz', 'Cádiz'], ['granada', 'Granada'], ['huelva|condado de huelva', 'Condado de Huelva'],
  ['madrid', 'Madrid', 'Vinos de Madrid'], ['la mancha', 'La Mancha'], ['valdepenas', 'Valdepeñas'], ['manchuela', 'Manchuela'], ['almansa', 'Almansa'], ['ribera del guadiana|extremadura', 'Extremadura', 'Extremadura,Ribera del Guadiana,Tierra de Extremadura'],
  ['txakoli|txacoli|chacoli|txakolina', 'Txakoli', 'Getariako Txakolina,Bizkaiko Txakolina,Arabako Txakolina'], ['asturias', 'Asturias'],
  ['champagne|champan|champana', 'Champagne'], ['burdeos|bordeaux', 'Burdeos', 'Bordeaux,Bordeaux Supérieur,Saint-Émilion,Saint-Émilion Grand Cru,Médoc,Haut-Médoc,Pauillac,Margaux,Saint-Julien,Pomerol,Pessac-Léognan,Graves,Saint-Estèphe'],
  ['borgona|bourgogne|burgundy', 'Borgoña', 'Bourgogne,Chablis,Meursault,Beaune,Pommard,Volnay,Gevrey-Chambertin,Puligny-Montrachet,Chassagne-Montrachet,Nuits-Saint-Georges,Mercurey,Mâcon,Pouilly-Fuissé'], ['chablis', 'Chablis'], ['sancerre', 'Sancerre'], ['saint emilion', 'Saint-Émilion', 'Saint-Émilion,Saint-Émilion Grand Cru'], ['pomerol', 'Pomerol'], ['pauillac', 'Pauillac'], ['beaujolais', 'Beaujolais', 'Beaujolais,Morgon,Fleurie,Moulin-à-Vent,Brouilly'],
  ['alsacia|alsace', 'Alsacia', "Alsace,Crémant d'Alsace"], ['loira|loire', 'Loira', 'Val de Loire,Sancerre,Pouilly-Fumé,Chinon,Vouvray,Muscadet Sèvre et Maine,Anjou,Saumur,Touraine'], ['rodano|rhone', 'Ródano', 'Côtes-du-Rhône,Châteauneuf-du-Pape,Crozes-Hermitage,Hermitage,Côte-Rôtie,Condrieu,Saint-Joseph,Gigondas'],
  ['provenza|provence', 'Provenza', 'Côtes de Provence,Provence,Bandol'], ['sauternes', 'Sauternes'], ['toscana|tuscany', 'Toscana', 'Toscana,Chianti,Chianti Classico,Brunello di Montalcino,Bolgheri,Rosso di Montalcino'], ['chianti classico|chianti', 'Chianti', 'Chianti,Chianti Classico'], ['barolo', 'Barolo'], ['barbaresco', 'Barbaresco'],
  ['piamonte|piemonte', 'Piamonte', "Piemonte,Piamonte,Barolo,Barbaresco,Langhe,Barbera d'Alba,Barbera d'Asti,Roero,Gavi"], ['prosecco', 'Prosecco', 'Prosecco,Prosecco di Treviso,Conegliano-Valdobbiadene Prosecco,Conegliano-Valdobbiadene Prosecco Superiore'], ['sicilia', 'Sicilia', 'Sicilia,Terre Siciliane,Etna'], ['franciacorta', 'Franciacorta'],
  ['oporto|porto', 'Oporto', 'Porto'], ['douro', 'Douro'], ['alentejo', 'Alentejo', 'Alentejo,Alentejano'], ['vinho verde', 'Vinho Verde', 'Vinho Verde,Monção e Melgaço'], ['dao', 'Dão'], ['madeira', 'Madeira'], ['mosela|mosel', 'Mosela', 'Mosel'], ['mendoza', 'Mendoza'], ['napa|napa valley', 'Napa Valley'], ['california', 'California', 'California,Napa Valley,Sonoma County,Paso Robles']];
const COUNTRIES: ReadonlyArray<readonly [string, string, string]> = [['espana|espanol|espanoles', 'España', 'ES'], ['francia|frances|franceses', 'Francia', 'FR'], ['italia|italiano|italianos', 'Italia', 'IT'], ['portugal|portugues|portugueses', 'Portugal', 'PT'], ['alemania|aleman|alemanes', 'Alemania', 'DE'],
  ['austria|austriaco|austriacos', 'Austria', 'AT'], ['argentina|argentino|argentinos', 'Argentina', 'AR'], ['chile|chileno|chilenos', 'Chile', 'CL'], ['uruguay|uruguayo|uruguayos', 'Uruguay', 'UY'], ['mexico|mexicano|mexicanos', 'México', 'MX'], ['estados unidos|eeuu|americano|americanos', 'Estados Unidos', 'US'],
  ['australia|australiano|australianos', 'Australia', 'AU'], ['nueva zelanda|neozelandes|neozelandeses', 'Nueva Zelanda', 'NZ'], ['sudafrica|sudafricano|sudafricanos', 'Sudáfrica', 'ZA'], ['hungria|hungaro|hungaros', 'Hungría', 'HU'], ['grecia|griego|griegos', 'Grecia', 'GR']];
/** How someone who is starting asks for a wine, read from the store's own flavour data (0 to 5). */
const TASTES: Readonly<Record<string, { words: RegExp; many: string; fits: (taste: Record<string, number>) => boolean }>> = {
  seco: { words: /^sec[oa]s?$/, many: 'secos', fits: t => t.sweetness <= 1.5 }, dulce: { words: /^(?:dulces?|semidulces?)$/, many: 'dulces', fits: t => t.sweetness >= 2.5 },
  suave: { words: /^(?:suaves?|liger[oa]s?)$/, many: 'suaves', fits: t => t.power <= 3 && t.tannin <= 3 }, cuerpo: { words: /^(?:cuerpo|potentes?|intens[oa]s?|fuertes?)$/, many: 'con cuerpo', fits: t => t.power >= 4 },
  afrutado: { words: /^(?:afrutad[oa]s?|fruta)$/, many: 'afrutados', fits: t => t.fruity >= 4 }, fresco: { words: /^(?:fresc[oa]s?|acid[oa]s?)$/, many: 'frescos', fits: t => t.acidity >= 4 } };
const fits198 = (row: PublicGlobalRow103, ask: BrowseAsk198): boolean => { const name = ` ${fold(`${row.name} ${row.subname ?? ''}`)} `;
  if (ask.age && (!name.includes(` ${ask.age} `) || (ask.age === 'reserva' && name.includes(' gran reserva ')))) return false;
  const taste = row.tastingAttributes as Record<string, number> | null | undefined; return !ask.taste?.length || Boolean(taste && typeof taste === 'object' && ask.taste.every(word => TASTES[word].fits(taste))); };
const AGES: ReadonlyArray<readonly [string, string]> = [['gran reserva', 'gran reserva'], ['reserva|reservas', 'reserva'], ['crianza|crianzas', 'crianza'], ['roble', 'roble'], ['joven|jovenes', 'joven']];
const FILLER = /^(?:vinos?|botellas?|de|del|la|las|el|los|un|una|unos|buen|buenos?|buena|ricos?|mejor|mejores|d|o|do|denominacion|origen|tipo|uva|zona|y|con|mucho|mucha|poco|muy|algo|quiero|busco)$/;
/** What kind of wines are asked for, or null when some word is none of these (it is a wine or a winery). */
export const browseAsk198 = (query: string): BrowseAsk198 | null => {
  let left = ` ${fold(query)} `; if (left.trim().length < 3 || left.length > 60) return null;
  const take = (names: string): boolean => { for (const name of names.split('|')) if (left.includes(` ${name} `)) { left = left.replace(` ${name} `, '  '); return true; } return false; };
  const zone = ZONES.map(item => ({ item, long: Math.max(...item[0].split('|').filter(name => left.includes(` ${name} `)).map(name => name.length), 0) })).filter(({ long }) => long > 0).sort((a, b) => b.long - a.long)[0]?.item ?? null;
  if (zone) take(zone[0]);
  const country = COUNTRIES.find(([names]) => take(names)) ?? Object.entries(COUNTRY_NAMES).flatMap(([code, name]): [string, string, string][] => fold(name).length > 3 && take(fold(name)) ? [[name, name, code]] : [])[0] ?? null;
  const grape = grapeGroups140(left.trim().replace(/\s+/g, ' '))[0] ?? null; if (grape) take([...grape.group].map(fold).sort((a, b) => b.length - a.length).join('|'));
  const age = AGES.find(([names]) => take(names)) ?? null, taste: string[] = []; let type: (typeof TYPES)[number] | null = null;
  // «La Rioja Alta» and «Blanco de Blancos» are names: one word that is nothing of this, or a type said twice.
  for (const word of left.split(' ').filter(Boolean)) { if (FILLER.test(word)) continue; const said = Object.entries(TASTES).find(([key, { words }]) => words.test(word) && (key !== 'dulce' || type))?.[0]; if (said) { if (!taste.includes(said)) taste.push(said); continue; }
    const found = TYPES.find(([, , names]) => names.test(word)); if (!found || type) return null; type = found; }
  if (!zone && !country && !grape && !type && !(taste.length && / vinos? /.test(` ${fold(query)} `))) return null;
  // «Reserva» or «crianza» with only a colour says nothing of which wines.
  if (age && !zone && !grape && !country) return null;
  const place = zone?.[1] ?? country?.[1] ?? null, how = taste.map(word => TASTES[word].many).join(' y '), what = grape ? `${grape.name}${type ? ` ${type[0] === 'postre' ? 'dulce' : type[0]}` : ''}` : type ? `${type[1]}${how ? ` ${how}` : ''}` : null, of = place && /^(?:Bierzo|Priorat|Ribeiro|Penedès|Empordà|Ródano|Loira|Douro|Alentejo|Piamonte|Somontano|Líbano)$/.test(place) ? 'del' : 'de';
  const label = [what ? place ? `${what} ${of} ${place}` : what : zone ? place : place ? `Vinos ${of} ${place}` : `Vinos ${how}`, age?.[1]].filter(Boolean).join(' ') + (how && place && !type ? ` · ${how}` : how && grape && !type ? ` · ${how}` : '');
  return { label, zone: Boolean(zone || country), ...(type ? { types: type[0] } : {}), ...(zone ? { regions: zone[2] ?? zone[1] } : {}), ...(country && !zone ? { countries: country[2] } : {}), ...(grape ? { grapes: grape.group[0] } : {}), ...(age ? { age: age[1] } : {}), ...(taste.length ? { taste } : {}) }; };

const BIG = /\b(?:magnum|jeroboam|1[.,]5 ?l|3 ?l|caja|estuche|pack|0[.,]0|sin alcohol)\b/i;
/** The wines of that kind: with the taste known the ones that suit the person first, one of each winery and then the rest. */
export const chooseBrowse198 = (rows: readonly PublicGlobalRow103[], ask: BrowseAsk198, profile: MatchrimProfileLike | null, rated: Parameters<typeof ownOpinion202>[0] = [], max = 20): PublicGlobalRow103[] => {
  const wanted = rows.filter(row => !BIG.test(`${row.name} ${row.subname ?? ''}`) && !isNonWineIdentity(row.name, row.type) && fits198(row, ask));
  const wines = groupStoreRows139(wanted), count = new Map<string, number>(); for (const { type } of wines) if (type) count.set(type, (count.get(type) ?? 0) + 1);
  // «Rioja» opened with a sparkling wine and a white two points ahead of the reds: what a zone or a grape is known for goes first at a similar note.
  const usual = !ask.types && (ask.regions || ask.grapes) ? [...count].filter(([, times]) => times > wines.length / 2)[0]?.[0] ?? null : null;
  const scored = wines.map((row, index) => { const taste = usableStoreSensory138(row), score = profile && taste ? storeScore139(profile, taste) : null; const own = rated.length ? ownOpinion202(rated, { name: wineTitle193(row), producer: row.winery, vintage: row.vintage, type: row.type }) : null; // 202: what they loved goes first, what they did not like last
    if (own?.state) return { row, index, score: order202(own, score) };
    return { row, index, score: score === null ? null : score + (usual && row.type === usual ? 6 : 0) }; });
  if (profile) scored.sort((a, b) => (b.score ?? -1) - (a.score ?? -1) || a.index - b.index);
  const houses = new Set<string>(), first: PublicGlobalRow103[] = [], more: PublicGlobalRow103[] = [];
  for (const { row } of scored) { const house = fold(row.winery ?? ''); if (house && houses.has(house)) more.push(row); else { houses.add(house); first.push(row); } }
  return [...first, ...more].slice(0, max); };
/** What can be written, for someone who does not know: shown while the search is empty. */
export const browseIdeas198 = (country = phoneCountry193()): string[] => country === 'ES' || !country ? ['Rioja', 'Ribera del Duero', 'Albariño', 'Verdejo', 'Rosado', 'Cava', 'Vino dulce'] : ['Tinto', 'Blanco', 'Rosado', 'Espumoso', 'Vino dulce'];
const DISK = 'matchrim.store_browse.v1';
export const browseStore198 = async (ask: BrowseAsk198, signal?: AbortSignal, country = phoneCountry193()): Promise<readonly StoreRow140[]> => {
  // «Rosado» or «tempranillo» alone: first of all, what can be bought here.
  const params: Record<string, string> = Object.fromEntries((['types', 'regions', 'countries', 'grapes'] as const).flatMap(name => ask[name] ? [[name, ask[name]!]] : []));
  if (!ask.zone && country) params.countries = country;
  const id = JSON.stringify([params, ask.age ?? null, ask.taste ?? null]), many = ask.age || ask.taste ? 300 : 100, kept = diskGet145<StoreRow140[]>(DISK, id); if (Array.isArray(kept) && kept.length) return kept;
  let rows = await readBrowse198(params, many, signal);
  if (!rows.length && !ask.zone && country) { delete params.countries; rows = await readBrowse198(params, many, signal); }
  const compact = (groupStoreRows139(rows.filter(row => fits198(row, ask))) as StoreRow140[]).slice(0, 90); diskSet145(DISK, id, compact, 6); return compact; };
