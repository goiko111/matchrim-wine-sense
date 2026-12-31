import { dayKey199, dayText199 } from './day199';
import type { RatedWine157 } from './history157';
import { GRAPES140 } from './listGrapes191';
import { calculateLearnedMatchrimProfile, type TrainableWine } from './matchrimLearningPlatform';
import type { MatchrimProfileLike } from './matchrimPassport';
import { opinion202, STATES202, type State202 } from './ownScore202';
import { moved202, saidAt214, traits214 } from './ownShow202';
import { savedKind195, type WineKind195 } from './typeLeaning195';
import { zoneKey214 } from './wineMap164';

// 214 (the owner, 31-dec): «desde que empiezas tu perfil, en función del paso del tiempo o del número de vinos catados y puntuados, igual sería
// interesante ver la evolución de tu perfil, tanto en atributos como en tipo de vino». Perfil only said the test and today. Nothing new is kept for
// this: the tastes of any day are the same sum as today's with the test of then and the wines said until then, so it is there from the first wine.
// What is not known: an opinion that was changed counts from its last day, as in the rest of the app.
const KEYS = ['potente', 'acidez', 'dulce', 'tanico', 'afrutado'] as const;
export type Trait214 = typeof KEYS[number];
export type Test214 = MatchrimProfileLike & { created_at?: string | null };
/** One stop of the way: how their tastes were with so many wines. `points`: what is added to the numbers of whoever scores low (lowScale205). */
export type Stop214 = { kind: 'test' | 'retest' | 'wines'; wines: number; at: number | null; label: string; taste: MatchrimProfileLike; points: number };
/** From how many wines of known taste there is a way to tell. */
export const LEAST214 = 3;
const MOST = 8, RETESTS = 3, STEPS = [1, 2, 3, 5, 10, 15, 20, 25, 50, 100, 150, 200, 250, 500, 1000];
// Wines said within a minute of each other came together, from a file or from memory: which of them was first says nothing, and the way does not stop among them.
const TOGETHER = 60_000;

type Dated214<W> = { wine: W; at: number | null };
/** From the oldest to the newest; the ones whose day is not known, first. */
export const inOrder214 = <W>(wines: readonly W[], day: (wine: W) => number | null): Dated214<W>[] => wines.map(wine => ({ wine, at: day(wine) })).sort((one, two) => (one.at ?? -Infinity) === (two.at ?? -Infinity) ? 0 : (one.at ?? -Infinity) - (two.at ?? -Infinity));
/** After how many wines the way can stop. */
const cuts = (days: readonly (number | null)[]): number[] => days.flatMap((day, index) => index > 0 && day !== null && (days[index - 1] === null || day - days[index - 1]! > TOGETHER) ? [index] : []);

const byWines = (days: readonly (number | null)[]): number[] => { const n = days.length, step = STEPS.find(size => n / size <= MOST) ?? Math.ceil(n / MOST), can = cuts(days), stops: number[] = [];
  for (let target = step; target < n; target += step) { const near = can.reduce<number | null>((held, cut) => held === null || Math.abs(cut - target) < Math.abs(held - target) ? cut : held, null);
    if (near !== null && near > (stops[stops.length - 1] ?? 0) && Math.abs(near - target) <= step / 2) stops.push(near); }
  if (stops.length && n - stops[stops.length - 1] < step / 3) stops.pop();
  return [...stops, n]; };
/** A day picked by hand is kept as midnight in Greenwich: in America it is not the day before (day199). */
const monthOf = (day: number) => { const [year, month] = dayKey199(new Date(day).toISOString())!.split('-').map(Number); return year * 12 + month - 1; }, yearOf = (day: number) => Math.floor(monthOf(day) / 12);
/** How many months go in each stop, or null when there is no more than one stretch of time to tell. */
export const span214 = (days: readonly (number | null)[]): number | null => { const known = days.filter((day): day is number => day !== null); if (known.length < 2) return null;
  const months = monthOf(known[known.length - 1]) - monthOf(known[0]) + 1, size = months <= 12 ? 1 : months <= 36 ? 3 : months <= 72 ? 6 : 12;
  return new Set(known.map(day => Math.floor(monthOf(day) / size))).size < 3 ? null : size; };
const byTime = (days: readonly (number | null)[], size: number): number[] => { const period = (day: number | null) => day === null ? null : Math.floor(monthOf(day) / size);
  const stops = [...days.flatMap((day, index) => index > 0 && period(day) !== period(days[index - 1]) ? [index] : []), days.length]; return stops.slice(-2 * MOST); };

