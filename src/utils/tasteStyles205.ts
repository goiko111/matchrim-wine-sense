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
const off = (taste: Taste, style: PublicWineStyle) => (Object.keys(taste) as (keyof Taste)[]).reduce((sum, key) => { const [low, high] = STYLE_RANGES[style][key]; return sum + Math.max(0, low - taste[key], taste[key] - high); }, 0);
const wide = (style: PublicWineStyle) => Object.values(STYLE_RANGES[style]).reduce((sum, [low, high]) => sum + high - low, 0);
/** Whites, rosés and sparkling wines are chosen without the tannin, which they do not have (as their note, 145). And nothing «con un punto
 *  dulce» for whom the same screen says «Seco» (2 or less): who likes dry and fruity gets the albariños, unless they do not like it fresh. */
const white = ({ A, D, Af }: Taste): PublicWineStyle => D >= 3 ? 'Blanco Goloso' : A >= 4 || (A === 3 && Af >= 4) ? 'Blanco Vital' : 'Blanco de Carácter';
const other = ({ P, A, D, Af }: Taste): PublicWineStyle => D >= 4 ? P <= 2 ? 'Dulce Ligero' : 'Dulce Intenso' : A >= 3 && D >= 3 && Af >= 3 ? 'Burbuja Fresca' : A >= 4 ? 'Brut Elegante'
  : Af >= 3 ? P <= 2 ? 'Rosado Ligero' : 'Rosado Gastronómico' : 'Oxidativo/Maduro';
export const KIND205: Record<PublicWineStyle, WineKind195 | null> = { 'Tinto Versátil': 'tinto', 'Tinto de Estructura': 'tinto', 'Tinto Goloso': 'tinto', 'Tinto Ligero': 'tinto', 'Vino de Terruño': 'tinto', 'Blanco Goloso': 'blanco', 'Blanco Vital': 'blanco',
  'Blanco de Carácter': 'blanco', 'Brut Elegante': 'espumoso', 'Burbuja Fresca': 'espumoso', 'Rosado Ligero': 'rosado', 'Rosado Gastronómico': 'rosado', 'Dulce Ligero': 'dulce', 'Dulce Intenso': 'dulce', 'Oxidativo/Maduro': 'generoso', Experimental: null };
/** A red, a white and one more, the closest to the taste first. `without`: the kinds of wine they have rejected (195). */
export const tasteStyles205 = (profile: MatchrimProfileLike | null | undefined, without: readonly WineKind195[] = []): PublicWineStyle[] => { if (!profile) return [];
  const taste: Taste = { P: whole(profile.potente), A: whole(profile.acidez), D: whole(profile.dulce), T: whole(profile.tanico), Af: whole(profile.afrutado) };
  const three = [[...REDS].sort((one, two) => off(taste, one) - off(taste, two) || wide(one) - wide(two))[0], white(taste), other(taste)];
  return three.map((style, at) => ({ style, at, far: off(taste, style) })).sort((one, two) => one.far - two.far || one.at - two.at).map(({ style }) => style).filter(style => { const kind = KIND205[style]; return !kind || !without.includes(kind); }); };

/** What to ask for of each style (among the ones of its own page) and the photo of the test that goes with it: never the same twice in three. */
export const STYLE_CARD205: Record<PublicWineStyle, { examples: string; photo: number }> = {
  'Tinto Versátil': { examples: 'Un crianza, Chianti, malbec', photo: 13 }, 'Tinto de Estructura': { examples: 'Priorat, cabernet, Rioja gran reserva', photo: 5 }, 'Tinto Goloso': { examples: 'Garnacha joven, carmenère', photo: 4 },
  'Tinto Ligero': { examples: 'Mencía, pinot noir', photo: 4 }, 'Vino de Terruño': { examples: 'Priorat, Barolo, Etna Rosso', photo: 3 }, 'Blanco Vital': { examples: 'Albariño, sauvignon blanc', photo: 1 }, 'Blanco Goloso': { examples: 'Viognier, gewürztraminer', photo: 16 },
  'Blanco de Carácter': { examples: 'Godello, chardonnay con barrica', photo: 15 }, 'Brut Elegante': { examples: 'Cava gran reserva, champán', photo: 20 }, 'Burbuja Fresca': { examples: 'Cava semiseco, prosecco', photo: 20 }, 'Rosado Ligero': { examples: 'Rosado de garnacha, Provenza', photo: 17 },
  'Rosado Gastronómico': { examples: 'Tavel, rosado con barrica', photo: 17 }, 'Dulce Ligero': { examples: 'Moscatel, riesling Kabinett', photo: 9 }, 'Dulce Intenso': { examples: 'Pedro Ximénez, Sauternes', photo: 9 }, 'Oxidativo/Maduro': { examples: 'Amontillado, palo cortado', photo: 12 },
  Experimental: { examples: 'Vinos naranjas, pét-nat', photo: 19 } };
