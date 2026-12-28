import type { RatedWine157 } from './history157';
import { opinion202, stateOfScore202 } from './ownScore202';
import { guessWineType154, rememberedWineType154, rememberWineType154 } from './wineTypeGuess154';

// 195: whites and sparkling wines get a high note even from somebody who has said «No me gustó» to every one they
// tried, because a tannin of 0 does not count (the owner's rule 145, kept as it is). No note changes here. What the
// person has said about a kind of wine is used for two things: Home does not propose a kind they have rejected twice
// and never loved, and the sheet reminds them of it. Changing one of those ratings undoes it.
export type WineKind195 = 'tinto' | 'blanco' | 'rosado' | 'espumoso' | 'dulce' | 'generoso';
const PLURAL: Record<WineKind195, string> = { tinto: 'Tintos', blanco: 'Blancos', rosado: 'Rosados', espumoso: 'Espumosos', dulce: 'Vinos dulces', generoso: 'Generosos' };
const plain = (value: string) => value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
/** The store's words («Fortificado», «Postre») and the app's, as one. */
export const kindOf195 = (type: string | null | undefined): WineKind195 | null => { const text = plain(type ?? '');
  return /espumos|sparkling|champagne|champan|cava/.test(text) ? 'espumoso' : /rosad|rose/.test(text) ? 'rosado' : /fortific|generos/.test(text) ? 'generoso'
    : /postre|dulce|dessert/.test(text) ? 'dulce' : /blanc|white/.test(text) ? 'blanco' : /tint|red/.test(text) ? 'tinto' : null; };
const nameKey = (name?: string | null, producer?: string | null) => `wine:${plain(name ?? '').trim()}|${plain(producer ?? '').trim()}`;
/** Kept on the phone when Winerim says what a wine is: a saved wine has no kind of its own. */
export const rememberKind195 = (wine: { name?: string | null; producer?: string | null }, type: string | null | undefined) => { if (wine.name?.trim() && kindOf195(type)) rememberWineType154(nameKey(wine.name, wine.producer), type); };
/** The kind of a saved wine: what Winerim said, else its grapes, else its own words. Null when there is doubt. */
export const savedKind195 = (wine: RatedWine157): WineKind195 | null => { const noted = wine.place_details && typeof wine.place_details === 'object' ? (wine.place_details as { wine_type?: unknown }).wine_type : null;
  const known = kindOf195(typeof noted === 'string' ? noted : null) ?? kindOf195(rememberedWineType154(nameKey(wine.name, wine.producer))); if (known) return known;
  const words = kindOf195(guessWineType154(wine.name)), grapes = kindOf195(guessWineType154('', [...(wine.grape_varieties ?? []), wine.name ?? '']));
  // «Reserva» or «crianza» say red, and a Rioja white can carry them: the grapes decide between red and white.
  return words && words !== 'tinto' ? words : grapes ?? words; };
/** `loved`: also the ones they said «Me gustó» of (202): a kind they like is never one they reject. `adored`: only «Me encantó» (205). */
export type KindRatings195 = { kind: WineKind195; total: number; loved: number; adored: number; disliked: number };
/** `points` (205): what is added to the numbers of whoever scores low (lowScale205), so that a kind is not taken as rejected for a 45 that is learnt as liked. */
export const kindRatings195 = (rated: readonly RatedWine157[], points = 0): KindRatings195[] => { const all = new Map<WineKind195, KindRatings195>();
  for (const wine of rated) { if (wine.rating !== 'love' && wine.rating !== 'ok' && wine.rating !== 'not_for_me') continue; const kind = savedKind195(wine); if (!kind) continue;
    const item = all.get(kind) ?? { kind, total: 0, loved: 0, adored: 0, disliked: 0 }; item.total += 1; const own = opinion202(wine), state = points > 0 && own.score ? stateOfScore202(Math.min(100, own.score.value + points)) : own.state; if (state === 'love' || state === 'liked') item.loved += 1; if (state === 'love') item.adored += 1; if (state === 'not_for_me') item.disliked += 1; all.set(kind, item); }
  return [...all.values()]; };
/** Rejected at least twice, never loved, and most of the times it was tried. */
const rejected = (item: KindRatings195) => item.disliked >= 2 && item.loved === 0 && item.disliked / item.total >= 0.6;
/** 205: the kinds they have rejected, for the styles of Perfil. */
export const rejectedKinds205 = (rated: readonly RatedWine157[], points = 0): WineKind195[] => kindRatings195(rated, points).filter(rejected).map(item => item.kind);
/** 205: the kind they have loved the most, not the one they drink the most: three at least and most of the ones tried, and the best part of them, where
 *  «Me encantó» counts twice as «Me gustó». The `+ 2` is so that three whites, all of them loved, do not go before twenty-five loved reds out of thirty. */
export const lovedKind205 = (rated: readonly RatedWine157[], points = 0): WineKind195 | null => { const part = (item: KindRatings195) => (item.loved + item.adored + 1.6) / (item.total + 2);
  const [first, second] = kindRatings195(rated, points).filter(item => item.loved >= 3 && item.loved / item.total >= 0.6).sort((one, two) => part(two) - part(one)); return first && (!second || part(first) > part(second)) ? first.kind : null; };
/** The wines Home proposes without the kinds the person has rejected, while three remain, and which kinds were left out. */
export const withoutRejected195 = <T extends { type?: string | null }>(wines: T[], rated: readonly RatedWine157[]): { wines: T[]; note: string | null } => {
  const out = kindRatings195(rated).filter(rejected); if (!out.length) return { wines, note: null };
  const left = wines.filter(wine => { const kind = kindOf195(wine.type); return !out.some(item => item.kind === kind); });
  if (left.length === wines.length || left.length < 3) return { wines, note: null };
  const said = out.filter(item => wines.some(wine => kindOf195(wine.type) === item.kind));
  return { wines: left, note: `Sin ${said.map(item => PLURAL[item.kind].toLowerCase()).join(' ni ')}: ${said.length === 1 ? `no te gustaron ${said[0].disliked === said[0].total ? `los ${said[0].total}` : `${said[0].disliked} de los ${said[0].total}`} que has valorado` : 'no te gustaron los que has valorado'}.` }; };
/** One line for the sheet, only when what the person has said of this kind is clear. */
export const kindLine195 = (rated: readonly RatedWine157[], type: string | null | undefined): { key: string; face: 'good' | 'far'; text: string } | null => {
  const item = kindRatings195(rated).find(entry => entry.kind === kindOf195(type)); if (!item) return null;
  return rejected(item) ? { key: 'kind', face: 'far', text: `${PLURAL[item.kind]}: no te gustaron ${item.disliked} de los ${item.total} que has valorado` } : null; };