const vinos = (count: number) => `${count} ${count === 1 ? 'vino' : 'vinos'}`;
export const monthText214 = (at: number | null, short = false): string | null => at === null ? null : dayText199(new Date(at).toISOString(), { month: short ? 'short' : 'long', year: 'numeric' });

/** The way of their tastes, from the first test to today, or null while there is not enough to tell.
 *  `tests`: every test they have done. `training`: the wines that teach, and `today` what is learnt from all of them, which is what Perfil shows.
 *  `day`: when each wine was said, for those that do not note it. `by`: a stop every so many wines, or every so many months. */
export const tasteWay214 = (tests: readonly Test214[], training: readonly TrainableWine[], today: { profile: MatchrimProfileLike; lowScale?: number }, day: (wine: TrainableWine) => number | null = saidAt214, by: 'wines' | 'time' = 'wines'): Stop214[] | null => {
  if (!tests.length || training.length < LEAST214) return null;
  const order = inOrder214(training, day), days = order.map(({ at }) => at), n = order.length, size = by === 'time' ? span214(days) : null;
  const dated = tests.map(test => ({ test, at: Number.isFinite(Date.parse(test.created_at ?? '')) ? Date.parse(test.created_at!) : null })).sort((one, two) => (one.at ?? -Infinity) - (two.at ?? -Infinity));
  // The test in force after so many wines: the first one also for the wines from before it, and of several with no wine in between, the last one.
  const placed = new Map<number, typeof dated[number]>(); dated.forEach((item, index) => placed.set(index === 0 || item.at === null ? 0 : days.filter(at => at === null || at <= item.at!).length, item));
  const again = [...placed.keys()].filter(count => count > 0).sort((one, two) => one - two), baseAt = (count: number, after: boolean) => placed.get(again.filter(at => after ? at <= count : at < count).pop() ?? 0)!;
  const learnt = (count: number, after: boolean) => calculateLearnedMatchrimProfile(baseAt(count, after).test, order.slice(0, count).map(({ wine }) => wine)), taste = (from: MatchrimProfileLike): MatchrimProfileLike => ({ potente: from.potente, acidez: from.acidez, dulce: from.dulce, tanico: from.tanico, afrutado: from.afrutado });
  // The way starts in the first test they ever did, as the entry in «Mis gustos» says; repeated before any wine, that one is a stop too.
  const first = dated[0], ruling = placed.get(0)!, early = first.at !== null && days[0] !== null && days[0] < first.at, start: Stop214 = { kind: 'test', wines: 0, at: early ? null : first.at, label: 'Tu test', taste: taste(first.test), points: 0 };
  const shown = new Set(again.slice(-RETESTS)), stops: Stop214[] = [start]; if (ruling !== first) stops.push({ kind: 'retest', wines: 0, at: ruling.at, label: 'Repetiste el test', taste: taste(ruling.test), points: 0 });
  for (const count of [...new Set([...(size ? byTime(days, size) : byWines(days)), ...shown])].sort((one, two) => one - two)) { const stop = size ? byTime(days, size).includes(count) : byWines(days).includes(count);
    if (stop) { const { profile, lowScale } = learnt(count, false); stops.push({ kind: 'wines', wines: count, at: days[count - 1], label: size && days[count - 1] !== null ? monthText214(days[count - 1])! : vinos(count), taste: taste(profile), points: lowScale ?? 0 }); }
    if (shown.has(count)) { const { profile, lowScale } = learnt(count, true); stops.push({ kind: 'retest', wines: count, at: placed.get(count)!.at, label: 'Repetiste el test', taste: taste(profile), points: lowScale ?? 0 }); } }
  const last = stops[stops.length - 1]; stops[stops.length - 1] = { ...last, taste: taste(today.profile), points: today.lowScale ?? 0 }; // what Perfil shows, to the tenth
  return stops; };

/** How much a taste has changed, in words. Under three tenths of a point nobody would notice it in the glass. */
export const CHANGED214 = 0.3;
export type Change214 = { key: Trait214; from: number; to: number; step: -2 | -1 | 0 | 1 | 2 };
export const changes214 = (from: MatchrimProfileLike, to: MatchrimProfileLike): Change214[] => KEYS.map(key => { const by = Math.round((to[key] - from[key]) * 10) / 10, size = Math.abs(by) >= 1 ? 2 : Math.abs(by) >= CHANGED214 ? 1 : 0;
  return { key, from: from[key], to: to[key], step: (by < 0 ? -size : size) as Change214['step'] }; });
