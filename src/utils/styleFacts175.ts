import { STYLE_RANGES, type PublicWineStyle } from '@/lib/winerimClassifier';

// 175 (the 174 on the owner's iPhone): the page of one style was the web's advert — «Seducción en estado puro», a
// heart filling the screen, «una huella imborrable en el corazón» — and said nothing that helps to order. On iOS the
// page now says, in the app's words, what the style tastes like, what to ask for and what food it goes with.
export const STYLE_DESCRIPTIONS: Record<PublicWineStyle, string> = {
  'Tinto Versátil': 'Tinto equilibrado y adaptable, ideal para moverse por cartas amplias sin perder seguridad.',
  'Tinto de Estructura': 'Tinto con cuerpo, tanino y presencia, pensado para platos intensos y largas sobremesas.',
  'Tinto Goloso': 'Tinto frutal, amable y envolvente, con sensación jugosa y accesible.',
  'Tinto Ligero': 'Tinto fresco, ágil y fácil de beber, perfecto cuando buscas poca pesadez.',
  'Blanco Goloso': 'Blanco con fruta, volumen y una sensación más redonda en boca.',
  'Blanco Vital': 'Blanco vibrante, fresco y directo, con la acidez como protagonista.',
  'Blanco de Carácter': 'Blanco seco con nervio y más profundidad, pensado para quien busca tensión y matiz.',
  'Brut Elegante': 'Espumoso seco, fino y gastronómico, con acidez marcada y burbuja seria.',
  'Burbuja Fresca': 'Espumoso alegre y frutal, fresco pero más amable.',
  'Rosado Ligero': 'Rosado fresco, delicado y frutal, pensado para beber sin complicaciones.',
  'Rosado Gastronómico': 'Rosado con más presencia y versatilidad en mesa.',
  'Dulce Ligero': 'Dulce equilibrado y fresco, con azúcar sin perder agilidad.',
  'Dulce Intenso': 'Dulce potente y envolvente, para postres, quesos o momentos de mucha intensidad.',
  'Oxidativo/Maduro': 'Perfil maduro, complejo u oxidativo, con notas profundas y menos fruta primaria.',
  Experimental: 'Vinos singulares o difíciles de encajar en categorías clásicas.',
  'Vino de Terruño': 'Perfil marcado por origen, estructura y carácter de suelo o elaboración.',
};

/** 204: what the phone says of each style, the same in the list, in its page and in the profile, and only what its own ranges say:
 *  «Tinto Ligero» was «taninos suaves» in the list and «taninos: medios» inside. No tasting jargon: who starts reads it too. */
export const STYLE_WORDS204: Record<PublicWineStyle, string> = {
  'Tinto Versátil': 'Tinto equilibrado, ni ligero ni pesado. Va con casi todo.',
  'Tinto de Estructura': 'Tinto con mucho cuerpo, de los que secan la boca. Pide platos contundentes.',
  'Tinto Goloso': 'Tinto muy afrutado y fácil de beber, sin ser pesado.',
  'Tinto Ligero': 'Tinto de poco cuerpo, fácil de beber.',
  'Blanco Goloso': 'Blanco con mucha fruta y un punto dulce.',
  'Blanco Vital': 'Blanco seco y muy fresco, de los que hacen salivar.',
  'Blanco de Carácter': 'Blanco seco y con personalidad, en el que la fruta no manda.',
  'Brut Elegante': 'Espumoso seco y muy fresco, como un champán o un buen cava.',
  'Burbuja Fresca': 'Espumoso afrutado y fresco, con un punto dulce.',
  'Rosado Ligero': 'Rosado afrutado y de poco cuerpo, para beber sin complicaciones.',
  'Rosado Gastronómico': 'Rosado afrutado y con más cuerpo, para acompañar una comida.',
  'Dulce Ligero': 'Vino dulce que no resulta pesado.',
  'Dulce Intenso': 'Vino dulce y con cuerpo, para postres y quesos.',
  'Oxidativo/Maduro': 'Recuerda más a los frutos secos que a la fruta fresca, como un amontillado.',
  Experimental: 'Vinos que se salen de lo habitual, como los naranjas o los naturales.',
  'Vino de Terruño': 'Vino que seca la boca y recuerda más a la tierra que a la fruta.',
};
type Example204 = { name: string; region: string; grape: string };
const EXAMPLES204: Record<string, Example204> = {
  'Burbuja Fresca|Cava Brut Nature': { name: 'Cava semiseco', region: 'D.O. Cava, España', grape: 'Macabeo, Xarel·lo' }, 'Burbuja Fresca|Prosecco di Valdobbiadene': { name: 'Prosecco Extra Dry', region: 'Valdobbiadene, Italia', grape: 'Glera' },
  'Burbuja Fresca|Crémant de Loire': { name: 'Crémant de Loire demi-sec', region: 'Valle del Loira, Francia', grape: 'Chenin Blanc' }, 'Burbuja Fresca|Sekt': { name: 'Sekt halbtrocken', region: 'Alemania', grape: 'Riesling' },
  'Brut Elegante|English Sparkling Wine': { name: 'Espumoso inglés', region: 'Sussex, Reino Unido', grape: 'Chardonnay, Pinot Noir' }, 'Dulce Ligero|Moscatel de Grano Menudo': { name: 'Moscatel de grano menudo', region: 'D.O. Navarra, España', grape: 'Moscatel' },
  'Experimental|Natural Wine': { name: 'Vino natural', region: 'Friuli, Italia', grape: 'Ribolla Gialla' } };
