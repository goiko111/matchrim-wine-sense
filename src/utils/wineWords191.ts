import type { WineLevel188 } from './wineLevel188';

// 191 (goal of 22-dec-2026): a sheet uses words that somebody who is starting does not know («lías», «maloláctica»,
// «retrogusto»). The words of this sheet are listed with their meaning one touch away, in plain Spanish. The text of
// Winerim is not changed. «Sé bastante» does not see the list.
/** 194: `grape` is the text to search wines of that grape with. */
export type WineWord191 = { word: string; meaning: string; grape?: string };
const WORDS: ReadonlyArray<[string, RegExp, string]> = [
  ['Tanino', /\btanin(?:o|os|ico|ica|icos|icas)\b/, 'Lo que deja la boca seca, como un té muy cargado. Viene de la piel de la uva y de la madera. Se nota sobre todo en los tintos.'],
  ['Acidez', /\bacidez\b/, 'Lo que hace salivar, como al morder una manzana verde. Es lo que da frescura a un vino.'],
  ['Cuerpo', /\bcuerpo\b/, 'Lo que llena la boca. Piensa en la diferencia entre el agua y la leche: un vino con cuerpo se parece más a la leche.'],
  ['Crianza', /\b(?:crianza|envejec\w+|cria(?:do|da|n)?)\b/, 'El tiempo que el vino pasa en barrica y en botella antes de venderse. Lo hace más suave y le da aromas de madera, vainilla o tostado.'],
  ['Reserva', /\breserva\b/, 'En España, un vino que se guarda más tiempo que un crianza antes de venderse: en los tintos, al menos tres años en total.'],
  ['Barrica', /\b(?:barricas?|roble|bocoy(?:es)?|tonel(?:es)?)\b/, 'El tonel de roble donde se guarda el vino. Cuanto más nuevo y pequeño es, más sabor a madera deja.'],
  ['Lías', /\blias\b/, 'Los restos de levadura que quedan al terminar de fermentar. Dejar el vino con ellas lo vuelve más cremoso.'],
  ['Maceración', /\bmacer\w+\b/, 'Dejar el zumo en contacto con la piel de la uva. De ahí salen el color y parte del sabor.'],
  ['Fermentación', /\bferment\w+\b/, 'Cuando las levaduras convierten el azúcar de la uva en alcohol. Es el momento en que el zumo pasa a ser vino.'],
  ['Maloláctica', /\bmalolactica\b/, 'Un cambio natural que convierte la acidez de la manzana verde en otra más suave, como la de la leche.'],
  ['Retrogusto', /\b(?:retrogusto|posgusto|postgusto|retronasal)\b/, 'El sabor que vuelve a la nariz después de tragar.'],
  ['Final', /\bfinal (?:largo|persistente|medio|corto|elegante|fresco|limpio)\b|\bpersisten\w+\b/, 'Lo que dura el sabor después de tragar. Si sigue ahí varios segundos, se dice que el final es largo.'],
  ['Mineral', /\bmineral(?:es|idad)?\b/, 'Un recuerdo a piedra mojada, tiza o sal. No quiere decir que el vino lleve minerales.'],
  ['Balsámico', /\bbalsamic\w+\b/, 'Aromas que recuerdan a eucalipto, menta o regaliz.'],
  ['Capa', /\bcapa (?:alta|media|baja)\b/, 'Lo oscuro que es un tinto en la copa: capa alta quiere decir que casi no se ve a través.'],
  ['Lágrima', /\blagrima\b/, 'Las gotas que resbalan por la copa al moverla. Suelen indicar alcohol o azúcar, no calidad.'],
  ['Coupage', /\b(?:coupage|ensamblaj\w+|assemblage)\b/, 'La mezcla de varias uvas, o de varios vinos, para hacer uno solo.'],
  ['Brut', /\bbrut\b/, 'Dice que un espumoso es seco: lleva muy poco azúcar añadido.'],
  ['Segunda fermentación', /\bsegunda fermentacion\b|\bmetodo tradicional\b|\bchampenoise\b/, 'La que se hace dentro de la botella y crea las burbujas, como en el cava y el champán.'],
  ['Degüelle', /\bdeguelle\b|\bdegoll\w+\b/, 'Quitar de la botella de un espumoso los restos de levadura, antes de ponerle el corcho definitivo.'],
  ['Trasiego', /\btrasieg\w+\b/, 'Pasar el vino de una barrica a otra para dejar atrás los posos.'],
  ['Hollejo', /\bhollejos?\b/, 'La piel de la uva.'], ['Mosto', /\bmosto\b/, 'El zumo de la uva antes de fermentar.'],
  ['Viñas viejas', /\b(?:vinas|cepas|vinedos) (?:viejas|viejos|centenari\w+)\b/, 'Dan menos uva, pero suele tener más sabor.'],
  ['Terroir', /\bterroir\b/, 'El sitio donde crece la viña: su suelo, su clima y su altura, y cómo se nota en el vino.'],
  ['Guarda', /\b(?:potencial|capacidad|vino) de guarda\b/, 'Que puede mejorar si se deja unos años en la bodega.'],
];
const fold = (value: string) => value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
/** The words of these texts that have a meaning to show, at most eight, in the order above (the most useful first). */
export const wineWords191 = (texts: ReadonlyArray<string | null | undefined>, level: WineLevel188 | null): WineWord191[] => {
  if (level === 'expert') return [];
  const all = fold(texts.filter(Boolean).join(' \n '));
  return WORDS.filter(([, pattern]) => pattern.test(all)).slice(0, 8).map(([word, , meaning]) => ({ word, meaning }));
};
export const wineWordCount191 = WORDS.length;
