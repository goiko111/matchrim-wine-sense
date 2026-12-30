import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { Loader2, RefreshCw, Search, X } from 'lucide-react';
import { NativeWinePhoto98 } from '@/components/NativeWinePhoto98';
import { card150, ScorePill150, TypeDot150 } from '@/components/Relief150';
import { asked203, storeScore139 } from '@/utils/storeListing139';
import { OwnChip202 } from '@/components/OwnScore202';
import { matchrimLine202, ownOpinion202 } from '@/utils/ownShow202';
import { askedName197, searchWines193 } from '@/utils/searchWines193';
import { tapsAfterMove202 } from '@/utils/listTaps202';
import { backPlace203, keepAsOpened203, keepList203, listOf203, openedFrom203, sameRows203, seenKinds203, takeBack203, type Back203 } from '@/utils/searchBack203';
import { wineTitle193 } from '@/utils/storeName192';
import { askedYear203, otherYears203 } from '@/utils/yearApart203';
import { browseAsk198, browseIdeas198, browseStore198, chooseBrowse198 } from '@/utils/storeBrowse198';
import { grapeOrder194, groupStoreRows139, wineKey202 } from '@/utils/storeGroup198';
import { usableStoreSensory138 } from '@/utils/storeEstimate138';
import type { MatchrimProfileLike } from '@/utils/matchrimPassport';
import type { PublicGlobalRow103 } from '@/utils/nativeGlobalCatalogue103';
import { kindWord204 } from '@/utils/wineFormatters';
import { mineRead204, useFoundMine199 } from '@/hooks/useMine199';
import { mineLine199, type Found199 } from '@/utils/mineSearch199';
import { yearAfter212 } from '@/utils/yearAfter212';

const key = (value: string) => value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

const NONE202: Parameters<typeof ownOpinion202>[0] = [];
interface Props {
  onSelect: (row: PublicGlobalRow103) => void;
  /** 163: without it the «añadir a mano» button is not offered (a line of a wine list is already written). */
  onManualEntry?: (name: string) => void;
  /** 194: what was searched, for aiRIM, when no wine has that name. */
  onAsk?: (question: string) => void;
  /** 163: do not open the keyboard on arrival (inside a sheet the person may only want to read). */
  quiet?: boolean;
  /** 197: the field is inside a sheet: when the keyboard opens, it goes to the top so the results are seen. */
  inSheet?: boolean;
  /** 140: the text lives in the caller, so coming back from a wine's sheet finds the same search and results. */
  query: string;
  onQuery: (value: string) => void;
  /** 172: with the person's palate, each result shows its estimated note before it is opened. */
  profile?: MatchrimProfileLike | null;
  /** 198: «rioja», «rosado» or «vino argentino» show wines of that kind, not only those with the word in their name. */
  browse?: boolean;
  /** 199: the wines the person already has, before Winerim's. */
  own199?: { ownerId: string | null; onOpen: (wine: Found199) => void };
  /** 202: the wines they have rated: each one says so in the list, with their number if they gave one. */
  rated202?: Parameters<typeof ownOpinion202>[0];
}

export { grapeOrder194, groupStoreRows139 } from '@/utils/storeGroup198';

