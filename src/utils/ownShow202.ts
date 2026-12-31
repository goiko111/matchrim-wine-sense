import { cleanScore202, joined202, opinion202, STATES202, type Opinion202, type Said202, type State202 } from './ownScore202';
import { bareName202, ownRatingText184, ownRow202 } from './ownRating184';
import { nameKeys202 } from './evolution164';
import { yearOf196 } from './sameSaved196';
import { colour200 } from './teach200';

// 202: how the person's opinion of a wine is found, told and ordered wherever that wine turns up. The number itself lives in ownScore202.
type Row202 = { rating?: string | null; name?: string | null; producer?: string | null; vintage?: number | null; created_at?: string | null; consumption_date?: string | null; place_details?: unknown };
type Wine202 = { name?: string | null; producer?: string | null; vintage?: string | number | null; type?: string | null };
const detail = (row: Row202, key: string): unknown => row.place_details && typeof row.place_details === 'object' && !Array.isArray(row.place_details) ? (row.place_details as Record<string, unknown>)[key] : undefined;
/** When it was said: the day of the rating or, for the ones of the web and of a file, which do not note it, the day that the entry says. */
const day = (row: Row202): number | null => { for (const at of [detail(row, 'matchrim_rating_at'), row.consumption_date, row.created_at]) { const time = typeof at === 'string' ? Date.parse(at) : NaN; if (Number.isFinite(time)) return time; } return null; };
/** 214: for the order in which things were said. */
export { day as saidAt214 };
/** The harvest of an entry, or the one written after its name. */
const year = (wine: { name?: string | null; vintage?: string | number | null }): number | null => yearOf196(wine.vintage) ?? yearOf196(/(?:19|20)\d{2}(?=\.?\s*$)/.exec(wine.name ?? '')?.[0]);
const found = new WeakMap<object, Map<string, Opinion202 | null>>();
/** The rows whose name could be the one asked for, in their order: with a cellar of a thousand every wine on the screen read every name. Which of them are the wine is still said by ownRow202. */
const named = new WeakMap<object, Map<string, number[]>>();
export const nearby202 = (rows: readonly Row202[], wine: Wine202): readonly Row202[] => { let index = named.get(rows);
  if (!index) { named.set(rows, index = new Map()); rows.forEach((row, at) => { for (const key of nameKeys202(row).own) { const held = index!.get(key); if (held) held.push(at); else index!.set(key, [at]); } }); }
  const at = new Set([wine.name, bareName202(wine.name)].flatMap(name => nameKeys202({ name, producer: wine.producer }).asked.flatMap(key => index!.get(key) ?? [])));
  return [...at].sort((a, b) => a - b).map(place => rows[place]); };

/** The opinion of one wine that is kept in these rows, which come from the newest entry to the oldest: the last thing said, with the number of
 *  another that says the same. Where nobody noted when the first one was said, it holds: it is the newest entry, as in the 201.
 *  `asked`: the harvest in hand. What was said of that one holds over what was said of another, and what comes from another says so. */
export const oneOpinion202 = (rows: readonly Row202[], asked: number | null = null): Opinion202 | null => { const exact = asked === null ? [] : rows.filter(row => year(row) === asked);
  const last = (exact.length ? exact : rows).reduce<Row202 | null>((held, row) => { if (!held) return row; const then = day(held), now = day(row); return then !== null && now !== null && now > then ? row : held; }, null); if (!last) return null;
  let own = opinion202(last), from = last; for (const row of [...exact, ...rows]) { const next = joined202(own, opinion202(row)); if (next !== own) { own = next; from = row; } }
  const its = year(from); // Without knowing which harvest is in hand, the year is said when another one was something else.
  const apart = asked === null ? rows.some(row => year(row) !== its && ((other: Opinion202) => other.state !== own.state || (other.score !== null && other.score.value !== own.score?.value))(opinion202(row))) : its !== asked;
  return its !== null && apart ? { ...own, year: its } : own; };

/** What the person said of a wine that turns up anywhere, by the rule of ownRating184: same name and winery, any year. If it is kept twice, what
 *  they said of the harvest in hand or, if that is not known or they have not tried it, the last thing said; and if both say the same and only
 *  one has a number, that number. Null if they have not rated it.
 *  `type` is its colour, when known: a house may call its red and its white the same. Each list is looked through once for every wine. */
export const ownOpinion202 = (rows: readonly Row202[], wine: Wine202): Opinion202 | null => {
  let known = found.get(rows); if (!known) found.set(rows, known = new Map());
  const key = JSON.stringify([wine.name ?? '', wine.producer ?? '', wine.type ?? '', year(wine)]), before = known.get(key); if (before !== undefined) return before;
  const colour = colour200(wine.type), same: Row202[] = [];
  const near = nearby202(rows, wine);
  let left = colour ? near.filter(row => { const its = colour200(detail(row, 'wine_type')); return !its || its === colour; }) : near;
  for (;;) { const row = ownRow202(left, wine); if (!row) break; same.push(row); left = left.filter(other => other !== row); }
  const own = oneOpinion202(same, year(wine)); known.set(key, own); return own; };

/** The same for a saved entry: what they said of that very bottle holds; if they have not rated it, what they said of the wine elsewhere. */
export const entryOpinion202 = (rows: readonly Row202[], entry: Row202 & Wine202): Opinion202 | null => entry.rating ? opinion202(entry) : ownOpinion202(rows, entry);

