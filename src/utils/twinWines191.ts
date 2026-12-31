import { identitySignature } from '@/utils/bodegaAffinity';
import { REJECTED198, UNTAUGHT198, winerimRejected198, wineSignature198 } from '@/utils/rejectedSheet198';
import { joined202, LIKED202, opinion202, OWN_SCORE202, SAIDDAY202, withOpinion202 } from '@/utils/ownScore202';
import { elsewhere212, LIST212, listed212, lostPaid213, lostPrices213, sceneLine212, shownPrice212 } from '@/utils/wineScene212';
import { clearlyOther200, colour200, COLOUR200, day200, flavour200, keptOut200, KEPTOUT200, LEFT200, onRequest200, ONREQUEST200, resigned200, type Rated200 } from '@/utils/teach200';

// 191 (owner's iPhone, 22-dec-2026): «PSI 2023» was twice in Mis vinos, one «Te encantó» and the other «Te pareció
// correcto» with a bottle. New saves already avoid it (NativeSaveChoice142); this is for the ones saved before. The
// sheet says there are two, and one touch (with a question first) leaves the open one with what the other knew.
export interface Twin191 { id: string; name: string; producer: string | null; vintage: number | null; rating: 'love' | 'ok' | 'not_for_me' | null; status: 'collection' | 'wishlist' | 'tasted';
  quantity: number | null; is_favorite?: boolean; personal_note?: string | null; tasting_notes?: string | null; consumption_place?: string | null; consumption_place_type?: string | null;
  consumption_date?: string | null; price?: number | null; image_url?: string | null; region?: string | null; country?: string | null; grape_varieties?: string[] | null;
  alcohol_content?: number | null; matchrim_affinity?: number | null; sensory_attributes?: unknown; use_for_profile_training?: boolean | null; place_details?: unknown; created_at?: string | null }
