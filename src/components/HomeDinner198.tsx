import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Loader2, MessageCircle, Plus, Wine, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { card150 } from '@/components/Relief150';
import { NativeWinePhoto98 } from '@/components/NativeWinePhoto98';
import { useAuth } from '@/contexts/AuthContext';
import { useHomeWines198 } from '@/hooks/useHomeWines198';
import { useRatedWines157 } from '@/hooks/useRatedWines157';
import { loadMatchrimScanProfile } from '@/services/matchrimScanProfile';
import { askAiRim197 } from '@/utils/airimDraft194';
import { againIfAway198 } from '@/utils/away198';
import { savedType198 } from '@/utils/ownIdentity198';
import { cellarScore198, scoreWords198 } from '@/utils/cellarScore198';
import { addDish198, buyQuestion198, DISHES198, dinnerChanged198, dinnerNow198, dinnerOver198, dinnerWith198, dishesToAsk198, dishRows198, HOME_LIMIT198, homeRows198, keepDinner198, NO_DINNER198, pendingDishes198, readDinner198, type Dinner198, type HomeRow198 } from '@/utils/homeWines198';
import { invokeEdgeFunction } from '@/utils/invokeEdgeFunction';
import { offline198 } from '@/utils/keptSession198';
import { opinion202, type Opinion202 } from '@/utils/ownScore202';
import { entryOpinion202, order202, ownText202 } from '@/utils/ownShow202';
import { useOwnWinePhoto133 } from '@/utils/ownWinePhoto133';
import { winerimRejected198 } from '@/utils/rejectedSheet198';
import { pairReason182 } from '@/utils/restaurantDisplay182';
import { planRestaurantRanking91, runRestaurantRanking91 } from '@/utils/restaurantRanking91';
import { estimateListing139, storeScore139 } from '@/utils/storeListing139';
import { safeWineImageUrl98 } from '@/utils/wineImage98';
import { guessWineType154 } from '@/utils/wineTypeGuess154';

const wide = 'h-auto min-h-[48px] w-full gap-2 whitespace-normal px-[12px] py-[10px] [overflow-wrap:anywhere]';
const BANDS = { strong: ['Muy buena pareja', 'bg-emerald-700 text-white'], possible: ['Buena opción', 'bg-amber-100 text-amber-900'], uncertain: ['Faltan datos para valorarlo', 'bg-stone-200 text-stone-700'] } as const;
const said = (failure: unknown) => { const { message = '', errorCode = '' } = (failure ?? {}) as { message?: string; errorCode?: string | null }, text = `${errorCode ?? ''} ${message}`;
  return offline198() || /load failed|failed to fetch|network|failed to send|conectar/i.test(text) ? 'No se ha podido conectar. Comprueba tu conexión y vuelve a intentarlo.'
    : /unauthorized|401/i.test(text) ? 'Tu sesión ha caducado. Entra otra vez para seguir.'
      : /rate_limited|429/i.test(text) ? 'Has hecho muchas consultas seguidas. Espera un poco y vuelve a intentarlo.'
        : /timeout|tiempo/i.test(text) ? 'Ha tardado demasiado. Vuelve a intentarlo.' : 'Ahora mismo no podemos elegir. Vuelve a intentarlo en un momento.'; };
const bottles = (count: number) => count === 1 ? 'Tienes 1 botella' : `Tienes ${count} botellas`;
const mood = (own: Opinion202 | null, score: number | null | undefined) => own?.state === 'love' || own?.state === 'liked' || (!own && typeof score === 'number' && score >= 65) ? 'bg-emerald-50 text-emerald-900' : own?.state === 'not_for_me' ? 'bg-amber-50 text-amber-900' : 'bg-stone-100 text-stone-700';

const Bottle = ({ home, photo }: { home: HomeRow198; photo?: string | null }) => { const own = useOwnWinePhoto133(home.wine.id, !home.wine.image_url);
  return <NativeWinePhoto98 src={home.wine.image_url || own || photo} ownedCapture name={home.wine.name} type={savedType198(home.wine.place_details) ?? guessWineType154(home.wine.name, home.wine.grape_varieties)} className="h-[104px] w-[72px] !rounded-xl !bg-stone-100" />; };