const joined = (parts: readonly string[]) => parts.length > 1 ? `${parts.slice(0, -1).join(', ')} y ${parts[parts.length - 1]}` : parts[0] ?? '';
/** «hacia vinos con menos tanino, más ligeros y más frescos»: what has changed the most, three at most and none that is small beside the first. Null if nothing has changed enough. */
export const towards214 = (from: MatchrimProfileLike, to: MatchrimProfileLike): string | null => { const told = changes214(from, to).filter(({ step }) => step !== 0).map(change => ({ ...change, by: Math.abs(change.to - change.from) })).sort((one, two) => two.by - one.by);
  return told.length ? `hacia vinos ${joined(told.filter(({ by }, index) => index < 3 && by >= told[0].by / 4).map(({ key, step }) => { const [, more, less] = traits214.find(([name]) => name === key)!; return step > 0 ? more : less; }))}` : null; };

/** The wines that weigh the most in today's tastes: how they would be without each one. Beyond sixty no single wine moves them, and it is not looked for. */
export type Pull214 = { id: string; name: string; said: string; towards: string; size: number };
const PULLED = 60, PULLS = 3, HEAVY = 0.15;
export const pullOf214 = (base: MatchrimProfileLike, training: readonly TrainableWine[], today: MatchrimProfileLike, wine: TrainableWine): Pull214 | null => { const name = (wine as { name?: string | null }).name?.trim(), taste = wine.sensory_attributes, { state, score } = opinion202(wine); if (!wine.id || !name || !taste || !state) return null;
  const days = training.flatMap(row => { const at = Date.parse(row.updated_at || row.created_at || ''); return Number.isFinite(at) ? [at] : []; });
  const without = calculateLearnedMatchrimProfile(base, training.filter(row => row !== wine), days.length ? { reference: Math.max(...days) } : {}).profile, side = state === 'not_for_me' ? 'away' as const : state === 'ok' ? null : 'toward' as const;
  const line = moved202(without, today, side && { side, wine: { potente: taste.potencia, acidez: taste.acidez, dulce: taste.dulzura, tanico: taste.taninos, afrutado: taste.afrutado } }), size = Math.sqrt(KEYS.reduce((sum, key) => sum + (today[key] - without[key]) ** 2, 0));
  return line && size >= HEAVY ? { id: wine.id, name, said: score ? `tu nota: ${score.value}` : `«${STATES202.find(item => item.state === state)!.label}»`, towards: line.slice(line.indexOf('hacia'), -1), size } : null; };
export const canPull214 = (training: readonly TrainableWine[]): boolean => training.length >= LEAST214 && training.length <= PULLED;
export const heaviest214 = (pulls: readonly (Pull214 | null)[]): Pull214[] => pulls.filter((pull): pull is Pull214 => pull !== null).sort((one, two) => two.size - one.size).slice(0, PULLS);

// ---- What kinds of wine they try, and how many of them they like. ----
const KINDS: readonly WineKind195[] = ['tinto', 'blanco', 'rosado', 'espumoso', 'dulce', 'generoso'];
const MANY: Record<WineKind195, [one: string, many: string]> = { tinto: ['tinto', 'tintos'], blanco: ['blanco', 'blancos'], rosado: ['rosado', 'rosados'], espumoso: ['espumoso', 'espumosos'], dulce: ['dulce', 'dulces'], generoso: ['generoso', 'generosos'] };
/** `made`: since when the entry exists. A wine of which something was said again counts from that day, so it may have been before the others; and one from a file without dates, at any time before. */
export type Tried214 = { id: string; name: string; at: number | null; made: number | null; kind: WineKind195 | null; state: State202; liked: boolean };
/** When a wine was said. One from a file that brought no date (199) was not rated the day the file was read: that day is not known, also when «Que cuenten» (200) has noted it. */
const noted = (wine: RatedWine157) => (wine.place_details && typeof wine.place_details === 'object' ? wine.place_details : {}) as Record<string, unknown>;
const undated = (wine: RatedWine157) => Boolean(noted(wine).import199 || noted(wine).source === 'file_import199') && !wine.consumption_date;
export const ratedAt214 = (wine: RatedWine157): number | null => { const from = noted(wine);
  return undated(wine) && (!from.matchrim_rating_at || Math.abs(Date.parse(String(from.matchrim_rating_at)) - Date.parse(wine.created_at ?? '')) < 1000) ? null : saidAt214(wine); };
