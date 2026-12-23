import { phoneCountry193 } from '@/utils/homeWines193';
import { onlyGrapes191 } from '@/utils/listGrapes191';
import { useEffect, useRef, useState } from 'react';
import { Loader2, RefreshCw, Search, X } from 'lucide-react';
import { NativeWinePhoto98 } from '@/components/NativeWinePhoto98';
import { card150, ScorePill150, TypeDot150 } from '@/components/Relief150';
import { storeScore139 } from '@/utils/storeListing139';
import { askedName197, searchWines193 } from '@/utils/searchWines193';
import { isCoded192, nameKey192, wineTitle193 } from '@/utils/storeName192';
import { usableStoreSensory138 } from '@/utils/storeEstimate138';
import type { MatchrimProfileLike } from '@/utils/matchrimPassport';
import type { PublicGlobalRow103 } from '@/utils/nativeGlobalCatalogue103';
import { formatWineType } from '@/utils/wineFormatters';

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
}

const key = (value: string) => value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const formats = /\b(magnum|doble magnum|jeroboam|media botella|1\/2|3\/8|37[.,]5 ?cl|50 ?cl|150 ?cl|1[.,]5 ?l(itros?)?|3 ?l(itros?)?)\b/i;
const whole = (row: PublicGlobalRow103) => [row.name, row.subname].filter(Boolean).join(' ');
const BOX193 = /\b(?:caja|case|estuche|pack) (?:de|of|con) \d+/i;
/** 194: «tempranillo» opened with four Mexican wines for a phone in Spain. Only when the search is just a grape: first those of the phone's country, in the order they came. */
export const grapeOrder194 = <Row extends PublicGlobalRow103>(rows: readonly Row[], query: string, country = phoneCountry193()): Row[] =>
  country && onlyGrapes191(query) ? [...rows.filter(row => row.country === country), ...rows.filter(row => row.country !== country)] : [...rows];
/** One entry per wine (name + winery), the one with a photo; other bottle sizes of a listed wine are dropped. */
export const groupStoreRows139 = (rows: readonly PublicGlobalRow103[], query = '') => {
  const wines = new Map<string, PublicGlobalRow103>();
  // 192: «Alión 2017» keeps the 2017 of that wine, not the most recent one, and the year is not part of the name asked for.
  const asked = query.match(/\b(?:19[5-9]|20[0-4])\d\b/)?.[0] ?? null, ofYear = (row: PublicGlobalRow103) => asked !== null && String(row.vintage ?? '') === asked;
  const single = rows.filter(row => !BOX193.test(whole(row)));
  for (const row of single.length ? single : rows) {
    // 192: codes, the year or the usual size in the name are not another wine; a row without a code stays before one with it.
    const id = `${nameKey192(row)}|${key(row.winery)}`, previous = wines.get(id);
    if (previous && isCoded192(row) !== isCoded192(previous)) { if (isCoded192(previous)) wines.set(id, row); continue; }
    if (previous && ofYear(row) !== ofYear(previous)) { if (ofYear(row)) wines.set(id, row); continue; }
    if (!previous || (!previous.photo && row.photo) || (Boolean(previous.photo) === Boolean(row.photo) && Number(row.vintage ?? 0) > Number(previous.vintage ?? 0))) wines.set(id, row);
  }
  const all = [...wines.values()];
  const names = new Set(all.map(row => `${nameKey192(row)}|${key(row.winery)}`));
  const base = (row: PublicGlobalRow103) => `${nameKey192({ name: row.name.replace(formats, ' ').replace(/\s+/g, ' ').trim(), subname: row.subname?.replace(formats, ' ').replace(/\s+/g, ' ').trim() || null })}|${key(row.winery)}`;
  // 140: «Ramón Bilbao» listed «Límite Sur» first; wines whose own name starts with the search go first.
  const wanted = key(asked ? query.replace(asked, ' ') : query), rank = (row: PublicGlobalRow103) => { const name = key(row.name);
    return !wanted ? 0 : name === wanted ? 0 : name.startsWith(wanted + ' ') ? 1 : ` ${name} `.includes(` ${wanted} `) ? 2 : 3; };
  return all.filter(row => !formats.test(whole(row)) || !names.has(base(row)))
    .map((row, index) => ({ row, index })).sort((a, b) => rank(a.row) - rank(b.row) || a.index - b.index).map(item => item.row);
};