const fold = (value: string | null | undefined) => (value ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const house = (value: string | null | undefined) => fold(value).replace(/^(?:bodegas?|vinedos|vinos) /, '');
/** 200: a house may give the same name to its red and its white, and joining them deletes one. If both say their colour (themselves or
 *  the sheet of their flavour), that settles it; if one does not, its flavour has to be clearly of another. */
type Coloured191 = Parameters<typeof clearlyOther200>[1];
const colour = (wine: Coloured191) => { const own = details(wine.place_details); return colour200(own.wine_type) ?? (winerimRejected198(wine) ? null : colour200(own[COLOUR200])); };
export const apart191 = (one: Coloured191, two: Coloured191) => { const first = colour(one), second = colour(two);
  return first && second ? first !== second : clearlyOther200(first, two) || clearlyOther200(second, one); };
/** 202: the wines called like one, found once for the whole list. Looking for the twin of one wine went through all the saved ones, and put
 *  every name in plain letters each time. They come in the order of the list, so the twin of `twinOf191` is the same one. */
export const sameName202 = <W extends Twin191>(wines: readonly W[]) => { const all = new Map<string, W[]>();
  for (const wine of wines) { const name = fold(wine.name), same = all.get(name); if (same) same.push(wine); else all.set(name, [wine]); }
  return (wine: Pick<Twin191, 'name'>): readonly W[] => all.get(fold(wine.name)) ?? []; };
/** Another saved entry of the same wine: same name, same vintage (both without one counts), and neither another winery nor another colour. */
export const twinOf191 = <W extends Twin191>(wine: W, wines: readonly W[]): W | null => fold(wine.name).length < 2 ? null : wines.find(other => other.id !== wine.id
  && fold(other.name) === fold(wine.name) && (other.vintage ?? null) === (wine.vintage ?? null) && !apart191(wine, other)
  && (!house(other.producer) || !house(wine.producer) || house(other.producer) === house(wine.producer))) ?? null;
const RATED = { love: '«Te encantó»', ok: '«Te pareció correcto»', not_for_me: '«No te gustó»' } as const;
const bottles = (wine: Twin191) => wine.status === 'collection' ? wine.quantity ?? 1 : 0;
export const twinLine191 = (wine: Twin191): string => { const count = bottles(wine);
  const { state, score } = opinion202(wine);
  return [state === 'liked' ? '«Te gustó»' : wine.rating ? RATED[wine.rating] : 'sin valorar', score ? `tu nota ${score.value}` : '', count > 0 ? `${count} ${count === 1 ? 'botella' : 'botellas'} en casa` : wine.status === 'wishlist' ? 'en Por probar' : ''].filter(Boolean).join(', '); };
/** What says which wine it is and how it moved in the glass; the rest (a menu's price, its evidence) belongs to one entry. */
const OWN = new Set(['source', 'store_id', 'store_slug', 'wine_type', 'winerim_public_catalogue', 'matchrim_evolution164']);
/** What belongs to the rating of an entry, and says nothing of its flavour. */
const OPINION = new Set(['matchrim_rating_at', OWN_SCORE202, LIKED202, SAIDDAY202]);
/** The noted facts of an entry, without the empty ones. */
const details = (value: unknown): Record<string, unknown> => value && typeof value === 'object' && !Array.isArray(value) ? Object.fromEntries(Object.entries(value).filter(([, item]) => item !== null && item !== undefined)) : {};
/** Without what an entry whose year was corrected still remembers of the other year (200): it says nothing of this one. */
const ofThisYear = (wine: Twin191): Record<string, unknown> => { const now = identitySignature(wine), rejected = winerimRejected198(wine);
  return Object.fromEntries(Object.entries(details(wine.place_details)).filter(([key, item]) => key !== LEFT200 && (rejected || (key !== REJECTED198 && key !== UNTAUGHT198))
    && (!key.startsWith('matchrim_affinity_initial') || details(item).identity_signature === now))); };
/** 212: a wine that was only seen, and drunk or bought in the other entry: what happened goes first. */
const takes212 = (kept: Twin191, other: Twin191) => kept.status === 'wishlist' && other.status !== 'wishlist';
/** 212: joined, a wine has one place, with its price and its day: the question says which one goes. Nothing if they tell of the same one.
 *  213: `left` is what they become: what a list said of the glass or the bottle, and is not in it, is said too; and so is a price written for the same place. */
export const mergeLoses212 = (kept: Twin191, other: Twin191, left?: Twin191): string => { const scene = scene212(kept, other); if (!left) return scene; const told = scene || lostPaid213(kept, other, left); return told + lostPrices213(kept, other, left, told); };
const scene212 = (kept: Twin191, other: Twin191): string => { if (!elsewhere212(kept, other)) return '';
  const [stays, goes] = (takes212(kept, other) ? [other, kept] : [kept, other]).map(sceneLine212); return !goes ? '' : stays === goes ? ' Solo queda lo que decía una de las dos cartas.' : stays ? ` Se queda «${stays}» y se pierde «${goes}».` : ` Se pierde «${goes}».`; };
/** What the kept entry takes from the other one. Its own rating, notes and data always win; bottles are added up. */
export const mergePatch191 = (kept: Twin191, other: Twin191): Partial<Twin191> => {
  const patch: Partial<Twin191> = {}, count = bottles(kept) + bottles(other);
  if (count > 0) { patch.status = 'collection'; patch.quantity = count; } else if (kept.status === 'wishlist' && other.status === 'tasted') patch.status = 'tasted';
  if (!kept.rating && other.rating) patch.rating = other.rating;
  if (!kept.is_favorite && other.is_favorite) patch.is_favorite = true;
  // 201: tried again after a cut, the note of the other one is already in this one: it was written twice.
  const noted = kept.personal_note?.trim() ?? '', theirNote = other.personal_note?.trim() ?? '';
  if (theirNote && !`\n\n${noted}\n\n`.includes(`\n\n${theirNote}\n\n`)) patch.personal_note = [noted, theirNote].filter(Boolean).join('\n\n');
  // 195: the zone, the grapes and the link to Winerim of the other one were lost with it.
  for (const field of ['producer', 'tasting_notes', 'image_url', 'region', 'country', 'alcohol_content'] as const)
    if ((kept[field] ?? null) === null && (other[field] ?? null) !== null) Object.assign(patch, { [field]: other[field] });
  // 212: the place, its price and its day come from one of the two when they tell of different times; if not, the second fills what the first did not say.
  const apart = elsewhere212(kept, other), takes = takes212(kept, other), [first, second] = takes ? [other, kept] : [kept, other], price = shownPrice212(first) ?? (apart ? null : shownPrice212(second));
  for (const field of ['consumption_place', 'consumption_place_type', 'consumption_date'] as const) { const full = field === 'consumption_place' && !apart && first[field] && !first[field].includes(' · ') && second[field]?.includes(' · '), value = full ? second[field]! : first[field] ?? (apart ? null : second[field] ?? null); // 213: «Ikili» and «Ikili · Nagusia 1, Donostia» are one place: the one with its address
    if (value !== (kept[field] ?? null)) Object.assign(patch, { [field]: value }); }
  if (price !== (kept.price ?? null) && ((takes && apart) || price !== null)) patch.price = price;
  if (!kept.grape_varieties?.length && other.grape_varieties?.length) patch.grape_varieties = other.grape_varieties;
  // 200: with the zone or the country of the other one it is still the same wine: what was verified of either stays verified.
  const whole = { ...kept, ...patch }, before = details(kept.place_details), mine = resigned200(ofThisYear(kept), kept, whole), theirs = resigned200(ofThisYear(other), other, whole);
  // 199: the mark of a file («Quitar los vinos que trajiste») is for what that file alone brought. Once joined with another
  // entry the wine is the person's: taking the file away took their own entry, or what it had of theirs, with it.
  const marked = mine.import199 !== undefined, oneFile = marked && mine.import199 === theirs.import199;
  if (!oneFile) { delete mine.import199; delete theirs.import199; if (theirs.source === 'file_import199') delete theirs.source; }
  // The flavour data go with the evidence kept beside them: all or nothing, and only onto an entry that has neither (the day of its
  // rating, or the person's number, are not).
  const bare = !kept.sensory_attributes && Object.keys(mine).every(key => OWN.has(key) || OPINION.has(key));
  // 212: what a list said of its price goes with its place. «From a list» without that hid the price the person had written, and it was erased when they corrected the
  // place; it is only taken with what the list knew of the flavour, which is not verified.
  const list = !apart && !listed212(other).length ? {} : Object.fromEntries(LIST212.flatMap(key => theirs[key] === undefined ? [] : [[key, theirs[key]]]));
  if (takes && (apart || Object.keys(list).length)) for (const key of LIST212) delete mine[key]; else if (apart && !takes) for (const key of LIST212) delete theirs[key];
  if (theirs.source === 'menu_scanner' && (!bare || (apart && !takes && !other.sensory_attributes))) delete theirs.source;
  let both: Record<string, unknown> = { ...(bare ? theirs : Object.fromEntries(Object.entries(theirs).filter(([key]) => OWN.has(key)))), ...mine };
  if (takes && both.source === 'menu_scanner') Object.assign(both, list);
  // 213 (owner's iPhone): kept the entry written by hand, the glass and the bottle that the list of the same place said went away. They come alone: «from a list» would
  // leave its flavour as not verified.
  if ((!apart || takes) && !listed212({ place_details: both }).length && listed212(other).length) { const { menu_price_snapshot: read } = details(other.place_details); if (read) both.menu_price_snapshot = read; }
  if (bare && other.sensory_attributes) { patch.sensory_attributes = other.sensory_attributes;
    if ((kept.matchrim_affinity ?? null) === null && (other.matchrim_affinity ?? null) !== null) patch.matchrim_affinity = other.matchrim_affinity;
    if (!kept.rating && !other.rating && !kept.use_for_profile_training && other.use_for_profile_training) patch.use_for_profile_training = true; }
  // 200: the rating that stays brings what the person decided of it and the day it was given, whichever entry it was in. It counts if it
  // counted, or if it is their own and was only waiting for a flavour that is known now; not if they keep it out, nor if it came from
  // another application and nobody has asked for it to count (without the file's mark, it still has to say so). The same rating given
  // here in the other entry is their own. One that was still waiting for its flavour stays out if they had kept this wine out in the
  // other entry, where its flavour was known. One that was off with a flavour nobody had verified may have been switched off on the web:
  // Perfil offers it (one that counted until they took its sheet away was not off).
  const waits = onRequest200(kept) && !kept.use_for_profile_training && !keptOut200(kept);
  const rated = patch.rating || (waits && other.rating === kept.rating && !onRequest200(other)) ? other : kept;
  const unsure = Boolean(rated.sensory_attributes) && !flavour200(rated) && (!winerimRejected198(rated) || Boolean(details(rated.place_details)[UNTAUGHT198]));
  if (rated.rating) {
    const said = rated === other ? theirs : mine, waiting = rated === kept && !(kept.use_for_profile_training && flavour200(kept));
    const out = keptOut200(rated) || (waiting && keptOut200(other)) || (Boolean(patch.rating) && keptOut200({ ...kept, use_for_profile_training: false })), asked = !out && !rated.use_for_profile_training && (onRequest200(rated) || unsure);
    for (const key of ['matchrim_training_policy', KEPTOUT200, ONREQUEST200]) if (said[key] === undefined) delete both[key]; else both[key] = said[key];
    if (out && (rated === other || !keptOut200(kept))) Object.assign(both, { matchrim_training_policy: 'excluded', [KEPTOUT200]: true });
    if (asked && both.matchrim_training_policy === 'included') delete both.matchrim_training_policy;
    if (asked && both.import199 === undefined) both[ONREQUEST200] = true; else delete both[ONREQUEST200];
    const use = !out && !asked && (Boolean(rated.use_for_profile_training) || flavour200({ ...kept, ...patch, place_details: both }));
    delete both.matchrim_rating_at; if (typeof said.matchrim_rating_at === 'string') both.matchrim_rating_at = said.matchrim_rating_at;
    else if (use || rated === other) Object.assign(both, day200({ ...rated, place_details: said } as Rated200, 'corrected'));
    if (use !== Boolean(kept.use_for_profile_training)) patch.use_for_profile_training = use;
  }
  // 202: «Me gustó» and the person's number are of the rating that stays, never of the other one; the number of the other is kept only
  // if both say the same and this one had none.
  both = withOpinion202(both, joined202(opinion202(rated), opinion202(rated === kept ? other : kept)));
  // 212: also one from the store that joins the line of a list with its price by the glass: no other entry shows it.
  if ((mine.source === 'label_only' || mine.source === 'file_import199' || (mine.source === 'winerim_store' && bare && theirs.source === 'menu_scanner' && theirs.menu_price_snapshot !== undefined)) && theirs.source) both.source = theirs.source;
  // 200: «No es este vino», said in either of the two, holds for the one that stays, whichever way its winery is written; not over a
  // flavour of its own that nobody has rejected.
  if (winerimRejected198(kept) || (winerimRejected198(other) && !flavour200(kept))) { both[REJECTED198] = wineSignature198(whole);
    if (patch.use_for_profile_training ?? kept.use_for_profile_training) patch.use_for_profile_training = false; }
  // 212: an entry «from a list» with nothing of what the list said: marked, or its sheet would take the price of the person, now or when they write it, for an
  // unconfirmed one, and hide it. The amount of the oldest lists hides an equal one: with a price that is certain it is not needed.
  if (price !== null && both.menu_price_snapshot === undefined && both.scanned_price === price) for (const key of LIST212) delete both[key];
  const said = LIST212.some(key => both[key] !== undefined), hidden = both.source === 'menu_scanner' && !said && price === ((patch.price === undefined ? kept.price : patch.price) ?? null), marked212 = hidden && 'scanned_price' in ((kept.place_details ?? {}) as object);
  if (said && price === null && (kept.price ?? null) !== null) patch.price = null;
  if (Object.keys({ ...before, ...both }).some(key => both[key] !== before[key]) || (hidden && !marked212)) patch.place_details = hidden ? { ...both, scanned_price: null } : both;
  if (patch.quantity === kept.quantity && patch.status === kept.status) { delete patch.quantity; delete patch.status; }
  return patch;
};