/** The rated wines, from the oldest to the newest. What they said, as they said it: a 62 of somebody who scores low is still «Correcto» wherever it is told. */
export const tried214 = (rated: readonly RatedWine157[]): Tried214[] => inOrder214<RatedWine157>(rated.filter(wine => wine.rating), ratedAt214).flatMap(({ wine, at }) => { const { state } = opinion202(wine), made = Date.parse(wine.created_at ?? ''); if (!state) return [];
  return [{ id: wine.id ?? '', name: wine.name?.trim() ?? '', at, made: at !== null && undated(wine) ? -Infinity : Number.isFinite(made) ? made : null, kind: savedKind195(wine), state, liked: state === 'love' || state === 'liked' }]; });
/** The one without a day is somewhere before its file was read: only from then on is it known that it goes first. */
const splits = (wines: readonly Tried214[]): number[] => cuts(wines.map(({ at }) => at)).filter(cut => wines.slice(0, cut).every(({ at, made }) => at !== null || (made !== null && made <= wines[cut].at!)));
/** The list of rated wines brings the latest thousand (199). From there on nothing is said of the first ones, nor of how many there are. */
export const MOST214 = 1000;
/** «8 tintos y 2 blancos»; the ones whose kind is not known are said too, so that the count adds up. */
export const kindsText214 = (wines: readonly Tried214[]): string => { const parts = KINDS.map(kind => ({ kind, count: wines.filter(wine => wine.kind === kind).length })).filter(({ count }) => count > 0).sort((one, two) => two.count - one.count).map(({ kind, count }) => `${count} ${MANY[kind][count === 1 ? 0 : 1]}`), rest = wines.filter(wine => !wine.kind).length;
  if (rest) parts.push(`${rest} sin tipo`); return joined(parts); };
export const byKind214 = (wines: readonly Tried214[]): Tried214[] => [...wines].sort((one, two) => (one.kind ? KINDS.indexOf(one.kind) : 9) - (two.kind ? KINDS.indexOf(two.kind) : 9) || Number(two.liked) - Number(one.liked));
export type Ends214 = { size: number; first: Tried214[]; last: Tried214[]; kinds: string | null; liked: string };
/** «vinos dulces», and not «más dulces», which is what is said of a taste. */
const SAID: Record<WineKind195, string> = { tinto: 'tintos', blanco: 'blancos', rosado: 'rosados', espumoso: 'espumosos', dulce: 'vinos dulces', generoso: 'vinos generosos' };
const some = (count: number, size: number) => count === 0 ? 'ninguno' : count === size ? 'todos' : count === 1 ? 'uno' : String(count);
/** Their first wines beside their last ones: ten and ten, or as many as there are to compare without counting any twice. Null with fewer than three on each side. */
export const ends214 = (wines: readonly Tried214[]): Ends214 | null => { const n = wines.length, can = new Set(splits(wines)); let size = Math.min(10, Math.floor(n / 2)); while (size >= 3 && !(can.has(size) && can.has(n - size))) size -= 1; if (size < 3) return null;
  const first = wines.slice(0, size), last = wines.slice(n - size), count = (of: readonly Tried214[], kind: WineKind195) => of.filter(wine => wine.kind === kind).length;
  const steps = KINDS.map(kind => ({ kind, before: count(first, kind), now: count(last, kind) })), up = [...steps].sort((one, two) => two.now - two.before - (one.now - one.before))[0], top = [...steps].sort((one, two) => two.now - one.now)[0];
  // One wine more or less is chance. What is said is the count, not that it will go on. The wines whose kind is not known could be of any: with them the figures are left out, and what they could change is not said.
  const lost = [first, last].map(side => side.filter(({ kind }) => !kind).length), sure = lost[0] + lost[1] === 0, down = [...steps].sort((one, two) => one.now - one.before - (two.now - two.before))[0], apart = steps.reduce((sum, { before, now }) => sum + Math.abs(now - before), 0);
  const [had, has] = [steps.filter(({ before }) => before > 0).length, steps.filter(({ now }) => now > 0).length], told = (text: string, before: number, now: number, of = 'en') => `${text}${sure ? `: ${before || 'ninguno'} ${of} tus ${size} primeros vinos y ${now || 'ninguno'} ${of} los ${size} últimos` : ''}.`;
  const kinds = up.now - up.before - lost[0] >= 2 ? told(`Más ${SAID[up.kind]} que al principio`, up.before, up.now) : has - had - lost[0] >= 1 && apart > 2 ? told('Pruebas más tipos que al principio', had, has)
    : top.now > size / 2 && count(first, top.kind) > size / 2 ? told(`Sigues con los ${SAID[top.kind]}`, count(first, top.kind), top.now, 'de') : down.before - down.now - lost[1] >= 2 ? told(`Menos ${SAID[down.kind]} que al principio`, down.before, down.now) : sure && apart <= 2 ? 'Pruebas tipos parecidos a los del principio.' : null;
  const was = first.filter(({ liked }) => liked).length, now = last.filter(({ liked }) => liked).length, sides = `de los ${size} primeros ${was ? '' : 'no '}te ${was > 1 ? 'gustaron' : 'gustó'} ${some(was, size)}; de los ${size} últimos, ${now === was ? 'también ' : ''}${some(now, size)}.`;
  const liked = was + now === 0 ? 'Todavía no te ha gustado ninguno de estos.' : was + now === 2 * size ? `Te gustaron todos: los ${size} primeros y los ${size} últimos.` : now - was >= 2 ? `Aciertas más que al principio: ${sides}` : `D${sides.slice(1)}`;
  return { size, first, last, kinds, liked }; };