// 139: the Home search used a small catalogue of our own (no Ramón Bilbao, no Mar de Frades, three odd rows for
// Viña Ardanza, the brand as winery). It now searches Winerim's public store: the bottle photo, the real winery
// and the region are on each result, so the person can tell which wine they are picking.
export const NativeStoreSearch139 = ({ onSelect, onManualEntry, onAsk, query, onQuery: setQuery, quiet = false, inSheet = false, profile = null, browse = false, own199, rated202 = NONE202 }: Props) => {
  const [retry, setRetry] = useState(0);
  // 203: back from a wine, the results were asked for again: an empty list, the wait and then the first ones, however far down the
  // wine was. What was on screen is there from the first moment, and in the same place.
  const [state, setState] = useState<{ query: string; phase: 'idle' | 'loading' | 'more' | 'ready' | 'error'; wines: PublicGlobalRow103[]; whole?: ReadonlySet<PublicGlobalRow103['id']> }>(() => { const wines = listOf203(query.trim()); return wines ? { query: query.trim(), phase: 'ready', wines, whole: new Set(wines.map(wine => wine.id)) } : { query: '', phase: 'idle', wines: [] }; });
  const input = useRef<HTMLInputElement>(null), root203 = useRef<HTMLDivElement>(null), [back203] = useState<{ place: Back203 | null }>(() => ({ place: browse && !inSheet ? takeBack203(query.trim()) : null }));
  const trimmed = query.trim(), mine199 = useFoundMine199(own199?.ownerId ?? null, trimmed), [allMine199, setAllMine199] = useState('');
  // One tap to type: the keyboard opens with the dialog. 197: not when it opens with a search already written (a grape
  // of aiRIM, back from a wine): the keyboard covered half of the wines the person came to see.
  const arrived197 = useRef(trimmed.length >= 2);
  useEffect(() => { if (quiet || arrived197.current) return; const timer = setTimeout(() => input.current?.focus(), 150); return () => clearTimeout(timer); }, [quiet]);
  const reveal197 = () => { if (inSheet && document.activeElement === input.current) input.current?.scrollIntoView({ block: 'start', behavior: 'instant' as ScrollBehavior }); };
  const shown203 = useRef(state); shown203.current = state;
  // 203: before painting. After it, every letter left the list empty for an instant and brought it back.
  useLayoutEffect(() => {
    if (trimmed.length < 2) { setState({ query: trimmed, phase: 'idle', wines: [] }); return; }
    const controller = new AbortController();
    // 141: each store query takes 3-5 s. While it runs, the previous results that still match what is typed stay on
    // screen, so adding a letter narrows the list at once instead of blanking it.
    const words = key(askedName197(trimmed)).split(' ').filter(Boolean), known203 = listOf203(trimmed);
    // 203: what this session has already answered is on screen at once; it is asked again in silence, in case something was missing.
    if (known203) setState(previous => previous.query === trimmed && previous.phase === 'ready' && sameRows203(previous.wines, known203) ? previous : { query: trimmed, phase: 'ready', wines: known203, whole: new Set(known203.map(wine => wine.id)) });
    else setState(previous => ({ query: trimmed, phase: 'loading', whole: previous.whole, wines: previous.wines.filter(wine => { const text = ` ${key(`${wine.name} ${wine.subname ?? ''} ${wine.winery}`)}`;
      return words.every(word => text.includes(` ${word}`)); }) }));
    const timer = setTimeout(() => {
      const list = (rows: readonly PublicGlobalRow103[]) => keepAsOpened203(trimmed, grapeOrder194(groupStoreRows139(rows, askedName197(trimmed)), trimmed).slice(0, 20));
      // 202 (iPhone): the store's wines are shown when they arrive (0.4 s) and the second search completes them; it was waited for, up to a second and a half more.
      // What was already on screen and still matches stays until the end: nothing disappears to come back. «No lo encontramos» still waits for both.
      const partial = Capacitor.isNativePlatform() ? (rows: readonly PublicGlobalRow103[]) => setState(previous => ({ query: trimmed, phase: 'more', whole: previous.whole, wines: list([...rows, ...(previous.query === trimmed ? previous.wines : [])]) })) : undefined;
      searchWines193(trimmed, controller.signal, known203 ? undefined : partial).then(rows => { if (controller.signal.aborted) return;
        // 203: «muga prado» narrowed the list to Prado Enea, of Muga, and an empty answer took it away to say «no lo encontramos»: what has every word written stays.
        const found = list(rows), before = shown203.current, wines = found.length || before.query !== trimmed ? found : before.wines; keepList203(trimmed, wines); if (known203 && (!wines.length || sameRows203(wines, known203))) return; setState({ query: trimmed, phase: 'ready', wines, whole: new Set(wines.map(wine => wine.id)) }); },
        () => { if (!controller.signal.aborted && !known203) setState({ query: trimmed, phase: 'error', wines: [] }); });
    }, known203 || asked203(trimmed) ? 0 : 250); // 203: the pause saves questions while someone types; what is already answered costs none.
    // 174: the store answers in 0.4–0.7 s now (measured 2-dic-2026), so the pause before asking was the larger part of the wait
    return () => { clearTimeout(timer); controller.abort(); };
  }, [trimmed, retry]);
  const current = state.query === trimmed ? state : null;
  const ask198 = useMemo(() => browse ? browseAsk198(trimmed) : null, [browse, trimmed]);
  const [kind198, setKind198] = useState<{ query: string; rows: readonly PublicGlobalRow103[] | null }>(() => ({ query: query.trim(), rows: seenKinds203.get(query.trim()) ?? null }));
  useEffect(() => { if (!ask198) return; const controller = new AbortController(), kept203 = seenKinds203.get(trimmed); if (kept203) { setKind198(previous => previous.query === trimmed && previous.rows === kept203 ? previous : { query: trimmed, rows: kept203 }); return; }
    const timer = setTimeout(() => { setKind198({ query: trimmed, rows: null }); const end = (rows: readonly PublicGlobalRow103[]) => { if (controller.signal.aborted) return; setKind198({ query: trimmed, rows }); };
      browseStore198(ask198, controller.signal).then(rows => { if (rows.length) seenKinds203.set(trimmed, rows); end(rows); }, () => end([])); }, 250);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [ask198, trimmed, retry]);
  const kindRows198 = ask198 && kind198.query === trimmed ? kind198.rows : null, waiting198 = Boolean(ask198) && kindRows198 === null;
  const chosen198 = useMemo(() => ask198 && kindRows198 ? chooseBrowse198(kindRows198, ask198, profile, rated202) : [], [ask198, kindRows198, profile, rated202]);
  const shown198 = new Set(chosen198.map(wine => wine.id)), named198 = (current?.wines ?? []).filter(wine => !shown198.has(wine.id)).slice(0, chosen198.length ? 8 : 20);
  // 202: the second search can bring another year of a wine already shown: it is the same wine in the same place, and its tap counts.
  const id202 = (wine: PublicGlobalRow103) => `${shown198.has(wine.id) ? 'kind' : 'name'}|${wineKey202(wine)}`;
  // 203: with a year written, each wine says its own, and a line says when none is of that one. While more wines can still come its room is kept, so the list does not go down.
  const year203 = askedYear203(trimmed), others203 = current && !waiting198 && (current.phase === 'ready' || current.phase === 'more') ? otherYears203(trimmed, [...chosen198, ...current.wines]) : null;
  // 198: the wines of a kind arrive above the others; 202: and the second search adds its own. A tap meant for a wine that has just moved is not taken for the one now in its place.
  const own202 = own199 ? mine199.slice(0, allMine199 === trimmed ? 60 : 3) : [], alone203 = current?.phase === 'loading' && !waiting198 && !named198.length, above202 = `${alone203}|${waiting198}|${own202.length}|${chosen198.length > 0}|${others203 !== null}`, rows202 = [...chosen198, ...named198].map(id202);
  const [taps202] = useState(() => tapsAfterMove202()); useLayoutEffect(() => { taps202.shown(above202, rows202); });
  // 203: the wines keep the place they had, also when a bottle just saved makes the section above them longer, until the person moves the list.
  useLayoutEffect(() => { if (back203.place) backPlace203(root203.current, back203.place); });
  useEffect(() => { const box = root203.current; if (!box || !back203.place) return; const free = () => { back203.place = null; }, timer = setTimeout(free, 2000), signs = ['pointerdown', 'touchstart', 'wheel', 'keydown'] as const; signs.forEach(sign => box.addEventListener(sign, free, { passive: true })); return () => { clearTimeout(timer); signs.forEach(sign => box.removeEventListener(sign, free)); }; }, [back203]);
  const row198 = (wine: PublicGlobalRow103) => { const sensory = profile ? usableStoreSensory138(wine) : null; const note172 = sensory ? storeScore139(profile, sensory) : null,
      mine202 = ownOpinion202(rated202, { name: wineTitle193(wine), producer: wine.winery, vintage: wine.vintage, type: wine.type });
    // 202: that other year has its own note, and ≈89 turned into ≈83 before the person's eyes: the note is written when the row is the final one, and its room is kept meanwhile. So is the person's: what they said of the 2018 turned into what they said of the 2015.
    const whole202 = shown198.has(wine.id) || Boolean(state.whole?.has(wine.id)); return <li key={wineKey202(wine)} className="min-w-0">
        {/* 194: at the largest text the name had 60 px beside the bottle, two letters a line; there it goes under it. */}
        <button type="button" onClick={event => { if (taps202.still(id202(wine))) onSelect(wine); else return; openedFrom203(trimmed, wine, browse && !inSheet ? event.currentTarget : null); }} className={`grid min-h-28 w-full min-w-0 grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-4 p-3 text-left active:bg-stone-50 [html.matchrim-accessibility-text_&]:flex [html.matchrim-accessibility-text_&]:flex-col [html.matchrim-accessibility-text_&]:items-start [html.matchrim-accessibility-text_&]:gap-[10px] [html.matchrim-accessibility-text_&]:p-[14px] ${card150}`}>
          {/* 140: the bottle was too small to recognise. */}
          <NativeWinePhoto98 src={wine.photo} name={wine.name} type={wine.type} className="h-[104px] w-[72px] !rounded-xl" />
          <span className="block min-w-0 [overflow-wrap:anywhere] [html.matchrim-accessibility-text_&]:w-full [html.matchrim-accessibility-text_&]:[overflow-wrap:break-word]">
            <span className="block text-base font-semibold leading-6">{wineTitle193(wine)}</span>
            <span className="block text-sm leading-5 text-stone-600">{wine.winery}</span>
            <span className="flex min-w-0 items-center gap-1.5 text-xs leading-5 text-stone-500"><TypeDot150 type={wine.type} /><span className="min-w-0">{[kindWord204(wine.type), wine.region].filter(Boolean).join(' · ')}</span></span>
            {year203 && <span className={`block text-sm leading-5 text-stone-700 ${whole202 ? '' : 'invisible'}`} data-testid="search-year203">{wine.vintage ? `Añada ${wine.vintage}` : 'Añada sin indicar'}</span>}
            {/* 172: the search listed the wines without the one thing the app is for; the same estimate the wine's sheet gives is on the row. */}
            {mine202?.state ? <span className={`mt-1.5 block ${whole202 ? '' : 'invisible'}`}><OwnChip202 own={mine202} />{mine202.score && matchrimLine202(mine202, note172) && <span className="mt-1 block text-xs leading-5 text-stone-600">{matchrimLine202(mine202, note172)}</span>}</span> : note172 !== null && <span className={`mt-1.5 flex items-center gap-2 ${whole202 ? '' : 'invisible'}`} data-testid="search-note172"><ScorePill150 score={Math.round(note172)} estimate /><span className="sr-only">Afinidad estimada: {Math.round(note172)} de 100</span></span>}
          </span>
        </button>
      </li>; };
  return <div ref={root203} className="min-w-0 space-y-2" data-testid="native-store-search139">
    <div className="relative min-w-0">
      <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-500 [html.matchrim-accessibility-text_&]:left-[10px] [html.matchrim-accessibility-text_&]:h-[24px] [html.matchrim-accessibility-text_&]:w-[24px]" />
      <input ref={input} type="search" aria-label="Buscar vino o bodega" maxLength={120} value={query} placeholder={browse ? 'Vino, bodega o zona' : 'Nombre del vino o de la bodega'}
        autoComplete="off" autoCorrect="off" enterKeyHint="search" aria-busy={current?.phase === 'loading' || current?.phase === 'more'}
        onChange={event => setQuery(event.target.value.slice(0, 120))}
        // 197 (owner's iPhone): «Buscar» on the keyboard did nothing; it closes it and leaves the wines in view.
        onKeyDown={event => { if (event.key === 'Enter' && !event.nativeEvent.isComposing && trimmed.length >= 2) { event.preventDefault(); event.currentTarget.blur(); } }}
        onFocus={() => { if (inSheet) for (const wait of [350, 700]) setTimeout(reveal197, wait); }}
        className="scroll-mt-16 min-h-12 w-full min-w-0 rounded-md border border-stone-300 bg-white pl-10 pr-12 [html.matchrim-accessibility-text_&]:pl-[42px] [html.matchrim-accessibility-text_&]:pr-[48px] text-base text-stone-950 outline-none focus:border-red-900 [&::-webkit-search-cancel-button]:hidden" />
      {/* 191 (owner's iPhone): a new search was typed after the old one, because nothing cleared the field. */}
      {query && <button type="button" aria-label="Borrar la búsqueda" data-testid="search-clear191" className="absolute right-0 top-1/2 flex h-[44px] w-[44px] -translate-y-1/2 items-center justify-center text-stone-600"
        onClick={() => { setQuery(''); input.current?.focus(); }}><X aria-hidden="true" style={{ width: 20, height: 20 }} /></button>}
    </div>
    {browse && !trimmed && <div data-testid="search-ideas198" className="min-w-0 pt-1"><p className="text-sm leading-5 text-stone-600">¿Sin un nombre en la cabeza? Prueba con una zona, una uva o un tipo:</p>
      <div className="mt-2 flex min-w-0 flex-wrap gap-2">{browseIdeas198().map(idea => <button key={idea} type="button" onClick={() => { setQuery(idea); input.current?.blur(); }}
        className="min-h-11 max-w-full rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-900 active:bg-stone-100 [overflow-wrap:anywhere]">{idea}</button>)}</div></div>}
    {own199 && mine199.length > 0 && <section data-testid="search-mine199" aria-labelledby="search-mine-title199" className="min-w-0 space-y-2">
      <h3 id="search-mine-title199" className="break-words pt-1 text-base font-semibold leading-6 text-stone-950">En Mis vinos</h3>
      <ul className="min-w-0 divide-y divide-stone-200 overflow-hidden rounded-2xl bg-white shadow-sm">{own202.map(wine => <li key={wine.id}><button type="button" onClick={() => own199.onOpen(wine)} className="block min-h-[56px] w-full px-4 py-3 text-left active:bg-stone-50 [overflow-wrap:anywhere] [html.matchrim-accessibility-text_&]:px-[12px]">
        <span className="block text-base font-semibold leading-6 text-stone-950">{wine.name}{yearAfter212(wine.name, wine.vintage)}</span>
        <span className="block text-sm leading-5 text-stone-600">{[wine.producer, mineLine199(wine)].filter(Boolean).join(' · ')}</span></button></li>)}</ul>
      {mine199.length > 3 && allMine199 !== trimmed && <button type="button" className="min-h-[44px] w-full rounded-full border border-stone-300 bg-white px-4 text-sm font-semibold text-stone-800" onClick={() => setAllMine199(trimmed)}>{mine199.length > 60 ? 'Ver los primeros 60' : `Ver los ${mine199.length}`}</button>}
      <h3 className="break-words pt-3 text-base font-semibold leading-6 text-stone-950">En Winerim</h3>
    </section>}
    {alone203 && <p role="status" className="flex min-h-11 items-center gap-2 text-sm text-stone-600"><Loader2 aria-hidden="true" className="h-5 w-5 shrink-0 animate-spin" />Buscando en Winerim…</p>}
    {current?.phase === 'error' && <div className="space-y-2">
      <p role="alert" className="text-sm">No hemos podido buscar. Comprueba la conexión.</p>
      <button type="button" className="flex min-h-11 items-center gap-2 text-sm font-semibold text-red-900" onClick={() => setRetry(value => value + 1)}><RefreshCw aria-hidden="true" className="h-4 w-4" />Reintentar búsqueda</button>
    </div>}
    {waiting198 && <p role="status" data-testid="search-kind-wait198" className="flex min-h-11 items-center gap-2 text-sm text-stone-600"><Loader2 aria-hidden="true" className="h-5 w-5 shrink-0 animate-spin" /><span className="min-w-0">{ask198!.label}: eligiendo {profile ? 'los que encajan contigo' : 'los más conocidos'}. La primera vez tarda unos segundos.</span></p>}
    {others203 && <p role="status" data-testid="search-other-years203" className={`text-sm leading-5 text-stone-700 [overflow-wrap:anywhere] ${current?.phase === 'ready' ? '' : 'invisible'}`}>{others203}</p>}
    {chosen198.length > 0 && <section data-testid="search-kind198" aria-labelledby="search-kind-title198" className="min-w-0 space-y-2">
      <h3 id="search-kind-title198" className="break-words pt-1 text-base font-semibold leading-6 text-stone-950">{ask198!.label}{profile ? ', para tu paladar' : ''}</h3>
      <ul aria-label={`Vinos: ${ask198!.label}`} className="min-w-0 space-y-2">{chosen198.map(row198)}</ul>
    </section>}
    {current?.phase === 'ready' && current.wines.length === 0 && !waiting198 && !chosen198.length && <p role="status" className="text-sm text-stone-600">{mineRead204(own199?.ownerId) && !mine199.length ? 'No lo encontramos ni en tus vinos ni en Winerim.' : 'No lo encontramos en Winerim.'} Prueba con menos palabras o con el nombre de la bodega.</p>}
    {/* 194: «vino barato» or «tinto para carne» are not names of wines; aiRIM can answer them. It opens with the text written, not sent. */}
    {onAsk && current?.phase === 'ready' && current.wines.length === 0 && !waiting198 && !chosen198.length && <button type="button" data-testid="search-ask194" onClick={() => onAsk(trimmed)} className="min-h-11 w-full whitespace-normal rounded-md border border-red-900 bg-white px-4 py-3 text-sm font-medium text-red-900 [overflow-wrap:anywhere]">¿No es un nombre de vino? Pregúntaselo a aiRIM</button>}
    {current && named198.length > 0 && current.phase !== 'error' && (chosen198.length > 0 || waiting198) && <h3 className="break-words pt-3 text-base font-semibold leading-6 text-stone-950">Con «{trimmed}» en el nombre</h3>}
    {current && named198.length > 0 && current.phase !== 'error' && <ul aria-label="Resultados de vinos" className="min-w-0 space-y-2">
      {named198.map(row198)}
    </ul>}
    {/* 202: under the wines, so that when it goes no wine changes place. 203: also while someone goes on typing with wines on screen: the line above them pushed the list down and let it up again with each letter. */}
    {(current?.phase === 'more' || (current?.phase === 'loading' && !alone203)) && !waiting198 && <p role="status" data-testid="search-more202" className="flex min-h-11 items-center gap-2 text-sm text-stone-600"><Loader2 aria-hidden="true" className="h-5 w-5 shrink-0 animate-spin" />Buscando más vinos…</p>}
    {onManualEntry && !waiting198 && (current?.phase === 'ready' || current?.phase === 'error') && current.query.length >= 2 && <button type="button" className="flex min-h-11 w-full items-center justify-center rounded-md border border-stone-300 bg-white px-3 py-2 text-sm font-medium text-stone-800" onClick={() => onManualEntry(current.query)}>
      {(current.wines.length === 0 && !chosen198.length) || others203 ? `Añadir «${current.query}» a mano` : '¿No está en la lista? Añadirlo a mano'}
    </button>}
  </div>;
};
