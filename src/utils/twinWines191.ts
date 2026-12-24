import { flavour200, keptOut200, KEPTOUT200, onRequest200, ONREQUEST200 } from '@/utils/teach200';

// 191 (owner's iPhone, 22-dec-2026): «PSI 2023» was twice in Mis vinos, one «Te encantó» and the other «Te pareció
// correcto» with a bottle. New saves already avoid it (NativeSaveChoice142); this is for the ones saved before. The
// sheet says there are two, and one touch (with a question first) leaves the open one with what the other knew.
export interface Twin191 { id: string; name: string; producer: string | null; vintage: number | null; rating: 'love' | 'ok' | 'not_for_me' | null; status: 'collection' | 'wishlist' | 'tasted';
  quantity: number | null; is_favorite?: boolean; personal_note?: string | null; tasting_notes?: string | null; consumption_place?: string | null; consumption_place_type?: string | null;
  consumption_date?: string | null; price?: number | null; image_url?: string | null; region?: string | null; country?: string | null; grape_varieties?: string[] | null;
  alcohol_content?: number | null; matchrim_affinity?: number | null; sensory_attributes?: unknown; use_for_profile_training?: boolean | null; place_details?: unknown }
const fold = (value: string | null | undefined) => (value ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const house = (value: string | null | undefined) => fold(value).replace(/^(?:bodegas?|vinedos|vinos) /, '');
/** Another saved entry of the same wine: same name, same vintage (both without one counts), and no different winery. */
export const twinOf191 = <W extends Twin191>(wine: W, wines: readonly W[]): W | null => fold(wine.name).length < 2 ? null : wines.find(other => other.id !== wine.id
  && fold(other.name) === fold(wine.name) && (other.vintage ?? null) === (wine.vintage ?? null)
  && (!house(other.producer) || !house(wine.producer) || house(other.producer) === house(wine.producer))) ?? null;
const RATED = { love: '«Te encantó»', ok: '«Te pareció correcto»', not_for_me: '«No te gustó»' } as const;
const bottles = (wine: Twin191) => wine.status === 'collection' ? wine.quantity ?? 1 : 0;
export const twinLine191 = (wine: Twin191): string => { const count = bottles(wine);
  return [wine.rating ? RATED[wine.rating] : 'sin valorar', count > 0 ? `${count} ${count === 1 ? 'botella' : 'botellas'} en casa` : wine.status === 'wishlist' ? 'en Por probar' : ''].filter(Boolean).join(', '); };
/** What says which wine it is and how it moved in the glass; the rest (a menu's price, its evidence) belongs to one entry. */
const OWN = new Set(['source', 'store_id', 'store_slug', 'wine_type', 'winerim_public_catalogue', 'matchrim_evolution164']);
/** The noted facts of an entry, without the empty ones. */
const details = (value: unknown): Record<string, unknown> => value && typeof value === 'object' && !Array.isArray(value) ? Object.fromEntries(Object.entries(value).filter(([, item]) => item !== null && item !== undefined)) : {};
/** What the kept entry takes from the other one. Its own rating, notes and data always win; bottles are added up. */
export const mergePatch191 = (kept: Twin191, other: Twin191): Partial<Twin191> => {
  const patch: Partial<Twin191> = {}, count = bottles(kept) + bottles(other);
  if (count > 0) { patch.status = 'collection'; patch.quantity = count; } else if (kept.status === 'wishlist' && other.status === 'tasted') patch.status = 'tasted';
  if (!kept.rating && other.rating) patch.rating = other.rating;
  if (!kept.is_favorite && other.is_favorite) patch.is_favorite = true;
  if (other.personal_note?.trim() && other.personal_note.trim() !== kept.personal_note?.trim()) patch.personal_note = [kept.personal_note?.trim(), other.personal_note.trim()].filter(Boolean).join('\n\n');
  // 195: the zone, the grapes and the link to Winerim of the other one were lost with it.
  for (const field of ['producer', 'tasting_notes', 'consumption_place', 'consumption_place_type', 'consumption_date', 'price', 'image_url', 'region', 'country', 'alcohol_content'] as const)
    if ((kept[field] ?? null) === null && (other[field] ?? null) !== null) Object.assign(patch, { [field]: other[field] });
  if (!kept.grape_varieties?.length && other.grape_varieties?.length) patch.grape_varieties = other.grape_varieties;
  const mine = details(kept.place_details), theirs = details(other.place_details);
  // 199: the mark of a file («Quitar los vinos que trajiste») is for what that file alone brought. Once joined with another
  // entry the wine is the person's: taking the file away took their own entry, or what it had of theirs, with it.
  const marked = mine.import199 !== undefined, oneFile = marked && mine.import199 === theirs.import199;
  if (!oneFile) { delete mine.import199; delete theirs.import199; if (theirs.source === 'file_import199') delete theirs.source; }
  // The flavour data go with the evidence kept beside them: all or nothing, and only onto an entry that has neither.
  const bare = !kept.sensory_attributes && Object.keys(mine).every(key => OWN.has(key)), both = { ...(bare ? theirs : Object.fromEntries(Object.entries(theirs).filter(([key]) => OWN.has(key)))), ...mine };
  if (bare && other.sensory_attributes) { patch.sensory_attributes = other.sensory_attributes;
    if ((kept.matchrim_affinity ?? null) === null && (other.matchrim_affinity ?? null) !== null) patch.matchrim_affinity = other.matchrim_affinity;
    if (!kept.use_for_profile_training && other.use_for_profile_training) patch.use_for_profile_training = true; }
  // 200: a rating that goes over to an entry whose flavour is known counts there, unless the person kept it out (then it says so) or
  // it waits to be asked for. One that counted goes on counting.
  if (patch.rating && !bare) {
    if (keptOut200(other)) Object.assign(both, { matchrim_training_policy: 'excluded', [KEPTOUT200]: true });
    else if ((other.use_for_profile_training || (flavour200(kept) && !onRequest200(other))) && mine.matchrim_training_policy !== 'excluded') patch.use_for_profile_training = true;
  }
  // Without the file's mark, a rating that came with it still has to say that nobody has asked for it to count.
  const rated = patch.rating ? other : kept;
  if (rated.rating && onRequest200(rated) && !rated.use_for_profile_training && both.import199 === undefined) both[ONREQUEST200] = true; else delete both[ONREQUEST200];
  if ((mine.source === 'label_only' || mine.source === 'file_import199') && theirs.source) both.source = theirs.source;
  if ((marked && !oneFile) || Object.keys({ ...mine, ...both }).some(key => both[key] !== mine[key])) patch.place_details = both;
  if (patch.quantity === kept.quantity && patch.status === kept.status) { delete patch.quantity; delete patch.status; }
  return patch;
};
