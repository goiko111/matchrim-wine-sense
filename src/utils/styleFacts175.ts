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
