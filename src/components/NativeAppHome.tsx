import { useRatedWines157 } from '@/hooks/useRatedWines157';
import { toCount205 } from '@/utils/ratedKept205';
import { withoutRejected195 } from '@/utils/typeLeaning195';
import { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { diskGet145, diskSet145 } from '@/utils/storeDiskCache145';
import { readHome192 } from '@/utils/homeSnapshot192';
import { healed199 } from '@/utils/heal199';
import { Capacitor } from '@capacitor/core';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { useLocation, useNavigate } from 'react-router-dom';
import { rememberPicks172 } from '@/utils/airimPicks172';
import { kindWord204 } from '@/utils/wineFormatters';
import {
  ArrowUpRight,
  BrainCircuit,
  Camera,
  ChevronRight,
  Compass,
  FileText,
  History,
  Layers3,
  LoaderCircle,
  ScanLine,
  Sparkles,
  UserRound,
  Wine,
  X,
} from 'lucide-react';
import AppNav from '@/components/AppNav';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import MobileBottomNav from '@/components/MobileBottomNav';
import { buildAuthRedirectPath } from '@/utils/navigation';
import heroWine from '@/assets/hero-tinto-versatil.jpg';
import {
  SCAN_HISTORY_UPDATED_EVENT,
  getScanHistory,
  type ScanHistoryItem,
} from '@/utils/scanHistory';
import { buildWinerimWineUrl, type WinerimWineWithMatch } from '@/services/winerimApi';
import AiRimMark from '@/components/AiRimMark';
import MatchrimQuickGuide from '@/components/MatchrimQuickGuide';
import WineCard from '@/components/WineCard';
import type { MatchrimProfileLike } from '@/utils/matchrimPassport';
import { buildNativeRecommendation95 } from '@/utils/nativeRecommendation95';
import { NativeHome98 } from '@/components/NativeHome98';

type HomeLearningInfo = {
  samples: number;
  confidence: number;
};

const HOME_DISK148 = 'matchrim.home_wines.v1';
interface NativeAppHomeProps {
  onboardingReady?: boolean;
  hasSavedWines?: boolean;
  /** 204: one wine rated is enough, also when we do not know how it tastes and it teaches nothing. */
  hasRatedWines?: boolean;
  /** 204: the section of Mis vinos where there is a wine to rate. */
  unratedIn204?: string;
  hasQuizResults: boolean;
  matchrimCode?: string;
  loadingCode?: boolean;
  learningInfo?: HomeLearningInfo | null;
  recommendations?: WinerimWineWithMatch[];
  loadingRecommendations?: boolean;
  recommendationsUnavailable?: boolean;
  recommendationsExhausted?: boolean;
  activeProfile?: MatchrimProfileLike | null;
  nativeHomeReadError?: 'profile' | 'wines' | null;
  nativeHomeOffline192?: boolean;
  onRetryNativeHome?: () => void;
}

const scanTypeLabels: Record<ScanHistoryItem['type'], string> = {
  label: 'Etiquetas',
  'wine-menu': 'Carta',
  'food-menu': 'Menú',
  dish: 'Plato',
  'shop-link': 'Búsqueda',
};

const formatScanTime = (timestamp: number) => {
  const minutes = Math.max(0, Math.round((Date.now() - timestamp) / 60000));
  if (minutes < 1) return 'Ahora';
  if (minutes < 60) return `Hace ${minutes} min`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `Hace ${hours} h`;
  return `Hace ${Math.round(hours / 24)} d`;
};

const NativeAppHome = ({
  onboardingReady = true,
  hasSavedWines = false,
  hasRatedWines = false,
  unratedIn204,
  hasQuizResults,
  matchrimCode = '',
  loadingCode = false,
  learningInfo = null,
  recommendations = [],
  loadingRecommendations = false,
  recommendationsUnavailable = false,
  recommendationsExhausted = false,
  activeProfile = null,
  nativeHomeReadError = null,
  nativeHomeOffline192 = false,
  onRetryNativeHome,
}: NativeAppHomeProps) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const isNative = Capacitor.isNativePlatform();
  const hasCode = hasQuizResults && Boolean(matchrimCode);
  const ownerId = user?.id ?? null;
  const [recentScans, setRecentScans] = useState<ScanHistoryItem[]>(() => getScanHistory(ownerId).slice(0, 3));
  const [selection, setSelection] = useState<{ wine: WinerimWineWithMatch; ownerId: string | null; open?: boolean; trigger?: HTMLButtonElement; profile202?: MatchrimProfileLike | null } | null>(null);
  // 202 (iPhone): the wines of the last time are on screen at once, and the sheet of one of them closed by itself when the
  // fresh ones arrived, a second later. There only another account closes it.
  const fresh202 = isNative ? null : recommendations, taste202 = isNative ? null : activeProfile;
  useLayoutEffect(() => { setSelection(null); }, [ownerId, taste202, fresh202]);
  // 148: Home showed grey boxes for some seconds on every start while the recommendations loaded. What was last shown
  // to this person is kept on the phone for a week and shown at once; the fresh answer replaces it when it arrives.
  const homeKey148 = ownerId ?? 'anonymous';
  const kept148 = useMemo(() => { if (!isNative) return null; const week = diskGet145<{ wines: WinerimWineWithMatch[]; profile: typeof activeProfile }>(HOME_DISK148, homeKey148); if (week || !ownerId || healed199()) return week;
    // 202: after more than a week without opening the app Home was grey again; the last Home kept for when there is no network (thirty days) is shown meanwhile. Not after a failure:
    // that copy is left in place (without network it is all there is), and if it is the broken one the screen failed again instead of healing.
    const last = readHome192<WinerimWineWithMatch>(ownerId); return last ? { wines: last.wines, profile: last.active } : null; }, [isNative, homeKey148, ownerId]);
  const waiting148 = loadingCode || loadingRecommendations;
  useEffect(() => { if (isNative && !waiting148 && recommendations.length > 0 && activeProfile) diskSet145(HOME_DISK148, homeKey148, { wines: recommendations.slice(0, 12), profile: activeProfile }, 3); },
    [isNative, waiting148, recommendations, activeProfile, homeKey148]);
  const fromDisk148 = isNative && waiting148 && recommendations.length === 0 && Array.isArray(kept148?.wines) && kept148!.wines.length > 0 && Boolean(kept148!.profile);
  const all195 = fromDisk148 ? kept148!.wines : recommendations, rated195 = useRatedWines157(isNative && Boolean(ownerId));
  // 195: no kind of wine the person has rejected twice and never loved (no note changes; see typeLeaning195).
  const { wines: shownWines148, note: note195 } = useMemo(() => isNative ? withoutRejected195(all195, toCount205(rated195)) : { wines: all195, note: null }, [isNative, all195, rated195]);
  const shownProfile148 = fromDisk148 ? kept148!.profile : activeProfile;
  const selected202 = selection?.ownerId === ownerId && selection.open !== false ? selection.wine : null;
  // 202: the open sheet takes the fresh row of its wine, and stays also when that wine is no longer among the fresh ones.
  const selectedWine = !selected202 ? null : isNative ? all195.find(wine => String(wine.id) === String(selected202.id)) ?? selected202
    : all195.includes(selected202) ? selected202 : null;
  // 202: a wine that is no longer among the fresh ones keeps the palate it was calculated with: with today's, its 89 turned into «Tu afinidad necesita actualizarse».
  const stale202 = Boolean(selectedWine) && !all195.includes(selectedWine!);
  // 172: aiRIM shows these wines under an answer about choosing a wine, and a tap there opens the wine here.
  const location172 = useLocation();
  const openPick172 = (location172.state as { openPick172?: string } | null)?.openPick172;
  useEffect(() => {
    if (!isNative) return;
    rememberPicks172(ownerId, shownProfile148 ? shownWines148.flatMap(wine => { const { result } = buildNativeRecommendation95(wine, shownProfile148);
      return result.state === 'ready' ? [{ id: String(wine.id), name: wine.name, winery: wine.winery ?? '', type: kindWord204(wine.type), region: wine.region ?? '', vintage: wine.vintage, score: result.score }] : []; }) : []);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isNative, ownerId, shownWines148, shownProfile148]);
  // 173 (seen on the owner's iPhone with the 172): the tap went to Home and no sheet opened. Home reloads its wines a
  // moment after showing them (saved wines, learning) and every reload closes what was open, after the request had
  // already been dropped. The request is now kept until the sheet is open on the settled list, or the person closes it.
  const [pendingPick173, setPendingPick173] = useState<string | null>(openPick172 ?? null);
  useEffect(() => { if (!openPick172) return; setPendingPick173(openPick172); navigate('/', { replace: true, state: null });
    const timer = window.setTimeout(() => setPendingPick173(null), 20000); return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openPick172]);
  useEffect(() => {
    if (!isNative || !pendingPick173) return;
    const wine = shownWines148.find(item => String(item.id) === pendingPick173);
    if (wine && selection?.wine !== wine) setSelection({ wine, ownerId, open: true, profile202: shownProfile148 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isNative, pendingPick173, shownWines148, selection, ownerId]);

  useLayoutEffect(() => {
    const refresh = () => setRecentScans(getScanHistory(ownerId).slice(0, 3));
    refresh();
    window.addEventListener(SCAN_HISTORY_UPDATED_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(SCAN_HISTORY_UPDATED_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [ownerId]);

  const openProfile = () => {
    navigate(user ? '/profile' : buildAuthRedirectPath('/profile'));
  };

  if (isNative) return <NativeHome98 key={ownerId ?? 'anonymous'} ownerId={ownerId} hasProfile={hasCode || fromDisk148}
    offline192={nativeHomeOffline192} readError={nativeHomeReadError} onRetry={onRetryNativeHome}
    guideReady158={onboardingReady && !loadingCode} hasSaved158={hasSavedWines} unratedIn204={unratedIn204} hasRated158={hasRatedWines || (learningInfo?.samples ?? 0) > 0}
    loading={waiting148 && !fromDisk148} unavailable={recommendationsUnavailable}
    exhausted={recommendationsExhausted} recommendations={shownWines148} leftOut195={note195} profile={shownProfile148}
    recent={recentScans} onSelect={(wine, trigger) => setSelection({ wine, ownerId, open: true, trigger, profile202: shownProfile148 })}
    detail={<DialogPrimitive.Root open={Boolean(selectedWine)} onOpenChange={open => { if (!open) { setPendingPick173(null); setSelection(previous => previous ? { ...previous, open: false } : null); } }}>
      <DialogPrimitive.Portal><DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/40" />
        <DialogPrimitive.Content aria-describedby="home-wine98-description" onCloseAutoFocus={event => {
          if (selection?.trigger?.isConnected) { event.preventDefault(); selection.trigger.focus(); }
        }} className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[min(94dvh,calc(100dvh-var(--matchrim-safe-top)))] w-full max-w-xl flex-col overflow-hidden rounded-t-lg bg-white text-stone-950">
          <div className="flex shrink-0 items-center justify-between gap-3 border-b border-stone-200 px-4 py-2 [html.matchrim-accessibility-text_&]:px-[14px] [html.matchrim-accessibility-text_&]:py-[6px]">
            <DialogPrimitive.Title className="text-base font-semibold">El vino y tú</DialogPrimitive.Title>
            <DialogPrimitive.Close className="flex h-11 w-11 items-center justify-center" aria-label="Cerrar explicación del vino"><X className="h-5 w-5" aria-hidden="true" /></DialogPrimitive.Close>
          </div>
          <div className="min-h-0 overflow-y-auto px-4 [html.matchrim-accessibility-text_&]:px-[10px] pb-[calc(1rem+var(--matchrim-safe-bottom))]">
            <DialogPrimitive.Description id="home-wine98-description" className="sr-only">La botella, su ficha y cómo encaja con tus gustos.</DialogPrimitive.Description>
            {selectedWine && <WineCard wine={selectedWine} index={0} profile={(stale202 ? selection?.profile202 : null) ?? shownProfile148 ?? selection?.profile202} />}
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>} />;

  const homeIntroduction = <>
    <p className="text-sm font-semibold text-red-800">Tu vino, con contexto</p>
    <h1 id="home-decision-title" className="matchrim-native-display-title mt-1 text-[2rem] font-bold leading-[1.08] text-slate-950">
      ¿Qué quieres elegir?
    </h1>
    <p className="mt-2 max-w-xl text-[15px] leading-6 text-slate-600">
      Haz una foto. Matchrim identifica, compara y explica qué encaja contigo.
    </p>
  </>;

  return (
    <div className={isNative ? 'matchrim-native-home-shell matchrim-app-shell min-h-screen text-slate-950' : 'matchrim-app-shell min-h-screen text-slate-950'}>
      {!isNative && (user ? <AppNav /> : (
        <header className="border-b border-slate-200 bg-white px-4 py-3">
          <div className="mx-auto flex max-w-6xl items-center justify-between">
            <button type="button" onClick={() => navigate('/')} className="matchrim-pressable flex min-h-11 items-center gap-3">
              <img src="/lovable-uploads/cf98d0b7-f33d-40fe-bd49-d139d0354da1.png" alt="Logo Matchrim" className="h-8 w-8" />
              <span className="text-lg font-bold">Matchrim</span>
            </button>
            <Button variant="outline" onClick={() => navigate(buildAuthRedirectPath('/'))}>Entrar</Button>
          </div>
        </header>
      ))}

      <main className="matchrim-native-home-main matchrim-native-safe-x mx-auto w-full max-w-2xl pb-[calc(7.5rem+var(--matchrim-safe-bottom))] pt-[calc(1rem+var(--matchrim-safe-top))] sm:pt-6">
        <div className={isNative ? 'matchrim-native-home-header flex min-h-12 items-center justify-between gap-3' : 'flex min-h-12 items-center justify-between gap-3'}>
          <button type="button" onClick={() => navigate('/')} className="matchrim-pressable flex min-h-11 items-center gap-2.5 text-left" aria-label="Inicio de Matchrim">
            <img src="/lovable-uploads/cf98d0b7-f33d-40fe-bd49-d139d0354da1.png" alt="" className="h-8 w-8" />
            <span className="text-lg font-bold text-slate-950">Matchrim</span>
          </button>
          <button
            type="button"
            onClick={openProfile}
            className="matchrim-pressable flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm"
            aria-label={user ? 'Abrir perfil' : 'Entrar en Matchrim'}
          >
            <UserRound className="h-5 w-5" />
          </button>
        </div>

        <section className="mt-6" aria-labelledby="home-decision-title">
          {!isNative && homeIntroduction}

          <div className="matchrim-native-scan-grid mt-5 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => navigate('/escanear/etiqueta')}
              className="matchrim-pressable relative flex min-h-[10.5rem] flex-col justify-between overflow-hidden rounded-lg bg-slate-950 p-3 text-left text-white shadow-sm"
            >
              <img src={heroWine} alt="" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-black/45" aria-hidden="true" />
              <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-slate-950">
                <Camera className="h-[1.1rem] w-[1.1rem]" />
              </span>
              <span className="relative z-10 mt-4 block">
                <span className="block text-lg font-bold">Botellas</span>
                <span className="mt-0.5 block text-xs leading-4 text-white/78">Una etiqueta o toda la mesa</span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate('/escanear/carta-vinos')}
              className="matchrim-pressable relative flex min-h-[10.5rem] flex-col justify-between overflow-hidden rounded-lg bg-emerald-950 p-3 text-left text-white shadow-sm"
            >
              <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-950">
                <FileText className="h-[1.1rem] w-[1.1rem]" />
              </span>
              <span className="relative z-10 mt-4 block">
                <span className="block text-lg font-bold">Carta</span>
                <span className="mt-0.5 block text-xs leading-4 text-white/76">Impresa, pizarra o PDF</span>
              </span>
              <ScanLine className="absolute right-3 top-3 h-16 w-16 text-white/8" strokeWidth={1.25} aria-hidden="true" />
            </button>
          </div>
          {isNative && <div className="matchrim-native-home-intro mt-6">{homeIntroduction}</div>}
        </section>

        {isNative && import.meta.env.VITE_MATCHRIM_NATIVE_GUIDE_ENABLED === 'true' && (
          <div className="flex justify-end">
            <MatchrimQuickGuide key={user?.id ?? 'anonymous'} ownerId={user?.id ?? null} ready={onboardingReady}
              existing={Boolean(hasQuizResults || hasSavedWines || recentScans.length)} />
          </div>
        )}

        {isNative && recentScans.length > 0 && (
          <section className="mt-6" aria-labelledby="recent-native-scans-title">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <History className="h-4 w-4 text-slate-500" />
                <h2 id="recent-native-scans-title" className="text-base font-bold text-slate-950">Continuar</h2>
              </div>
              <span className="text-xs font-medium text-slate-500">Últimos análisis</span>
            </div>
            <div className="mt-2 divide-y divide-slate-200 border-y border-slate-200">
              {recentScans.slice(0, 2).map((item) => (
                <button
                  key={`native-${item.id}`}
                  type="button"
                  onClick={() => navigate(item.route)}
                  className="matchrim-pressable flex min-h-16 w-full items-center gap-3 py-3 text-left"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-slate-950">{item.title}</span>
                    <span className="mt-0.5 block truncate text-xs text-slate-500">
                      {scanTypeLabels[item.type]} · {formatScanTime(item.createdAt)}
                    </span>
                  </span>
                  <ChevronRight className="h-5 w-5 shrink-0 text-slate-400" />
                </button>
              ))}
            </div>
          </section>
        )}

        <section className="mt-6 border-y border-slate-200" aria-label="Comparación rápida">
          <button
            type="button"
            onClick={() => navigate('/escanear/etiqueta')}
            className="matchrim-pressable flex min-h-[4.75rem] w-full items-center gap-3 py-3 text-left"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-amber-100 text-amber-950">
              <Layers3 className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold text-slate-950">Comparar 2-5 vinos</span>
              <span className="mt-0.5 block text-sm text-slate-500">Afinidad, confianza y mejor valor</span>
            </span>
            <ChevronRight className="h-5 w-5 shrink-0 text-slate-400" />
          </button>
        </section>

        <section className={isNative ? 'mt-6 border-y border-slate-200' : 'mt-7'} aria-labelledby="airim-home-title">
          <button
            type="button"
            onClick={() => navigate('/inteligencia-liquida')}
            aria-label="Pregunta a aiRIM"
            className={`matchrim-pressable flex w-full items-center gap-3 text-left ${isNative ? 'min-h-[4.75rem] flex-wrap py-3 text-slate-950' : 'rounded-lg bg-red-950 p-4 text-white shadow-sm'}`}
          >
            {isNative ? (
              <AiRimMark className="h-11 w-11 rounded-md bg-red-50 text-red-900 ring-red-50" iconClassName="h-6 w-6" />
            ) : (
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-white/12 text-red-50">
                <BrainCircuit className="h-6 w-6" />
              </span>
            )}
            <span className={isNative ? 'min-w-0 max-w-full flex-1 basis-[min(100%,14rem)]' : 'min-w-0 flex-1'}>
              <span id="airim-home-title" className="block text-base font-bold">{isNative ? 'Consultar a aiRIM' : 'Pregunta a aiRIM'}</span>
              <span className={`mt-0.5 block text-sm leading-5 ${isNative ? 'text-slate-500' : 'text-red-100/85'}`}>
                {learningInfo
                  ? `Tiene en cuenta tu perfil y ${learningInfo.samples} valoraciones.`
                  : hasCode
                    ? 'Usa tu perfil para maridajes y decisiones concretas.'
                    : 'Te orienta y te dice qué dato falta para personalizar.'}
              </span>
            </span>
            <ChevronRight className={`h-5 w-5 shrink-0 ${isNative ? 'text-slate-400' : 'text-red-100'}`} />
          </button>
        </section>

        <section className="mt-7" aria-labelledby="profile-summary-title">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-slate-500">Afinidad personal</p>
              <h2 id="profile-summary-title" className="mt-0.5 text-xl font-bold text-slate-950">
                {hasCode ? 'Tu Matchrim está listo' : 'Hazlo realmente tuyo'}
              </h2>
            </div>
            {hasCode && <span className="rounded-md bg-red-50 px-2 py-1 text-xs font-bold text-red-900">{matchrimCode}</span>}
          </div>

          <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <div className="min-w-0">
              <p className="text-sm leading-5 text-slate-600">
                {hasCode
                  ? learningInfo
                    ? `${learningInfo.samples} ${learningInfo.samples === 1 ? 'valoración afina' : 'valoraciones afinan'} el orden. Confianza de aprendizaje: ${learningInfo.confidence}%.`
                    : 'Tu test ordena afinidades; todavía no hay valoraciones suficientes para aprender.'
                  : loadingCode
                    ? 'Estamos recuperando tu perfil sensorial.'
                    : 'Crea tu perfil sensorial para ordenar cada escaneo por afinidad.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate(hasQuizResults ? '/profile' : '/matchrim')}
              className="matchrim-pressable flex h-11 w-11 items-center justify-center rounded-full bg-red-900 text-white"
              aria-label={hasQuizResults ? 'Ver mi perfil Matchrim' : 'Crear mi perfil Matchrim'}
            >
              {hasQuizResults ? <ArrowUpRight className="h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
            </button>
          </div>
        </section>

        {hasCode && (
          <section className="mt-8" aria-labelledby="home-recommendations-title">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-slate-500">Según tu gusto activo</p>
                <h2 id="home-recommendations-title" className="mt-0.5 text-xl font-bold text-slate-950">Para ti ahora</h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('/usar-matchrim')}
                className="matchrim-pressable min-h-11 px-1 text-sm font-semibold text-red-900"
              >
                Ver todos
              </button>
            </div>

            {loadingRecommendations ? (
              <div className="mt-3 flex min-h-24 items-center gap-3 border-y border-slate-200 py-4 text-sm text-slate-600" role="status">
                <LoaderCircle className="h-5 w-5 animate-spin text-red-800" />
                Ajustando recomendaciones...
              </div>
            ) : recommendations.length > 0 ? (
              <div className="mt-3 divide-y divide-slate-200 border-y border-slate-200">
                {isNative ? recommendations.map((wine) => {
                  const { result } = buildNativeRecommendation95(wine, activeProfile);
                  return <button key={String(wine.id)} type="button"
                    onClick={() => setSelection({ wine, ownerId })}
                    className="matchrim-pressable flex min-h-[5.25rem] w-full flex-wrap items-center gap-3 py-3 text-left"
                    aria-label={`Ver por qué ${wine.name}${result.state === 'ready' ? `. Afinidad orientativa ${result.score} de 100` : '. Afinidad pendiente'}`}>
                    <span className="min-w-0 flex-1 basis-40">
                      <span className="block break-words text-sm font-semibold text-slate-950">{wine.name}</span>
                      <span className="mt-0.5 block break-words text-xs text-slate-500">{wine.winery || 'Referencia pendiente'}</span>
                    </span>
                    <span className="shrink-0 text-sm font-semibold text-red-900">
                      {result.state === 'ready' ? `≈${result.score}/100` : 'Afinidad pendiente'}
                    </span>
                    <ChevronRight aria-hidden="true" className="h-5 w-5 shrink-0 text-slate-400" />
                  </button>;
                }) : recommendations.map((wine) => (
                  <button
                    key={String(wine.id)}
                    type="button"
                    onClick={() => window.open(buildWinerimWineUrl(wine), '_blank', 'noopener,noreferrer')}
                    className="matchrim-pressable flex min-h-[5.25rem] w-full items-center gap-3 py-3 text-left"
                    aria-label={wine.affinityModel === 'confidence-v1'
                      ? `Abrir ficha de ${wine.name}. Afinidad orientativa ${wine.matchPercentage}%, score sensorial ${wine.rawMatchPercentage ?? wine.matchPercentage}%, confianza del perfil ${wine.affinityConfidence ?? 0}%`
                      : `Abrir ficha de ${wine.name}`}
                  >
                    <span className="flex h-14 w-11 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white">
                      {wine.photo ? (
                        <img src={wine.photo} alt="" className="h-full w-full object-contain p-1" loading="lazy" />
                      ) : (
                        <Wine className="h-5 w-5 text-slate-400" />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-slate-950">{wine.name}</span>
                      <span className="mt-0.5 block truncate text-xs text-slate-500">
                        {[wine.winery, wine.region].filter(Boolean).join(' · ') || 'Ficha Winerim'}
                      </span>
                    </span>
                    <span className="shrink-0 text-right">
                      <span className="block text-lg font-bold text-red-900">{'\u2248'}{wine.matchPercentage}%</span>
                      <span className="block text-[10px] font-medium text-slate-500">
                        {wine.affinityModel === 'confidence-v1' || wine.affinityModel === 'scan-local-l2-v1' || wine.affinityModel === 'scan-local-l2-0to5-v2' ? 'orientativa' : 'afinidad'}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => navigate(
                  recommendationsExhausted
                    ? (user ? '/my-wines' : buildAuthRedirectPath('/my-wines'))
                    : '/usar-matchrim',
                )}
                className="matchrim-pressable mt-3 flex min-h-20 w-full items-center gap-3 border-y border-slate-200 py-3 text-left"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-slate-100 text-slate-700">
                  <Compass className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1 text-sm leading-5 text-slate-600">
                  {recommendationsUnavailable
                    ? 'No pude actualizar el catálogo. Puedes reintentarlo desde tus recomendaciones.'
                    : recommendationsExhausted
                      ? 'Ya tienes guardadas las recomendaciones disponibles. Revísalas en tu bodega mientras ampliamos opciones.'
                    : 'Explora vinos compatibles con tu perfil Matchrim.'}
                </span>
                <ChevronRight className="h-5 w-5 shrink-0 text-slate-400" />
              </button>
            )}
          </section>
        )}

        <section className="mt-7" aria-label="Acciones de sommelier">
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => navigate('/wine-styles')}
              className="matchrim-pressable flex min-h-[4.5rem] items-center gap-3 rounded-lg border border-slate-200 bg-white px-3 text-left shadow-sm"
            >
              <Compass className="h-5 w-5 shrink-0 text-red-800" />
              <span className="text-sm font-semibold leading-5 text-slate-900">Descubrir estilos</span>
            </button>
            <button
              type="button"
              onClick={() => navigate(user ? '/my-wines' : buildAuthRedirectPath('/my-wines'))}
              className="matchrim-pressable flex min-h-[4.5rem] items-center gap-3 rounded-lg border border-slate-200 bg-white px-3 text-left shadow-sm"
            >
              <Wine className="h-5 w-5 shrink-0 text-emerald-800" />
              <span className="text-sm font-semibold leading-5 text-slate-900">Abrir mi bodega</span>
            </button>
          </div>
        </section>

        {!isNative && recentScans.length > 0 && (
          <section className="mt-8" aria-labelledby="recent-scans-title">
            <div className="flex items-center gap-2">
              <History className="h-4 w-4 text-slate-500" />
              <h2 id="recent-scans-title" className="text-base font-bold text-slate-950">Últimos escaneos</h2>
            </div>
            <div className="mt-2 divide-y divide-slate-200 border-y border-slate-200">
              {recentScans.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.route)}
                  className="matchrim-pressable flex min-h-16 w-full items-center gap-3 py-3 text-left"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-slate-950">{item.title}</span>
                    <span className="mt-0.5 block truncate text-xs text-slate-500">
                      {scanTypeLabels[item.type]} · {formatScanTime(item.createdAt)}
                    </span>
                  </span>
                  <ChevronRight className="h-5 w-5 shrink-0 text-slate-400" />
                </button>
              ))}
            </div>
          </section>
        )}
      </main>

      {isNative && <DialogPrimitive.Root open={Boolean(selectedWine)} onOpenChange={open => { if (!open) setSelection(null); }}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/60" />
          <DialogPrimitive.Content aria-describedby="home-wine-description"
            className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-lg bg-white text-slate-950">
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-stone-200 px-3 py-2">
              <DialogPrimitive.Title className="min-w-0 text-base font-semibold">Tu elección</DialogPrimitive.Title>
              <DialogPrimitive.Close className="flex h-11 w-11 shrink-0 items-center justify-center" aria-label="Cerrar explicación del vino"><X aria-hidden="true" className="h-5 w-5" /></DialogPrimitive.Close>
            </div>
            <div className="min-h-0 overflow-y-auto px-3 pb-[calc(1rem+var(--matchrim-safe-bottom,0px))]">
              <DialogPrimitive.Description id="home-wine-description" className="sr-only">Cómo encaja este vino con tus gustos actuales.</DialogPrimitive.Description>
              {selectedWine && <WineCard wine={selectedWine} index={0} profile={activeProfile} />}
            </div>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>}
      {(isNative || !user) && <MobileBottomNav />}
    </div>
  );
};

export default NativeAppHome;
