import { STYLE_RANGES, type PublicWineStyle } from '@/lib/winerimClassifier';
import type { MatchrimProfileLike } from './matchrimPassport';
import type { WineKind195 } from './typeLeaning195';

// 205: the result of the test said «Tintos suaves, Blancos equilibrados» and Perfil, one tap away and with the same answers, «Rosado
// Gastronómico, Experimental, Tinto Versátil». The owner's rule is that styles are the ones of Matchrim, the same as next to the note of
// each wine (164): now both screens ask here. And they say something that helps to order: one red, one white and one more. Before, 62 of
// every 100 tests got «Experimental» (it admits any taste, so it always fitted) and one in three got no red.
type Taste = { P: number; A: number; D: number; T: number; Af: number };
const REDS: readonly PublicWineStyle[] = ['Tinto Versátil', 'Tinto de Estructura', 'Tinto Goloso', 'Tinto Ligero', 'Vino de Terruño'];
const whole = (value: unknown) => typeof value === 'number' && Number.isFinite(value) ? Math.round(Math.max(1, Math.min(5, value))) : 3;
const off = (taste: Taste, style: PublicWineStyle) => (Object.keys(taste) as (keyof Taste)[]).reduce((sum, key) => { if (key === 'T' && KIND205[style] !== 'tinto') return sum; const [low, high] = STYLE_RANGES[style][key]; return sum + Math.max(0, low - taste[key], taste[key] - high); }, 0);
const wide = (style: PublicWineStyle) => Object.values(STYLE_RANGES[style]).reduce((sum, [low, high]) => sum + high - low, 0);
/** No light red under «vinos con cuerpo», nor one that dries the mouth under «Taninos: Suaves» (the words of nativeTasteSummary240). «Tinto Versátil» goes with all. */
const fits = ({ P, T }: Taste) => (style: PublicWineStyle) => (P < 4 || STYLE_RANGES[style].P[1] >= 4) && (T > 2 || STYLE_RANGES[style].T[0] < 4);
/** Whites, rosés and sparkling wines are chosen without the tannin, which they do not have (as their note, 145). And nothing «con un punto
 *  dulce» for whom the same screen says «Seco» (2 or less): who likes dry and fruity gets the albariños, unless they do not like it fresh. */
const white = ({ A, D, Af }: Taste): PublicWineStyle => D >= 3 ? 'Blanco Goloso' : A >= 4 || (A === 3 && Af >= 4) ? 'Blanco Vital' : 'Blanco de Carácter';
const other = ({ P, A, D, Af }: Taste): PublicWineStyle => D >= 4 ? P <= 2 ? 'Dulce Ligero' : 'Dulce Intenso' : A >= 3 && D >= 3 && Af >= 3 ? 'Burbuja Fresca' : A >= 4 ? 'Brut Elegante'
  : Af >= 3 ? P <= 2 ? 'Rosado Ligero' : 'Rosado Gastronómico' : 'Oxidativo/Maduro';
export const KIND205: Record<PublicWineStyle, WineKind195 | null> = { 'Tinto Versátil': 'tinto', 'Tinto de Estructura': 'tinto', 'Tinto Goloso': 'tinto', 'Tinto Ligero': 'tinto', 'Vino de Terruño': 'tinto', 'Blanco Goloso': 'blanco', 'Blanco Vital': 'blanco',
  'Blanco de Carácter': 'blanco', 'Brut Elegante': 'espumoso', 'Burbuja Fresca': 'espumoso', 'Rosado Ligero': 'rosado', 'Rosado Gastronómico': 'rosado', 'Dulce Ligero': 'dulce', 'Dulce Intenso': 'dulce', 'Oxidativo/Maduro': 'generoso', Experimental: null };
