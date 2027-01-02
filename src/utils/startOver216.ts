// 216 (owner: «quiero saber cómo resetear mi app y volver a empezar»). «Empezar de cero», the phone's half that needs nobody: what the app keeps on this phone, what of it goes with each
// choice, and the mark that lets it go on if it is cut. The server's half is in supabase/functions/matchrim-start-over; what joins both, in services/startOver216.
// It is read on opening the app and by the queues that send what was left to be saved, so it asks nothing of the rest of the app.

/** `taste`: the test and what was said of the wines. `all`: as the first day, with the same account. */
export type Choice216 = 'taste' | 'all';
type Goes216 = 'both' | 'all' | 'never';
/** `phone`: one for the whole phone, of whoever is signed in. `owner`: it carries the account in its name. `each`: it is looked at inside (EACH216). `start`: all that start like this. */
type Whose216 = 'phone' | 'owner' | 'start' | 'each';
type Kept216 = { key: string; goes: Goes216; whose: Whose216; /** This session's store, or the phone's file store; the usual one if it says nothing. */ in?: 'session' | 'files'; /** What was answered before signing in and stands for the account. */ guest?: string };

// Everything the app keeps on the phone, in one place. Something new that is not here makes scripts/check-matchrim-216-empezar fail: what nobody remembered would come back after starting over.
export const KEPT216: readonly Kept216[] = [
  // What was said, and what came out of it.
  ...['matchrim_quiz_result', 'matchrim_quiz_answers', 'matchrim_test_completed', 'matchrim.anonymous_test196.v1', 'matchrim.home192.v1', 'matchrim.aromas164.v1', 'matchrim.aromas_offered191.v1', 'matchrim.cata185.v1'].map(key => ({ key, goes: 'both', whose: 'phone' }) as const),
  ...['matchrim.quiz_progress198.', 'matchrim.aside198.', 'matchrim.cellar198.', 'matchrim.score_draft202.', 'matchrim.taste_missed200.'].map(key => ({ key, goes: 'both', whose: 'owner' }) as const),
  { key: 'matchrim.affinity_feedback.', goes: 'both', whose: 'start' },
  // With «taste», the wine stays and what was said of it goes; with «all», both.
  { key: 'matchrim.pending_save160', goes: 'both', whose: 'each', in: 'session' },
  ...['matchrim.pending_retry196', 'matchrim.ordered207.', 'matchrim.scanned_wines.v1', 'matchrim.home_wines.v1'].map(key => ({ key, goes: 'both', whose: 'each' }) as const),
  // The wines, the places, the lists and the people.
  { key: 'matchrim.scan_history.v1', goes: 'all', whose: 'phone' }, { key: 'matchrim.dinner_place198', goes: 'all', whose: 'phone' }, { key: 'matchrim.signed_out_wine_draft134', goes: 'all', whose: 'phone', in: 'session' },
  ...['matchrim.note_draft198.', 'matchrim.last_reading198.', 'matchrim.import199.', 'matchrim.reminders207.', 'matchrim.pending_menu166.', 'matchrim.saved_menus.v1.', 'matchrim:company206:', 'matchrim.first_steps158:', 'matchrim.first_wines191.', 'matchrim.onboarding.local-events.v2:', 'matchrim.places216.']
    .map(key => ({ key, goes: 'all', whose: 'owner' }) as const),
  { key: 'matchrim.intent159:', goes: 'all', whose: 'owner', guest: 'anonymous' }, { key: 'matchrim:level188:', goes: 'all', whose: 'owner', guest: 'guest' },
  // What was talked with aiRIM says the taste that is being erased, and it goes with each new question.
  { key: 'matchrim.airim_messages135:', goes: 'both', whose: 'owner', in: 'session' }, ...['matchrim.airim_ask197:', 'matchrim.airim_draft136:'].map(key => ({ key, goes: 'all', whose: 'owner', in: 'session' }) as const),
  ...['matchrim.kept198', 'matchrim-own-photos133', 'matchrim.restaurant91', 'matchrim.readings216'].map(key => ({ key, goes: 'all', whose: 'owner', in: 'files' }) as const),
  // Of the phone and not of the person, public answers of the shop, or (pending_save203) of whoever is still making an account on this phone. The tour of the first day is not seen again: it would cover the offer of doing the test.
  ...['matchrim.local_profile_owner.v1', 'matchrim.locale', 'matchrim.pending_save203', 'matchrim.scan_privacy_notice.openai-local.v4', 'matchrim.scan_privacy_notice.v2', 'matchrim.store_search.v2', 'matchrim.store_batch.v2', 'matchrim.store_batch_off.v1', 'matchrim.store_browse.v1', 'matchrim.store_detail.v1', 'matchrim.store_detail.v2',
    'matchrim.usual_price.v1', 'matchrim.wine_types154', 'matchrim.shared211', 'matchrim.gone216'].map(key => ({ key, goes: 'never', whose: 'phone' }) as const),
  { key: 'matchrim.onboarding.v2:', goes: 'never', whose: 'owner' }, { key: 'matchrim.start_over216.', goes: 'never', whose: 'owner' },
  { key: 'matchrim.healed199', goes: 'never', whose: 'phone', in: 'session' }, { key: 'matchrim:asset-reload:', goes: 'never', whose: 'start', in: 'session' },
];