const FOODS204: Record<string, Record<string, string>> = {
  'Tinto Ligero': { 'queso curado': 'queso tierno', cordero: 'pollo asado', cochinillo: 'atún a la plancha', 'chocolate negro': 'setas' }, 'Vino de Terruño': { 'cuisine terroir': 'cocina de la zona' } };
/** 204: the examples and dishes of the phone's page that said something else than the style, or said it in another language. */
export const styleExamples204 = <Kind extends Example204>(name: string, examples: readonly Kind[]): Example204[] => examples.map(example => EXAMPLES204[`${name}|${example.name}`] ?? example);
export const styleFoods204 = (name: string, foods: readonly string[]): string[] => foods.map((food, index) => { const said = FOODS204[name]?.[food.toLowerCase()] ?? food; return index ? said : said.charAt(0).toUpperCase() + said.slice(1); });

type Words = { low: string; lowMid: string; mid: string; midHigh: string; high: string };
const TRAITS: ReadonlyArray<{ key: 'P' | 'A' | 'D' | 'T' | 'Af'; label: string; words: Words }> = [
  { key: 'P', label: 'Cuerpo', words: { low: 'ligero', lowMid: 'ligero o medio', mid: 'medio', midHigh: 'medio o con mucho cuerpo', high: 'con mucho cuerpo' } },
  { key: 'A', label: 'Frescura', words: { low: 'suave', lowMid: 'suave o media', mid: 'media', midHigh: 'media o viva', high: 'viva' } },
  { key: 'D', label: 'Dulzor', words: { low: 'seco', lowMid: 'seco o con un punto dulce', mid: 'con un punto dulce', midHigh: 'entre algo dulce y dulce', high: 'dulce' } },
  { key: 'T', label: 'Taninos', words: { low: 'suaves', lowMid: 'suaves o medios', mid: 'medios', midHigh: 'medios o marcados', high: 'marcados' } },
  { key: 'Af', label: 'Fruta', words: { low: 'discreta', lowMid: 'discreta o media', mid: 'media', midHigh: 'media o intensa', high: 'intensa' } },
];

/** What the style's own ranges say, trait by trait. A trait the style leaves open (almost any value) is not listed. */
export const styleTraits175 = (name: string): Array<{ label: string; text: string }> => {
  const ranges = STYLE_RANGES[name as PublicWineStyle];
  if (!ranges) return [];
  return TRAITS.flatMap(({ key, label, words }) => {
    const range = ranges[key];
    if (!range) return [];
    const [lo, hi] = range;
    if (hi - lo >= 4) return [];
    const text = hi <= 1 ? words.low : hi <= 3 && lo <= 1 ? words.lowMid : lo >= 4 ? words.high : lo >= 2 && hi >= 4 ? words.midHigh : lo <= 1 ? words.lowMid : words.mid;
    return [{ label, text }];
  });
};