/** The one of each kind that is not a red nor a white, for who has said that it is their kind. A port and a fino are the same kind for Winerim: the sweetness tells them apart. */
const OF: Partial<Record<WineKind195, (taste: Taste) => PublicWineStyle>> = { espumoso: ({ D }) => D >= 3 ? 'Burbuja Fresca' : 'Brut Elegante', rosado: ({ P }) => P <= 2 ? 'Rosado Ligero' : 'Rosado Gastronómico',
  dulce: ({ P }) => P <= 2 ? 'Dulce Ligero' : 'Dulce Intenso', generoso: ({ P, D, Af }) => D >= 4 || (D >= 3 && Af >= 4) ? P <= 2 ? 'Dulce Ligero' : 'Dulce Intenso' : 'Oxidativo/Maduro' };
/** What their ratings say in Perfil: the kinds they have rejected (195) and the one they have loved the most, which goes first. */
export type Said205 = { without?: readonly WineKind195[]; loved?: WineKind195 | null };
/** A red, a white and one more, the closest to the taste first. `clear`: whether the first one really is ahead of the second, and is of the kind they love the most, if any. */
export const pickStyles205 = (profile: MatchrimProfileLike | null | undefined, { without = [], loved = null }: Said205 = {}): { styles: PublicWineStyle[]; clear: boolean } => { if (!profile) return { styles: [], clear: false };
  const taste: Taste = { P: whole(profile.potente), A: whole(profile.acidez), D: whole(profile.dulce), T: whole(profile.tanico), Af: whole(profile.afrutado) };
  const three = [REDS.filter(fits(taste)).sort((one, two) => off(taste, one) - off(taste, two) || wide(one) - wide(two))[0], white(taste),
    (loved === 'generoso' && without.includes('dulce') && taste.Af <= 3 ? () => 'Oxidativo/Maduro' as const : loved && OF[loved] || other)(taste)]; // who loves sherry and has turned down the moscatels
  const order = three.map((style, at) => ({ style, at, far: KIND205[style] === loved || at === 2 && loved && OF[loved] ? -1 : off(taste, style) })).sort((one, two) => one.far - two.far || one.at - two.at).filter(({ style }) => { const kind = KIND205[style]; return !kind || !without.includes(kind); });
  return { styles: order.map(({ style }) => style), clear: order.length > 0 && (!loved || order[0].far < 0) && (order.length === 1 || order[0].far < order[1].far) }; };
export const tasteStyles205 = (profile: MatchrimProfileLike | null | undefined, said?: Said205): PublicWineStyle[] => pickStyles205(profile, said).styles;

/** What to ask for of each style (among the ones of its own page) and the photo of the test that goes with it: never the same twice in three. */
export const STYLE_CARD205: Record<PublicWineStyle, { examples: string; photo: number }> = {
  'Tinto Versátil': { examples: 'Un crianza, Chianti, malbec', photo: 13 }, 'Tinto de Estructura': { examples: 'Priorat, cabernet, Rioja gran reserva', photo: 5 }, 'Tinto Goloso': { examples: 'Garnacha joven, carmenère', photo: 4 },
  'Tinto Ligero': { examples: 'Mencía, pinot noir', photo: 4 }, 'Vino de Terruño': { examples: 'Priorat, Barolo, Etna Rosso', photo: 3 }, 'Blanco Vital': { examples: 'Albariño, sauvignon blanc', photo: 1 }, 'Blanco Goloso': { examples: 'Viognier, gewürztraminer', photo: 16 },
  'Blanco de Carácter': { examples: 'Godello, chardonnay con barrica', photo: 15 }, 'Brut Elegante': { examples: 'Cava gran reserva, champán', photo: 20 }, 'Burbuja Fresca': { examples: 'Cava semiseco, prosecco', photo: 20 }, 'Rosado Ligero': { examples: 'Rosado de garnacha, Provenza', photo: 17 },
  'Rosado Gastronómico': { examples: 'Tavel, rosado con barrica', photo: 17 }, 'Dulce Ligero': { examples: 'Moscatel, riesling Kabinett', photo: 9 }, 'Dulce Intenso': { examples: 'Pedro Ximénez, Sauternes', photo: 9 }, 'Oxidativo/Maduro': { examples: 'Amontillado, palo cortado', photo: 12 },
  Experimental: { examples: 'Vinos naranjas, pét-nat', photo: 19 } };