type Box = Pick<Storage, 'length' | 'key' | 'getItem' | 'setItem' | 'removeItem'>;
const box216 = (where: Kept216['in']): Box | null => { try { return (where === 'session' ? globalThis.sessionStorage : globalThis.localStorage) ?? null; } catch { return null; } };
const names = (box: Box) => Array.from({ length: box.length }, (_, index) => box.key(index)).filter((key): key is string => key !== null);
/** Whoever the phone keeps things for now: what does not say whose it is, is theirs. */
const here216 = (owner: string) => { try { return globalThis.localStorage?.getItem('matchrim.local_profile_owner.v1') === owner; } catch { return false; } };
/** A name with the account in it, wherever it goes: «…last_reading198.wine-menu.<account>», «…note_draft198.<account>.<wine>». */
const names216 = ({ key, whose, guest }: Kept216, owner: string, mine: boolean) => (name: string) => whose === 'start' ? mine && name.startsWith(key) : whose === 'phone' ? mine && name === key
  : name.startsWith(key) && (name.slice(key.length).split('.').includes(owner) || (mine && guest !== undefined && name === `${key}${guest}`));

type Scope216 = { owner: string; choice: Choice216; untasted: boolean; mine: boolean; since?: number };
// Their session can end half-way, and they go on without an account: they do the test again, they keep a place, they read a list. On signing in, all that joins the account, and it is not what
// they asked to erase: each thing that says it is later than the order stays. Only these join it (matchrimLocalOwner), and the wine that was waiting for them to sign in.
const JOINS216 = ['matchrim.anonymous_test196.v1', 'matchrim.quiz_progress198.', 'matchrim.last_reading198.', 'matchrim.pending_menu166.', 'matchrim.saved_menus.v1.', 'matchrim.places216.', 'matchrim.signed_out_wine_draft134'];
const later = (item: unknown, since?: number): boolean => since !== undefined && object(item) && [item.at, item.savedAt].some(at => typeof at === 'number' && at > since);
const joined216 = (kept: unknown, since: number): unknown => { const some = (list: unknown[]) => { const left = list.filter(item => later(item, since)); return left.length === list.length ? list : left; };
  if (Array.isArray(kept)) return some(kept); if (!object(kept) || !Array.isArray(kept.places)) return later(kept, since) ? kept : null; const places = some(kept.places); return !places.length ? null : places === kept.places ? kept : { places }; };