/** 198 (119): eating at home. Write the dish and choose among the bottles at home. */
export const HomeDinner198 = () => {
  const { user } = useAuth(), owner = user?.id ?? null, navigate = useNavigate(), id = useId();
  const { wines, failed, again } = useHomeWines198(owner), cellar = useMemo(() => wines ? homeRows198(wines) : null, [wines]), rows = cellar?.rows ?? null, others = cellar?.others ?? [];
  const [dinner, setDinner] = useState<Dinner198>(() => readDinner198(owner)), [dish, setDish] = useState(''), [need, setNeed] = useState(false);
  const [busy, setBusy] = useState(false), [progress, setProgress] = useState(''), [error, setError] = useState('');
  const field = useRef<HTMLInputElement>(null), heading = useRef<HTMLHeadingElement>(null), request = useRef<AbortController | null>(null);
  // 204: the first dish of a round, once its answer is on screen. The page went to the general title, and with a second dish the wines of the first one were what stayed in sight.
  const answer = useRef<HTMLElement>(null), [landed204, setLanded204] = useState<{ dish: string } | null>(null);
  useEffect(() => { if (!landed204) return; const titles = [...(answer.current?.querySelectorAll<HTMLElement>('[data-dish204]') ?? [])], at = titles.findIndex(title => title.dataset.dish204 === landed204.dish), title = at > 0 ? titles[at] : heading.current;
    title?.scrollIntoView({ block: 'start', behavior: 'smooth' }); title?.focus({ preventScroll: true }); }, [landed204]);
  useEffect(() => () => request.current?.abort(), []);
  useEffect(() => { const seen = () => { if (document.visibilityState === 'visible') setDinner(current => dinnerOver198(current) && !request.current ? NO_DINNER198 : current); }; // left open since yesterday
    document.addEventListener('visibilitychange', seen); return () => document.removeEventListener('visibilitychange', seen); }, []);
  const put = (next: Dinner198) => { setDinner(next); keepDinner198(owner, next); };
  /** The dishes with what is written in the box, or null: then it asks for it. */
  const withTyped = () => { const dishes = addDish198(dinner.dishes, dish); if (dishes.length) { setNeed(false); setDish(''); return dishes; } setNeed(true); field.current?.focus(); return null; };
  const ask = (dishes: readonly string[]) => { askAiRim197(owner, buyQuestion198(dishes)); navigate('/inteligencia-liquida'); };
  const choose = async () => { if (request.current) return; const dishes = withTyped(); if (!dishes) return;
    let current: Dinner198 = { ...dinner, dishes }; put(current); if (!rows?.length) { if (rows) ask(dishes); return; }
    field.current?.blur(); setError(''); setProgress(''); setLanded204(null); setBusy(true); const controller = new AbortController(), { signal } = controller, todo = dishesToAsk198(current, rows); request.current = controller;
    // One question per dish: asked together, the server answers twelve pairs at most and a dish could be left without a word.
    try { for (const [index, one] of todo.entries()) { const food = dishRows198([one]), say = (done: number, total: number) => setProgress([todo.length > 1 ? `${one} (${index + 1} de ${todo.length})` : '', total > 1 ? `parte ${Math.min(done + 1, total)} de ${total}` : ''].filter(Boolean).join(' · '));
        const run = () => runRestaurantRanking91(planRestaurantRanking91(food, rows.map(row => row.row), { selectedFoodId: food[0].id, service: 'any' }), signal, (body, stop) => invokeEdgeFunction('restaurant-workspace91', body, stop), say);
        const found = await againIfAway198(run, signal); if (signal.aborted) return; current = dinnerWith198(current, one, rows, found.pairs); put(current);
        if (!index) setLanded204({ dish: one }); }
    } catch (failure) { if (!signal.aborted) setError(said(failure)); }
    finally { if (request.current === controller) { request.current = null; setBusy(false); } } };

  const now = useMemo(() => dinnerNow198(dinner, rows ?? []), [dinner, rows]), changed = rows ? dinnerChanged198(dinner, rows) : null, rated = useRatedWines157();
  // 202: with their own number, if they have given one.
  const ownOf = (home: HomeRow198): Opinion202 | null => entryOpinion202(rated, home.wine);
  // The person's own note of each wine shown: the same number as in «Mis vinos».
  const [notes, setNotes] = useState<{ profile: 'known' | 'missing' | 'unread' | null; scores: Record<string, number | null>; photos: Record<string, string | null> }>({ profile: null, scores: {}, photos: {} });
  const shownKey = [...new Set(now.flatMap(item => item.wines.map(wine => wine.home.key)))].join('\n'), [turn, setTurn] = useState(0);
  useEffect(() => { if (!owner || !shownKey || !rows) return; const controller = new AbortController(), { signal } = controller;
    void (async () => { const snapshot = await loadMatchrimScanProfile(owner, signal).catch(() => null); if (signal.aborted) return; setNotes(current => ({ ...current, profile: snapshot?.profile ? 'known' : snapshot?.status === 'missing' || snapshot?.status === 'invalid' ? 'missing' : 'unread' })); if (!snapshot?.profile) return;
      for (const key of shownKey.split('\n')) { const wine = rows.find(row => row.key === key)?.wine; if (!wine) continue; let score = cellarScore198(wine, snapshot), photo: string | null = null;
        if ((score === null || !wine.image_url) && !winerimRejected198(wine) && wine.producer?.trim()) { const match = await estimateListing139({ name: wine.name, producer: wine.producer, vintage: wine.vintage }, signal).catch(() => null);
          if (match?.kind === 'exact') { score ??= storeScore139(snapshot.profile, match.estimate.attributes); photo = safeWineImageUrl98(match.estimate.row.photo); } }
        if (signal.aborted) return; const value = score; setNotes(current => ({ ...current, scores: { ...current.scores, [key]: value }, photos: { ...current.photos, [key]: photo } })); } })();
    return () => controller.abort(); }, [owner, shownKey, rows, turn]);
  const rank = { strong: 0, possible: 1, uncertain: 2 }, liking = (home: HomeRow198) => order202(ownOf(home), notes.scores[home.key] ?? null);

  const full = dinner.dishes.length >= DISHES198;
  if (!owner) return <section className={`p-4 ${card150}`}><p className="text-sm leading-6 text-stone-700">Entra con tu cuenta para elegir entre los vinos que tienes en casa.</p>
    <Link to="/auth?redirect=/restaurante" className="mt-3 inline-flex min-h-11 items-center rounded-full bg-red-900 px-4 text-sm font-semibold text-white">Entrar</Link></section>;
  const waiting = busy && <div role="status" className={`mt-4 flex flex-wrap items-center gap-3 p-4 ${card150}`}><Loader2 aria-hidden="true" className="h-5 w-5 shrink-0 animate-spin" /><p className="min-w-0 flex-1 basis-40 text-sm leading-6 text-stone-800"><span className="font-semibold">Eligiendo entre tus vinos de casa…</span> {progress ? `${progress}.` : 'Suele tardar unos segundos.'}</p>
      <Button type="button" variant="outline" className="min-h-11" onClick={() => request.current?.abort()}>Cancelar</Button></div>;
  return <div data-testid="dinner-home198">
    <section className={`p-4 [html.matchrim-accessibility-text_&]:p-[12px] ${card150}`} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="text-base font-semibold text-stone-950">¿Qué vas a comer?</h2>
      {dinner.dishes.length > 0 && <ul className="mt-2 flex flex-wrap gap-2" aria-label="Lo que vas a comer">{dinner.dishes.map(item => <li key={item} className="max-w-full">
        <span className="flex min-h-11 items-center gap-1 rounded-full bg-stone-100 pl-4 text-sm font-semibold text-stone-900 [html.matchrim-accessibility-text_&]:rounded-2xl"><span className="min-w-0 [overflow-wrap:anywhere]">{item}</span>
          <button type="button" disabled={busy} aria-label={`Quitar ${item}`} className="flex h-11 w-11 shrink-0 items-center justify-center text-stone-600 disabled:opacity-50" onClick={() => put({ ...dinner, dishes: dinner.dishes.filter(other => other !== item) })}><X aria-hidden="true" className="h-4 w-4" /></button></span></li>)}</ul>}
      <form onSubmit={event => { event.preventDefault(); void choose(); }}>
        <label className="mt-2 block text-sm leading-6 text-stone-600" htmlFor={`${id}-dish`}>{full ? `${DISHES198} platos es el máximo. Quita uno si quieres añadir otro.` : dinner.dishes.length ? 'Puedes añadir otro plato.' : 'Escribe el plato y elegimos entre tus botellas.'}</label>
        {!full && <Input id={`${id}-dish`} ref={field} value={dish} onChange={event => { setDish(event.target.value); setNeed(false); }} placeholder={dinner.dishes.length ? 'Otro plato' : 'Ej. Cordero asado'} maxLength={200} autoComplete="off" enterKeyHint="go" disabled={busy} aria-invalid={need || undefined} className="mt-1 h-auto min-h-11 w-full bg-white text-base text-stone-950" />}
        {dish.trim() && <button type="button" className="flex min-h-11 items-center gap-1 text-sm font-semibold text-red-900 underline underline-offset-4" onClick={() => { put({ ...dinner, dishes: addDish198(dinner.dishes, dish) }); setDish(''); field.current?.focus(); }}><Plus aria-hidden="true" className="h-4 w-4 shrink-0" />Añadirlo y escribir otro</button>}
        {need && <p role="alert" className="mt-2 text-sm text-red-800">Escribe antes qué vas a comer.</p>}
        {rows && rows.length > 0 && <Button type="submit" disabled={busy} data-testid="dinner-choose198" className={`${wide} mt-3 bg-red-900 text-white hover:bg-red-950`}><Wine aria-hidden="true" className="h-4 w-4 shrink-0" />{rows.length === 1 ? '¿Le va el vino que tengo en casa?' : `Elegir entre mis ${(wines?.length ?? 0) >= HOME_LIMIT198 ? 'últimos ' : ''}${rows.length} vinos de casa`}</Button>}
      </form>
      {!rows && !failed && <p role="status" className="mt-3 text-sm text-stone-600">Mirando qué vinos tienes en casa…</p>}
      {failed && <div className="mt-3 flex flex-wrap items-center gap-x-3 text-sm text-stone-700"><p role="status">No hemos podido mirar tus vinos de casa.</p><button type="button" className="min-h-11 font-semibold text-red-900 underline underline-offset-4" onClick={again}>Reintentar</button></div>}
      {others.length > 0 && <p className="mt-3 text-sm leading-6 text-stone-600" data-testid="dinner-others198">No contamos con {others.slice(0, 3).join(', ')}{others.length > 3 ? ` y ${others.length - 3} más` : ''}: por el nombre no {others.length === 1 ? 'parece' : 'parecen'} vino.</p>}
      {rows?.length === 0 && <div className="mt-3" data-testid="dinner-none198"><p className="text-sm leading-6 text-stone-700">No tienes botellas de vino apuntadas en «Mis vinos › En bodega». Cuando guardes alguna, elegiremos entre las tuyas.</p>
        <Button type="button" className={`${wide} mt-3 bg-red-900 text-white hover:bg-red-950`} onClick={() => void choose()}><MessageCircle aria-hidden="true" className="h-4 w-4 shrink-0" />Preguntar a aiRIM qué vino comprar</Button></div>}
    </section>
    {error && <p role="alert" className="mt-4 rounded-2xl bg-red-50 p-4 text-sm leading-6 text-red-900">{error}</p>}
    {/* 204: under the answers once there is one: over them, the page jumped when it went. */}
    {!landed204 && waiting}
    {now.length > 0 && rows && rows.length > 0 && <section ref={answer} className="mt-6" aria-labelledby={`${id}-answer`} data-testid="dinner-answer198">
      <h2 ref={heading} id={`${id}-answer`} tabIndex={-1} className="scroll-mt-[calc(var(--matchrim-safe-top)+12px)] text-lg font-bold text-stone-950 outline-none">Qué abrir</h2>
      {changed && !busy && <p className="mt-1 text-sm leading-6 text-stone-600" data-testid="dinner-changed198">{changed === 'dishes' ? `Falta elegir para ${pendingDishes198(dinner).join(' y ')}.` : 'Tus vinos de casa han cambiado desde entonces. Vuelve a elegir para contar con todos.'}</p>}
      {notes.profile === 'missing' && <p className="mt-1 text-sm leading-6 text-stone-600">Aún no conocemos tus gustos. <Link to="/matchrim" className="inline-flex min-h-11 items-center font-semibold text-red-900 underline underline-offset-4">Hacer el test · 2 min</Link></p>}
      {notes.profile === 'unread' && <p className="mt-1 text-sm leading-6 text-stone-600">No hemos podido cargar tus gustos; de momento solo decimos qué va con el plato. <button type="button" className="inline-flex min-h-11 items-center font-semibold text-red-900 underline underline-offset-4" onClick={() => setTurn(value => value + 1)}>Reintentar</button></p>}
      {now.map(({ dish: about, wines: pairs, gone }) => { const best = pairs.map((pair, index) => ({ pair, index })).sort((a, b) => rank[a.pair.band] - rank[b.pair.band] || liking(b.pair.home) - liking(a.pair.home) || a.index - b.index).slice(0, now.length > 1 ? 3 : 5);
        return <div key={about} className="mt-3"><h3 data-dish204={about} tabIndex={-1} className="scroll-mt-[calc(var(--matchrim-safe-top)+12px)] text-base font-semibold text-stone-800 outline-none">Con {about}</h3>
          {best.length === 0 ? <div className={`mt-2 p-4 ${card150}`}><p className="text-sm leading-6 text-stone-700">{gone ? 'Lo que elegimos ya no está en casa. Vuelve a elegir entre lo que queda.' : 'No hemos encontrado entre tus vinos de casa ninguno que recomendarte con este plato.'}</p>
            {!gone && <button type="button" className="min-h-11 text-left text-sm font-semibold text-red-900 underline underline-offset-4" onClick={() => ask([about])}>Preguntar a aiRIM qué vino comprar</button>}</div>
          : <ol className="mt-2 space-y-3">{best.map(({ pair }, index) => { const { home } = pair, own = ownOf(home), score = notes.scores[home.key];
            return <li key={pair.wine} className={`p-4 [html.matchrim-accessibility-text_&]:p-[12px] ${card150}`} data-testid="dinner-wine198">
              <div className="flex min-w-0 items-start gap-3"><Bottle home={home} photo={notes.photos[home.key]} /><div className="min-w-0 flex-1"><p className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${BANDS[pair.band][1]}`}>{index + 1} · {BANDS[pair.band][0]}</p>
                <h4 className="mt-2 break-words text-lg font-semibold leading-6 text-stone-950">{home.wine.name}{home.wine.vintage && !home.wine.name.includes(String(home.wine.vintage)) ? ` · ${home.wine.vintage}` : ''}</h4>
                <p className="mt-1 break-words text-sm text-stone-600">{[home.wine.producer, bottles(home.quantity)].filter(Boolean).join(' · ')}</p></div></div>
              {(own || typeof score === 'number') && <p className={`mt-3 rounded-xl px-3 py-2 text-sm font-semibold ${mood(own, score)}`} data-testid="dinner-note198">Para ti: {own ? ownText202(own, score ?? null) : `≈${score}/100, ${scoreWords198(score as number).toLowerCase()}`}.</p>}
              {pair.positives.length > 0 && <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-stone-700" aria-label="Por qué van bien juntos">{pair.positives.map((reason, i) => <li key={i}>{pairReason182(reason, about, home.wine.name)}</li>)}</ul>}
              {pair.frictions.length > 0 && <p className="mt-2 text-sm leading-6 text-stone-700"><span className="font-semibold">A tener en cuenta:</span> {pair.frictions.join(' ')}</p>}
              {pair.missing.length > 0 && <p className="mt-2 text-sm leading-6 text-amber-800">{pair.missing.join(' ')}</p>}
              <Link to="/my-wines/collection" state={{ openOwn197: home.wine.id }} className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-red-900 underline underline-offset-4">Abrir su ficha</Link></li>; })}</ol>}</div>; })}
    </section>}
    {landed204 && waiting}
    <p className="mt-4 text-xs leading-5 text-stone-500">Maridajes orientativos hechos con IA. Para elegir se envían a Matchrim y a su proveedor de IA el plato y los nombres de tus vinos de casa.</p>
  </div>;
};
