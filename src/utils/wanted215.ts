import { GRAPES140 } from './listGrapes191';
import { bareName202, ownRow202 } from './ownRating184';
import { nearby202 } from './ownShow202';
import { yearOf196 } from './sameSaved196';
import { colour200 } from './teach200';

// 215 (31-dic-2026): one keeps a wine in «Por probar» to order it some day, and the day it was on the list in front nothing said so. The same wine by the rule of
// what they have rated (name and winery, any year, not of another colour). One that they have already rated says that instead, and is no longer to be tried.
export type Wanted215 = { id: string; name: string; producer?: string | null; vintage?: number | null; kind?: string | null; created_at?: string | null };
type Wine215 = { name?: string | null; producer?: string | null; type?: string | null; vintage?: string | number | null };
const fold = (value: unknown) => String(value ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
/** The harvest they wrote down, or the one after the name. */
const year = (wine: { name?: string | null; vintage?: string | number | null }) => yearOf196(wine.vintage) ?? yearOf196(/(?:19|20)\d{2}(?=[.)\]]?\s*$)/.exec(wine.name ?? '')?.[0]);
/** The harvest of a line: some lists print it after the name and nowhere else. */
export const harvest215 = (line: { nombre?: string | null; anada?: string | number | null }): number | null => year({ name: line.nombre, vintage: line.anada });
const kept = new WeakMap<object, (Wanted215 & { rating: 'ok' })[]>();
/** `rating` is only what the rule of ownRow202 asks a row to have. */
const rowsOf = (rows: readonly Wanted215[]) => { let own = kept.get(rows); if (!own) kept.set(rows, own = rows.map(row => ({ ...row, rating: 'ok' as const }))); return own; };

// «Crianza 3,00», by the glass and without a winery, is the one of the house: not the Crianza of Muga that they had kept.
const GENERIC = new Set(['crianza', 'reserva', 'gran', 'roble', 'joven', 'cosecha', 'cosechero', 'barrica', 'semicrianza', 'maceracion', 'carbonica', 'lias', 'sobre', 'fermentado', 'seleccion', 'autor', 'ecologico', 'natural', 'casa', 'copa', 'botella', 'vino', 'vinos', 'vinas', 'viejas', 'vendimia', 'seleccionada', 'especial', 'edicion', 'limitada', 'grand', 'cru', 'cuvee', 'reserve', 'riserva', 'superiore', 'classico', 'villages',
  'tinto', 'tinta', 'blanco', 'blanca', 'rosado', 'clarete', 'rose', 'blancs', 'noir', 'noirs', 'rosat', 'negre', 'white', 'red', 'dulce', 'seco', 'semi', 'semiseco', 'semidulce', 'afrutado', 'brut', 'nature', 'extra', 'espumoso', 'cava', 'champagne', 'champan', 'prosecco', 'lambrusco', 'fino', 'manzanilla', 'amontillado', 'oloroso', 'palo', 'cortado', 'cream', 'vermut', 'vermouth', 'txakoli', 'txakolina', 'chacoli', 'sidra', 'oporto', 'jerez',
  'rioja', 'alavesa', 'alta', 'ribera', 'duero', 'rueda', 'rias', 'baixas', 'bierzo', 'toro', 'navarra', 'somontano', 'priorat', 'montsant', 'penedes', 'jumilla', 'yecla', 'valdeorras', 'ribeiro', 'ribeira', 'sacra', 'monterrei', 'cigales', 'carinena', 'borja', 'campo', 'calatayud', 'mancha', 'valdepenas', 'chablis', 'borgona', 'burdeos', 'chianti', 'barolo', 'getaria', 'getariako', 'bizkaiko', 'arabako', 'priorato', 'emporda', 'terra', 'bourgogne', 'bordeaux', 'sancerre', 'pouilly', 'fume', 'fuisse', 'brunello', 'montalcino', 'valpolicella', 'amarone', 'gavi', 'soave', 'asti', 'vinho', 'verde', 'porto', 'tokaji', 'tokaj', 'aszu', 'puttonyos',
  'y', 'e', 'de', 'del', 'la', 'las', 'el', 'los', 'en', 'con', 'por', 'd', 'o', 'do', 'ca', 'doc', 'doca', 'ano', 'meses', ...GRAPES140.flat().flatMap(grape => fold(grape).split(' '))]);