/** What of a wine comes from the test, among its details: the name of their taste and how well it fitted. */
const FITTED216 = new Set(['matchrim_code', 'matchrim_affinity_raw', 'matchrim_affinity_confidence', 'matchrim_affinity_model', 'affinity_reason', 'matchrim_reference_style110']);
const plain = (details: unknown): unknown => object(details) ? Object.fromEntries(Object.entries(details).filter(([key]) => !FITTED216.has(key))) : details;
type Bag = Record<string, unknown>;
const object = (value: unknown): value is Bag => Boolean(value) && typeof value === 'object' && !Array.isArray(value);
/** A wine that was still to be saved: without what was said of it, in the place where it was going. */
const unfitted = (wine: unknown): unknown => object(wine) && object(wine.seen201) ? { ...wine, seen201: { ...wine.seen201, details: plain(wine.seen201.details) } } : wine;
const waiting = (kept: unknown, { choice, untasted, since }: Scope216, his: (item: Bag) => boolean) => ([] as unknown[]).concat(kept ?? []).filter(object).flatMap(item => !his(item) || later(item, since) ? [item] : choice === 'all' ? [] : [{ ...item, ...(item.wine === undefined ? {} : { wine: unfitted(item.wine) }), rating: null, ...(untasted && item.place === 'tasted' ? { place: 'wishlist' } : {}) }]);
// What mixes people, or wines with opinions: what is left of it, or null if nothing is.
const EACH216: Record<string, (kept: unknown, scope: Scope216) => unknown> = {
  'matchrim.pending_save160': (kept, scope) => waiting(kept, scope, item => scope.mine && (!item.owner || item.owner === scope.owner)),
  'matchrim.pending_retry196': (kept, scope) => waiting(kept, scope, item => item.owner === scope.owner),
  // The wine they asked for and had not told of, or had and it was still to be sent: with «taste», it is asked about again.
  'matchrim.ordered207.': (kept, { choice }) => choice === 'all' || !Array.isArray(kept) ? null : kept.filter(object).map(({ waits: _waits, estimate: _estimate, ...order }) => ({ ...order, ...(order.details === undefined ? {} : { details: plain(order.details) }), estimate: null, said: false })),
  'matchrim.scanned_wines.v1': (kept, { owner, choice }) => { if (!object(kept)) return null; const { [owner]: mine, ...others } = kept; return choice === 'all' || !Array.isArray(mine) ? others : { ...others, [owner]: mine.filter(object).map(({ catalogue: _catalogue, ...wine }) => ({ ...wine, score: null })) }; },
  'matchrim.home_wines.v1': (kept, { owner }) => { if (!object(kept)) return null; const { [owner]: _mine, ...others } = kept; return others; },
};
const nothing = (value: unknown) => value === null || (Array.isArray(value) ? value.length === 0 : object(value) && Object.keys(value).length === 0);
const parsed = (text: string | null): unknown => { try { return JSON.parse(text ?? 'null'); } catch { return null; } };

/** What of the phone has to change, with what it will say then (null: it goes). Nothing is touched. */
const changes216 = (owner: string, choice: Choice216, untasted: boolean, since?: number): Array<{ box: Box; name: string; text: string | null }> => { const scope: Scope216 = { owner, choice, untasted, mine: here216(owner), since };
  return KEPT216.filter(({ goes, in: where }) => where !== 'files' && (goes === 'both' || (goes === 'all' && choice === 'all'))).flatMap(kept => { const box = box216(kept.in), each = EACH216[kept.key]; if (!box) return [];
    return names(box).filter(!each ? names216(kept, owner, scope.mine) : kept.key.endsWith('.') ? name => name === `${kept.key}${owner}` : name => name === kept.key).flatMap(name => { const joins = since !== undefined && JOINS216.includes(kept.key); if (!each && !joins) return [{ box, name, text: null }];
      const before = box.getItem(name), had = parsed(before), left = each ? each(had, scope) : joined216(had, since!), text = nothing(left) ? null : left === had ? before : JSON.stringify(left); return text === before ? [] : [{ box, name, text }]; }); }); };
/** What is still to go from the phone, by name. `since`: what joined the account later than that stays. */
export const leftHere216 = (owner: string, choice: Choice216, untasted = false, since?: number): string[] => { try { return changes216(owner, choice, untasted, since).map(({ name }) => name); } catch { return []; } };
/** At once, without waiting for anything: on opening the app it goes before the first screen. False if something has stayed. */
export const cleanHere216 = (owner: string, choice: Choice216, untasted = false, since?: number): boolean => { try {
  for (const { box, name, text } of changes216(owner, choice, untasted, since)) { if (text !== null) try { box.setItem(name, text); continue; } catch { /* no room even for less: it goes whole */ } box.removeItem(name); }
  return leftHere216(owner, choice, untasted, since).length === 0; } catch { return false; } };

