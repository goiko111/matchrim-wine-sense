// 172 (walk of the 171 on the owner's iPhone): asked for «un blanco fresco por menos de 25 €», aiRIM answered with a
// style and three grapes but no wine, while Home already knew twenty catalogue wines scored for this person. Home
// leaves those wines here (in memory, this session, this account) and aiRIM shows the ones of the colour asked for
// under its answer. Nothing is sent anywhere and nothing is stored.
import type { Opinion202 } from './ownScore202';
import { order202, ownOpinion202 } from './ownShow202';
export interface AiRimPick172 { id: string; name: string; winery: string; type: string; region: string; score: number; vintage?: string | number | null;
  /** 202: what the person has said of it. `score` is still what is calculated. */ own?: Opinion202 | null }
/** 202: these wines with what the person has said of them. What they did not like is never proposed. */
export const pickOwn202 = <T extends AiRimPick172>(picks: readonly T[], rated: Parameters<typeof ownOpinion202>[0]): T[] => picks.flatMap(pick => { const own = ownOpinion202(rated, { name: pick.name, producer: pick.winery, vintage: pick.vintage, type: pick.type }); return own?.state === 'not_for_me' ? [] : [own?.state ? { ...pick, own } : pick]; });
export const pickOrder202 = (pick: AiRimPick172): number => order202(pick.own ?? null, pick.score);
let kept: { ownerId: string | null; picks: AiRimPick172[] } | null = null;
export const rememberPicks172 = (ownerId: string | null, picks: AiRimPick172[]) => { kept = { ownerId, picks }; };
const plain = (text: string) => text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
/** The colour a question asks for, or null when it names none. */
export const askedColour172 = (question: string): 'espumoso' | 'rosado' | 'blanco' | 'tinto' | null => { const text = plain(question);
  return /\b(espumoso|cava|champan|champagne|burbujas?)\b/.test(text) ? 'espumoso' : /\brosados?\b/.test(text) ? 'rosado'
    : /\bblancos?\b/.test(text) ? 'blanco' : /\btintos?\b/.test(text) ? 'tinto' : null; };
/** The first colour an answer names, or null. */
export const firstColour179 = (answer: string): ReturnType<typeof askedColour172> => { const text = plain(answer);
  const found = [...text.matchAll(/\b(espumosos?|cavas?|champan|champagne|rosados?|blancos?|tintos?)\b/g)][0]?.[1];
  return found ? askedColour172(found) ?? (/^(espumoso|cava)/.test(found) ? 'espumoso' : null) : null; };
// «Con» asks for a dish, unless what follows is a person, a budget or a trait of the wine («con mi mujer», «con 4 amigos», «con 20 euros», «con buena puntuación»); «con un buen chuletón» is a dish.
const WITH_FOOD204 = /\b(?:marid(?!os?\b)\w*|acompan\w*)\b|\bcon\b(?! (?:(?:mis?|tus?|sus?|nuestr[oa]s?|unos?|unas?|un|una|los|las|la|el|algo de) )?(?:[0-9]+ ?(?:[?!.,]|$)|(?:[0-9]+(?: ?(?:o|a|y|-) ?[0-9]+)? ?)?(?:buen(?:a|os|as)? )?(?:€|eur|pavos|personas|puntos?\b|grados|anos\b|de presupuesto|puntuacion|valoracion|critica|calidad|fama\b|compania|estructura|final\b|color\b|amig|familia|gente|pareja|padres|suegr|companer|menos\b|mas\b|poc[oa]s?\b|much[oa]s?\b|relacion|gust|perfil|paladar|estilo|cuerpo|crianza|barrica|burbuja|alcohol|acidez|tanino|caracter|personalidad|presupuesto|precio|notas?\b|anada|historia|mujer|marido|novi[oa]s?\b|jef[ea]s?\b|hij[oa]s?\b|herman[oa]s?\b|abuel[oa]s?\b|prim[oa]s?\b|niet[oa]s?\b|client|invitad|vecin|sabor|aroma)))/;
/** Up to three of the remembered wines for a question about choosing a wine; none for any other question. */
export const picksFor172 = (ownerId: string | null, question: string, answer = '', rated: Parameters<typeof ownOpinion202>[0] = []): AiRimPick172[] => {
  if (!kept || kept.ownerId !== ownerId) return [];
  // 179 (the 178 on the owner's iPhone): asked for «un vino para una paella», the answer said white and the wines under
  // it were a red and two rosés. When the question names no colour, the one the answer recommends first decides.
  const colour = askedColour172(question) ?? firstColour179(answer);
  if (!askedColour172(question) && !/\b(vinos?|botellas?)\b/.test(plain(question))) return [];
  // 204: «¿qué vino pido con un entrecot?» answered with a zone and no colour («un Ribera crianza») left a fino, a red and a white under it. With a dish and no colour known, none.
  if (!colour && WITH_FOOD204.test(plain(question))) return [];
  return pickOwn202(kept.picks, rated).filter(pick => pickOrder202(pick) >= 65 && (!colour || plain(pick.type).includes(colour))).sort((a, b) => pickOrder202(b) - pickOrder202(a)).slice(0, 3);
};