/** «Te gustó», on its own. */
export const WORDS202: Record<State202, string> = { love: 'Te encantó', liked: 'Te gustó', ok: 'Te pareció correcto', not_for_me: 'No te gustó' };
const stateText = (state: State202) => state === 'liked' ? 'ya lo probaste y te gustó' : ownRatingText184(state);
/** « de la añada 2021» (204: «Tu nota del 2011» read as the year the note was given), when what they said was of another harvest than the one in hand. */
export const ofYear202 = (own: Opinion202 | null | undefined): string => own?.year ? ` de la añada ${own.year}` : '';
/** «Tu nota», «Tu nota del 2021». */
export const yours202 = (own: Opinion202 | null | undefined): string => `Tu nota${ofYear202(own)}`;
/** What Matchrim says beside their number: what it calculated when they gave it, or what it calculates today if that was not noted. */
export const matchrimLine202 = (own: Opinion202 | null, calculated: number | null): string | null => !own?.score ? null
  : own.score.estimate !== null ? `Matchrim calculaba ${own.score.estimate}` : calculated !== null ? `Matchrim calcula ${Math.round(calculated)}` : null;
/** In the middle of a sentence: «tu nota es 95 (Matchrim calculaba 61)», «ya lo probaste y te gustó». */
export const ownText202 = (own: Opinion202, calculated: number | null = null): string => { if (!own.score) return own.state ? own.year ? stateText(own.state).replace('ya lo probaste', `ya probaste la añada ${own.year}`) : stateText(own.state) : '';
  const beside = matchrimLine202(own, calculated); return `tu nota${ofYear202(own)} es ${own.score.value}${beside ? ` (${beside})` : ''}`; };
/** The title of what they said, where the affinity would go. */
export const ownTitle202 = (own: Opinion202 | null): string | null => !own?.state ? null : own.score ? `Tu nota${ofYear202(own)}: ${own.score.value} de 100` : `Tu valoración${ofYear202(own)}: ${{ love: 'te encanta', liked: 'te gusta', ok: 'correcto', not_for_me: 'no es para ti' }[own.state]}`;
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
export { TRAITS as traits214 };
/** The least that a taste, from 0 to 5, has to move for it to be told: what its bar shows. */
export const MOVED202 = 0.1;
/** `by`: the wine that did it, by the names of the profile. What moves away from one they liked, or towards one they did not, is not told. */
export const moved202 = (before: object | null | undefined, after: object | null | undefined, by: { side: 'toward' | 'away'; wine: object } | null = null): string | null => { if (!before || !after) return null;
  const read = (profile: object, key: string) => { const value = (profile as Record<string, unknown>)[key]; return typeof value === 'number' && Number.isFinite(value) ? value : null; };
  const steps = TRAITS.flatMap(([key, more, less]) => { const one = read(before, key), two = read(after, key), its = by && read(by.wine, key), step = one === null || two === null ? 0 : two - one, near = its === null || one === null ? null : step * (its - one), told = near === null || (by!.side === 'toward' ? near > 0 : near < 0) ? step : 0;
    return Math.abs(told) >= MOVED202 - 1e-9 ? [{ by: Math.abs(told), text: told > 0 ? more : less }] : []; }).sort((one, two) => two.by - one.by);
  const told = steps.filter((step, index) => index === 0 || index === 1 && step.by >= steps[0].by / 2);
  return told.length ? `Tu perfil se ha movido hacia vinos ${told.map(step => step.text).join(' y ')}.` : null; };

/** 203: for whoever is starting, the tannin of that sentence in the words of the rest of their Perfil («Áspero», «Aspereza en boca»). */
export const plainMove203 = (text: string): string => text.replace(/con (más|menos) tanino/, (_, step) => step === 'más' ? 'más ásperos en boca' : 'más suaves en boca');

/** What is said on saving: what was understood, what was lost with it («Hemos quitado tu 95») and where the wine has gone. `unsaved`: the number they had in the box when they touched a state that is not its own. */
export const savedLine202 = (said: Said202, state: State202 | null, lost: number | null, where: string | null = null, unsaved: number | null = null): string => { const label = STATES202.find(item => item.state === state)?.label ?? '', score = said && typeof said === 'object' ? cleanScore202(said.score) : null;
  return [score !== null ? `Guardado: tu nota es ${score}.` : said && typeof said === 'object' ? `Hemos quitado tu número.${label ? ` Se queda en «${label}».` : ''}` : said === null ? `Valoración quitada${lost === null ? '' : `, y con ella tu ${lost}`}.` : `Guardado: «${label}».${lost === null ? '' : ` Hemos quitado tu ${lost}${unsaved === null ? why203(state) : ''}.`}${unsavedText202(unsaved, ' ', state)}`, where].filter(Boolean).join(' '); };
export const unsavedText202 = (unsaved: number | null | undefined, before = '', state: State202 | null = null): string => unsaved === null || unsaved === undefined ? '' : `${before}Tu ${unsaved} no se ha guardado${why203(state)}.`;
/** 203: and why the number and the state do not go together. Whoever never gives more than 80 put a 78, touched «Me encantó» and was only told that their 78 was gone. */
const why203 = (state: State202 | null): string => { const its = STATES202.find(item => item.state === state); return its ? `: «${its.label}» va de ${its.from} a ${its.to}` : ''; };