/** `server`: it was asked for and it is not known to be done. `phone`: the account is clean; this phone, not yet. `done`: only the screen from the beginning is missing. */
export type Mark216 = { at: number; choice: Choice216; untasted: boolean; step: 'server' | 'phone' | 'done'; /** The label photos of their wines: once the wines are gone nobody knows whose they were. */ photos: string[]; /** What is said at the end. */ told: string; tries: number; /** When it was asked for, if they have gone on without an account since then: what they said later is not erased. */ since?: number };
const MARK = 'matchrim.start_over216.', MINUTE = 60_000, DAY = 24 * 60 * MINUTE;
/** What they asked for half an hour ago goes on by itself. Later it is asked again: meanwhile they may have saved wines from another phone. */
const GOES_ON = 30 * MINUTE;
/** A mark never holds for ever what is waiting to be saved, whatever the clock says. */
const HOLDS: Record<Mark216['step'], number> = { server: DAY, phone: 30 * DAY, done: 10 * MINUTE };
const away = (mark: Mark216, now: number) => Math.abs(now - mark.at);
const markOf = (text: string | null): Mark216 | null => { const kept = parsed(text); if (!object(kept) || typeof kept.at !== 'number' || !Number.isFinite(kept.at) || (kept.choice !== 'taste' && kept.choice !== 'all') || !['server', 'phone', 'done'].includes(kept.step as string)) return null;
  return { at: kept.at, choice: kept.choice, untasted: kept.untasted === true && kept.choice === 'taste', step: kept.step as Mark216['step'], photos: Array.isArray(kept.photos) ? kept.photos.filter((id): id is string => typeof id === 'string') : [], told: typeof kept.told === 'string' ? kept.told.slice(0, 300) : '', tries: typeof kept.tries === 'number' ? kept.tries : 0, ...(typeof kept.since === 'number' && Number.isFinite(kept.since) ? { since: kept.since } : {}) }; };
export const readMark216 = (owner: string | null | undefined): Mark216 | null => { if (!owner) return null; try { return markOf(globalThis.localStorage?.getItem(MARK + owner) ?? null); } catch { return null; } };
export const writeMark216 = (owner: string, mark: Mark216): boolean => { try { globalThis.localStorage.setItem(MARK + owner, JSON.stringify(mark)); return readMark216(owner) !== null; } catch { return false; } };
export const clearMark216 = (owner: string) => { try { globalThis.localStorage?.removeItem(MARK + owner); } catch { /* it stops counting by itself */ } };
/** They sign in and what they did without an account joins theirs: from now on the mark says when it was asked for, which every step writes again. */
export const spare216 = (owner: string) => { const mark = readMark216(owner); if (mark && mark.since === undefined) writeMark216(owner, { ...mark, since: mark.at }); };
export const goesOn216 = (mark: Mark216, now = Date.now()): boolean => away(mark, now) < GOES_ON;
/** While somebody is starting over, nothing of theirs that was waiting is sent: it would be back a moment after being deleted. */
export const holds216 = (owner: string | null | undefined, now = Date.now()): boolean => { const mark = readMark216(owner); return mark !== null && away(mark, now) < HOLDS[mark.step]; };

/** On opening the app, before anything is drawn. What was on screen when it ended may have written its old lists again: once the account is clean they go once more, and nobody sees them.
 *  It gives back what there is to say, if it has just ended. */
export const wakeStartOver216 = (now = Date.now()): string | null => { let told: string | null = null; try { const box = box216(undefined); if (!box) return null;
  for (const name of names(box).filter(key => key.startsWith(MARK))) { const owner = name.slice(MARK.length), mark = markOf(box.getItem(name)); if (!mark || away(mark, now) > 30 * DAY) { box.removeItem(name); continue; }
    if (mark.step === 'server') continue;
    // «done» is for the screen that comes right after. If it never came and they went on, what they have said since then is theirs.
    if (mark.step === 'phone' || away(mark, now) < 2 * MINUTE) cleanHere216(owner, mark.choice, mark.untasted, mark.since);
    if (mark.step === 'done') { box.removeItem(name); if (here216(owner) && away(mark, now) < HOLDS.done) told = mark.told || null; } } } catch { /* the phone keeps nothing: nor is there anything to clean */ }
  return told; };

/** What there really is, as the server counts it, and what only this phone has. */
export type Counts216 = { wines: number; collection: number; tasted: number; wishlist: number; rejected: number; rated: number; notes: number; tests: number };
export type Here216 = { places: number; menus: number; readings: number; people: number };
const many = (count: number, one: string, more: string) => `${count} ${count === 1 ? one : more}`;
const some = (...parts: Array<[count: number, one: string, more: string]>) => parts.filter(([count]) => count > 0).map(([count, one, more]) => many(count, one, more));
export const listed216 = (parts: readonly string[]): string => parts.length < 2 ? parts[0] ?? '' : `${parts.slice(0, -1).join(', ')} y ${parts[parts.length - 1]}`;
const mine = (parts: string[], test: boolean) => listed216([...(parts.length ? [parts[0].startsWith('1 ') ? `tu ${parts[0].slice(2)}` : `tus ${parts[0]}`, ...parts.slice(1)] : []), ...(test ? ['tu test'] : [])]);
const states = ({ collection, tasted, wishlist }: Counts216) => { const parts = some([collection, 'en casa', 'en casa'], [tasted, 'probado', 'probados'], [wishlist, 'por probar', 'por probar']); return parts.length ? ` (${parts.join(', ')})` : ''; };
/** Under each choice: what goes and what stays. */
export const tasteWords216 = (counts: Counts216): string => { const { wines, rated, tests } = counts, goes = [...(tests ? ['tu test'] : []), ...(rated ? [`lo que has dicho de ${many(rated, 'vino', 'vinos')}`] : [])];
  return `${goes.length ? `Borramos ${listed216(goes)}, y los aromas y las catas que hayas marcado.` : 'No tienes test ni opiniones guardadas. Borramos los aromas y las catas que hayas marcado.'} ${wines ? `${wines === 1 ? 'Tu vino' : `Tus ${wines} vinos`}, tus apuntes, tus sitios y tus cartas se quedan.` : 'Tus sitios y tus cartas se quedan.'}`; };
