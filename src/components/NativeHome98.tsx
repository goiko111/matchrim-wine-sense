import { localAccount198 } from '@/utils/matchrimLocalOwner';
import { AnonymousTest196 } from '@/components/AnonymousTest196';
import { readAnonymousTest196 } from '@/utils/anonymousTest196';
import { halfTest203 } from '@/utils/halfTest203';
import { toast } from 'sonner';
import { Capacitor } from '@capacitor/core';
import { AskOrdered207 } from '@/components/Ordered207';
import { askAiRim197 } from '@/utils/airimDraft194';
import { cleanName192 } from '@/utils/storeName192';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { leaning172, orderByLeaning172 } from '@/utils/recommendOrder172';
import { useLocation, useNavigate } from 'react-router-dom';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowRight, Camera, ChevronRight, RefreshCw, Search, UserRound, Utensils, X } from 'lucide-react';
import MobileBottomNav from '@/components/MobileBottomNav';
import MatchrimQuickGuide from '@/components/MatchrimQuickGuide';
import { useWineLevel188 } from '@/utils/wineLevel188';
import { FirstWines191 } from '@/components/FirstWines191';
import { levelPhrase189 } from '@/utils/affinityLevel189';
import { NativeFirstSteps158 } from '@/components/NativeFirstSteps158';
import { NativeWinePhoto98 } from '@/components/NativeWinePhoto98';
import { card150, ScorePill150, title150, TypeDot150 } from '@/components/Relief150';
import { LastReadings216 } from '@/components/Places216';
import { useReadings216 } from '@/hooks/useSpots216';
import { NativeStoreSearch139 } from '@/components/NativeStoreSearch139';
import { mineRoute199 } from '@/utils/mineSearch199';
import { plain146, plainSubtitle146 } from '@/components/NativeScanHub99';
import type { PublicGlobalRow103 } from '@/utils/nativeGlobalCatalogue103';
import { getScannedWines139, markScannedSaved144, SCANNED_WINES_EVENT139, type ScannedWine139 } from '@/utils/scannedWines139';
import { searchStore139 } from '@/utils/storeListing139';
import { saveStoreWine196, type SaveResult196 } from '@/components/NativeSaveChoice142';
import { useRatedWines157 } from '@/hooks/useRatedWines157';
import { toCount205 } from '@/utils/ratedKept205';
import { OwnChip202, QuickRate202 } from '@/components/OwnScore202';
import { tellMove202 } from '@/services/profileMove202';
import { matchrimLine202, ofYear202, ownOpinion202, ownTitle202, yours202 } from '@/utils/ownShow202';
import { kindWord204 } from '@/utils/wineFormatters';
import { NativeSearchWine138 } from '@/components/NativeSearchWine138';
import { buildNativeRecommendation95 } from '@/utils/nativeRecommendation95';
import { createNativeWineDraft98, stashSignedOutWineDraft134 } from '@/utils/nativeWineDraft98';
import { buildAuthRedirectPath } from '@/utils/navigation';
import type { WinerimWineWithMatch } from '@/services/winerimApi';
import type { MatchrimProfileLike } from '@/utils/matchrimPassport';
import type { ScanHistoryItem } from '@/utils/scanHistory';
import { savedIn212 } from '@/utils/cellarSection212';

interface Props {
  /** 195: why a kind of wine is not proposed. */
  leftOut195?: string | null;
  ownerId: string | null;
  hasProfile: boolean;
  loading: boolean;
  unavailable: boolean;
  exhausted: boolean;
  recommendations: WinerimWineWithMatch[];
  profile?: MatchrimProfileLike | null;
  recent: ScanHistoryItem[];
  onSelect: (wine: WinerimWineWithMatch, trigger?: HTMLButtonElement) => void;
  detail: ReactNode;
  readError?: 'profile' | 'wines' | null;
  /** 192: what is shown is the last Home kept on the phone, because the network failed. */
  offline192?: boolean;
  onRetry?: () => void;
  /** 158: the guided tour and the first steps need to know what the person has already done. */
  guideReady158?: boolean; hasSaved158?: boolean; hasRated158?: boolean; unratedIn204?: string;
}

