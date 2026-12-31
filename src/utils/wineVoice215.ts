import { Capacitor, registerPlugin } from '@capacitor/core';

// 215: «¿Cómo se pide un Gevrey-Chambertin?». The iPhone says the name with its own voice of the wine's language. Measured with 68 names of real
// wines, listened to by another machine: 64 recognised with the voice of their language, 53 with the Spanish one. Only where the language is known by the country, and never for a wine
// of a country whose people write its names in Spanish.
export interface VoiceTransport215 { languages(): Promise<unknown>; say(input: { text: string; language: string }): Promise<unknown>; stop(): Promise<unknown> }
const native = registerPlugin<VoiceTransport215>('MatchrimVoice');
export const voice215 = (): VoiceTransport215 | null => Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'ios' && Capacitor.isPluginAvailable('MatchrimVoice') ? native : null;

export type Tongue215 = 'fr' | 'it' | 'de' | 'pt' | 'en';
/** The voices that will do, the first one that the phone has. */
export const VOICES215: Record<Tongue215, readonly string[]> = { fr: ['fr-FR', 'fr-CA'], it: ['it-IT'], de: ['de-DE'], pt: ['pt-PT', 'pt-BR'], en: ['en-GB', 'en-US', 'en-AU'] };
export const TONGUE215: Record<Tongue215, string> = { fr: 'francés', it: 'italiano', de: 'alemán', pt: 'portugués', en: 'inglés' };
const fold = (value: string | null | undefined) => (value ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z]+/g, ' ').trim();
const COUNTRIES: Record<Tongue215, readonly string[]> = { fr: ['fr', 'france', 'francia'], it: ['it', 'italia', 'italy'], de: ['de', 'germany', 'alemania', 'deutschland', 'at', 'austria', 'osterreich'], pt: ['pt', 'portugal'],
  en: ['us', 'usa', 'united states', 'estados unidos', 'eeuu', 'ee uu', 'au', 'australia', 'nz', 'new zealand', 'nueva zelanda', 'nueva zelandia', 'za', 'south africa', 'sudafrica', 'gb', 'uk', 'united kingdom', 'reino unido', 'england', 'inglaterra'] };
// Zones as the lists of here write them, which the map of the zones does not know by that name.
const PLACES: Record<string, Tongue215> = { loira: 'fr', loire: 'fr', 'valle del loira': 'fr', rodano: 'fr', rhone: 'fr', 'valle del rodano': 'fr', 'cotes du rhone': 'fr', 'vin de france': 'fr', 'pays d oc': 'fr', 'igp oc': 'fr', 'igp pays d oc': 'fr', rosellon: 'fr', corcega: 'fr', cerdena: 'it', palatinado: 'de', oporto: 'pt', porto: 'pt', madeira: 'pt', toscana: 'it', california: 'en', napa: 'en', sonoma: 'en' };
const GERMAN = /\b(?:weingut|kellerei|gewurztraminer|muller|schloss|sankt|lagrein|vernatsch|weissburgunder|blauburgunder|alois|elena walch|tramin|girlan|hofstatter)\b/;
export const tongueOf215 = (wine: { name?: string | null; winery?: string | null; country?: string | null; region?: string | null }): Tongue215 | null => { const of = (country: string) => (Object.keys(COUNTRIES) as Tongue215[]).find(tongue => COUNTRIES[tongue].includes(country)) ?? null;
  const found = fold(wine.country) ? of(fold(wine.country)) : (wine.region ?? '').split(/[,·/|(]/).map(fold).map(part => PLACES[part] ?? of(part)).find(Boolean) ?? null;
  // In the north of Italy half of the wineries have German names.
  return found === 'it' && /\b(?:alto adigi?[eo]|sud ?tirol|tirol del sur)\b/.test(fold(wine.region)) ? GERMAN.test(fold(`${wine.name ?? ''} ${wine.winery ?? ''}`)) ? 'de' : null : found; };

const AND: Record<Tongue215, string> = { fr: 'et', it: 'e', de: 'und', pt: 'e', en: 'and' };
/** The name to be said: the wine and its winery once, with its abbreviations whole and without what is not read aloud (the year, the size, the letters of its origin). */
export const spokenName215 = (name: string, winery: string | null | undefined, tongue: Tongue215): string => {
  const tidy = (value: string) => { let text = value.normalize('NFC').replace(/\([^)]*\)/g, ' ').replace(/[«»"“”„]/g, ' ').replace(/\b(?:19|20)\d{2}\b/g, ' ').replace(/\b(?:N\.?V|D\.?O\.?C\.?G|D\.?O\.?C|A\.?O\.?[CP]|I\.?G\.?[TP]|V\.?D\.?P)\b\.?/g, ' ').replace(/\b\d+(?:[.,]\d+)?\s*(?:cl|ml|l)\b/gi, ' ');
    if (!/\p{Ll}/u.test(text)) text = text.toLowerCase().replace(/(^|[\s'’-])(\p{L})/gu, (_, before: string, letter: string) => before + letter.toUpperCase()); // in capitals, some voices spell it
    if (tongue === 'fr') text = text.replace(/\b(?:Ch|Cht|Chât|Chat)\.\s*/gi, 'Château ').replace(/\bDom\.\s*(?=P[ée]rignon)/gi, 'Dom ').replace(/\bDom\.\s*/gi, 'Domaine ').replace(/\bV\.\s?V\.?(?=[\s,]|$)/gi, 'Vieilles Vignes').replace(/\b1ers?\b/gi, 'Premier').replace(/\bSte[.-]\s*/g, 'Sainte ').replace(/\bSt[.-]\s*/g, 'Saint ');
    if (tongue === 'pt') text = text.replace(/\bQta\.?\s+/gi, 'Quinta ');
    return text.replace(/\s*&\s*/g, ` ${AND[tongue]} `).replace(/[|/·•*_]+/g, ' ').replace(/\s+([,.])/g, '$1').replace(/\s+/g, ' ').replace(/^[\s,.-]+|[\s,-]+$/g, ''); };
  const wine = tidy(name), house = tidy(winery ?? ''), said = ` ${fold(wine)} `; const both = house && !said.includes(` ${fold(house)} `) ? wine ? `${wine}, ${house}` : house : wine;
  return both.length <= 160 ? both : wine.slice(0, 160).replace(/\s+\S*$/, ''); };

let known: Promise<readonly string[]> | null = null;
/** The languages of the voices of this phone, asked once. */
export const languages215 = (transport: VoiceTransport215): Promise<readonly string[]> => known ??= transport.languages().then(raw => { const list = (raw as { languages?: unknown } | null)?.languages; return Array.isArray(list) ? list.filter((one): one is string => typeof one === 'string') : []; }, () => { known = null; return []; });
export const voiceFor215 = (tongue: Tongue215 | null, languages: readonly string[]): string | null => tongue ? VOICES215[tongue].find(one => languages.includes(one)) ?? null : null;
