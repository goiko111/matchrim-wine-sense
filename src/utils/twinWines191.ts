// 191 (owner's iPhone, 22-dec-2026): «PSI 2023» was twice in Mis vinos, one «Te encantó» and the other «Te pareció
// correcto» with a bottle. New saves already avoid it (NativeSaveChoice142); this is for the ones saved before. The
// sheet says there are two, and one touch (with a question first) leaves the open one with what the other knew.
export interface Twin191 { id: string; name: string; producer: string | null; vintage: number | null; rating: 'love' | 'ok' | 'not_for_me' | null; status: 'collection' | 'wishlist' | 'tasted';
  quantity: number | null; is_favorite?: boolean; personal_note?: string | null; tasting_notes?: string | null; consumption_place?: string | null; consumption_place_type?: string | null;
  consumption_date?: string | null; price?: number | null; image_url?: string | null }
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
/** What the kept entry takes from the other one. Its own rating, notes and data always win; bottles are added up. */
export const mergePatch191 = (kept: Twin191, other: Twin191): Partial<Twin191> => {
  const patch: Partial<Twin191> = {}, count = bottles(kept) + bottles(other);
  if (count > 0) { patch.status = 'collection'; patch.quantity = count; } else if (kept.status === 'wishlist' && other.status === 'tasted') patch.status = 'tasted';
  if (!kept.rating && other.rating) patch.rating = other.rating;
  if (!kept.is_favorite && other.is_favorite) patch.is_favorite = true;
  if (other.personal_note?.trim() && other.personal_note.trim() !== kept.personal_note?.trim()) patch.personal_note = [kept.personal_note?.trim(), other.personal_note.trim()].filter(Boolean).join('\n\n');
  for (const field of ['producer', 'tasting_notes', 'consumption_place', 'consumption_place_type', 'consumption_date', 'price', 'image_url'] as const)
    if ((kept[field] ?? null) === null && (other[field] ?? null) !== null) Object.assign(patch, { [field]: other[field] });
  if (patch.quantity === kept.quantity && patch.status === kept.status) { delete patch.quantity; delete patch.status; }
  return patch;
};