/** What they have been finding out: the first wine, the first of each kind, the first they loved, how many they have, and their best score. */
export type First214 = { id: string; at: number | null; name: string; titles: string[] };
const FIRST: Record<WineKind195, string> = { tinto: 'Tu primer tinto', blanco: 'Tu primer blanco', rosado: 'Tu primer rosado', espumoso: 'Tu primer espumoso', dulce: 'Tu primer vino dulce', generoso: 'Tu primer generoso' };
export const firsts214 = (wines: readonly Tried214[], rated: readonly RatedWine157[]): First214[] => { const found = new Map<number, string[]>(), add = (index: number, title: string) => { if (index >= 0 && wines[index].name) found.set(index, [...(found.get(index) ?? []), title]); };
  const sure = new Set([...splits(wines), wines.length]), can = new Set([0, ...cuts(wines.map(({ at }) => at)), wines.length]), group = (index: number): [number, number] => { let from = index, to = index + 1; while (!can.has(from)) from -= 1; while (!can.has(to)) to += 1; return [from, to]; };
  // A later one that was already here before this day may have been rated first, and said again after. Then nobody knows which was the first.
  const doubt = (index: number, test: (wine: Tried214) => boolean) => { const { at, made } = wines[index], day = at ?? made ?? Infinity; return wines.slice(index + 1).some(wine => test(wine) && Math.min(wine.at ?? -Infinity, wine.made ?? Infinity) < day); };
  // Of several that came together, only the one there is no doubt about.
  const only = (test: (wine: Tried214) => boolean): number => { const index = wines.findIndex(test); if (index < 0) return -1; const [from, to] = group(index); return wines.slice(from, to).filter(test).length === 1 && !doubt(index, test) ? index : -1; };
  // Nor which was the first white, if of one from before it the kind is not known.
  add(only(() => true), 'El primero que valoraste'); for (const kind of KINDS) { const index = only(wine => wine.kind === kind); if ((index > 0 || (index === 0 && !found.has(0))) && wines.slice(0, group(index)[1]).every(wine => wine.kind) && !doubt(index, wine => !wine.kind)) add(index, FIRST[kind]); }
  const loved = only(({ state }) => state === 'love'); if (loved > 0) add(loved, 'El primero que te encantó');
  // The tenth, if it was not here before the ninth was rated: it may have been said again, and be the second.
  const after = (index: number) => { const { at, made } = wines[index], day = wines[index - 1].at ?? wines[index - 1].made; return at !== null && day !== null && Math.min(at, made ?? at) >= day; };
  for (const count of [10, 25, 50, 100, 250, 500]) if (sure.has(count) && sure.has(count - 1) && after(count - 1) && !doubt(count - 1, () => true)) add(count - 1, `Tu vino número ${count}`);
  const scores = new Map(rated.flatMap(wine => { const score = opinion202(wine).score; return wine.id && score ? [[wine.id, score.value] as const] : []; })), best = Math.max(0, ...scores.values()), tops = [...scores].filter(([, value]) => value === best);
  if (scores.size >= 3 && tops.length === 1 && best >= 70) add(wines.findIndex(({ id }) => id === tops[0][0]), `Tu nota más alta: ${best}`);
  return [...found].sort(([one], [two]) => one - two).map(([index, titles]) => ({ id: wines[index].id, at: wines[index].at, name: wines[index].name, titles })); };
