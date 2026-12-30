import { inLine201 } from '@/utils/turn201';
import { newId201 } from '@/utils/newId201';
import { rememberKind195 } from '@/utils/typeLeaning195';
import { readOwnWinePhoto133, saveOwnWinePhoto133 } from '@/utils/ownWinePhoto133';
import { sameSaved196, yearOf196 } from '@/utils/sameSaved196';
import { ratedWinesChanged168, useRatedWines157 } from '@/hooks/useRatedWines157';
import { RateOwn202, type Unsaved202 } from '@/components/OwnScore202';
import { ownOpinion202, ownText202, unsavedText202 } from '@/utils/ownShow202';
import { dropScore202, readScore202 } from '@/utils/privateDraft198';
import type { Was202 } from '@/utils/movedBy202';
import type { RatedWine157 } from '@/utils/history157';
import { tellMove202 } from '@/services/profileMove202';
import { readSoon200, saveOnRow200, teachFromRating200, tellTaught200 } from '@/services/teach200';
import { flavour200, rated200, type Rated200 } from '@/utils/teach200';
import { after202, lostScore202, opinion202, ratingAfter202, ratingOf202, saidAfter208, withOpinion202, type Opinion202, type Said202 } from '@/utils/ownScore202';
import { apart191 } from '@/utils/twinWines191';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import { refused208 } from '@/utils/keptSession198';
import { localAccount198 } from '@/utils/matchrimLocalOwner';
import { NativeWineNote139 } from '@/components/NativeWineNote139';
import { useNavigate } from 'react-router-dom';
import { Capacitor } from '@capacitor/core';
import { Bookmark, Check, Home, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { buildAuthRedirectPath } from '@/utils/navigation';
import { stashPendingSave160, type PendingSave160 } from '@/utils/pendingSave160';
import type { Json } from '@/integrations/supabase/types';
import type { QuickSaveWine141 } from '@/components/NativeQuickSave141';
import { savedIn212 } from '@/utils/cellarSection212';
import { sameMenuLine212 } from '@/utils/menuWineSave';
import { samePlace212 } from '@/utils/wineScene212';

type Place = 'wishlist' | 'tasted' | 'collection';
const places: Array<[Place, typeof Bookmark, string]> = [['wishlist', Bookmark, 'Quiero probarlo'], ['tasted', Check, 'Ya lo he probado'], ['collection', Home, 'Lo tengo en casa']];
const panel151 = 'rounded-2xl bg-red-950 p-4 shadow-[0_10px_22px_-12px_rgba(69,10,10,.7)] [html.matchrim-accessibility-text_&]:p-3';
// 156: with the largest text three columns left a few letters per line (seen in native QA inside the candidates sheet): one column there.
const grid156 = 'mt-3 grid grid-cols-3 gap-2 [html.matchrim-accessibility-text_&]:grid-cols-1';
const saved: Record<Place, string> = { wishlist: 'Guardado en Por probar', tasted: 'Guardado en Probados', collection: 'Guardado en tu bodega' };

/** 196: it said «Guardado en Por probar» of a wine that stayed in Probados. */
const already196 = ({ status, quantity }: { status: Place; quantity: number | null }) => status === 'collection'
  ? `Ya lo tenías en casa${quantity && quantity > 1 ? `: ${quantity} botellas` : ''}` : status === 'tasted' ? 'Ya lo tenías en Probados' : 'Ya lo tenías en Por probar';
/** What happened when saving: the row, and whether the wine was already there and stayed as it was. */
/** 202: `own`, what that row says now, and `was`, what it said before: the row may be another harvest than the one whose number was on the screen. */
export type SaveResult196 = { ok: boolean; id?: string; already?: { status: Place; quantity: number | null }; own?: Opinion202; was?: Was202;
  /** 208: the server read it and would not have it. */ refused?: boolean };
/** Saves a wine known from Winerim's store to the person's wines. Stores no flavour data by itself: a rating asks for it afterwards (200).
 *  202: `said` is one of the states or the person's own number.
 *  `rowId`: the entry just saved from the same sheet, when the person changes the answer. */
export const saveStoreWine196 = (userId: string, wine: QuickSaveWine141, place: Place, said: Said202 = null, rowId?: string, newId?: string): Promise<SaveResult196> => {
  if (!Capacitor.isNativePlatform()) return saveNow201(userId, wine, place, said, rowId);
  return inLine201(userId, wine.name, () => saveNow201(userId, wine, place, said, rowId, newId)); };
/** 207: the day, the place and the price of that dinner, where nothing of another one is written. A bottle at home keeps where it was bought. */
export const dined207 = (wine: QuickSaveWine141, row: object) => { const { status, consumption_place: place, price, consumption_date: date, place_details: details } = row as { status?: string | null; consumption_place?: string | null; price?: number | null; consumption_date?: string | null; place_details?: object | null }, seen = wine.seen201;
  if (!wine.drunk207 || status === 'collection' || (status !== 'wishlist' && ((place && place !== seen?.place) || (price != null && price !== seen?.price) || date))) return {};
  // 212: unless it was seen in this same list: then the place they wrote (the photo did not say it), or the price they corrected, is the one of that dinner. It was erased.
  if (sameMenuLine212(details, seen?.details) && (!place || !seen?.place || samePlace212(place, seen.place))) return { consumption_date: wine.drunk207,
    ...(!place && seen?.place ? { consumption_place: seen.place, consumption_place_type: 'restaurant' } : {}), ...(price == null && seen?.price != null ? { price: seen.price } : {}) };
  // Where they had seen it, and for how much, is not where they have drunk it: that is this list, or it is not known.
  const there = { consumption_date: wine.drunk207, consumption_place: seen?.place ?? null, consumption_place_type: seen?.place ? 'restaurant' : null }; if (seen?.place && seen.place === place && seen.price == null) return there;
  // With what the list it was seen in said of its price: against another price, Mis vinos called it wrong and showed neither.
  const { scanned_price: _price, scanned_currency: _currency, menu_price_snapshot: _snapshot, ...rest } = { ...details } as Record<string, unknown>;
  return { ...there, price: seen?.price ?? null, place_details: { ...rest, ...seen?.details } as Json }; };
const saveNow201 = async (userId: string, wine: QuickSaveWine141, place: Place, said: Said202 = null, rowId?: string, newId?: string): Promise<SaveResult196> => {
  // 202: what a row says once this is said of it: nothing new if nothing was said, which here is not taking its rating away.
  const said208 = () => new Date(wine.said208 ?? Date.now()).toISOString(), later208 = (row: { place_details?: unknown }) => wine.said208 !== undefined && saidAfter208(row, wine.said208);
  const day202 = said208(), now202 = (row: { rating?: string | null; place_details?: unknown }) => after202(opinion202(row), said, day202);
  const rates = (row: { rating?: string | null; place_details?: unknown }) => said === null ? null : ratingAfter202(row, said), rating = ratingOf202(said);
  rememberKind195(wine, wine.type);
  const vintage = yearOf196(wine.vintage);
  // 145: the same wine was saved twice (once «Por probar» from the scan, again «Probado» from Home's thumb). A wine
  // the person already has moves to the new place (and takes the rating) instead of being added again.
  const native = Capacitor.isNativePlatform(), ask = () => supabase.from('user_wines').select((native ? 'id,name,producer,vintage,region,country,status,rating,quantity,sensory_attributes,place_details,use_for_profile_training,grape_varieties,consumption_place,price,consumption_date'
    : 'id,name,producer,vintage,region,country,status,rating,quantity,sensory_attributes,place_details,use_for_profile_training') as 'id,name,producer,vintage,region,country,status,rating,quantity,sensory_attributes,place_details,use_for_profile_training').eq('user_id', userId).eq('name', wine.name.slice(0, 200)).limit(200);
  const { data: mine, error: unread } = await (native ? readSoon200(() => ask().retry(false)) : ask());
  if (unread) return { ok: false, refused: refused208(unread) };
  // 200: a house may give the same name to its red and its white: rating one changed the rating of the other, and did not save it.
  const had = (rowId ? (mine ?? []).find(row => row.id === rowId) : null) ?? sameSaved196((mine ?? []).filter(row => !native || !apart191({ place_details: { wine_type: wine.type } }, row)), wine, rating);
  // 157: the wine keeps the photo the person took (only where Winerim has none); 196: never in the place of one it has.
  const keepPhoto = (id: string) => { if (wine.labelPhoto && !wine.photo) void readOwnWinePhoto133(id).then(own => own ? false : saveOwnWinePhoto133(id, wine.labelPhoto)); };
  // 201: the same sheet, corrected after an answer that was lost.
  const said201 = { name: wine.name.slice(0, 200), producer: wine.producer?.slice(0, 160) || null, vintage };
  if (native && newId && had?.id === newId && (had.vintage ?? null) !== vintage) { const { error } = await supabase.from('user_wines').update({ ...said201, status: place, quantity: place === 'collection' ? 1 : null, ...(rating ? { rating, place_details: withOpinion202({ ...(had.place_details as object | null), matchrim_rating_at: day202 }, now202(had)) as Json } : {}) }).eq('id', newId).eq('user_id', userId); if (!error && rating) ratedWinesChanged168(); return { ok: !error, refused: refused208(error), id: newId, was: had, own: rating ? now202(had) : undefined }; }
  if (had) {
    // 146 (owner's decision): a wine can be tasted and at home at once. «Probados» is every wine with a rating and
    // «En bodega» every wine kept at home, so a bottle at home that is rated keeps its place and takes the rating;
    // a rated wine brought home goes to the cellar and keeps its rating. «Por probar» never takes a wine back.
    // 196: a wine already at home keeps its bottles («Lo tengo en casa» turned six into one).
    // 200: on the row as it is when it is written: if it was brought home meanwhile, it stays there with its bottles.
    const moved = (row: { status?: string | null; quantity?: number | null; rating?: string | null; place_details?: unknown }) => { const rating = rates(row); return place === 'wishlist' ? null
      : place === 'tasted' ? row.status === 'collection' ? (rating ? { rating } : null) : { status: 'tasted' as const, ...(rating ? { rating } : {}), ...dined207(wine, row) }
        : row.status === 'collection' && (row.quantity ?? 0) > 0 ? null : { status: 'collection' as const, quantity: 1 }; };
    const change = moved(had);
    const already = !change && (place === 'collection' || had.status !== place) ? { status: had.status as Place, quantity: had.quantity ?? null } : undefined;
    keepPhoto(had.id);
    if (!change) return { ok: true, id: had.id, already };
    if (rates(had) && Capacitor.isNativePlatform()) {
      // 200: as when it is rated in «Mis vinos»: with its day, and counting if its flavour is known; if it is not, it is asked for.
      // 208: if something else has been said of it since, here or on another phone, that holds.
      const at = said208(), { data, error, patch, row } = await saveOnRow200<Rated200, ReturnType<typeof moved> & ReturnType<typeof rated200>>(userId, had, now => { if (later208(now)) return { status: now.status } as ReturnType<typeof moved> & ReturnType<typeof rated200>; const to = moved(now); return { ...to, ...rated200(to && 'place_details' in to ? { ...now, place_details: to.place_details } : now, said, at) } as ReturnType<typeof moved> & ReturnType<typeof rated200>; }, 'id');
      if (error || !data) return { ok: false, refused: refused208(error), id: had.id };
      ratedWinesChanged168(); if (later208(row)) return { ok: true, id: had.id };
      if (flavour200(row)) tellTaught200(had.id, { sensory_attributes: row.sensory_attributes as Json, use_for_profile_training: patch.use_for_profile_training, place_details: patch.place_details }, 'first');
      else void teachFromRating200(userId, had.id, 'first');
      return { ok: true, id: had.id, was: row, own: opinion202(patch) };
    }
    const { error } = await supabase.from('user_wines').update(change).eq('id', had.id).eq('user_id', userId);
    if (!error && rating) ratedWinesChanged168();
    return { ok: !error, refused: refused208(error), id: had.id };
  }
  let { data: added, error } = await supabase.from('user_wines').insert([{ ...(native && newId ? { id: newId } : {}), user_id: userId, name: wine.name.slice(0, 200), producer: wine.producer?.slice(0, 160) || null, vintage,
    region: wine.region || null, country: wine.country || null, grape_varieties: wine.grapes?.length ? wine.grapes.slice(0, 12) : null,
    image_url: wine.photo && /^https:\/\/app\.winerim\.com\//.test(wine.photo) ? wine.photo : null, status: place, quantity: place === 'collection' ? 1 : null, rating,
    matchrim_affinity: null, sensory_attributes: null, use_for_profile_training: false,
    ...(wine.seen201 && (place === 'wishlist' || wine.drunk207) ? { consumption_place: wine.seen201.place, consumption_place_type: wine.seen201.place || !wine.drunk207 ? 'restaurant' : null, price: wine.seen201.price } : {}), ...(wine.drunk207 ? { consumption_date: wine.drunk207 } : {}),
    place_details: { ...wine.seen201?.details, ...(wine.source === 'label' ? { source: 'label_only' } : { source: wine.source === 'menu' ? 'menu_scanner' : 'winerim_store', store_id: wine.storeId ?? null, store_slug: wine.storeSlug ?? null, ...(wine.type ? { wine_type: wine.type.slice(0, 40) } : {}) }),
      ...(native ? withOpinion202(rating && Capacitor.isNativePlatform() ? { matchrim_rating_at: said208() } : {}, now202({})) : {}) } as Json }]).select('id');
  // 202: it was there already, its answer lost. Without having read what it holds, their number could not be written on it, and it was told as saved.
  if (native && newId && error?.code === '23505') { const { data: there, error: unseen } = await supabase.from('user_wines').select('place_details').eq('id', newId).eq('user_id', userId).limit(1); if (unseen || !there?.[0]) return { ok: false, refused: unseen ? refused208(unseen) : true }; if (later208(there[0])) return { ok: true, id: newId };
    ({ data: added, error } = await supabase.from('user_wines').update({ ...said201, status: place, quantity: place === 'collection' ? 1 : null, rating,
      place_details: withOpinion202({ ...(there[0].place_details as object | null), ...(rating ? { matchrim_rating_at: day202 } : {}) }, now202({})) as Json }).eq('id', newId).eq('user_id', userId).select('id')); }
  const id = added?.[0]?.id;
  if (!error && id) keepPhoto(id);
  if (!error && rating) { ratedWinesChanged168(); if (id) void teachFromRating200(userId, id, 'first'); }
  return { ok: !error, refused: refused208(error), id, ...(native && rating ? { own: now202({}) } : {}) };
};
/** 202: of the wines they have rated, the entry that saving this one would touch, by the rule of saving: not another harvest, nor one of another colour. */
const touched202 = (rated: readonly RatedWine157[], wine: QuickSaveWine141) => sameSaved196(rated.filter(row => row.name === wine.name.slice(0, 200) && !apart191({ place_details: { wine_type: wine.type } }, row as Parameters<typeof apart191>[1])), wine);
export const saveStoreWine142 = async (userId: string, wine: QuickSaveWine141, place: Place, said: Said202 = null) => (await saveStoreWine196(userId, wine, place, said)).ok;

/** 192: the row just saved, to write a note on it from the same sheet. */
export const savedWineId192 = async (userId: string, wine: QuickSaveWine141, rowId?: string): Promise<{ id: string; note: string | null } | null> => {
  const { data } = await supabase.from('user_wines').select('id,producer,vintage,personal_note').eq('user_id', userId).eq('name', wine.name.slice(0, 200)).limit(200);
  const row = (rowId ? (data ?? []).find(item => item.id === rowId) : null) ?? sameSaved196(data ?? [], wine);
  return row ? { id: row.id, note: row.personal_note ?? null } : null; };

/** 160: how a wine that waited for the session is saved. */
export const savePending160 = (userId: string, item: PendingSave160) => saveStoreWine142(userId, item.wine, item.place, item.rating);

// 142: a searched or scanned wine is not always one «to try»: the person may have drunk it already or have it at home.
// One row of three choices saves it where it belongs; «Ya lo he probado» asks how it was in the same place.
// The store's flavour data is never stored, and a wine saved here does not train the profile.
export const NativeSaveChoice142 = ({ wine, onWishlist, onSaved }: { wine: QuickSaveWine141;
  /** 145 (scanner): «Quiero probarlo» keeps the scanner's own save, which stores the linked sheet with the wine. */
  onWishlist?: () => void;
  /** 145 (scanner): told once a wine is saved here, so the scan can close instead of offering to save it again. */
  onSaved?: (place: Place) => void }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  // 202: whoever has already rated this wine finds here what they said, and saving it wrong does not lose the number they had written. What they
  // said of the entry that saving would touch is what can be changed or taken away here; what they said of another harvest is told beside it.
  const rated202 = useRatedWines157(Boolean(user) && Capacitor.isNativePlatform()), [said202, setSaid202] = useState<Opinion202 | null>(null);
  const mine202 = touched202(rated202, wine), own202 = said202 ?? (mine202 ? opinion202(mine202) : { state: null, score: null }), other202 = own202.state ? null : ownOpinion202(rated202, wine);
  const draft202 = { owner: user?.id ?? null, id: [wine.name, wine.producer ?? '', wine.vintage ?? ''].join('|').toLowerCase().slice(0, 300) };
  const [state, setState] = useState<{ phase: 'idle' | 'rating' | 'saving' | 'error'; asking?: boolean; number?: number | true } | { phase: 'saved'; place: Place; already?: SaveResult196['already']; line?: string | null; unsaved?: Unsaved202 | null }>(
    () => Capacitor.isNativePlatform() && readScore202(draft202.owner, draft202.id, '|') !== null ? { phase: 'rating' } : { phase: 'idle' }); // a number left unsaved is in sight when they come back
  // 144: the first choice was filled in wine red and read as already selected; the three are now equal, and the one tapped shows the wait.
  const [note192, setNote192] = useState<{ id: string; note: string | null } | 'loading' | 'error' | null>(null);
  const openNote192 = async () => { if (!user) return; setNote192('loading'); setNote192(await savedWineId192(user.id, wine, row196.current).catch(() => null) ?? 'error'); };
  const row196 = useRef<string | undefined>(undefined), new201 = useRef(wine.source === 'label' ? newId201() : undefined), here201 = useRef(true);
  useEffect(() => { here201.current = true; return () => { here201.current = false; }; }, []);
  const [busy144, setBusy144] = useState<Place | null>(null);
  const asking202 = state.phase === 'rating' || (state.phase !== 'saved' && state.asking === true); // the question stays while it is saved, and if saving fails
  const save = async (place: Place, rating: Said202 = null, unsaved: Unsaved202 | null = null) => {
    // 160: the choice (place and rating) waits for the session instead of being lost on the way to the old form.
    if (!user) { stashPendingSave160(wine, place, rating); if (rating !== null) dropScore202(draft202.owner, draft202.id); navigate(buildAuthRedirectPath(place === 'collection' ? '/my-wines' : `/my-wines/${place}`)); return; }
    const asking = place === 'tasted' && (asking202 || state.phase === 'saved'), number = typeof rating === 'object' && rating?.score != null ? rating.score : undefined, told = rating !== null && Capacitor.isNativePlatform() ? tellMove202(user.id) : null;
    setBusy144(place); setState({ phase: 'saving', asking, number });
    // Taking the number away is from the entry it is on, not from the one a new answer would go to.
    const drops = typeof rating === 'object' && rating?.score === null, { ok, id, already, own, was } = await saveStoreWine196(user.id, wine, place, rating, row196.current ?? (drops ? mine202?.id : undefined), new201.current).catch((): SaveResult196 => ({ ok: false }));
    if (ok) row196.current = id;
    void told?.(ok ? id : null, was); if (ok && rating !== null) { dropScore202(draft202.owner, draft202.id); setSaid202(own ?? after202(own202, rating, new Date().toISOString())); }
    const lost = ok && was && rating !== null && !drops ? lostScore202(was, rating) : null, line = !ok ? null : drops ? 'Hemos quitado tu número.' : lost !== null ? `Hemos quitado tu ${lost}.` : null;
    if (!ok && !here201.current && Capacitor.isNativePlatform() && localAccount198() === user.id) { toast.error(`No sabemos si se ha guardado «${wine.name}». Míralo en Mis vinos.`); return; }
    setState(ok ? { phase: 'saved', place, already, line, unsaved } : { phase: 'error', asking, number });
    if (ok && Capacitor.isNativePlatform()) savedIn212(user.id, already?.status ?? place);
    if (ok) onSaved?.(place);
  };
  if (state.phase === 'saved') return <div className="rounded-2xl bg-emerald-50 px-4 py-3" role="status" data-testid="save-done142">
    <p className="flex items-center gap-2 text-sm font-semibold text-emerald-900"><Check className="h-5 w-5 shrink-0" aria-hidden="true" />{state.already ? already196(state.already) : saved[state.place]}{state.place === 'tasted' && said202?.score ? `. Tu nota es ${said202.score.value}` : ''}</p>
    {(state.line || state.unsaved) && <p className="mt-1 text-sm leading-5 text-stone-800" data-testid="save-line202">{[state.line, unsavedText202(state.unsaved?.score, '', said202?.state)].filter(Boolean).join(' ')}</p>}
    <button type="button" className="min-h-11 text-sm font-semibold text-red-900 underline underline-offset-2" onClick={() => { const at = state.already?.status ?? state.place; navigate(at === 'collection' ? '/my-wines' : `/my-wines/${at}`); }}>Ver mis vinos</button>
    {/* 192: to change the answer or write something the person had to leave the sheet and find the wine again. */}
    {user && <span className="flex flex-wrap gap-x-5">
      {state.place === 'tasted' && <button type="button" className="min-h-[44px] text-sm font-semibold text-red-900 underline underline-offset-2" onClick={() => { setNote192(null); setState({ phase: 'rating' }); }} data-testid="save-rate-again192">Cambiar mi valoración</button>}
      {/* 202: a face is an answer; the number, for whoever wants it, was only behind «Cambiar mi valoración». */}
      {state.place === 'tasted' && said202?.state && !said202.score && Capacitor.isNativePlatform() && (state.unsaved
        ? <button type="button" className="min-h-[44px] text-sm font-semibold text-red-900 underline underline-offset-2" onClick={() => void save('tasted', state.unsaved!)} data-testid="save-number202">Guardar {state.unsaved.score}</button>
        : <button type="button" className="min-h-[44px] text-sm font-semibold text-red-900 underline underline-offset-2" onClick={() => { setNote192(null); setState({ phase: 'rating', number: true }); }} data-testid="save-number202">Ponerle mi número</button>)}
      {(note192 === null || note192 === 'loading') && <button type="button" disabled={note192 === 'loading'} className="min-h-[44px] text-sm font-semibold text-red-900 underline underline-offset-2 disabled:opacity-60" onClick={() => void openNote192()} data-testid="save-note192">Escribir mis apuntes</button>}</span>}
    {note192 === 'error' && <p className="text-xs leading-5 text-red-800">No hemos podido abrir tus apuntes. Los tienes en Mis vinos.</p>}
    {note192 && typeof note192 === 'object' && <div className="mt-2 rounded-xl bg-white"><NativeWineNote139 key={note192.id} wineId={note192.id} initial={note192.note} /></div>}
  </div>;
  // 151: each answer carries its own colour. 202: four of them, and their own number, in the piece every place shares.
  if (asking202) return <div className={panel151} data-testid="save-rating142">
    <p className="mb-3 text-lg font-bold leading-6 text-white">¿Qué te pareció?{other202?.state && <span className="mt-1 block text-sm font-normal leading-5 text-white/85" data-testid="save-other202">{ownText202(other202).replace(/^./, first => first.toUpperCase())}. Si este te ha parecido distinto, dilo aquí.</span>}</p>
    <RateOwn202 own={own202} start={typeof state.number === 'number' ? state.number : other202?.score?.value ?? null} again asked={state.number !== undefined} draft={draft202} busy={state.phase === 'saving'} failed={state.phase === 'error'} dark onSay={(said, unsaved) => void save('tasted', said, unsaved)} />
    <button type="button" className="mt-1 min-h-11 text-sm text-white/85 underline underline-offset-2" disabled={state.phase === 'saving'} onClick={() => void save('tasted')}>Guardar sin valorar</button>
  </div>;
  // 151: «el siguiente paso me pasa desapercibido: todo es del mismo color y no veo los botones» (13-nov). The three
  // choices were white boxes on a white sheet. They now sit in the one dark block of the sheet, under a title that
  // says what to do; the three stay equal (144: a single filled one read as already chosen).
  return <div className={panel151} data-testid="save-choice142" data-panel151>
    <p className="text-lg font-bold leading-6 text-white">¿Qué haces con este vino?</p>
    <p className="mt-0.5 text-sm leading-5 text-white/80">Guárdalo. Si ya lo has probado, nos dices qué te pareció.</p>
    <div className={grid156}>{places.map(([place, Icon, label]) =>
      <button key={place} type="button" disabled={state.phase === 'saving'} data-testid={`save-${place}142`}
        className="flex min-h-[5.25rem] flex-col items-center justify-start gap-1.5 rounded-xl bg-white px-1 pb-1.5 pt-2.5 text-center text-xs font-semibold leading-4 text-stone-950 disabled:opacity-60 active:bg-stone-100 [html.matchrim-accessibility-text_&]:min-h-14 [html.matchrim-accessibility-text_&]:justify-center [html.matchrim-accessibility-text_&]:px-2 [html.matchrim-accessibility-text_&]:py-3 [html.matchrim-accessibility-text_&]:[overflow-wrap:anywhere]"
        onClick={() => place === 'tasted' ? setState({ phase: 'rating' }) : place === 'wishlist' && onWishlist && user ? onWishlist() : void save(place)}>
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-red-900/10 text-red-900 [html.matchrim-accessibility-text_&]:hidden">{state.phase === 'saving' && busy144 === place ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> : <Icon className="h-5 w-5" aria-hidden="true" />}</span>{label}</button>)}</div>
    {state.phase === 'error' && <p role="alert" className="mt-2 rounded-lg bg-white px-3 py-2 text-sm text-red-800">No se ha podido guardar. Comprueba la conexión e inténtalo de nuevo.</p>}
  </div>;
};
