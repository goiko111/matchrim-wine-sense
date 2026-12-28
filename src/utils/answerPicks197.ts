import { grapeOrder194, groupStoreRows139 } from '@/components/NativeStoreSearch139';
import { askedColour172, firstColour179, picksFor172, pickOrder202, pickOwn202, type AiRimPick172 } from './airimPicks172';
import { grapeGroups140, rowHasGrape191 } from './listGrapes191';
import { asksToOpen203 } from './ownWines197';
import { searchWines193 } from './searchWines193';
import { usableStoreSensory138 } from './storeEstimate138';
import { storeScore139 } from './storeListing139';
import { wineTitle193 } from './storeName192';
import { formatWineType } from './wineFormatters';
import { phoneCountry193 } from './homeWines193';
import { isNonWineIdentity } from './wineCategory';
import type { MatchrimProfileLike } from './matchrimPassport';
import type { PublicGlobalRow103 } from './nativeGlobalCatalogue103';

// 197 (the 196 on the owner's iPhone): asked for «un blanco para pescado a la plancha», aiRIM recommended an albariño
// or a godello, and the three wines under it were an oaked airén, an old-vine rufete and an orange wine. When the
// answer names grapes, the wines under it are made with them, the ones that fit the person most first.
/** `near`: of the zone the answer names or of the person's country. */
export type AnswerPick197 = AiRimPick172 & { row?: PublicGlobalRow103; near?: boolean };
export type AnswerPicks197 = { picks: AnswerPick197[]; grapes: string[] };
const fold = (value: string) => value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const words = (value: string) => fold(value).replace(/[^a-z0-9]+/g, ' ').trim();
/** The grapes an answer recommends, in its order; what it advises against does not count. Two at most. */
export const recommendedGrapes197 = (answer: string): string[][] => { const out: string[][] = [];
  for (const sentence of answer.match(/[^.!?…;:\n]+/g) ?? []) {
    const text = fold(sentence); if (/\b(?:evita\w*|no (?:te )?(?:pediria|elegiria|recomiendo|recomendaria|abriria|iria)|huye|descarta\w*|menos indicad\w+|en vez de|en lugar de|demasiado)\b/.test(text)) continue;
    const plain = ` ${words(sentence)} `;
    for (const { group, name } of grapeGroups140(words(sentence)).sort((a, b) => plain.indexOf(` ${words(a.name)} `) - plain.indexOf(` ${words(b.name)} `))) if (group[0] !== 'Cabernet' && !out.some(item => item[0] === group[0])) { out.push([name, ...group.filter(item => item !== name)]); } }
  return out.slice(0, 2); };
/** Whether the question is about choosing a wine; «¿qué es un tanino?» is not. */
export const choosesWine197 = (question: string): boolean => { const text = words(question);
  return !/^(?:y )?(?:que (?:es|son|significa|quiere decir)|como se (?:hace|cata|guarda|sirve|elabora))\b/.test(text)
    // 203: «¿qué abro con cordero?», «¿qué pongo?» or «cordero esta noche» ask for a wine without saying the word.
    && (Boolean(askedColour172(question)) || asksToOpen203(question) || /\bque (?:me |nos )?(?:pongo|ponemos)\b|\b(?:esta noche|para (?:cenar|la cena)|(?:voy|vamos) a cenar)\b/.test(text) || /\b(?:vinos?|botellas?|pido|pedir|pedimos|llevo|llevar|compro|comprar|regalo|regalar|bebo|beber|tomo|tomar|recomiend\w+|marida\w*|acompan\w+|va con|empiezo|empezar)\b/.test(text)); };
// Measured on the store, 23-dec-2026: «un tempranillo de Ribera del Duero» showed first two wines of Baja California, a
// magnum and the same winery twice; «un riesling dulce», a dry one.
const BIG = /\b(?:magnum|jeroboam|1[.,]5 ?l|3 ?l)\b/, SWEET = /\b(?:dulces?|postres?)\b/, NOT_SWEET = /\b(?:sin|no|nada|poco) (?:\w+ )?dulces?\b/;
/** 2: of the zone the answer names; 1: of the person's country; 0: the rest. */
const nearness = (row: PublicGlobalRow103, answer: string, country: string | null): number => { const zone = words(row.region ?? '');
  return zone.length >= 4 && ` ${answer} `.includes(` ${zone} `) ? 2 : country && row.country === country ? 1 : 0; };
