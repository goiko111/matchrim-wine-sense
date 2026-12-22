import { grapeGroups140 } from './listGrapes191';
import { wineWords191, type WineWord191 } from './wineWords191';
import type { WineLevel188 } from './wineLevel188';

// 193: to «No sé de vino, ¿por dónde empiezo?» aiRIM answers «un godello de Valdeorras» or «un mencía joven», and
// somebody who is starting does not know those are grapes. The answer is not touched: the grapes and the words it uses
// are listed under it with their meaning one touch away, as in the wine sheet. Only well-established facts.
const GRAPES193: Readonly<Record<string, string>> = {
  Tempranillo: 'Uva tinta, la más plantada en España. Es la base de los tintos de Rioja y de Ribera del Duero. Sabe a fruta roja.',
  Garnacha: 'Uva tinta de tintos suaves y golosos, con fruta roja madura. La verás en Aragón, Navarra, Rioja o Priorat.',
  Syrah: 'Uva tinta de sabor intenso, a fruta negra con un punto de pimienta.',
  'Cabernet Sauvignon': 'Uva tinta de Burdeos, hoy en medio mundo. Da tintos firmes, que secan la boca.',
  'Cabernet Franc': 'Uva tinta francesa, más ligera que la Cabernet Sauvignon y con un punto de hierba.',
  Merlot: 'Uva tinta de Burdeos. Da tintos redondos, más suaves que los de Cabernet Sauvignon.',
  Malbec: 'Uva tinta, la más conocida de Argentina. Da tintos oscuros, con mucha fruta.',
  Graciano: 'Uva tinta de Rioja con mucha frescura. Suele ir mezclada con Tempranillo.',
  Monastrell: 'Uva tinta del sureste: Jumilla, Yecla y Alicante. Da tintos maduros y con cuerpo.',
  Mencía: 'Uva tinta del Bierzo y de Galicia. Da tintos frescos, con fruta roja y flores.',
  Bobal: 'Uva tinta de Utiel-Requena y La Manchuela. Da tintos con mucho color y también rosados.',
  'Pinot Noir': 'Uva tinta de Borgoña. Da tintos de color claro, ligeros y delicados.',
  Verdejo: 'Uva blanca de Rueda. Da blancos frescos, con recuerdo a hierba y un amargor suave al final.',
  Albariño: 'Uva blanca de Rías Baixas, en Galicia. Da blancos frescos, con sabor a cítricos y fruta blanca.',
  Godello: 'Uva blanca de Galicia y el Bierzo. Da blancos frescos y con algo más de cuerpo.',
  Viura: 'Uva blanca de Rioja, también llamada macabeo. Se usa además en el cava.',
  Chardonnay: 'Uva blanca de Borgoña, hoy en medio mundo. Con madera da blancos cremosos. También va en el champán.',
  'Sauvignon Blanc': 'Uva blanca muy aromática: recuerda a pomelo y a hierba recién cortada.',
  Riesling: 'Uva blanca de Alemania, muy fresca. Hay vinos secos y también dulces.',
  Moscatel: 'Uva blanca que huele a flores y a uva fresca. Con ella se hacen muchos vinos dulces, aunque también los hay secos.',
  'Xarel·lo': 'Uva blanca de Cataluña, una de las tres clásicas del cava.',
};
const fold = (value: string) => value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
/** The grapes and wine words of an answer, grapes first, at most six. «Sé bastante» sees none. */
export const answerWords193 = (answer: string, level: WineLevel188 | null): WineWord191[] => {
  if (level === 'expert' || !answer.trim()) return [];
  const grapes = grapeGroups140(fold(answer)).flatMap(({ group, name }) => GRAPES193[group[0]] ? [{ word: name, meaning: GRAPES193[group[0]], grape: name }] : []);
  return [...grapes.slice(0, 4), ...wineWords191([answer], level)].slice(0, 6); };
export const grapesExplained193 = Object.keys(GRAPES193);