export const allWords216 = (counts: Counts216, here: Here216): string => { const parts = some([counts.wines, 'vino', 'vinos'], [counts.notes, 'apunte', 'apuntes'], [here.places, 'sitio', 'sitios'], [here.menus, 'carta guardada', 'cartas guardadas'], [here.readings, 'foto o carta leída', 'fotos y cartas leídas'], [here.people, 'acompañante', 'acompañantes']);
  if (counts.wines) parts[0] += states(counts);
  return `${parts.length || counts.tests ? `Borramos ${mine(parts, counts.tests > 0)}, y lo demás que Matchrim recuerda de ti en este iPhone.` : 'Borramos lo que Matchrim recuerda de ti en este iPhone.'} Tu cuenta sigue: entras con el mismo correo.`; };
/** The last question, with the real numbers of this moment. */
export const question216 = (choice: Choice216, counts: Counts216, here: Here216, untasted = false): string => {
  const parts = choice === 'taste' ? some([counts.rated, 'opinión', 'opiniones']) : some([counts.wines, 'vino', 'vinos'], [counts.rated, 'opinión', 'opiniones'], [counts.notes, 'apunte', 'apuntes'], [here.places, 'sitio', 'sitios'], [here.menus, 'carta guardada', 'cartas guardadas'], [here.readings, 'foto o carta leída', 'fotos y cartas leídas'], [here.people, 'acompañante', 'acompañantes']);
  const what = mine(parts, counts.tests > 0), moved = choice === 'taste' && untasted && counts.tasted ? ` ${counts.tasted === 1 ? 'El vino' : `Los ${counts.tasted} vinos`} de Probados ${counts.tasted === 1 ? 'pasará' : 'pasarán'} a Por probar.` : '';
  return `¿Borrar ${what || (choice === 'taste' ? 'los aromas y las catas que hayas marcado' : 'lo que Matchrim recuerda de ti en este iPhone')}?${moved} No se puede deshacer.`; };
/** Only once it has been looked at again in the account. */
export const told216 = (choice: Choice216, counts: Counts216): string => { const parts = choice === 'taste' ? some([counts.rated, 'opinión', 'opiniones']) : some([counts.wines, 'vino', 'vinos'], [counts.rated, 'opinión', 'opiniones']), all = [...parts, ...(counts.tests ? ['tu test'] : [])];
  return all.length ? `Listo: ${listed216(all)} ${parts.length === 1 && !counts.tests && parts[0].startsWith('1 ') ? (parts[0].endsWith('vino') ? 'borrado' : 'borrada') : parts.length === 1 && !counts.tests && choice === 'taste' ? 'borradas' : !parts.length ? 'borrado' : 'borrados'}.` : 'Listo: ya puedes empezar de cero.'; };

/** One wine that leaves Mis vinos leaves nothing of it on the phone: its aromas and its tasting went on counting in Perfil. */
export const forgetWine216 = (owner: string | null, wineId: string) => { try { for (const key of ['matchrim.aromas164.v1', 'matchrim.aromas_offered191.v1', 'matchrim.cata185.v1']) { const kept = parsed(globalThis.localStorage?.getItem(key) ?? null); if (!object(kept) || !(wineId in kept)) continue;
  const { [wineId]: _gone, ...others } = kept; if (nothing(others)) globalThis.localStorage.removeItem(key); else globalThis.localStorage.setItem(key, JSON.stringify(others)); }
  if (owner) globalThis.localStorage?.removeItem(`matchrim.score_draft202.${owner}.${wineId}`); } catch { /* only the summary of Perfil is not exact */ } };