const fold = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
/** «Tinto Fino» and «Tempranillo» are one grape, and so are «Garnacha» and «Garnacha Tinta». */
const GRAPE = new Map(GRAPES140.flatMap(group => group.map(name => [fold(name), fold(group[0])] as const))), grapeKey = (name: string) => { const text = fold(name); return GRAPE.get(text) ?? GRAPE.get(text.replace(/ tint[ao]$/, '')) ?? text; };
/** «23 vinos, de 7 zonas y 9 uvas». */
export const tally214 = (rated: readonly RatedWine157[]): string => { const zones = new Set(rated.map(({ region }) => zoneKey214(region)).filter(Boolean)).size, grapes = new Set(rated.flatMap(({ grape_varieties: all }) => (all ?? []).map(grapeKey).filter(Boolean))).size;
  const from = [zones > 1 && `${zones} zonas`, grapes > 1 && `${grapes} uvas`].filter(Boolean).join(' y '); return `${rated.length >= MOST214 ? 'Tus últimos 1.000 vinos' : vinos(rated.length)}${from ? `, de ${from}` : ''}`; };

// 214: in December and January, the year in a few figures, to look at and to send. What counts is the day each one was rated.
export type Year214 = { year: number; wines: number; loved: number; top: { name: string; score: number | null } | null; kind: string | null; zones: number };
export const YEAR_LEAST214 = 5;
export const year214 = (rated: readonly RatedWine157[], now = new Date()): Year214 | null => { const month = now.getMonth(), year = month === 11 ? now.getFullYear() : month === 0 ? now.getFullYear() - 1 : null; if (year === null || rated.length >= MOST214) return null;
  const wines = tried214(rated).filter(({ at }) => at !== null && yearOf(at) === year); if (wines.length < YEAR_LEAST214) return null;
  const byId = new Map(rated.map(wine => [wine.id ?? '', wine])), loved = wines.filter(({ state }) => state === 'love'), scores = wines.map(wine => ({ name: wine.name, love: wine.state === 'love', score: opinion202(byId.get(wine.id) ?? {}).score?.value ?? null }));
  // A favourite, only if they have said which one: the highest number, if it is alone and no wine they loved is without one; or the only one they loved.
  const best = Math.max(0, ...scores.map(({ score }) => score ?? 0)), tops = scores.filter(({ score }) => score === best), open = scores.some(({ love, score }) => love && score === null);
  const top = tops.length === 1 && best >= (open ? 85 : 70) ? tops[0] : loved.length === 1 ? { name: loved[0].name, score: null } : null, kinds = KINDS.map(kind => ({ kind, count: wines.filter(wine => wine.kind === kind).length })).sort((one, two) => two.count - one.count), unknown = wines.filter(({ kind }) => !kind).length;
  // The zones that are new this year, only if there is an earlier year to compare with. A bottle of one of them that was already here before, or that a file brought without its day, may have been rated then: no figure.
  const zone = (wine: RatedWine157) => zoneKey214(wine.region), since = (wine: RatedWine157) => yearOf(Date.parse(wine.created_at ?? '')), earlier = (wine: RatedWine157) => { const at = ratedAt214(wine); return (at !== null && yearOf(at) < year) || (undated(wine) && since(wine) < year); };
  const past = rated.filter(earlier), known = new Set(past.map(zone)), fresh = new Set(wines.map(({ id }) => zone(byId.get(id) ?? {})).filter(name => name && !known.has(name))), unsure = rated.some(wine => fresh.has(zone(wine)) && !earlier(wine) && (undated(wine) || since(wine) < year));
  return { year, wines: wines.length, loved: loved.length, top: top?.name ? { name: top.name, score: top.score } : null, kind: kinds[0].count > kinds[1].count + unknown ? SAID[kinds[0].kind] : null, zones: past.length && !unsure ? fresh.size : 0 }; };
/** What is sent: only what they see, without their name nor where they were. */
export const yearText214 = ({ year, wines, loved, top, kind, zones }: Year214): string => [`Mi ${year} en vinos: ${wines} valorados${!loved ? '' : loved === wines ? ', y me encantaron todos' : loved === 1 ? ', y uno me encantó' : `, y ${loved} de ellos me encantaron`}.`, top && `Mi favorito: ${top.name}${top.score === null ? '' : ` (${top.score})`}.`, kind && `Lo que más he probado: ${kind}.`, zones > 0 && `Zonas nuevas: ${zones}.`].filter(Boolean).join(' ');
