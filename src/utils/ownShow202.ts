import { cleanScore202, joined202, opinion202, STATES202, type Opinion202, type Said202, type State202 } from './ownScore202';
import { ownRatingText184, ownRow202 } from './ownRating184';
import { colour200 } from './teach200';

// 202: how the person's opinion of a wine is found, told and ordered wherever that wine turns up. The number itself lives in ownScore202.
type Row202 = { rating?: string | null; name?: string | null; producer?: string | null; place_details?: unknown };
type Wine202 = { name?: string | null; producer?: string | null; type?: string | null };
const detail = (row: Row202, key: string): unknown => row.place_details && typeof row.place_details === 'object' && !Array.isArray(row.place_details) ? (row.place_details as Record<string, unknown>)[key] : undefined;
const day = (row: Row202) => { const at = detail(row, 'matchrim_rating_at'); return typeof at === 'string' ? at : ''; };
const found = new WeakMap<object, Map<string, Opinion202 | null>>();

/** The opinion of one wine that is kept in these rows: the last thing said, with the number of another that says the same. */
export const oneOpinion202 = (rows: readonly Row202[]): Opinion202 | null => {
  const last = rows.reduce<Row202 | null>((held, row) => !held ? row : (day(held) || opinion202(row).score) && day(row) > day(held) ? row : held, null);
  return last && rows.reduce<Opinion202>((held, row) => joined202(held, opinion202(row)), opinion202(last)); };

/** What the person said of a wine that turns up anywhere, by the rule of ownRating184: same name and winery, any year. If it is kept twice, the
 *  last thing said holds; and if both say the same and only one has a number, that number. Null if they have not rated it.
 *  `type` is its colour, when known: a house may call its red and its white the same. Each list is looked through once for every wine. */
export const ownOpinion202 = (rows: readonly Row202[], wine: Wine202): Opinion202 | null => {
  let known = found.get(rows); if (!known) found.set(rows, known = new Map());
  const key = JSON.stringify([wine.name ?? '', wine.producer ?? '', wine.type ?? '']), before = known.get(key); if (before !== undefined) return before;
  const colour = colour200(wine.type), same: Row202[] = [];
  let left = colour ? rows.filter(row => { const its = colour200(detail(row, 'wine_type')); return !its || its === colour; }) : rows;
  for (;;) { const row = ownRow202(left, wine); if (!row) break; same.push(row); left = left.filter(other => other !== row); }
  const own = oneOpinion202(same); known.set(key, own); return own; };

/** «Te gustó», on its own. */
export const WORDS202: Record<State202, string> = { love: 'Te encantó', liked: 'Te gustó', ok: 'Te pareció correcto', not_for_me: 'No te gustó' };
const stateText = (state: State202) => state === 'liked' ? 'ya lo probaste y te gustó' : ownRatingText184(state);
/** What Matchrim says beside their number: what it calculated when they gave it, or what it calculates today if that was not noted. */
export const matchrimLine202 = (own: Opinion202 | null, calculated: number | null): string | null => !own?.score ? null
  : own.score.estimate !== null ? `Matchrim calculaba ${own.score.estimate}` : calculated !== null ? `Matchrim calcula ${Math.round(calculated)}` : null;
/** In the middle of a sentence: «tu nota es 95 (Matchrim calculaba 61)», «ya lo probaste y te gustó». */
export const ownText202 = (own: Opinion202, calculated: number | null = null): string => { if (!own.score) return own.state ? stateText(own.state) : '';
  const beside = matchrimLine202(own, calculated); return `tu nota es ${own.score.value}${beside ? ` (${beside})` : ''}`; };
/** The title of what they said, where the affinity would go. */
export const ownTitle202 = (own: Opinion202 | null): string | null => !own?.state ? null : own.score ? `Tu nota: ${own.score.value} de 100` : own.state === 'love' ? 'Tu valoración: te encanta'
  : own.state === 'liked' ? 'Tu valoración: te gusta' : own.state === 'ok' ? 'Tu valoración: correcto' : 'Tu valoración: no es para ti';
export const ownTone202 = (state: State202 | null): string => state === 'love' || state === 'liked' ? 'bg-emerald-50 text-emerald-900' : state === 'not_for_me' ? 'bg-amber-50 text-amber-900' : 'bg-stone-100 text-stone-800';

/** Where a wine goes in a list ordered by how much it fits: what they loved first and what they did not like last, whatever is calculated; in
 *  between their number counts as it is, «Me gustó» is never under 70 nor over 84, and «Correcto» stays where its style puts it. */
export const order202 = (own: Opinion202 | null, calculated: number | null): number => { const value = own?.score?.value ?? null;
  if (own?.state === 'love') return 101 + (value === null ? 0 : (value - 95) / 100);
  if (own?.state === 'not_for_me') return -2 + (value ?? 0) / 100;
  return value ?? (own?.state === 'liked' ? Math.min(84, Math.max(70, calculated ?? 77)) : calculated ?? -1); };

// «Tu perfil se ha movido hacia…»: only what has really moved, in the words of the profile.
const TRAITS: ReadonlyArray<[key: string, more: string, less: string]> = [['potente', 'con más cuerpo', 'más ligeros'], ['acidez', 'más frescos', 'menos ácidos'],
  ['dulce', 'más dulces', 'más secos'], ['tanico', 'con más tanino', 'con menos tanino'], ['afrutado', 'más afrutados', 'menos afrutados']];
/** The least that a taste, from 0 to 5, has to move for it to be told: what its bar shows. */
export const MOVED202 = 0.1;
export const moved202 = (before: object | null | undefined, after: object | null | undefined): string | null => { if (!before || !after) return null;
  const read = (profile: object, key: string) => { const value = (profile as Record<string, unknown>)[key]; return typeof value === 'number' && Number.isFinite(value) ? value : null; };
  const steps = TRAITS.flatMap(([key, more, less]) => { const one = read(before, key), two = read(after, key), by = one === null || two === null ? 0 : two - one;
    return Math.abs(by) >= MOVED202 - 1e-9 ? [{ by: Math.abs(by), text: by > 0 ? more : less }] : []; }).sort((one, two) => two.by - one.by);
  const told = steps.filter((step, index) => index === 0 || index === 1 && step.by >= steps[0].by / 2);
  return told.length ? `Tu perfil se ha movido hacia vinos ${told.map(step => step.text).join(' y ')}.` : null; };

/** What is said on saving: what was understood, what was lost with it («Hemos quitado tu 95») and where the wine has gone. */
export const savedLine202 = (said: Said202, state: State202 | null, lost: number | null, where: string | null = null): string => { const label = STATES202.find(item => item.state === state)?.label ?? '', score = said && typeof said === 'object' ? cleanScore202(said.score) : null;
  return [score !== null ? `Guardado: tu nota es ${score}.` : said && typeof said === 'object' ? `Hemos quitado tu número. Se queda en «${label}».` : said === null ? 'Valoración quitada.' : `Guardado: «${label}».${lost === null ? '' : ` Hemos quitado tu ${lost}.`}`, where].filter(Boolean).join(' '); };