// 139: the Home search used a small catalogue of our own (no Ramón Bilbao, no Mar de Frades, three odd rows for
// Viña Ardanza, the brand as winery). It now searches Winerim's public store: the bottle photo, the real winery
// and the region are on each result, so the person can tell which wine they are picking.
export const NativeStoreSearch139 = ({ onSelect, onManualEntry, onAsk, query, onQuery: setQuery, quiet = false, inSheet = false, profile = null }: Props) => {
  const [retry, setRetry] = useState(0);
  const [state, setState] = useState<{ query: string; phase: 'idle' | 'loading' | 'ready' | 'error'; wines: PublicGlobalRow103[] }>({ query: '', phase: 'idle', wines: [] });
  const input = useRef<HTMLInputElement>(null);
  const trimmed = query.trim();
  // One tap to type: the keyboard opens with the dialog. 197: not when it opens with a search already written (a grape
  // of aiRIM, back from a wine): the keyboard covered half of the wines the person came to see.
  const arrived197 = useRef(trimmed.length >= 2);
  useEffect(() => { if (quiet || arrived197.current) return; const timer = setTimeout(() => input.current?.focus(), 150); return () => clearTimeout(timer); }, [quiet]);
  const reveal197 = () => { if (inSheet && document.activeElement === input.current) input.current?.scrollIntoView({ block: 'start', behavior: 'instant' as ScrollBehavior }); };
  useEffect(() => {
    if (trimmed.length < 2) { setState({ query: trimmed, phase: 'idle', wines: [] }); return; }
    const controller = new AbortController();
    // 141: each store query takes 3-5 s. While it runs, the previous results that still match what is typed stay on
    // screen, so adding a letter narrows the list at once instead of blanking it.
    const words = key(askedName197(trimmed)).split(' ').filter(Boolean);
    setState(previous => ({ query: trimmed, phase: 'loading', wines: previous.wines.filter(wine => { const text = ` ${key(`${wine.name} ${wine.subname ?? ''} ${wine.winery}`)}`;
      return words.every(word => text.includes(` ${word}`)); }) }));
    const timer = setTimeout(() => {
      searchWines193(trimmed, controller.signal).then(rows => { if (!controller.signal.aborted) setState({ query: trimmed, phase: 'ready', wines: grapeOrder194(groupStoreRows139(rows, askedName197(trimmed)), trimmed).slice(0, 20) }); },
        () => { if (!controller.signal.aborted) setState({ query: trimmed, phase: 'error', wines: [] }); });
    }, 250); // 174: the store answers in 0.4–0.7 s now (measured 2-dic-2026), so the pause before asking was the larger part of the wait
    return () => { clearTimeout(timer); controller.abort(); };
  }, [trimmed, retry]);
  const current = state.query === trimmed ? state : null;
  return <div className="min-w-0 space-y-2" data-testid="native-store-search139">
    <div className="relative min-w-0">
      <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-500 [html.matchrim-accessibility-text_&]:left-[10px] [html.matchrim-accessibility-text_&]:h-[24px] [html.matchrim-accessibility-text_&]:w-[24px]" />
      <input ref={input} type="search" aria-label="Buscar vino o bodega" maxLength={120} value={query} placeholder="Nombre del vino o de la bodega"
        autoComplete="off" autoCorrect="off" enterKeyHint="search" aria-busy={current?.phase === 'loading'}
        onChange={event => setQuery(event.target.value.slice(0, 120))}
        // 197 (owner's iPhone): «Buscar» on the keyboard did nothing; it closes it and leaves the wines in view.
        onKeyDown={event => { if (event.key === 'Enter' && !event.nativeEvent.isComposing && trimmed.length >= 2) { event.preventDefault(); event.currentTarget.blur(); } }}
        onFocus={() => { if (inSheet) for (const wait of [350, 700]) setTimeout(reveal197, wait); }}
        className="scroll-mt-16 min-h-12 w-full min-w-0 rounded-md border border-stone-300 bg-white pl-10 pr-12 [html.matchrim-accessibility-text_&]:pl-[42px] [html.matchrim-accessibility-text_&]:pr-[48px] text-base text-stone-950 outline-none focus:border-red-900 [&::-webkit-search-cancel-button]:hidden" />
      {/* 191 (owner's iPhone): a new search was typed after the old one, because nothing cleared the field. */}
      {query && <button type="button" aria-label="Borrar la búsqueda" data-testid="search-clear191" className="absolute right-0 top-1/2 flex h-[44px] w-[44px] -translate-y-1/2 items-center justify-center text-stone-600"
        onClick={() => { setQuery(''); input.current?.focus(); }}><X aria-hidden="true" style={{ width: 20, height: 20 }} /></button>}
    </div>
    {current?.phase === 'loading' && <p role="status" className="flex min-h-11 items-center gap-2 text-sm text-stone-600"><Loader2 aria-hidden="true" className="h-5 w-5 shrink-0 animate-spin" />Buscando en Winerim…</p>}
    {current?.phase === 'error' && <div className="space-y-2">
      <p role="alert" className="text-sm">No hemos podido buscar. Comprueba la conexión.</p>
      <button type="button" className="flex min-h-11 items-center gap-2 text-sm font-semibold text-red-900" onClick={() => setRetry(value => value + 1)}><RefreshCw aria-hidden="true" className="h-4 w-4" />Reintentar búsqueda</button>
    </div>}
    {current?.phase === 'ready' && current.wines.length === 0 && <p role="status" className="text-sm text-stone-600">No lo encontramos en Winerim. Prueba con menos palabras o con el nombre de la bodega.</p>}
    {/* 194: «vino barato» or «tinto para carne» are not names of wines; aiRIM can answer them. It opens with the text written, not sent. */}
    {onAsk && current?.phase === 'ready' && current.wines.length === 0 && <button type="button" data-testid="search-ask194" onClick={() => onAsk(trimmed)} className="min-h-11 w-full whitespace-normal rounded-md border border-red-900 bg-white px-4 py-3 text-sm font-medium text-red-900 [overflow-wrap:anywhere]">¿No es un nombre de vino? Pregúntaselo a aiRIM</button>}
    {current && current.wines.length > 0 && current.phase !== 'error' && <ul aria-label="Resultados de vinos" className="min-w-0 space-y-2">
      {current.wines.map(wine => { const sensory = profile ? usableStoreSensory138(wine) : null; const note172 = sensory ? storeScore139(profile, sensory) : null; return <li key={wine.id} className="min-w-0">
        {/* 194: at the largest text the name had 60 px beside the bottle, two letters a line; there it goes under it. */}
        <button type="button" onClick={() => onSelect(wine)} className={`grid min-h-28 w-full min-w-0 grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-4 p-3 text-left active:bg-stone-50 [html.matchrim-accessibility-text_&]:flex [html.matchrim-accessibility-text_&]:flex-col [html.matchrim-accessibility-text_&]:items-start [html.matchrim-accessibility-text_&]:gap-[10px] [html.matchrim-accessibility-text_&]:p-[14px] ${card150}`}>
          {/* 140: the bottle was too small to recognise. */}
          <NativeWinePhoto98 src={wine.photo} name={wine.name} type={wine.type} className="h-[104px] w-[72px] !rounded-xl" />
          <span className="block min-w-0 [overflow-wrap:anywhere] [html.matchrim-accessibility-text_&]:w-full [html.matchrim-accessibility-text_&]:[overflow-wrap:break-word]">
            <span className="block text-base font-semibold leading-6">{wineTitle193(wine)}</span>
            <span className="block text-sm leading-5 text-stone-600">{wine.winery}</span>
            <span className="flex min-w-0 items-center gap-1.5 text-xs leading-5 text-stone-500"><TypeDot150 type={wine.type} /><span className="min-w-0">{[wine.type ? formatWineType(wine.type) : '', wine.region].filter(Boolean).join(' · ')}</span></span>
            {/* 172: the search listed the wines without the one thing the app is for; the same estimate the wine's sheet gives is on the row. */}
            {note172 !== null && <span className="mt-1.5 flex items-center gap-2" data-testid="search-note172"><ScorePill150 score={Math.round(note172)} estimate /><span className="sr-only">Afinidad estimada: {Math.round(note172)} de 100</span></span>}
          </span>
        </button>
      </li>; })}
    </ul>}
    {onManualEntry && (current?.phase === 'ready' || current?.phase === 'error') && current.query.length >= 2 && <button type="button" className="flex min-h-11 w-full items-center justify-center rounded-md border border-stone-300 bg-white px-3 py-2 text-sm font-medium text-stone-800" onClick={() => onManualEntry(current.query)}>
      {current.wines.length === 0 ? `Añadir «${current.query}» a mano` : '¿No está en la lista? Añadirlo a mano'}
    </button>}
  </div>;
};
