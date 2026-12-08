// 172 (walk of the 171 on the owner's iPhone): asked for «un blanco fresco por menos de 25 €», aiRIM answered with a
// style and three grapes but no wine, while Home already knew twenty catalogue wines scored for this person. Home
// leaves those wines here (in memory, this session, this account) and aiRIM shows the ones of the colour asked for
// under its answer. Nothing is sent anywhere and nothing is stored.
export interface AiRimPick172 { id: string; name: string; winery: string; type: string; region: string; score: number }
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
/** Up to three of the remembered wines for a question about choosing a wine; none for any other question. */
export const picksFor172 = (ownerId: string | null, question: string, answer = ''): AiRimPick172[] => {
  if (!kept || kept.ownerId !== ownerId) return [];
  // 179 (the 178 on the owner's iPhone): asked for «un vino para una paella», the answer said white and the wines under
  // it were a red and two rosés. When the question names no colour, the one the answer recommends first decides.
  const colour = askedColour172(question) ?? firstColour179(answer);
  if (!askedColour172(question) && !/\b(vinos?|botellas?)\b/.test(plain(question))) return [];
  return kept.picks.filter(pick => pick.score >= 65 && (!colour || plain(pick.type).includes(colour))).sort((a, b) => b.score - a.score).slice(0, 3);
};