/** Whether a name says which wine it is without its winery beside it («Gran Reserva 904» does). */
export const namesOne215 = (name: string | null | undefined): boolean => fold(bareName202(name)).split(' ').some(word => word.length > 1 && !/^(?:\d{1,2}|(?:19|20)\d{2})$/.test(word) && !GENERIC.has(word));

/** The saved one that is this wine and, of several harvests, the one in hand; if not, one without a year. */
export const wantedRow215 = (rows: readonly Wanted215[], wine: Wine215): Wanted215 | null => { if (!rows.length || !bareName202(wine.name)) return null;
  const colour = colour200(wine.type), sure = Boolean(fold(wine.producer)) || namesOne215(wine.name), near = nearby202(rowsOf(rows), wine) as (Wanted215 & { rating: 'ok' })[], same: Wanted215[] = [];
  let left = near.filter(row => { const its = colour200(row.kind); return (!its || !colour || its === colour) && (sure && Boolean(fold(row.producer)) || namesOne215(wine.name) || namesOne215(row.name)); }); if (!sure) return null;
  for (;;) { const row = ownRow202(left, wine); if (!row) break; same.push(row); left = left.filter(other => other !== row); }
  const here = year(wine); return (here ? same.find(row => year(row) === here) ?? same.find(row => !year(row)) : null) ?? same[0] ?? null; };
/** A list that only prints «Muga» for a wine that is known to be Torre Muga says no more than the winery: it is not the Muga they had kept. «Mar de Frades Albariño» does say which one, whatever else Winerim calls it. */
export const saysMore215 = (known: string, listed: string, winery: string | null | undefined): boolean => { const words = (value: unknown) => fold(value).split(' ').filter(Boolean), house = new Set(words(winery)), said = words(bareName202(listed));
  return said.every(word => house.has(word)) && words(bareName202(known)).some(word => !house.has(word)); };

/** «En tu lista Por probar», and the harvest they wrote down when the one on the list is another. */
const other = (row: Wanted215, vintage?: string | number | null): number | null => { const own = year(row), here = yearOf196(vintage); return own && here && own !== here ? own : null; };
export const wantedText215 = (row: Wanted215, vintage?: string | number | null): string => `En tu lista Por probar${other(row, vintage) ? `, del ${other(row, vintage)}` : ''}`;
/** The same, under the answer. */
export const wantedBest215 = (row: Wanted215, vintage?: string | number | null): string => other(row, vintage) ? `Y querías probarlo: tienes el del ${other(row, vintage)} en tu lista Por probar.` : 'Y querías probarlo: está en tu lista Por probar.';
/** Whether what is saved is this very bottle, as sameSaved196 takes it: another harvest can still be saved apart. */
export const sameHarvest215 = (row: Wanted215, vintage?: string | number | null): boolean => other(row, vintage) === null;

/** The names of the ones on this list, for the line that says there are: two, and how many more. */
export const wantedNames215 = (names: readonly string[]): string => { const all = [...new Set(names.map(name => name.trim()).filter(Boolean))]; if (all.length <= 1) return all[0] ?? '';
  const first = all.length > 3 ? all.slice(0, 2) : all.slice(0, -1), last = all.length > 3 ? `${all.length - 2} más` : all[all.length - 1];
  return `${first.join(', ')} ${/^(?:h?i(?![aeou])|y(?![aeiou]))/i.test(last.normalize('NFD').replace(/[̀-ͯ]/g, '')) ? 'e' : 'y'} ${last}`; };