export type GrapeAsk197 = { colour: string | null; answer?: string; country?: string | null; sweet?: boolean; /** 202: the wines they have rated */ rated?: Parameters<typeof pickOwn202>[1] };
const ORANGE = /\b(?:orange|brisad[oa]s?|skin ?contact|naranja)\b/;
const pickOf = (row: PublicGlobalRow103, score: number): AnswerPick197 => ({ id: String(row.id), name: wineTitle193(row), winery: row.winery ?? '', type: row.type ? formatWineType(row.type) : '', region: row.region ?? '', vintage: row.vintage, score, row });
/** The wines for a grape: of the colour spoken of, with the taste known, best for the person first. */
export const winesOfGrape197 = (rows: readonly PublicGlobalRow103[], grape: readonly string[], ask: GrapeAsk197, profile: MatchrimProfileLike): AnswerPick197[] => { const { colour, country = null, sweet = false } = ask, answer = words(ask.answer ?? ''), houses = new Set<string>(); return (
  grapeOrder194(groupStoreRows139(rows, grape[0]), grape[0]).flatMap((row, index) => { const taste = usableStoreSensory138(row), score = taste ? storeScore139(profile, taste) : null;
    const pick = score === null ? undefined : pickOwn202([pickOf(row, Math.round(score))], ask.rated ?? [])[0];
    if (!pick || pickOrder202(pick) < 60 || isNonWineIdentity(row.name, row.type) || rowHasGrape191(row, grape) === false || (rowHasGrape191(row, grape) === null && !grape.some(name => ` ${words(row.name)} `.includes(` ${words(name)} `)))) return [];
    if (BIG.test(fold(`${row.name} ${row.subname ?? ''}`)) || (sweet && taste!.sweetness < 3)) return [];
    if (colour && row.type && !fold(formatWineType(row.type)).includes(colour)) return []; if (ORANGE.test(fold(`${row.name} ${row.subname ?? ''}`))) return [];
    return [{ pick, index, near: nearness(row, answer, country) }]; }).sort((a, b) => b.near - a.near || pickOrder202(b.pick) - pickOrder202(a.pick) || a.index - b.index).map(item => ({ ...item.pick, near: item.near > 0 }))
    // One wine of each winery.
    .filter(pick => !words(pick.winery) || (!houses.has(words(pick.winery)) && Boolean(houses.add(words(pick.winery)))))); };
export const answerPicks197 = async (ownerId: string | null, question: string, answer: string, profile: MatchrimProfileLike | null, signal?: AbortSignal, search = searchWines193, country = phoneCountry193(), rated: Parameters<typeof pickOwn202>[1] = []): Promise<AnswerPicks197> => {
  if (!choosesWine197(question)) return { picks: [], grapes: [] };
  const grapes = recommendedGrapes197(answer), colour = askedColour172(question) ?? firstColour179(answer);
  if (!grapes.length || !profile) return { picks: picksFor172(ownerId, question, answer, rated).filter(pick => ORANGE.test(fold(question)) || !ORANGE.test(fold(pick.name))), grapes: [] };
  const sweet = SWEET.test(fold(`${question} ${answer}`)) && !NOT_SWEET.test(fold(`${question} ${answer}`)), ask: GrapeAsk197 = { colour, answer, country, sweet, rated };
  // The store answers «garnacha» with reds only: a rosé or a sparkling wine is asked for by its name.
  const named = colour === 'rosado' || colour === 'espumoso' ? ` ${colour}` : '';
  // 203: «una garnacha» for the lamb brought a rosé under it: when neither the question nor the answer names a colour, a rosé or a sparkling wine only if there is nothing else.
  const still = (picks: AnswerPick197[]) => { const kept = colour ? picks : picks.filter(pick => !/rosado|espumoso/.test(fold(pick.type))); return kept.length ? kept : picks; };
  const lists = await Promise.all(grapes.map(grape => search(`${grape[0]}${named}`, signal).then(rows => still(winesOfGrape197(rows, grape, ask, profile))).catch(() => [] as AnswerPick197[])));
  if (signal?.aborted) return { picks: [], grapes: [] };
  // Next to a wine from here, one from the other side of the ocean is no help to buy it tonight.
  if (lists.some(list => list.some(pick => pick.near))) lists.forEach((list, index) => { lists[index] = list.filter(pick => pick.near); });
  // The first grape is the recommendation: two of it and one of the other; three when there is only one.
  const picks: AnswerPick197[] = [], first = lists[0] ?? [], second = lists[1] ?? [];
  picks.push(...first.slice(0, second.length ? 2 : 3)); picks.push(...second.slice(0, 3 - picks.length));
  if (!picks.length) return { picks: picksFor172(ownerId, question, answer, rated), grapes: [] };
  const shown = grapes.filter((_, index) => (lists[index] ?? []).some(pick => picks.includes(pick))).map(grape => grape[0]);
  return { picks, grapes: shown }; };