export const NativeHome98 = ({ ownerId, hasProfile, loading, unavailable, exhausted,
  recommendations: given172, profile, recent, onSelect, detail, readError, offline192 = false, leftOut195 = null, onRetry, guideReady158 = false, hasSaved158 = false, hasRated158 = false, unratedIn204 }: Props) => {
  const navigate = useNavigate();
  // 191: coming back from «Añadir un vino a mano» without adding it opens the search it was opened from, with its text.
  const back191 = (useLocation().state as { openSearch191?: unknown } | null)?.openSearch191;
  // 197: a wine under an answer of aiRIM opens here, and closing it goes back to the conversation.
  const row197 = (useLocation().state as { openRow197?: PublicGlobalRow103 } | null)?.openRow197;
  const [fromAirim197, setFromAirim197] = useState(Boolean(row197?.id));
  const [searchOpen, setSearchOpen] = useState(typeof back191 === 'string');
  const [allOpen, setAllOpen] = useState(false);
  const [searched, setSearched] = useState<PublicGlobalRow103 | null>(row197?.id ? row197 : null);
  // 140: closing a wine opened from the search goes back to the search, with its text and results.
  const [searchQuery, setSearchQuery] = useState(typeof back191 === 'string' ? back191 : '');
  const [fromSearch, setFromSearch] = useState(false);
  // 206: with Home already on screen, «Buscar un vino» of the icon opens the search too.
  useEffect(() => { if (typeof back191 === 'string') { setSearched(null); setSearchQuery(back191); setSearchOpen(true); } if (typeof back191 === 'string' || row197) navigate('/', { replace: true, state: null }); }, [back191, row197, navigate]);
  // 144: the last scan opens with the number the scan gave (see WineSheet142 catalogueRule).
  const [catalogueRule144, setCatalogueRule144] = useState(false);
  const allButton = useRef<HTMLButtonElement>(null);
  // 139: wines identified by a scan stay one tap away, also when they were not saved.
  const [scanned, setScanned] = useState<ScannedWine139[]>(() => getScannedWines139(ownerId));
  // 216: lists, shelves and dishes; a single bottle is just above, with its figure.
  const all216 = useReadings216(ownerId), uploaded216 = useMemo(() => ownerId ? all216.filter(row => row.what !== 'botella') : [], [all216, ownerId]);
  useEffect(() => { const refresh = () => setScanned(getScannedWines139(ownerId)); refresh();
    window.addEventListener(SCANNED_WINES_EVENT139, refresh); return () => window.removeEventListener(SCANNED_WINES_EVENT139, refresh); }, [ownerId]);
  const [liked, setLiked] = useState<{ key: string; ok: boolean } | null>(null);
  const here201 = useRef(true); useEffect(() => { here201.current = true; return () => { here201.current = false; }; }, []);
  // 168: the last scan may already be rated (from the search, from Mis vinos): then Home says so instead of asking again.
  const rated168 = useRatedWines157(Boolean(ownerId));
  // 189: the reasons of the cards, in the words of the person's level (same reasons, see affinityLevel189).
  const level189 = useWineLevel188(ownerId); const said189 = (text: string | null | undefined) => text ? levelPhrase189(text, level189) : '';
  // 172: wines with the same note are ordered by the zones and grapes the person has loved or disliked (see recommendOrder172).
  const recommendations = useMemo(() => rated168.length === 0 ? given172 : orderByLeaning172(given172,
    wine => { const { result } = buildNativeRecommendation95(wine, profile); return result.state === 'ready' ? result.score : null; },
    wine => leaning172(toCount205(rated168), wine).weight), [given172, rated168, profile]);
  const ownScan202 = (wine: ScannedWine139) => ownOpinion202(rated168, { name: wine.name, producer: wine.winery, vintage: wine.vintage }); // 202: what the person said of it, with their number
  const already168 = scanned.length ? ownScan202(scanned[0]) : null;
  const scanKey = (wine: ScannedWine139) => `${wine.name}|${wine.winery}|${wine.vintage}|${wine.at}`;
  const fold = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const openScanned = async (wine: ScannedWine139) => {
    // 198: without network the wine was taken for one that does not exist, and typing it by hand was offered.
    const rows = await searchStore139(wine.name).catch(() => null);
    if (!rows) { toast.error(typeof navigator !== 'undefined' && navigator.onLine === false ? 'Sin conexión: ahora no podemos abrir su ficha.' : 'No hemos podido abrir su ficha. Prueba otra vez.'); return; }
    const row = rows.find(item => fold(item.name) === fold(wine.name) && (!wine.winery || fold(item.winery) === fold(wine.winery)) && String(item.vintage ?? '') === (wine.vintage ?? ''))
      ?? rows.find(item => fold(item.name) === fold(wine.name) && (!wine.winery || fold(item.winery) === fold(wine.winery)));
    if (row) { setFromSearch(false); setCatalogueRule144(Boolean(wine.catalogue)); setSearched(row); return; }
    const draft = { name: wine.name, producer: wine.winery, vintage: wine.vintage ? Number(wine.vintage) : null };
    if (!ownerId) stashSignedOutWineDraft134(draft);
    navigate(ownerId ? '/my-wines/add' : buildAuthRedirectPath('/my-wines/add'), ownerId ? { state: createNativeWineDraft98(draft, ownerId) } : undefined);
  };
  // 136: one row renderer for Home and the full list ("Ver todos" used to jump to the restaurant screen).
  // 182: the three cards of «Para tu paladar» carried the same two sentences (the best wines for one palate match on
  // the same traits). Each card says what the ones above it have not said yet; with nothing new, zone and grapes do.
  const reasons182 = useMemo(() => { const said = new Set<string>(), out = new Map<string, string>();
    recommendations.slice(0, 3).forEach(wine => { const { result } = buildNativeRecommendation95(wine, profile);
      if (result.state !== 'ready' || result.score < 65) return;
      // 184: the second and third cards had nothing left to say (or only the caution, under «Muy de tu estilo»): the
      // best wines for one palate share their first two reasons. Each card now takes its next unsaid reasons.
      const fresh = result.allMatches.filter(text => !said.has(text)).slice(0, 2); fresh.forEach(text => said.add(text));
      // With every reason already said above, say that instead of nothing.
      // 189: said in the words of the person's level; what counts as «already said» is still the reason, not its wording.
      out.set(String(wine.id), fresh.length ? fresh.map(said189).join(' ') : result.allMatches.length >= 2 ? 'Encaja contigo en lo mismo que los de arriba.' : ''); });
    return out; }, [recommendations, profile, level189]); // eslint-disable-line react-hooks/exhaustive-deps -- said189 only depends on level189
  const renderWine = (wine: WinerimWineWithMatch, fromList = false) => {
    const own202 = ownOpinion202(rated168, { name: cleanName192(wine).name, producer: wine.winery, vintage: wine.vintage, type: wine.type });
    const { result } = buildNativeRecommendation95(wine, profile);
    const own182 = fromList ? undefined : reasons182.get(String(wine.id));
    return <button key={String(wine.id)} type="button" className={`grid w-full min-w-0 grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-4 p-3 text-left active:bg-stone-50 [html.matchrim-accessibility-text_&]:grid-cols-1 [html.matchrim-accessibility-text_&]:p-[14px] ${card150}`} onClick={event => { if (fromList) setAllOpen(false); onSelect(wine, fromList ? allButton.current ?? undefined : event?.currentTarget); }}
      aria-label={`Ver por qué ${cleanName192(wine).name}${own202?.state ? `. ${ownTitle202(own202)}` : result.state === 'ready' ? `. Afinidad orientativa ${result.score} de 100` : '. Afinidad pendiente'}`}>
      <NativeWinePhoto98 src={wine.photo} name={wine.name} type={wine.type} className="h-32 w-[5.5rem] !rounded-xl" />
      <span className="block min-w-0">
        <span className="block break-words text-base font-semibold leading-6">{cleanName192(wine).name}</span>
        <span className="mt-1 flex min-w-0 items-center gap-1.5 text-xs leading-5 text-stone-500"><TypeDot150 type={wine.type} /><span className="min-w-0 break-words">{[wine.winery, wine.vintage, kindWord204(wine.type)].filter(Boolean).join(' · ')}</span></span>
        {/* 172: three cards in a row said the same sentence with the same note; where the wine is from and its grapes tell them apart. */}
        {(wine.region || wine.grapes?.length) && <span className="block break-words text-xs leading-5 text-stone-500" data-testid="home-facts172">{[wine.region, wine.grapes?.slice(0, 2).join(', ')].filter(Boolean).join(' · ')}</span>}
        <span className={`mt-2 flex flex-wrap items-center gap-2 text-sm font-semibold ${result.state === 'ready' && result.score >= 65 ? 'text-emerald-800' : 'text-stone-700'}`}>
          {own202?.state ? <OwnChip202 own={own202} /> : <>{result.state === 'ready' && <ScorePill150 score={result.score} />}
          <span className="min-w-0">{result.state === 'ready' ? result.title : 'Afinidad por calcular'}</span></>}</span>
        {(() => { const hint = result.state === 'ready' ? leaning172(toCount205(rated168), wine).hint : null;
          return hint && <span className="mt-1.5 block text-[13px] font-medium leading-5 text-emerald-800" data-testid="home-liked172">{hint}</span>; })()}
        {(() => { const text = result.state === 'ready'
          ? (own182 !== undefined ? own182 || (result.score < 80 ? said189(result.caution) : '') || ''
            : (result.score >= 65 ? result.matches.slice(0, 2).map(said189).join(' ') : '') || said189(result.caution) || said189(result.matches[0]) || 'El encaje depende del conjunto de sus rasgos.')
          : result.reason === 'profile' ? 'Falta conocer tus gustos.' : 'Revisa qué datos faltan en su ficha.';
          return text && <span className="mt-1.5 block text-[13px] leading-5 text-stone-600" data-testid="home-reason182">{text}</span>; })()}
      </span>
    </button>;
  };
  const asks203 = Boolean(ownerId && !hasProfile && readAnonymousTest196());
  const half203 = hasProfile ? null : halfTest203(ownerId);
  // 203: with the test done, what it was done for (the wines) comes before the list of what is left to do.
  // 204: without network Inicio shows what it kept, and the wines are not in it: the card asked to save the first one to who has a full cellar.
  const steps203 = guideReady158 && !readError && !offline192 && <div className="mb-7"><NativeFirstSteps158 key={ownerId ?? 'anonymous'} ownerId={ownerId} hasQuiz={hasProfile}
    hasScan={recent.length > 0 || scanned.length > 0} hasSaved={hasSaved158} hasRated={hasRated158} unratedIn204={unratedIn204} /></div>;
  return <div className="matchrim-app-shell matchrim-native-home-shell min-h-screen bg-[#f3efe9] text-stone-950" data-testid="native-home98">
    <main className="matchrim-native-home-main matchrim-native-safe-x mx-auto w-full max-w-xl pb-[calc(7rem+var(--matchrim-safe-bottom))] pt-[calc(1rem+var(--matchrim-safe-top))]">
      <header className="mb-5 flex min-h-11 items-center justify-between gap-3">
        <h1 className="flex items-center gap-2 whitespace-nowrap text-[24px] font-bold" style={{ WebkitTextSizeAdjust: '100%' }}><img src="/lovable-uploads/cf98d0b7-f33d-40fe-bd49-d139d0354da1.png" className="h-[32px] w-[32px] object-contain" alt="" />Matchrim</h1>
        <button type="button" aria-label={ownerId ? 'Abrir perfil' : 'Entrar en Matchrim'} className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full border border-stone-200 bg-white" onClick={() => navigate(ownerId ? '/profile' : buildAuthRedirectPath('/profile'))}><UserRound className="h-5 w-5" /></button>
      </header>
      {!hasProfile && !loading && !readError && !asks203 && <div className="mb-5" data-testid="native-home-hero137">
        <h2 className="text-[26px] font-bold leading-8 tracking-tight">¿Te va a gustar ese vino?</h2>
        <p className="mt-2 text-base leading-6 text-stone-600">Haz una foto a la botella o a la carta y te decimos cuánto encaja contigo antes de pedirlo.</p>
      </div>}
      <button type="button" aria-label="Buscar vino o bodega" className="mb-4 flex min-h-12 w-full items-center gap-3 rounded-full border border-stone-200 bg-white px-4 py-3 text-left text-sm text-stone-500 shadow-sm [html.matchrim-accessibility-text_&]:gap-[8px] [html.matchrim-accessibility-text_&]:rounded-3xl [html.matchrim-accessibility-text_&]:px-[14px]" onClick={() => setSearchOpen(true)}><Search className="h-5 w-5 shrink-0" aria-hidden="true" /><span className="min-w-0 flex-1 [overflow-wrap:normal]">Busca un vino por su nombre</span></button>

      {/* 137: the three things people open the app for, one tap away (they were behind the Escanear tab). */}
      <nav aria-label="Qué quieres hacer" className="mb-7 grid grid-cols-2 gap-2 [html.matchrim-accessibility-text_&]:grid-cols-1" data-testid="native-home-actions137">
        {/* 150: the two doors are not equals: scanning is what the app is for, so it is the filled one. */}
        {([['/escanear/etiqueta', Camera, 'Botella o carta', '¿Me gustará? ¿Cuál pido?', true], ['/restaurante', Utensils, 'Comida y vino', '¿Qué va con mi plato?', false]] as const).map(([route, Icon, title, hint, main]) =>
          <button key={route} type="button" data-main150={main || undefined} className={`flex min-h-28 min-w-0 flex-col items-start justify-between gap-3 rounded-2xl p-3.5 text-left [html.matchrim-accessibility-text_&]:min-h-[72px] [html.matchrim-accessibility-text_&]:flex-row [html.matchrim-accessibility-text_&]:items-center [html.matchrim-accessibility-text_&]:justify-start [html.matchrim-accessibility-text_&]:gap-[12px] [html.matchrim-accessibility-text_&]:p-[14px] ${main ? 'bg-red-900 text-white shadow-[0_8px_18px_-8px_rgba(127,29,29,.6)] active:bg-red-950' : `${card150} active:bg-stone-50`}`} onClick={() => navigate(route, route === '/restaurante' ? { state: { place198: 'last' } } : undefined)}>
            <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full [html.matchrim-accessibility-text_&]:h-[40px] [html.matchrim-accessibility-text_&]:w-[40px] ${main ? 'bg-white/15 text-white' : 'bg-red-50 text-red-900'}`}><Icon className="h-5 w-5" aria-hidden="true" /></span>
            <span className="block min-w-0"><span className="block text-base font-bold leading-5">{title}</span><span className={`mt-1 block text-xs leading-4 [html.matchrim-accessibility-text_&]:sr-only ${main ? 'text-red-100' : 'text-stone-600'}`}>{hint}</span></span>
          </button>)}
      </nav>
      {/* 203: it was the last block of Home, under «Haz el test de paladar»: whoever had just done it was sent to do it again. It comes
          when Home has finished reading, so nothing above it (search and the two doors) may move: neither does the greeting then. */}
      {asks203 && !loading && !readError && <AnonymousTest196 onDone={onRetry} />}
      {/* 158: the tour of the app (opens by itself only for someone who has done nothing yet) and the first steps. */}
      {!readError && <div className="-mt-4 mb-3 flex justify-end" data-testid="native-home-guide158">
        <MatchrimQuickGuide key={ownerId ?? 'anonymous'} ownerId={ownerId} ready={guideReady158} hasProfile={hasProfile}
          existing={Boolean(hasProfile || hasSaved158 || recent.length || scanned.length || asks203)} />
      </div>}
      {!hasProfile && steps203}

      {/* 207: the wine they asked for from a list, while they still remember it. */}
      {ownerId && Capacitor.isNativePlatform() && <AskOrdered207 key={ownerId} owner={ownerId} />}
      {/* 142: the wine just scanned is the first thing on Home. 143: with «¿Te gustó?» right there, as the owner saw in Vivino. */}
      {scanned.length > 0 && <div className={`mb-7 overflow-hidden ${card150}`} data-testid="native-home-last-scan142">
        <button type="button" className="flex w-full items-center gap-4 p-4 text-left active:bg-stone-50 [html.matchrim-accessibility-text_&]:flex-wrap [html.matchrim-accessibility-text_&]:gap-[8px] [html.matchrim-accessibility-text_&]:p-[12px]" onClick={() => void openScanned(scanned[0])}>
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-900 [html.matchrim-accessibility-text_&]:h-[48px] [html.matchrim-accessibility-text_&]:w-[48px]"><Camera className="h-5 w-5" aria-hidden="true" /></span>
          <span className="min-w-0 flex-1 [html.matchrim-accessibility-text_&]:basis-full"><span className="block text-[11px] font-bold uppercase tracking-wider text-red-900">Tu último escaneo</span>
            <span className="mt-0.5 block break-words text-base font-semibold leading-6">{scanned[0].name}</span>
            <span className="block break-words text-xs text-stone-500">{[scanned[0].winery, scanned[0].vintage].filter(Boolean).join(' · ')}</span></span>
          {already168?.score ? <span className="flex shrink-0 flex-col items-center gap-1"><ScorePill150 score={already168.score.value} large /><span className="text-xs font-semibold text-stone-700"><span className="sr-only">{already168.score.value} de 100, </span>tu nota{ofYear202(already168)}</span></span> : scanned[0].score !== null && <ScorePill150 score={scanned[0].score} large />}
          <ChevronRight className="h-5 w-5 shrink-0 text-stone-400" aria-hidden="true" />
        </button>
        {ownerId && <div className="flex min-h-14 items-center justify-between gap-3 border-t border-stone-100 bg-stone-50 px-4 py-2 [html.matchrim-accessibility-text_&]:flex-wrap [html.matchrim-accessibility-text_&]:gap-[8px] [html.matchrim-accessibility-text_&]:px-[12px]" data-testid="native-home-liked143">
          {already168 && liked?.key !== scanKey(scanned[0]) ? <p className="text-sm font-semibold text-emerald-900" data-testid="native-home-rated168">{already168.score ? [`${yours202(already168)} es ${already168.score.value}`, matchrimLine202(already168, scanned[0].score)].filter(Boolean).join('. ') : `Ya lo valoraste: ${already168.state === 'love' ? 'te encantó' : already168.state === 'liked' ? 'te gustó' : already168.state === 'ok' ? 'correcto' : 'no te gustó'}`}</p>
            : scanned[0].saved || (liked?.ok && liked.key === scanKey(scanned[0])) ? <p role="status" className="text-sm font-semibold text-emerald-900">Guardado en Probados</p>
            : <>{liked?.key === scanKey(scanned[0]) ? <span role="alert" className="min-w-0 text-sm text-red-800" data-testid="home-liked-failed198">No se ha podido guardar. Toca otra vez.</span> : <span className="text-sm text-stone-700">¿Lo has probado?</span>}
              {/* 202: «Me gustó» was kept here as «Me encantó». Now the four faces, as in Mis vinos. */}
              <QuickRate202 onSay={state => { const wine = scanned[0], told = tellMove202(ownerId); void saveStoreWine196(ownerId, { name: wine.name, producer: wine.winery, vintage: wine.vintage }, 'tasted', state).catch((): SaveResult196 => ({ ok: false })).then(({ ok, id, was }) => { void told(ok ? id : null, was);
                if (!ok && !here201.current && localAccount198() === ownerId) toast.error(`No sabemos si se ha guardado «${wine.name}». Míralo en Mis vinos.`); setLiked({ key: scanKey(wine), ok }); if (ok) { markScannedSaved144(ownerId, wine); savedIn212(ownerId, 'tasted'); } }); }} /></>}
        </div>}
      </div>}
      <section aria-labelledby="home-wines98-title">
        {/* 184: at the largest iOS text «Ver todos» broke letter by letter beside the title; it now drops below it whole. */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3">
          <h2 id="home-wines98-title" className={title150}>{hasProfile || loading ? 'Para tu paladar' : 'Primero, tus gustos'}</h2>
          {hasProfile && recommendations.length > 3 && <button ref={allButton} type="button" className="min-h-11 shrink-0 whitespace-nowrap text-sm font-semibold text-red-900" onClick={() => setAllOpen(true)}>Ver todos</button>}
        </div>
        {offline192 && !loading && <p role="status" className="-mt-1 mb-3 text-sm leading-6 text-stone-600" data-testid="native-home-offline192">{typeof navigator !== 'undefined' && navigator.onLine === false ? 'Sin conexión.' : 'No hemos podido actualizar.'} Te enseñamos lo último que guardamos. <button type="button" className="min-h-[44px] font-semibold text-red-900" onClick={onRetry}>Actualizar</button></p>}
        {loading ? <div role="status" className="space-y-4" aria-label="Cargando vinos">
          {[0, 1].map(key => <div key={key} className="flex gap-4"><div className="h-36 w-24 shrink-0 rounded-md bg-stone-100 motion-safe:animate-pulse" /><div className="flex-1 space-y-3 py-4"><div className="h-4 w-3/4 rounded bg-stone-100" /><div className="h-4 w-1/2 rounded bg-stone-100" /></div></div>)}
        </div> : readError ? <div role="alert" className="border-y border-stone-200 py-5" data-testid="native-home-read-error225">
          <p className="text-base font-semibold">{readError === 'profile' ? 'No hemos podido cargar tus gustos' : 'No hemos podido cargar tu bodega'}</p>
          {/* 187 (the 185 on the owner's iPhone in airplane mode): the message did not say the connection was the reason. */}
          <p className="mt-2 text-sm leading-6 text-stone-600" data-testid="native-home-read-error187">{typeof navigator !== 'undefined' && navigator.onLine === false
            ? 'Parece que no hay conexión. Tus gustos y tus vinos siguen guardados: vuelve a cargar cuando tengas red.'
            : readError === 'profile'
            ? 'No necesitas repetir el test. Vuelve a cargarlo para ver recomendaciones para ti.'
            : 'Necesitamos tus vinos y valoraciones para actualizar las recomendaciones.'}</p>
          <button type="button" className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-red-900" onClick={onRetry}>
            <RefreshCw className="h-4 w-4 shrink-0" aria-hidden="true" />Reintentar carga
          </button>
        </div> : recommendations.length ? <div className="space-y-3" data-testid="native-home-wines98">
          {recommendations.slice(0, 3).map(wine => renderWine(wine))}
          {leftOut195 && <p className="text-sm leading-6 text-stone-600" data-testid="home-left-out195">{leftOut195} Si cambias de opinión, valóralos otra vez en Mis vinos.</p>}
        </div> : !hasProfile ? <div className="rounded-xl bg-red-950 p-5 text-white" data-testid="native-home-taste137">
          <p className="text-base leading-6">Para decirte si un vino te va a gustar necesitamos conocer tu paladar. No hace falta saber de vino: son 20 preguntas sobre sabores que ya conoces, como el café, el limón o el picante.</p>
          <button type="button" className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-white px-4 py-3 font-semibold text-red-950" aria-label={half203 ? 'Seguir el test' : 'Conocer mis gustos'} onClick={() => navigate('/matchrim')}>
            {half203 ? half203.whole ? 'Terminar el test' : `Seguir el test · pregunta ${half203.question} de ${half203.total}` : 'Conocer mis gustos · 2 min'}<ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div> : <div className="border-y border-stone-200 py-6">
          <p className="text-base leading-7 text-stone-700">{unavailable ? typeof navigator !== 'undefined' && navigator.onLine === false ? 'Sin conexión. En cuanto vuelva la red, aquí verás vinos para ti.' : 'No hemos podido cargar tus recomendaciones.' : exhausted ? 'Ya tienes estos vinos en tu colección.' : 'Empieza por una botella que tengas delante.'}</p>
          <button type="button" className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-red-900 px-4 py-3 font-semibold text-white" onClick={() => navigate(exhausted ? '/my-wines' : '/escanear/etiqueta')}>
            <Camera className="h-5 w-5" aria-hidden="true" />{exhausted ? 'Ver mis vinos' : 'Escanear una botella'}
          </button>
          {unavailable && <button type="button" className="mt-2 min-h-11 font-semibold text-red-900" onClick={() => onRetry ? onRetry() : navigate('/usar-matchrim')}>Reintentar recomendaciones</button>}{/* 174: «Reintentar» opened the restaurant screen instead of trying again. */}
        </div>}
      </section>

      {hasProfile && steps203 && <div className="mt-7">{steps203}</div>}
      {level189 === 'starting' && hasProfile && !loading && !readError && <FirstWines191 key={ownerId ?? 'guest'} ownerId={ownerId} profile={profile} onSearch={query => { setSearchQuery(query); setSearchOpen(true); }} />}

      {scanned.length > 1 && <section className="mt-7" aria-labelledby="home-scanned139-title" data-testid="native-home-scanned139">
        <h2 id="home-scanned139-title" className={`mb-3 ${title150}`}>Escaneos anteriores</h2>
        <div className={`divide-y divide-stone-100 px-4 [html.matchrim-accessibility-text_&]:px-[12px] ${card150}`}>{scanned.slice(1, 5).map(wine => <button key={`${wine.name}|${wine.winery}|${wine.vintage}`} type="button" className="flex min-h-16 w-full items-center gap-3 py-3 text-left [html.matchrim-accessibility-text_&]:flex-wrap [html.matchrim-accessibility-text_&]:gap-[8px] [html.matchrim-accessibility-text_&]:[&>svg:last-child]:hidden" onClick={() => void openScanned(wine)}>
          <span className="min-w-0 flex-1 [html.matchrim-accessibility-text_&]:basis-full"><span className="block break-words text-sm font-medium">{wine.name}</span><span className="mt-1 block break-words text-xs text-stone-500">{[wine.winery, wine.vintage].filter(Boolean).join(' · ')}</span></span>
          {ownScan202(wine)?.score ? <OwnChip202 own={ownScan202(wine)!} /> : wine.score !== null && <ScorePill150 score={wine.score} />}
          <ChevronRight className="h-5 w-5 shrink-0 text-stone-400" aria-hidden="true" />
        </button>)}</div>
      </section>}
      {ownerId && <LastReadings216 rows={uploaded216.slice(0, 3)} title="Lo último que has subido" heading={`min-w-0 ${title150}`} onOpen={route => navigate(route)} onAll={() => navigate('/my-wines?sitios=dia')} />}
      {!uploaded216.length && recent.length > 0 && <section className="mt-7" aria-labelledby="home-recent98-title">
        <h2 id="home-recent98-title" className={`mb-3 ${title150}`}>Recientes</h2>
        <div className={`divide-y divide-stone-100 px-4 [html.matchrim-accessibility-text_&]:px-[12px] ${card150}`}>{recent.slice(0, 3).map(item => <button key={item.id} type="button" className="flex min-h-16 w-full items-center gap-3 py-3 text-left [html.matchrim-accessibility-text_&]:gap-[8px]" onClick={() => navigate(item.route)}>
          {/* 168: the scanner's own bookkeeping («1 referencia confirmada · 3 objetos · 1 dudosos») was cleaned on the scan screen in 146 and still shown here. */}
          <span className="min-w-0 flex-1"><span className="block break-words text-sm font-medium">{plain146(item.title)}</span>{item.subtitle && plainSubtitle146(item.subtitle) && <span className="mt-1 block break-words text-xs text-stone-500">{plainSubtitle146(item.subtitle)}</span>}</span><ChevronRight className="h-5 w-5 shrink-0 text-stone-400 [html.matchrim-accessibility-text_&]:hidden" aria-hidden="true" />
        </button>)}</div>
      </section>}
      {(hasProfile || readError) && <button type="button" className="mt-7 flex min-h-14 w-full items-center justify-between gap-3 border-t border-stone-200 py-4 text-left text-sm font-medium text-stone-600" onClick={() => navigate(ownerId ? '/profile' : '/matchrim')}>
        Mis gustos<ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      </button>}
    </main>
    <Dialog.Root open={allOpen} onOpenChange={setAllOpen}>
      <Dialog.Portal><Dialog.Overlay className="fixed inset-0 z-50 bg-black/40" /><Dialog.Content className="fixed inset-0 z-50 mx-auto flex w-full max-w-xl flex-col bg-[#f3efe9] px-4 [html.matchrim-accessibility-text_&]:px-[14px] pb-[calc(1rem+var(--matchrim-safe-bottom))] pt-[calc(1rem+var(--matchrim-safe-top))]">
        <div className="mb-2 flex shrink-0 items-center justify-between gap-3"><Dialog.Title className="text-lg font-semibold">Para tu paladar</Dialog.Title><Dialog.Close className="flex h-11 w-11 items-center justify-center" aria-label="Cerrar lista"><X className="h-5 w-5" /></Dialog.Close></div>
        <Dialog.Description className="text-sm text-stone-600">{`${recommendations.length} vinos del catálogo Winerim que aún no tienes, ordenados por afinidad.`}</Dialog.Description>
        <div className="mt-3 min-h-0 flex-1 space-y-3 overflow-y-auto pb-2" data-testid="native-home-all136">{recommendations.map(wine => renderWine(wine, true))}</div>
      </Dialog.Content></Dialog.Portal>
    </Dialog.Root>
    <Dialog.Root open={searchOpen} onOpenChange={setSearchOpen}>
      <Dialog.Portal><Dialog.Overlay className="fixed inset-0 z-50 bg-black/40" /><Dialog.Content className="fixed inset-0 z-50 mx-auto flex w-full max-w-xl flex-col bg-[#f3efe9] px-4 [html.matchrim-accessibility-text_&]:px-[14px] pb-[calc(1rem+var(--matchrim-safe-bottom))] pt-[calc(1rem+var(--matchrim-safe-top))]">
        <div className="mb-4 flex shrink-0 items-center justify-between gap-3 [html.matchrim-accessibility-text_&]:mb-[10px]"><Dialog.Title className="text-lg font-semibold [html.matchrim-accessibility-text_&]:text-[30px] [html.matchrim-accessibility-text_&]:leading-[36px]" style={{ WebkitTextSizeAdjust: '100%' }}>Buscar vino</Dialog.Title><Dialog.Close className="flex h-11 w-11 items-center justify-center [html.matchrim-accessibility-text_&]:h-[44px] [html.matchrim-accessibility-text_&]:w-[44px]" aria-label="Cerrar búsqueda"><X className="h-5 w-5 [html.matchrim-accessibility-text_&]:h-[28px] [html.matchrim-accessibility-text_&]:w-[28px]" /></Dialog.Close></div>
        <Dialog.Description className="sr-only">Busca un vino y mira cuánto encaja con tus gustos.</Dialog.Description>
        <div className="min-h-0 overflow-y-auto"><NativeStoreSearch139 browse profile={profile} rated202={rated168} own199={{ ownerId, onOpen: wine => { setSearchOpen(false); navigate(mineRoute199(wine), { state: { openOwn197: wine.id, search204: searchQuery } }); } }} onManualEntry={name => {
          setSearchOpen(false);
          if (!ownerId) stashSignedOutWineDraft134({ name });
          navigate(ownerId ? '/my-wines/add' : buildAuthRedirectPath('/my-wines/add'), ownerId ? { state: { ...createNativeWineDraft98({ name }, ownerId), search191: searchQuery } } : undefined);
        }} onAsk={question => { askAiRim197(ownerId, question); navigate('/inteligencia-liquida'); }} query={searchQuery} onQuery={setSearchQuery} onSelect={wine => { setSearchOpen(false); setFromSearch(true); setCatalogueRule144(false); setSearched(wine); }} /></div>
      </Dialog.Content></Dialog.Portal>
    </Dialog.Root>
    <NativeSearchWine138 wine={searched} profile={profile} catalogueRule={catalogueRule144} backLabel={fromSearch ? 'Volver a la búsqueda' : fromAirim197 ? 'Volver a aiRIM' : undefined}
      onClose={() => { setSearched(null); if (fromAirim197) { setFromAirim197(false); navigate('/inteligencia-liquida'); return; } if (fromSearch) { setFromSearch(false); setSearchOpen(true); } }} />
    {detail}<MobileBottomNav />
  </div>;
};
