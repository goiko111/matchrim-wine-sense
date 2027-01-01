import { localAccount198 } from '@/utils/matchrimLocalOwner';
import { NativeStoreEstimate139 } from './NativeStoreEstimate139';
import { OwnRow202, RowEstimate156, RowPhoto163 } from './RowEstimate156';
import { useNavigate } from 'react-router-dom';
import { handMenuPhoto144, looksLikeWineList144 } from '@/utils/scanKind144';
import { markScannedSaved144, recordScannedWine139, forgetScannedWine178 } from '@/utils/scannedWines139';
import { NativeSaveChoice142 } from '@/components/NativeSaveChoice142';
import { pastedPhoto151, PASTE_HELP151 } from '@/utils/pastePhoto151';
import { SHARED_PHOTO_EVENT155, takeStashedSharedPhoto155 } from '@/utils/sharedPhoto155';
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { confirm135 } from '@/utils/nativeConfirm135';
import { Capacitor } from '@capacitor/core';
import { Wine,
  AlertTriangle,
  BookOpen,
  ClipboardPaste,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Eye,
  FolderOpen,
  Loader2,
  RefreshCw,
  ScanLine,
  Smartphone,
  Trash2,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import { AffinityExplanation } from '@/components/AffinityExplanation';
import { WinerimOriginalSheet } from '@/components/WinerimOriginalSheet';
import { WinerimSheetLookup } from '@/components/WinerimSheetLookup';
import { catalogWineFromVerifiedSheet } from '@/utils/winerimOriginalSheet';
import { canAdmitNativeCatalogLookup97 } from '@/utils/nativeCatalogAdmission97';
import { normalizeNativeYear105 } from '@/utils/wineYearRole105';
import { localOCRAvailable106, readLocalWineText106, type LocalOCRResult106 } from '@/utils/nativeOCR106';
import { readLabelAnyWay150 } from '@/utils/labelTurn150';
import { isPendingLocalIdentity109, localSingleCandidate109 } from '@/utils/nativeSingleLabel109';
import { applyNativeMaster102, lookupNativeMaster102, nativeMasterAudit102 } from '@/utils/nativeMasterCatalog102';
import { hasMissingVisibleQualifier102 } from '@/utils/nativeWineQualifier102';
import { applyGlobalCatalogue103, independentGlobalProducer103, isGlobalWine103, lookupGlobalCatalogue103 } from '@/utils/nativeGlobalCatalogue103';
import { GlobalWinePicker103, GlobalWineReference103 } from '@/components/wine-import/NativeGlobalCatalogue103';
import { GlobalWineRecovery104 } from '@/components/wine-import/GlobalWineRecovery104';
import { NativeMasterLookup259, NativeMasterReference259 } from '@/components/wine-import/NativeMasterLookup259';
import { CandidateRecovery286, type CandidateResume139 } from '@/components/wine-import/CandidateRecovery286';
import { ScanWaiting139 } from '@/components/ScanWaiting139';
import { NativeWinerimFacts140 } from '@/components/NativeWinerimFacts140';
import { SCAN_STEPS139 } from '@/utils/autoLink139';
import { nativeMasterLink259 } from '@/utils/nativeMasterLink259';
import { makeCellarMasterReference260 } from '@/utils/cellarMasterReference260';
import { nativeDuplicateWineGroups261 } from '@/utils/nativeMasterDuplicates261';
import { AiRimContextGuide } from '@/components/AiRimContextGuide';
import { WineComparisonWorkspace } from '@/components/wine-import/WineComparisonWorkspace';
import { LabelAnalysisView } from '@/components/wine-import/LabelAnalysisView';
import { NativeLabelIdentityEditor218 } from '@/components/wine-import/NativeLabelIdentityEditor218';
import { correctNativeIdentity218, type NativeIdentity218 } from '@/utils/nativeIdentityCorrection218';
import { Button } from '@/components/ui/button';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { useAuth } from '@/contexts/AuthContext';
import { trackAppEvent } from '@/lib/analytics';
import { findWinerimWineForLabel } from '@/services/winerimApi';
import { loadMatchrimScanProfile } from '@/services/matchrimScanProfile';
import { loadNativeScanContext159 } from '@/services/nativeScanContext159';
import { resolveNativeRescanEvolution164, resolveNativeRescanOpinion202, type NativeVerdicts159 } from '@/utils/nativeRescanVerdict159';
import { matchrimLine202, order202, ownOpinion202, ownTitle202 } from '@/utils/ownShow202';
import { ratingOfState202, type Opinion202 } from '@/utils/ownScore202';
import { useRatedWines157 } from '@/hooks/useRatedWines157';
import { evolutionAdvice164 } from '@/utils/evolution164';
import { NativeAffinitySummary } from '@/components/NativeAffinitySummary';
import { savedKind195 } from '@/utils/typeLeaning195';
import type { ScanProfileSnapshot } from '@/utils/scanProfile';
import { makeCellarCatalogEvidence, withCellarInitialAffinity } from '@/utils/bodegaAffinity';
import { sheetType200 } from '@/utils/sheetType200';
import { COLOUR200, colour200 } from '@/utils/teach200';
import { makeCellarPublicReference107 } from '@/utils/cellarPublicReference107';
import { makeCellarReferenceStyle110 } from '@/utils/cellarReferenceStyle110';
import {
  EdgeFunctionError,
  invokeWithEdgeFunctionRetry,
  isProviderCreditExhausted,
} from '@/utils/edgeFunctionResilience';
import { cropImageRegion, cropImageRegionWithQuality, ImagePreparationError, NATIVE_IMAGE_PREPARATION_LIMITS, prepareImageForAnalysis, shouldRejectTextAnalysis, type ImageQualityReport } from '@/utils/imageAnalysis';
import { labelCropPadding } from '@/utils/imageCropGeometry';
import { createScanRequestBudget, cropQualityDeferral, deferRegion, MAX_MANUAL_REGION_REQUESTS, planAdditionalRegionAnalysis, planRegionAnalysis, regionPreflight, ScanRequestLimitError, type ScanRequestBudget } from '@/utils/scanAnalysisPolicy';
import { invokeEdgeFunction } from '@/utils/invokeEdgeFunction';
import { isMatchrimFixtureQaEnabled } from '@/utils/matchrimQaMode';
import { applyScanWineEvidence } from '@/utils/scanWineEvidence';
import { clusterScreenOverlayPins } from '@/utils/screenOverlayPins';
import { useOverlayViewport } from '@/hooks/useOverlayViewport';
import { formatScanRegionProgress, summarizeScanRegionProgress } from '@/utils/scanRegionProgress';
import { regionAnalysisErrorMessage } from '@/utils/regionAnalysisError';
import { manualWineIdentityNotice } from '@/utils/manualWineIdentityNotice';
import { nativeWineConsumerResult, nextNativeWineReview } from '@/utils/multiWineConsumer95';
import {
  buildWineDetectionTiles,
  confirmWineCandidateIdentity,
  correctWineCandidateIdentity,
  determineRegionStatus,
  getConfirmableWineGroups,
  getFullWineDetectionTile,
  getSelectedCandidate,
  groupDuplicateWines,
  getRegionAnalysisConcurrency,
  mapWithConcurrency,
  mergeWineDetectionTileResults,
  normalizeDetectedRegions,
  normalizeRecognitionFallback,
  normalizeScanCoverage,
  normalizeWineCandidates,
  shouldRefineWineDetection,
  summarizeScanRegions,
  type ScanRegion,
  type ScanCoverage,
  type WineCandidate,
} from '@/utils/multiWineScan';
import { recordOwnedScanHistory } from '@/utils/scanHistory';
import { saveLabelBatch, type LabelSaveBatch, type LabelSaveCallback, type LabelSaveResult } from '@/utils/labelScanSave';
import { openCamera133, openGallery168 } from '@/utils/nativeCamera133';
import { useNoteReading216 } from '@/hooks/useNoteReading216';
import { dropFiles198, keepFiles198, readFiles198 } from '@/utils/keptFiles198';
import { beforeSaving198, namesIn198, savedSaid198, type Mine198, type Place198 } from '@/utils/beforeSaving198';
import { offline198 } from '@/utils/keptSession198';
import { ends201, inLine201, tellLate201, wineLine201 } from '@/utils/turn201';
import { supabase } from '@/integrations/supabase/client';
import { readingAge198 } from '@/utils/lastReading198';
import { LastReadingCard198 } from '@/components/LastReading198';
import { saveOwnWinePhoto133 } from '@/utils/ownWinePhoto133';
import { savedIn212 } from '@/utils/cellarSection212';

interface MultiWineLabelScannerProps {
  onExtractComplete: LabelSaveCallback;
}

// 201: the saving goes on after leaving the screen; whoever comes back and saves again waits for it, or everything left was there twice.
const batches201 = new Map<string, Promise<void>>(), PATIENCE201 = 30_000;
type ScanPhase = 'idle' | 'quality' | 'profile' | 'detecting' | 'analyzing' | 'ready' | 'cancelled' | 'error';
const savedPlace158 = { wishlist: 'Guardado en Por probar', tasted: 'Guardado en Probados', collection: 'Guardado en tu bodega' } as const;
type NativeResultView = 'scene' | 'wines' | 'compare';

interface ScanPerformance {
  qualityMs: number;
  profileMs: number;
  detectionMs: number;
  analysisMs: number;
  totalMs: number;
  concurrency: number;
  detectionCalls: number;
  detectionRefined: boolean;
  retries: number;
  edgeRequests: number;
  deferred: number;
}

const PHASE_LABELS: Record<ScanPhase, string> = {
  idle: 'Lista para escanear',
  quality: 'Comprobando imagen',
  profile: 'Cargando tu perfil',
  detecting: 'Localizando botellas y etiquetas',
  analyzing: 'Leyendo las etiquetas',
  ready: 'Lectura terminada',
  cancelled: 'Análisis cancelado',
  error: 'Análisis incompleto',
};

const statusLabel = (region: ScanRegion) => {
  if (region.error) return 'Error de análisis';
  if (region.status === 'recognized' && getSelectedCandidate(region)?.source === 'manual') return 'Identidad manual';
  if (region.status === 'recognized') return 'Reconocido';
  if (region.status === 'uncertain') return 'Dudoso';
  if (region.status === 'unrecognized') return region.fallback?.code === 'not_wine' ? 'Otra bebida' : 'Sin reconocer';
  if (region.status === 'discarded') return 'Descartado';
  if (region.status === 'deferred') return 'Sin analizar';
  if (region.status === 'analyzing') return 'Analizando';
  return 'Pendiente';
};

const statusClass = (region: ScanRegion) => {
  if (region.status === 'recognized') return 'border-emerald-500 bg-emerald-600 text-white';
  if (region.status === 'uncertain') return 'border-amber-400 bg-amber-400 text-stone-950';
  if (region.status === 'unrecognized') return 'border-red-500 bg-red-700 text-white';
  if (region.status === 'discarded') return 'border-stone-400 bg-stone-600 text-white';
  return 'border-white bg-stone-950 text-white';
};

const userFacingScanError = (error: unknown) => {
  if (error instanceof ImagePreparationError) return error.message;
  if (isProviderCreditExhausted(error)) return 'La lectura de fotos no está disponible temporalmente. Conservamos la foto para que puedas reintentar más tarde.';
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return 'No hay conexión. Conservamos la foto para que puedas reintentar cuando vuelva la red.';
  }
  const message = error instanceof Error ? error.message : '';
  if (/load failed|failed to fetch|network|404|not found/i.test(message)) {
    return 'No se pudo conectar con el servicio de detección. La foto sigue lista para reintentar.';
  }
  if (error instanceof EdgeFunctionError && error.status === 429) {
    return 'El servicio está recibiendo demasiadas solicitudes. Conservamos la foto para reintentarlo en unos segundos.';
  }
  if (error instanceof EdgeFunctionError && error.status >= 500) {
    return 'El servicio no pudo terminar la lectura. Conservamos la foto para que puedas reintentar.';
  }
  return message || 'No se pudo completar el análisis. La foto sigue lista para reintentar.';
};

// 198: a shelf read (half a minute, and what the person corrected on it) was lost by looking at another tab.
type Shelf198 = { preview: string; regions: ScanRegion[]; coverage: ScanCoverage | null; quality: ImageQualityReport | null; size: { width: number; height: number };
  saved: Record<string, 'wishlist' | 'tasted' | 'collection'>; file: File | null };
const shelfOk198 = (data: unknown) => { const shelf = data as Shelf198 | null; return Boolean(shelf && typeof shelf.preview === 'string' && Array.isArray(shelf.regions) && shelf.regions.length > 1
  && shelf.regions.every(region => typeof region?.id === 'string' && Array.isArray(region.candidates)) && shelf.size?.width > 0); };
const shelfNames198 = (regions: readonly ScanRegion[]) => { const names = [...new Set(regions.map(region => getSelectedCandidate(region)?.name?.trim()).filter((name): name is string => Boolean(name)))];
  return names.length ? `${names.slice(0, 2).join(', ')}${names.length > 2 ? ` y ${names.length - 2} más` : ''}, con lo que hayas corregido.` : 'Con lo que hayas corregido.'; };

const MultiWineLabelScannerSession = ({ onExtractComplete }: MultiWineLabelScannerProps) => {
  const navigate = useNavigate();
  const closeAfterSave146 = useRef(false), resetAfterSave146 = useRef<(() => void) | null>(null);
  const [closing148, setClosing148] = useState(false);
  // 158: with several bottles a wine could only be saved from the list, all at once and all «Por probar». Each wine's
  // sheet now saves that wine where it belongs; the regions saved this way leave the batch so nothing is saved twice.
  const [savedOne158, setSavedOne158] = useState<Record<string, 'wishlist' | 'tasted' | 'collection'>>({});
  const { user } = useAuth();
  const isNative = Capacitor.isNativePlatform();
  // 146: one camera: the phone's own reading is the default (it is what tells a bottle from a wine list).
  const [scanMode, setScanMode] = useState<'cloud' | 'local-single'>(() => Capacitor.isNativePlatform() && localOCRAvailable106() ? 'local-single' : 'cloud');
  const [localBatch, setLocalBatch] = useState(false);
  const [localReading, setLocalReading] = useState<{ regionId: string; value: LocalOCRResult106 } | null>(null);
  // 139: a clear label links by itself (autoLink139). `autoLinked139` remembers what was replaced so «¿No es este? Cambiar»
  // can put the unidentified label back; `manualList139` then reopens the list already found and keeps it manual.
  // Both are bound to the candidate objects themselves, so a new photo or a new reading leaves them behind without a reset.
  const [autoLinked139, setAutoLinked139] = useState<{ regionId: string; previous: WineCandidate; linked: WineCandidate; resume: CandidateResume139 } | null>(null);
  const [manualList139, setManualList139] = useState<{ candidate: WineCandidate; resume: CandidateResume139 } | null>(null);
  // 140: the wine linked from the candidate list (by itself or with a tap). Its sheet is the short one: verdict, photo
  // and Winerim data, without the reference block repeated underneath. A hand-corrected identity keeps the long sheet.
  const [fromList140, setFromList140] = useState<WineCandidate | null>(null);
  const nativeMasterUrl = isNative ? import.meta.env.VITE_MATCHRIM_MASTER_CATALOG_URL : undefined;
  const [preview, setPreview] = useState<string | null>(null);
  const [quality, setQuality] = useState<ImageQualityReport | null>(null);
  const [scanProfile, setScanProfile] = useState<ScanProfileSnapshot | null>(null);
  const [nativeVerdicts, setNativeVerdicts] = useState<NativeVerdicts159 | null>(null);
  const [regions, setRegions] = useState<ScanRegion[]>([]);
  const [coverage, setCoverage] = useState<ScanCoverage | null>(null);
  const [selectedRegionId, setSelectedRegionId] = useState<string | null>(null);
  const [phase, setPhase] = useState<ScanPhase>('idle');
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [analysisConcurrency, setAnalysisConcurrency] = useState(0);
  const [scanMetrics, setScanMetrics] = useState<ScanPerformance | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [saving, setSaving] = useState(false);
  const [batchLocked, setBatchLocked] = useState(false);
  const [rowSpoken172, setRowSpoken172] = useState<Record<string, string | undefined>>({}), [rowFigure204, setRowFigure204] = useState<Record<string, { affinity: number; shown: string; sure: boolean } | undefined>>({});
  const [saveResults, setSaveResults] = useState<Array<LabelSaveResult | undefined>>([]);
  const savingRef = useRef(false);
  const saveLifetime = useRef({ active: false, generation: 0 });
  const batchRef = useRef<(LabelSaveBatch & { groups: ReturnType<typeof getConfirmableWineGroups>; had198?: Array<Place198 | undefined> }) | null>(null);
  const [nativeResultView, setNativeResultView] = useState<NativeResultView>('scene');
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const continuationRef = useRef<AbortController | null>(null);
  const lastFileRef = useRef<File | null>(null);
  const preparedSizeRef = useRef<{ width: number; height: number } | null>(null);
  const scanProfileRef = useRef<ScanProfileSnapshot | null>(null);
  const regionEditorBody = useRef<HTMLDivElement>(null);
  const regionEditorLayout = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!isNative || !selectedRegionId) return;
    // Opening another label must not inherit the previous label's reading position.
    const frame = requestAnimationFrame(() => {
      if (regionEditorLayout.current) regionEditorLayout.current.scrollTop = 0;
      if (regionEditorBody.current) regionEditorBody.current.scrollTop = 0;
      const header = regionEditorLayout.current?.firstElementChild;
      if (header instanceof HTMLElement) header.scrollTop = 0;
    });
    return () => cancelAnimationFrame(frame);
  }, [isNative, selectedRegionId]);

  useEffect(() => {
    if (!isNative || !selectedRegionId) return;
    let frame = 0;
    const revealFocusedField = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const body = regionEditorBody.current;
        const layout = regionEditorLayout.current;
        const field = document.activeElement;
        if (!body || !layout || !(field instanceof HTMLInputElement) || !body.contains(field)) return;
        // MAX text scrolls the outer layout; normal text scrolls the inner body.
        const scrollport = getComputedStyle(body).overflowY === 'visible' ? layout : body;
        const bounds = scrollport.getBoundingClientRect();
        const viewport = window.visualViewport;
        const top = Math.max(bounds.top, viewport?.offsetTop ?? 0);
        const bottom = Math.min(bounds.bottom, (viewport?.offsetTop ?? 0) + (viewport?.height ?? window.innerHeight));
        const input = field.getBoundingClientRect();
        const inset = Math.min(8, Math.max(0, (bottom - top - input.height) / 2));
        if (bottom <= top) return;
        if (input.bottom > bottom - inset) scrollport.scrollTop += input.bottom - bottom + inset;
        else if (input.top < top + inset) scrollport.scrollTop -= top + inset - input.top;
      });
    };
    window.addEventListener('resize', revealFocusedField);
    window.addEventListener('focusin', revealFocusedField);
    window.addEventListener('input', revealFocusedField);
    window.visualViewport?.addEventListener('resize', revealFocusedField);
    // A manual pan must be able to move away from the focused input.
    const observer = new ResizeObserver(revealFocusedField);
    const observeFrame = requestAnimationFrame(() => {
      const body = regionEditorBody.current;
      if (body) {
        observer.observe(body);
        for (const child of body.children) observer.observe(child);
      }
      if (regionEditorLayout.current) observer.observe(regionEditorLayout.current);
      revealFocusedField();
    });
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(observeFrame);
      observer.disconnect();
      window.removeEventListener('resize', revealFocusedField);
      window.removeEventListener('focusin', revealFocusedField);
      window.removeEventListener('input', revealFocusedField);
      window.visualViewport?.removeEventListener('resize', revealFocusedField);
    };
  }, [isNative, selectedRegionId]);

  useLayoutEffect(() => {
    const lifetime = saveLifetime.current;
    lifetime.active = true;
    lifetime.generation += 1;
    return () => {
      lifetime.active = false;
      lifetime.generation += 1;
    };
  }, [user?.id]);

  useEffect(() => {
    abortRef.current?.abort();
    setRegions([]);
    setPreview(null);
    setSelectedRegionId(null);
    setScanProfile(null);
    setNativeVerdicts(null);
    setLocalReading(null);
    setLocalBatch(false);
    scanProfileRef.current = null;
    lastFileRef.current = null;
    setPhase('idle');
    return () => { abortRef.current?.abort(); };
  }, [user?.id]);

  const [shelf198, setShelf198] = useState<{ at: number; data: Shelf198 } | null>(null);
  const shelfAt198 = useRef<number | null>(null), keepShelf198 = useRef<(() => void) | null>(null);
  if (phase !== 'ready') shelfAt198.current = null;
  // Bottles already saved (from their sheet or all at once) are marked, so that coming back does not save them twice; with
  // none left to save, nothing is kept. One whose saving was cut half-way is not marked: it is looked for before saving it again.
  const shelfSaved198 = () => ({ ...savedOne158, ...Object.fromEntries((batchRef.current?.groups ?? []).flatMap((group, index) => batchRef.current?.results[index]?.status === 'saved' ? group.regionIds.map(id => [id, batchRef.current?.had198?.[index] ?? 'wishlist'] as const) : [])) });
  keepShelf198.current = !isNative || isMatchrimFixtureQaEnabled || phase !== 'ready' || regions.length < 2 || !preview || !preparedSizeRef.current ? null : () => {
    const saved = shelfSaved198(), size = preparedSizeRef.current; if (!size) return;
    if (!regions.some(region => !saved[region.id] && (region.status === 'recognized' || region.status === 'uncertain'))) { void dropFiles198('shelf', user?.id ?? null); return; }
    shelfAt198.current ??= Date.now(); void keepFiles198('shelf', user?.id ?? null, { preview, regions, coverage, quality, size, saved, file: lastFileRef.current } satisfies Shelf198, shelfAt198.current); };
  useEffect(() => { const timer = window.setTimeout(() => keepShelf198.current?.(), 300); return () => window.clearTimeout(timer); }, [phase, regions, savedOne158, saveResults, coverage, preview]);
  useEffect(() => () => keepShelf198.current?.(), []); // leaving right after a change
  useEffect(() => { if (!isNative || phase !== 'idle') return; let live = true;
    void readFiles198<Shelf198>('shelf', user?.id ?? null, shelfOk198).then(kept => { if (live) setShelf198(kept); }); return () => { live = false; }; }, [isNative, phase, user?.id]);
  const openShelf198 = () => { if (!shelf198) return; const { at, data } = shelf198, controller = new AbortController();
    abortRef.current?.abort(); abortRef.current = controller; shelfAt198.current = at; preparedSizeRef.current = data.size; lastFileRef.current = data.file ?? null;
    setScanMode('cloud'); setLocalBatch(false); setLocalReading(null); setErrorMessage(null); setConfirmed(false); setPreview(data.preview); setQuality(data.quality); setCoverage(data.coverage);
    setSavedOne158(data.saved ?? {}); setAnalysisProgress(100); setRegions(data.regions); setPhase('ready'); setShelf198(null);
    // The verdicts are with the taste of today, not with the one of when it was read.
    void loadNativeScanContext159(user?.id ?? null, controller.signal).then(context => { if (controller.signal.aborted || !context) return;
      setNativeVerdicts(context.verdicts ?? null); scanProfileRef.current = context.profile; setScanProfile(context.profile); }).catch(() => undefined); };

  const selectedRegion = regions.find((region) => region.id === selectedRegionId) ?? null;
  const selectedCandidate = selectedRegion ? getSelectedCandidate(selectedRegion) : null;
  const nativeConsumer = isNative ? nativeWineConsumerResult(selectedCandidate, scanProfile?.profile ?? null) : null;
  // 147: once the wine is known the sheet shows its top (bottle and number); it kept the scroll of the candidate list.
  const linked147 = nativeConsumer?.canExplainAffinity ? selectedCandidate?.name ?? '' : '';
  useEffect(() => { if (isNative && linked147 && regionEditorBody.current) regionEditorBody.current.scrollTop = 0; }, [isNative, linked147]);
  // 202: what the person said of each bottle: of that very reference and, if that is not certain, of the wine of that name and winery, as everywhere else.
  const rated202 = useRatedWines157(isNative);
  const said202 = (candidate: WineCandidate | null, rows: typeof rated202 | NativeVerdicts159['rows']): Opinion202 | null => !isNative || !candidate || isPendingLocalIdentity109(candidate) ? null
    : resolveNativeRescanOpinion202(user?.id ?? null, nativeVerdicts, candidate) ?? ownOpinion202(rows, { name: candidate.name, producer: candidate.producer, vintage: candidate.vintage, type: sheetType200(candidate) });
  const own202 = (candidate: WineCandidate | null) => said202(candidate, rated202), selectedOwn202 = own202(selectedCandidate), selectedPersonalVerdict = ratingOfState202(selectedOwn202?.state ?? null);
  const selectedEvolutionAdvice164 = isNative && selectedPersonalVerdict ? evolutionAdvice164(resolveNativeRescanEvolution164(user?.id ?? null, nativeVerdicts, selectedCandidate)) : null;
  const nativeReviewTarget = isNative ? nextNativeWineReview(regions) : null;
  // 137: the photo with a number on it answered nothing. One bottle opens its verdict; several open the list with each affinity.
  const autoShown137 = useRef(false);
  useEffect(() => {
    if (!isNative) return;
    if (phase !== 'ready') { autoShown137.current = false; return; }
    if (autoShown137.current || !regions.length) return;
    autoShown137.current = true;
    setNativeResultView('wines');
    if (regions.length === 1 && nativeReviewTarget) setSelectedRegionId(current => current ?? nativeReviewTarget.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, isNative, regions.length]);
  // 139: every wine a scan identifies is remembered on the device, so leaving without saving does not lose it.
  useEffect(() => {
    if (!isNative || phase !== 'ready') return;
    for (const region of regions) { const wine = getSelectedCandidate(region);
      if (region.status === 'recognized' && wine?.name && !isPendingLocalIdentity109(wine)) recordScannedWine139(user?.id ?? null,
        { name: wine.name, winery: wine.producer, vintage: wine.vintage, score: nativeWineConsumerResult(wine, scanProfile?.profile ?? null).shownScore ?? (typeof wine.affinity === 'number' ? wine.affinity : null) }); }
  }, [phase, isNative, regions, user?.id]);
  // 216: and its photo, with its day, to the history. The same photo opened again is the same reading.
  const seen216 = useMemo(() => !isNative || phase !== 'ready' ? [] : regions.flatMap(region => { const wine = getSelectedCandidate(region); return wine?.name && (region.status === 'recognized' || region.status === 'uncertain') && !isPendingLocalIdentity109(wine) ? [wine] : []; }), [isNative, phase, regions]);
  const noted216 = useNoteReading216(user?.id ?? null, !seen216.length || !preview ? null : { what: regions.filter(region => region.status !== 'discarded').length > 1 ? 'estanteria' : 'botella', title: seen216.length === 1 ? seen216[0].name : [...new Set(seen216.map(wine => wine.name))].slice(0, 3).join(', '), count: Math.max(seen216.length, regions.filter(region => region.status !== 'discarded').length),
    mark: seen216.map(wine => [wine.name, wine.producer, wine.vintage].join('|')).join('\n'), lines: () => seen216.map(wine => ({ nombre: wine.name, productor: wine.producer ?? null, anada: wine.vintage ?? null })), pages: [preview] }, 400);
  const photo216 = useRef<string | null>(null);
  useEffect(() => { if (!isNative || !preview || photo216.current === preview) return; const again = `p${preview.length.toString(36)}${preview.slice(-24).replace(/[^a-zA-Z0-9]/g, '')}`; photo216.current = preview; noted216.as(again); }, [isNative, preview, noted216]);
  const summary = useMemo(() => summarizeScanRegions(regions), [regions]);
  const regionProgress = useMemo(() => formatScanRegionProgress(summarizeScanRegionProgress(regions)), [regions]);
  const continuationPlan = useMemo(() => preparedSizeRef.current
    ? planAdditionalRegionAnalysis(regions, preparedSizeRef.current.width, preparedSizeRef.current.height)
    : { automatic: [], deferred: [] }, [regions]);
  const nativeCloserPhotoCount = isNative ? regions.filter(region => region.status === 'deferred' && region.deferral?.code === 'resolution').length : 0;
  const duplicateGroups = useMemo(() => isNative ? nativeDuplicateWineGroups261(regions) : groupDuplicateWines(regions), [regions, isNative]);
  const confirmableGroups = useMemo(() => (isNative
    ? nativeDuplicateWineGroups261(regions.filter(region => region.status === 'recognized' && !savedOne158[region.id])) : getConfirmableWineGroups(regions))
    .filter(group => !localBatch || !isPendingLocalIdentity109(group.candidate)), [regions, localBatch, isNative, savedOne158]);
  const savedCount = saveResults.filter((result) => result?.status === 'saved').length;
  // 136: an uncertain save outranks a rejection; the rejection message claims the rest was saved.
  const saveFailure = saveResults.find((result) => result && result.status !== 'saved' && result.status !== 'rejected')
    ?? saveResults.find((result) => result?.status === 'rejected');
  const looksFirst198 = isNative && Boolean(user) && !isMatchrimFixtureQaEnabled && saveFailure?.status === 'ambiguous';
  // 160 (video of the 159): on a real phone the bottles of a shelf come back «uncertain» (name read on the label,
  // note estimated from the store), not «recognized»: the sheet only offered «Volver a la lista para guardar» and the
  // list had nothing to save. Those wines are saved from their sheet too, and the photo counts as done only when no
  // named bottle is left unsaved.
  const left160 = regions.filter(region => !savedOne158[region.id] && (region.status === 'recognized' || region.status === 'uncertain')
    && !isPendingLocalIdentity109(getSelectedCandidate(region))).length;
  const allSaved158 = isNative && Object.keys(savedOne158).length > 0 && confirmableGroups.length === 0 && left160 === 0;
  // 172: a photo taken as «Varias botellas» with a single bottle read as «uncertain» had no way to save it (seen on the owner's phone).
  const saveMulti158 = isNative && Boolean(user) && (regions.length > 1 || confirmableGroups.length === 0) && phase === 'ready' && !confirmed && !saving && !batchLocked && !saveResults.some(Boolean)
    && Boolean(selectedCandidate?.name) && !(selectedCandidate && isPendingLocalIdentity109(selectedCandidate)) && (selectedRegion?.status === 'recognized' || selectedRegion?.status === 'uncertain');
  const saveSingle137 = isNative && regions.length === 1 && confirmableGroups.length === 1 && !confirmed && !saving && !saveFailure && !saveResults.some(Boolean);
  const overlay = useOverlayViewport(regions.length);
  const regionPinClusters = useMemo(() => clusterScreenOverlayPins(
    regions
      .filter((region) => region.status !== 'discarded')
      .map((region) => ({
        key: region.id,
        order: region.index,
        x: Math.max(5, Math.min(95, region.box.x + Math.min(5, region.box.width / 2))),
        y: Math.max(5, Math.min(95, region.box.y + Math.min(5, region.box.height / 2))),
        value: region,
      })),
    overlay.viewport,
  ), [regions, overlay.viewport]);
  const rankedGroups = useMemo(() => [...duplicateGroups].sort((a, b) => {
    const aRecognized = a.regionIds.some((id) => regions.some((region) => region.id === id && region.status === 'recognized'));
    const bRecognized = b.regionIds.some((id) => regions.some((region) => region.id === id && region.status === 'recognized'));
    if (aRecognized !== bRecognized) return bRecognized ? 1 : -1;
    // 202: ordered with what they had said when the photo was taken; saving one now does not move the others.
    const fit202 = ({ candidate }: typeof a) => { const own = isNative ? said202(candidate, nativeVerdicts?.rows ?? []) : null; return own?.state ? order202(own, candidate.affinity ?? null) : candidate.affinity ?? -1; };
    return fit202(b) - fit202(a)
      || b.candidate.confidence - a.candidate.confidence;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [duplicateGroups, regions, nativeVerdicts]);
  const loading = phase === 'quality' || phase === 'profile' || phase === 'detecting' || phase === 'analyzing';
  const regionActionsLocked = batchLocked || loading;
  // 139: the AI mode searches Winerim while it reads each label; the local mode searches afterwards, inside the sheet.
  const waitStep139 = !localBatch && phase === 'analyzing' ? 1 : 0;
  // 139: «Calidad con avisos · Resolución limitada…» over a wine that was found only worried the person.
  const noWineRead139 = phase === 'error' || (phase === 'ready' && !regions.some(region => {
    const candidate = getSelectedCandidate(region);
    return region.status !== 'discarded' && candidate && !isPendingLocalIdentity109(candidate);
  }));
  const reanalyzeSnapshot134 = useRef<{ controller: AbortController; region: ScanRegion } | null>(null);
  const manualLookupContext = { owner: user?.id ?? null, regionId: selectedRegionId, candidate: selectedCandidate,
    profile: scanProfile?.profile ?? null, locked: regionActionsLocked || saving || Boolean(batchRef.current) };
  const manualLookupKey = JSON.stringify(manualLookupContext);
  const currentManualLookupKey = useRef(manualLookupKey);
  currentManualLookupKey.current = manualLookupKey;
  const progress = phase === 'quality'
    ? 8
    : phase === 'profile' || phase === 'detecting'
      ? 24
      : phase === 'analyzing'
        ? 24 + Math.round(analysisProgress * 0.72)
        : phase === 'ready'
          ? 100
          : 0;

  const updateRegion = (regionId: string, updater: (region: ScanRegion) => ScanRegion) => {
    setRegions((current) => current.map((region) => region.id === regionId ? updater(region) : region));
  };

  const enrichCandidate = async (candidate: WineCandidate, signal: AbortSignal, budget: ScanRequestBudget) => {
    if (isNative && !isMatchrimFixtureQaEnabled && !independentGlobalProducer103(candidate)) {
      return applyScanWineEvidence({ ...candidate, uncertaintyReasons: [...new Set([...candidate.uncertaintyReasons,
        'La marca del vino no basta para confirmar la bodega. Revisa o elige su ficha en Winerim.'])] },
      scanProfileRef.current?.profile ?? null, null);
    }
    if (isNative && !isMatchrimFixtureQaEnabled && hasMissingVisibleQualifier102(candidate)) {
      return applyScanWineEvidence({ ...candidate, uncertaintyReasons: [...new Set([...candidate.uncertaintyReasons,
        'El nombre propuesto omite un calificador legible de la etiqueta. Revisa la referencia antes de elegir.'])] },
      scanProfileRef.current?.profile ?? null, null);
    }
    if (isNative && !isMatchrimFixtureQaEnabled && nativeMasterUrl && canAdmitNativeCatalogLookup97(candidate)) {
      const master = await lookupNativeMaster102(candidate, nativeMasterUrl, signal);
      if (signal.aborted) throw new DOMException('Cancelled', 'AbortError');
      if (master.status === 'verified') return applyNativeMaster102(candidate, scanProfileRef.current?.profile ?? null, master.record);
      if (master.status === 'ambiguous') return applyScanWineEvidence(candidate, scanProfileRef.current?.profile ?? null, null);
    }
    if (isNative && !isMatchrimFixtureQaEnabled && canAdmitNativeCatalogLookup97(candidate)) {
      const global = await lookupGlobalCatalogue103(candidate, signal);
      if (signal.aborted) throw new DOMException('Cancelled', 'AbortError');
      if ('wine' in global) return applyGlobalCatalogue103(candidate, scanProfileRef.current?.profile ?? null, global.wine);
      if (global.status === 'ambiguous' || global.status === 'incomplete') return applyScanWineEvidence(candidate, scanProfileRef.current?.profile ?? null, null);
    }
    let enriched = candidate;
    const canResolveCanonically = candidate.confidence >= 0.72
      && candidate.evidence.length >= 2
      && candidate.uncertaintyReasons.length === 0;
    const shouldSearch = !isMatchrimFixtureQaEnabled && (isNative
      ? canAdmitNativeCatalogLookup97(candidate)
      : canResolveCanonically && budget.remaining > 0);
    if (shouldSearch && !isNative) budget.reserve(signal);
    const catalogMatch = !shouldSearch
      ? null
      : await findWinerimWineForLabel({
          name: candidate.name,
          producer: candidate.producer,
          vintage: candidate.vintage,
          region: candidate.region,
          country: candidate.country,
          inferredFields: candidate.inferredFields,
        }, isNative ? { signal } : undefined);
    if (signal.aborted) throw new DOMException('Cancelled', 'AbortError');

    if (catalogMatch) {
      enriched = {
        ...candidate,
        name: catalogMatch.wine.name || candidate.name,
        producer: catalogMatch.wine.winery || candidate.producer,
        vintage: candidate.vintage,
        region: catalogMatch.wine.region || candidate.region,
        country: catalogMatch.wine.country || candidate.country,
        grapes: catalogMatch.wine.grapes?.length ? catalogMatch.wine.grapes : candidate.grapes,
        confidence: isNative ? candidate.confidence : Math.max(candidate.confidence, catalogMatch.confidence),
        source: candidate.source,
        evidence: [...candidate.evidence, 'Coincidencia en el catálogo Winerim'],
      };
    }

    return applyScanWineEvidence(enriched, scanProfileRef.current?.profile ?? null, catalogMatch?.wine);
  };

  const analyzeRegion = async (
    region: ScanRegion,
    imageDataUrl: string,
    signal: AbortSignal,
    budget: ScanRequestBudget,
    fixtureName?: string,
    onRetry?: () => void,
  ) => {
    updateRegion(region.id, (current) => ({ ...current, status: 'analyzing', error: null, fallback: null, deferral: null }));
    try {
      if (signal.aborted) throw new DOMException('Cancelled', 'AbortError');
      const crop = await cropImageRegionWithQuality(imageDataUrl, region.box, labelCropPadding(region.box), 1600, signal);
      if (signal.aborted) throw new DOMException('Cancelled', 'AbortError');
      const cropDataUrl = crop.dataUrl;
      const qualityDeferral = cropQualityDeferral(crop.quality);
      if (qualityDeferral) return { ...deferRegion(region, qualityDeferral), cropDataUrl, cropGeometry: crop.geometry };
      const payload = await invokeWithEdgeFunctionRetry(
        () => {
          budget.reserve(signal);
          return invokeEdgeFunction<Record<string, unknown>>(
          'analyze-wine-region',
            {
              image: cropDataUrl,
              region_id: region.id,
              region_index: region.index,
              region_box: region.box,
              crop_box: crop.geometry.sourceBox,
              crop_pixels: crop.geometry.pixels,
              qa_fixture_name: fixtureName ?? null,
            },
            signal,
          );
        },
        signal,
        {
          maxAttempts: 3,
          onRetry: () => {
            onRetry?.();
          },
        },
      );
      let candidates = normalizeWineCandidates(payload, region.id);
      if (isNative) candidates = candidates.map(normalizeNativeYear105);
      if (candidates[0]) {
        const first = await enrichCandidate(candidates[0], signal, budget);
        candidates = [first, ...candidates.slice(1)];
      }
      return {
        ...region,
        cropDataUrl,
        cropGeometry: crop.geometry,
        deferral: null,
        candidates,
        selectedCandidateId: candidates[0]?.id ?? null,
        status: determineRegionStatus(candidates),
        fallback: normalizeRecognitionFallback(payload),
        error: null,
      } satisfies ScanRegion;
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') throw error;
      if (error instanceof ScanRequestLimitError) return deferRegion(region, {
        code: 'request_limit', message: 'Pendiente de análisis: se alcanzó el límite de solicitudes de esta pasada. Puedes continuar con el siguiente lote o revisar esta región.',
      });
      return {
        ...region,
        status: 'unrecognized' as const,
        deferral: null,
        fallback: null,
        error: regionAnalysisErrorMessage(error, navigator.onLine),
      };
    }
  };

  const startScan = async (file: File) => {
    if (savingRef.current) return;
    saveLifetime.current.generation += 1;
    batchRef.current = null; closeAfterSave146.current = false;
    setSaveResults([]);
    setBatchLocked(false);
    const scanStartedAt = globalThis.performance.now();
    const locally = isNative && scanMode === 'local-single';
    setLocalBatch(locally);
    setLocalReading(null);
    lastFileRef.current = file;
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setConfirmed(false);
    setNativeResultView('scene');
    setRegions([]);
    setCoverage(null);
    setSelectedRegionId(null);
    setErrorMessage(null);
    setAnalysisProgress(0);
    setAnalysisConcurrency(0);
    setScanMetrics(null);
    let retries = 0;
    let detectionCalls = 0;
    let detectionRefined = false;
    const budget = createScanRequestBudget();

    try {
      setPhase('quality');
      const prepared = await prepareImageForAnalysis(file, 2400, controller.signal, isNative ? NATIVE_IMAGE_PREPARATION_LIMITS : undefined);
      if (abortRef.current !== controller || controller.signal.aborted) return;
      preparedSizeRef.current = { width: prepared.width, height: prepared.height };
      const qualityFinishedAt = globalThis.performance.now();
      setPreview(prepared.dataUrl);
      setQuality(prepared.quality);
      if (shouldRejectTextAnalysis(prepared.quality)) {
        setErrorMessage('La imagen es demasiado pequeña y desenfocada para leer etiquetas. Acerca la cámara y enfoca el nombre o la bodega.');
        setPhase('error');
        return;
      }

      setPhase('profile');
      const nativeContext = isNative ? await loadNativeScanContext159(user?.id ?? null, controller.signal) : null;
      const profileSnapshot = nativeContext?.profile ?? await loadMatchrimScanProfile(user?.id ?? null, controller.signal);
      if (controller.signal.aborted) return;
      if (isNative) setNativeVerdicts(nativeContext?.verdicts ?? null);
      scanProfileRef.current = profileSnapshot;
      setScanProfile(profileSnapshot);
      const profileFinishedAt = globalThis.performance.now();
      if (locally) {
        setPhase('analyzing');
        // 150: a label on its side (a bottle lying on a rack) is read turned; see labelTurn150.
        const { reading, image: readImage150 } = await readLabelAnyWay150(prepared.dataUrl, image => readLocalWineText106(image, controller.signal));
        if (abortRef.current !== controller || controller.signal.aborted) return;
        // 144: a photographed wine list is not one bottle: it goes to the list reader's tray instead of twenty candidates.
        if (!isMatchrimFixtureQaEnabled && looksLikeWineList144(reading.lines)) {
          handMenuPhoto144(file); setPhase('idle'); setPreview(null);
          navigate('/escanear/carta-vinos'); return;
        }
        const regionId = `local-single-${reading.requestId}`;
        const candidate = localSingleCandidate109(reading, `${regionId}-candidate`);
        const region: ScanRegion = { id: regionId, index: 1, box: { x: 0, y: 0, width: 100, height: 100 },
          objectType: 'label', detectionConfidence: 0, quality: { glare: 'medium', occlusion: 'medium', legibility: 'limited' },
          status: candidate ? 'uncertain' : 'unrecognized', candidates: candidate ? [candidate] : [], selectedCandidateId: candidate?.id ?? null,
          duplicateCount: 1, cropDataUrl: readImage150, error: null,
          fallback: candidate ? null : { code: 'insufficient_visible_text', message: 'No se lee suficiente texto. Prueba una foto más cercana.', suggestedActions: ['Acercar la etiqueta', 'Escribir el nombre'] } };
        setLocalReading({ regionId, value: reading });
        setRegions([region]);
        setCoverage({ status: 'unknown', detectedObjects: 0, estimatedVisibleObjects: null, confidence: null,
          notes: ['Una etiqueta indicada por ti. No se ha buscado ni contado otras botellas.'] });
        setAnalysisProgress(100);
        setScanMetrics({ qualityMs: Math.round(qualityFinishedAt - scanStartedAt), profileMs: Math.round(profileFinishedAt - qualityFinishedAt),
          detectionMs: 0, analysisMs: Math.round(globalThis.performance.now() - profileFinishedAt), totalMs: Math.round(globalThis.performance.now() - scanStartedAt),
          concurrency: 1, detectionCalls: 0, detectionRefined: false, retries: 0, edgeRequests: 0, deferred: 0 });
        setPhase('ready'); setSelectedRegionId(regionId);
        trackAppEvent('multi_wine_label_scan_completed', { userId: user?.id,
          metadata: { regions: 1, reading_mode: 'device-single', recognized: 0, edge_requests: 0, detection_calls: 0 } });
        return;
      }
      // 148: in «Varias botellas» too, a photographed wine list goes to the list reader: the phone reads the photo first
      // (on the device, about a second) and nothing is sent when it turns out to be a list.
      if (isNative && !isMatchrimFixtureQaEnabled && localOCRAvailable106()) {
        try {
          const peek = await readLocalWineText106(prepared.dataUrl, controller.signal);
          if (abortRef.current !== controller || controller.signal.aborted) return;
          if (looksLikeWineList144(peek.lines)) { handMenuPhoto144(file); setPhase('idle'); setPreview(null); navigate('/escanear/carta-vinos'); return; }
        } catch { if (controller.signal.aborted) return; /* The phone could not read it: the shelf is scanned as before. */ }
      }
      setPhase('detecting');
      const detectImage = async (image: string, tileId: string) => {
        detectionCalls += 1;
        return invokeWithEdgeFunctionRetry(
          () => {
            budget.reserve(controller.signal);
            return invokeEdgeFunction<Record<string, unknown>>(
            'detect-wine-regions',
            { image, qa_fixture_name: file.name, detection_tile: tileId },
            controller.signal,
            );
          },
          controller.signal,
          {
            maxAttempts: 2,
            onRetry: () => {
              retries += 1;
            },
          },
        );
      };
      const fullTile = getFullWineDetectionTile();
      const detection = await detectImage(prepared.dataUrl, fullTile.id);
      let detected = normalizeDetectedRegions(detection);
      let resolvedCoverage = normalizeScanCoverage(detection, detected.length);

      if (
        !isMatchrimFixtureQaEnabled
        && shouldRefineWineDetection(detection, detected)
      ) {
        const regionalResults = await mapWithConcurrency(
          buildWineDetectionTiles(prepared.width, prepared.height),
          2,
          async (tile) => {
            try {
              return {
                tile,
                payload: await detectImage(
                  await cropImageRegion(prepared.dataUrl, tile.box, 0, 2400, controller.signal),
                  tile.id,
                ),
              };
            } catch (error) {
              if (error instanceof DOMException && error.name === 'AbortError') throw error;
              console.warn(`[multi-label] Regional detector ${tile.id} unavailable; keeping full detection.`, error);
              return null;
            }
          },
        );
        const completedRegionalResults = regionalResults.filter((result): result is NonNullable<typeof result> => result !== null);
        const refined = mergeWineDetectionTileResults([
          { tile: fullTile, payload: detection },
          ...completedRegionalResults,
        ], { failedTiles: regionalResults.length - completedRegionalResults.length });
        detected = refined.regions;
        resolvedCoverage = refined.coverage;
        detectionRefined = refined.refined;
      }
      const detectionFinishedAt = globalThis.performance.now();
      setCoverage(resolvedCoverage);
      if (detected.length === 0) {
        setRegions([]);
        setErrorMessage('No he localizado botellas analizables. Acerca la cámara o evita reflejos fuertes.');
        setPhase('error');
        return;
      }

      const plan = planRegionAnalysis(detected, prepared.width, prepared.height);
      setRegions([...plan.automatic, ...plan.deferred].sort((a, b) => a.index - b.index));
      setSelectedRegionId(null);
      setPhase('analyzing');
      let completed = 0;
      const connection = (navigator as Navigator & {
        connection?: { effectiveType?: string; saveData?: boolean };
      }).connection ?? null;
      const concurrency = getRegionAnalysisConcurrency(plan.automatic.length, connection);
      setAnalysisConcurrency(concurrency);
      const analyzedByPriority = await mapWithConcurrency(plan.automatic, concurrency, async (region) => {
        const result = await analyzeRegion(region, prepared.dataUrl, controller.signal, budget, file.name, () => {
          retries += 1;
        });
        if (controller.signal.aborted) throw new DOMException('Cancelled', 'AbortError');
        completed += 1;
        setAnalysisProgress(Math.round(completed / plan.automatic.length * 100));
        updateRegion(region.id, () => result);
        return result;
      });
      if (controller.signal.aborted) return;
      const analyzed = [...analyzedByPriority, ...plan.deferred].sort((left, right) => left.index - right.index);
      const analysisFinishedAt = globalThis.performance.now();
      setRegions(analyzed);
      const scanPerformance = {
        qualityMs: Math.round(qualityFinishedAt - scanStartedAt),
        profileMs: Math.round(profileFinishedAt - qualityFinishedAt),
        detectionMs: Math.round(detectionFinishedAt - profileFinishedAt),
        analysisMs: Math.round(analysisFinishedAt - detectionFinishedAt),
        totalMs: Math.round(analysisFinishedAt - scanStartedAt),
        concurrency,
        detectionCalls,
        detectionRefined,
        retries,
        edgeRequests: budget.used,
        deferred: summarizeScanRegions(analyzed).deferred,
      };
      setScanMetrics(scanPerformance);
      setPhase('ready');
      trackAppEvent('multi_wine_label_scan_completed', {
        userId: user?.id,
        metadata: {
          regions: analyzed.length,
          recognized: summarizeScanRegions(analyzed).recognized,
          uncertain: summarizeScanRegions(analyzed).uncertain,
          quality_ms: scanPerformance.qualityMs,
          profile_ms: scanPerformance.profileMs,
          detection_ms: scanPerformance.detectionMs,
          analysis_ms: scanPerformance.analysisMs,
          total_ms: scanPerformance.totalMs,
          concurrency: scanPerformance.concurrency,
          detection_calls: scanPerformance.detectionCalls,
          detection_refined: scanPerformance.detectionRefined,
          retries: scanPerformance.retries,
          edge_requests: scanPerformance.edgeRequests,
          deferred_regions: scanPerformance.deferred,
        },
      });
    } catch (error) {
      if (abortRef.current !== controller || controller.signal.aborted) return;
      if (error instanceof DOMException && error.name === 'AbortError') {
        if (abortRef.current === controller) setPhase('cancelled');
        return;
      }
      console.error('[multi-label] Scan failed:', error);
      setErrorMessage(locally ? 'No se pudo leer la etiqueta en este iPhone. La foto no se ha enviado; puedes reintentar o elegir otra.' : userFacingScanError(error));
      setPhase('error');
    }
  };

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (savingRef.current) return;
    const file = event.target.files?.[0];
    // 134: clear the input so choosing the same photo again (after a cancel or failure) fires onChange.
    if (isNative) event.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.error('Selecciona una imagen válida');
      return;
    }
    trackAppEvent('multi_wine_label_scan_started', {
      userId: user?.id,
      metadata: { file_type: file.type, file_size: file.size },
    });
    await startScan(file);
  };

  // 155: a photo shared to Matchrim from another app arrives here, whether the scanner was already open or is opening for it.
  const startShared155 = useRef<() => void>(() => undefined);
  startShared155.current = () => {
    if (savingRef.current) return;
    const file = takeStashedSharedPhoto155();
    if (!file) return;
    trackAppEvent('multi_wine_label_scan_started', { userId: user?.id, metadata: { file_type: file.type, file_size: file.size, shared: true } });
    void startScan(file);
  };
  useEffect(() => {
    if (!isNative) return;
    const start = () => startShared155.current();
    start();
    window.addEventListener(SHARED_PHOTO_EVENT155, start);
    return () => window.removeEventListener(SHARED_PHOTO_EVENT155, start);
  }, [isNative]);

  // 151: a photo copied elsewhere (Fotos, WhatsApp, a web page) goes through the same door as one chosen from the gallery.
  const pastePhoto151 = async () => {
    if (savingRef.current) return;
    const file = await pastedPhoto151();
    if (typeof file === 'string') { toast.error(file === 'unavailable' ? 'Este iPhone no deja pegar fotos aquí. Usa «Elegir de galería».' : PASTE_HELP151, { duration: 7000 }); return; }
    trackAppEvent('multi_wine_label_scan_started', { userId: user?.id, metadata: { file_type: file.type, file_size: file.size, pasted: true } });
    await startScan(file);
  };

  const cancelScan = () => {
    const reread = reanalyzeSnapshot134.current;
    if (isNative && reread && abortRef.current === reread.controller) {
      reread.controller.abort();
      reanalyzeSnapshot134.current = null;
      updateRegion(reread.region.id, () => reread.region);
      setPhase('ready');
      return;
    }
    abortRef.current?.abort();
    setRegions((current) => current.map((region) => region.status === 'analyzing'
      ? { ...region, status: 'pending' as const } : region));
    setPhase('cancelled');
  };

  const resetScan = () => {
    if (savingRef.current) return;
    saveLifetime.current.generation += 1;
    batchRef.current = null; closeAfterSave146.current = false;
    setSaveResults([]);
    setSavedOne158({});
    setBatchLocked(false);
    abortRef.current?.abort();
    setPreview(null);
    setQuality(null);
    setRegions([]);
    setCoverage(null);
    setSelectedRegionId(null);
    setErrorMessage(null);
    setAnalysisProgress(0);
    setAnalysisConcurrency(0);
    setScanMetrics(null);
    setLocalReading(null);
    setLocalBatch(false);
    setConfirmed(false);
    lastFileRef.current = null;
    preparedSizeRef.current = null;
    setPhase('idle');
    if (cameraInputRef.current) cameraInputRef.current.value = '';
    if (fileInputRef.current) fileInputRef.current.value = '';
  };
  resetAfterSave146.current = resetScan;

  const retryScan = () => {
    if (lastFileRef.current) void startScan(lastFileRef.current);
  };

  const continueScan = async () => {
    if (localBatch) return;
    if (batchRef.current || loading || savingRef.current || continuationRef.current || !preview || !preparedSizeRef.current) return;
    const plan = planAdditionalRegionAnalysis(regions, preparedSizeRef.current.width, preparedSizeRef.current.height);
    if (!plan.automatic.length) return;
    const controller = new AbortController();
    abortRef.current = controller;
    continuationRef.current = controller;
    const budget = createScanRequestBudget();
    const startedAt = globalThis.performance.now();
    let completed = 0;
    let retries = 0;
    const connection = (navigator as Navigator & {
      connection?: { effectiveType?: string; saveData?: boolean };
    }).connection ?? null;
    const concurrency = getRegionAnalysisConcurrency(plan.automatic.length, connection);
    setSelectedRegionId(null);
    setConfirmed(false);
    setErrorMessage(null);
    setAnalysisProgress(0);
    setAnalysisConcurrency(concurrency);
    setPhase('analyzing');
    try {
      const results = await mapWithConcurrency(plan.automatic, concurrency, async (region) => {
        const result = await analyzeRegion(region, preview, controller.signal, budget, lastFileRef.current?.name, () => { retries += 1; });
        if (controller.signal.aborted) throw new DOMException('Cancelled', 'AbortError');
        completed += 1;
        setAnalysisProgress(Math.round(completed / plan.automatic.length * 100));
        updateRegion(region.id, () => result);
        return result;
      });
      if (controller.signal.aborted || abortRef.current !== controller) return;
      const replacements = new Map([...plan.deferred, ...results].map((region) => [region.id, region]));
      const merged = regions.map((region) => replacements.get(region.id) ?? region);
      setRegions(merged);
      setScanMetrics((current) => current ? { ...current, deferred: summarizeScanRegions(merged).deferred } : null);
      setPhase('ready');
    } catch (error) {
      if (controller.signal.aborted || abortRef.current !== controller) return;
      setErrorMessage(userFacingScanError(error));
      setPhase('error');
    } finally {
      if (abortRef.current === controller && saveLifetime.current.active) {
        const elapsed = Math.round(globalThis.performance.now() - startedAt);
        setScanMetrics((current) => current ? {
          ...current, analysisMs: current.analysisMs + elapsed, totalMs: current.totalMs + elapsed,
          retries: current.retries + retries, edgeRequests: current.edgeRequests + budget.used, concurrency,
        } : null);
      }
      if (continuationRef.current === controller) continuationRef.current = null;
    }
  };

  const reanalyzeSelected = async () => {
    if (batchRef.current || !selectedRegion || !preview || !preparedSizeRef.current || loading) return;
    const preflight = regionPreflight(selectedRegion, preparedSizeRef.current.width, preparedSizeRef.current.height, true);
    if (preflight) {
      if (isNative && selectedRegion.candidates.length > 0) { toast.error('En esta foto la etiqueta se ve demasiado pequeña para releerla. Dejamos el vino como estaba.'); return; } // 204: it took the wine with it, also when written by hand
      updateRegion(selectedRegion.id, () => deferRegion(selectedRegion, preflight));
      return;
    }
    const controller = new AbortController();
    abortRef.current = controller;
    // 134: a failed or cancelled re-read used to leave phase 'error'/'cancelled', which hides
    // "Confirmar" for the whole batch. On native the region is restored and the batch stays ready.
    if (isNative) reanalyzeSnapshot134.current = { controller, region: selectedRegion };
    setErrorMessage(null);
    setPhase('analyzing');
    setAnalysisProgress(0);
    try {
      if (localBatch) {
        const reading = await readLocalWineText106(selectedRegion.cropDataUrl || preview, controller.signal);
        if (abortRef.current !== controller || controller.signal.aborted) return;
        const candidate = localSingleCandidate109(reading, `${selectedRegion.id}-candidate`);
        if (isNative && !candidate && selectedRegion.candidates.length > 0) { // 204: the same: what was there, or was written, stays
          updateRegion(selectedRegion.id, () => selectedRegion); toast.error('No se lee suficiente texto. Dejamos el vino como estaba.'); setAnalysisProgress(100); setPhase('ready'); return; }
        updateRegion(selectedRegion.id, current => ({ ...current, status: candidate ? 'uncertain' : 'unrecognized',
          candidates: candidate ? [candidate] : [], selectedCandidateId: candidate?.id ?? null, error: null,
          fallback: candidate ? null : { code: 'insufficient_visible_text', message: 'No se lee suficiente texto en la etiqueta.', suggestedActions: ['Acercar la etiqueta'] } }));
        setLocalReading({ regionId: selectedRegion.id, value: reading });
        setAnalysisProgress(100); setPhase('ready'); return;
      }
      const result = await analyzeRegion(selectedRegion, preview, controller.signal, createScanRequestBudget(MAX_MANUAL_REGION_REQUESTS), lastFileRef.current?.name);
      if (controller.signal.aborted || (isNative && abortRef.current !== controller)) return;
      // 204: read again without an answer, it lost sight of the wine that was there, sometimes written by hand.
      const kept204 = isNative && selectedRegion.candidates.length > 0 && (Boolean(result.error) || result.candidates.length === 0);
      updateRegion(selectedRegion.id, () => kept204 ? selectedRegion : result);
      if (kept204) toast.error(offline198() ? 'No hay conexión. Dejamos el vino como estaba.' : 'No hemos podido volver a leerla. Dejamos el vino como estaba.');
      setAnalysisProgress(100);
      setPhase('ready');
    } catch (error) {
      if (controller.signal.aborted || (isNative && abortRef.current !== controller)) return;
      const message = localBatch ? 'No se pudo volver a leer la etiqueta en este iPhone. La foto no se ha enviado.' : userFacingScanError(error);
      if (isNative) {
        const snapshot = reanalyzeSnapshot134.current?.region;
        if (snapshot) updateRegion(snapshot.id, () => snapshot);
        toast.error(message);
        setPhase('ready');
        return;
      }
      setErrorMessage(message);
      setPhase('error');
    } finally {
      if (reanalyzeSnapshot134.current?.controller === controller) reanalyzeSnapshot134.current = null;
    }
  };

  const reopenCandidates139 = () => {
    const auto = autoLinked139;
    if (!auto || batchRef.current || loading || savingRef.current) return;
    forgetScannedWine178(user?.id ?? null, { name: auto.linked.name, winery: auto.linked.producer, vintage: auto.linked.vintage }); // 198: Home kept asking «¿Te gustó?» about the wine that was not
    updateRegion(auto.regionId, region => region.status === 'discarded' || region.selectedCandidateId !== auto.previous.id ? region
      : { ...region, status: 'uncertain', error: null, fallback: null,
        candidates: region.candidates.map(value => value.id === auto.previous.id ? auto.previous : value) });
    setManualList139({ candidate: auto.previous, resume: auto.resume });
    setAutoLinked139(null);
  };

  const discardSelected = () => {
    if (batchRef.current || loading || !selectedRegion) return;
    if (selectedCandidate) forgetScannedWine178(user?.id ?? null, { name: selectedCandidate.name, winery: selectedCandidate.producer, vintage: selectedCandidate.vintage });
    updateRegion(selectedRegion.id, (current) => ({ ...current, status: 'discarded' }));
    setSelectedRegionId(null);
  };

  const selectCandidate = (candidateId: string) => {
    if (batchRef.current || loading || !selectedRegion) return;
    if (selectedCandidate && selectedCandidate.id !== candidateId) forgetScannedWine178(user?.id ?? null, { name: selectedCandidate.name, winery: selectedCandidate.producer, vintage: selectedCandidate.vintage });
    updateRegion(selectedRegion.id, (current) => {
      const candidate = current.candidates.find((item) => item.id === candidateId);
      return {
        ...current,
        selectedCandidateId: candidateId,
        status: candidate ? determineRegionStatus([candidate]) : 'unrecognized',
        error: null,
        fallback: null,
      };
    });
  };

  const confirmSelectedCandidate = () => {
    if (batchRef.current || loading || !selectedRegion || !selectedCandidate) return;
    if (localBatch && isPendingLocalIdentity109(selectedCandidate)) {
      toast.error('Elige una referencia o escribe el nombre del vino antes de confirmar.'); return;
    }
    updateRegion(selectedRegion.id, (current) => ({
      ...current,
      status: 'recognized',
      error: null,
      fallback: null,
      candidates: current.candidates.map((candidate) => candidate.id === selectedCandidate.id
        ? confirmWineCandidateIdentity(candidate)
        : candidate),
    }));
  };

  const editCandidate = (patch: Pick<Partial<WineCandidate>, 'name' | 'producer'>) => {
    if (batchRef.current || loading || !selectedRegion || !selectedCandidate) return;
    updateRegion(selectedRegion.id, (current) => ({
      ...current,
      status: localBatch && isPendingLocalIdentity109({ name: patch.name ?? selectedCandidate.name }) ? 'uncertain' : 'recognized',
      error: null,
      fallback: null,
      candidates: current.candidates.map((candidate) => candidate.id === selectedCandidate.id
        ? correctWineCandidateIdentity(candidate, patch)
        : candidate),
    }));
  };

  const editNativeIdentity218 = (identity: NativeIdentity218) => {
    if (!isNative || batchRef.current || loading || !selectedRegion || !selectedCandidate) return;
    forgetScannedWine178(user?.id ?? null, { name: selectedCandidate.name, winery: selectedCandidate.producer, vintage: selectedCandidate.vintage });
    updateRegion(selectedRegion.id, current => {
      if (current.selectedCandidateId !== selectedCandidate.id || current.status === 'discarded') return current;
      const candidate = current.candidates.find(value => value.id === selectedCandidate.id);
      if (!candidate || candidate.name !== selectedCandidate.name || candidate.producer !== selectedCandidate.producer
        || candidate.vintage !== selectedCandidate.vintage) return current;
      const corrected = correctNativeIdentity218(candidate, identity);
      if (!corrected || corrected === candidate) return current;
      return { ...current, status: localBatch && isPendingLocalIdentity109(corrected) ? 'uncertain' : 'recognized', error: null, fallback: null,
        candidates: current.candidates.map(value => value.id === candidate.id ? corrected : value) };
    });
  };

  const identifySelectedManually = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (batchRef.current || loading || !selectedRegion) return;
    const formData = new FormData(event.currentTarget);
    const typed204 = String(formData.get('manual-wine-name') ?? '').trim();
    // 204: «Imperial Reserva 2018» written by hand said «Añada no indicada» above and «Añada 2018» below.
    const written204 = isNative ? typed204.match(/(?:^|\s)((?:19[5-9]|20[0-4])\d)$/)?.[1] ?? null : null;
    const name = (written204 && typed204.slice(0, -4).trim()) || typed204;
    const producer = String(formData.get('manual-wine-producer') ?? '').trim();
    if (!name) {
      toast.error('Escribe el nombre del vino');
      return;
    }
    const manualCandidate: WineCandidate = {
      id: `${selectedRegion.id}-candidate-manual`,
      name,
      producer: producer || null,
      vintage: written204 ? Number(written204) : null,
      region: null,
      country: null,
      grapes: [],
      alcohol: null,
      confidence: 1,
      source: 'manual',
      evidence: [],
      uncertaintyReasons: [],
      inferredFields: [],
      sensoryAttributes: null,
      affinity: null,
      affinityConfidence: null,
      affinityReason: null,
    };
    updateRegion(selectedRegion.id, (current) => ({
      ...current,
      status: 'recognized',
      candidates: [manualCandidate],
      selectedCandidateId: manualCandidate.id,
      fallback: null,
      error: null,
    }));
  };

  const moveSelection = (direction: -1 | 1) => {
    if (!selectedRegion) return;
    const currentIndex = regions.findIndex((region) => region.id === selectedRegion.id);
    const target = regions[currentIndex + direction];
    if (target) setSelectedRegionId(target.id);
  };

  const confirmBatch = async () => {
    if (savingRef.current || confirmed || !saveLifetime.current.active) return;
    if (batchRef.current && batchRef.current.results.filter((result) => result?.status === 'saved').length === batchRef.current.wines.length) return;
    const groups = batchRef.current?.groups ?? (isNative
      ? nativeDuplicateWineGroups261(regions.filter(region => region.status === 'recognized' && !savedOne158[region.id])) : getConfirmableWineGroups(regions)).filter((group) => group.candidate.name
      && (!localBatch || !isPendingLocalIdentity109(group.candidate)));
    if (!groups.length) {
      toast.error('No hay referencias confirmables en este lote');
      return;
    }
    if (!batchRef.current) {
      batchRef.current = {
        ownerId: user?.id ?? null,
        groups,
        wines: groups.map(({ candidate }) => {
          const identity = { name: candidate.name, producer: candidate.producer,
            vintage: candidate.vintage, region: candidate.region, country: candidate.country };
          const evidence = isNative && candidate.sensorySource === 'catalog' && candidate.canonicalId && candidate.sensoryAttributes
            ? makeCellarCatalogEvidence(identity, candidate.canonicalId, candidate.sensoryAttributes) : null;
          const masterAudit = isNative ? nativeMasterAudit102(candidate) : null;
          const global = isNative && isGlobalWine103(candidate, candidate.globalRecord) ? candidate.globalRecord : null;
          const publicReference = global ? makeCellarPublicReference107(candidate, global) : null;
          const referenceStyle = global ? makeCellarReferenceStyle110(candidate, global, scanProfileRef.current) : null;
          const masterReference = isNative ? makeCellarMasterReference260(candidate) : null, colour = evidence ? colour200(sheetType200(candidate)) : null;
          const details = evidence || publicReference || masterReference ? withCellarInitialAffinity({ ...identity,
            sensory_attributes: candidate.sensoryAttributes,
            place_details: { ...(evidence ? { bodega_sensory_evidence: evidence } : {}), ...(colour ? { [COLOUR200]: colour } : {}),
              ...(publicReference ? { winerim_public_catalogue: publicReference } : {}),
              ...(referenceStyle ? { matchrim_reference_style110: referenceStyle } : {}),
              ...(masterReference ? { winerim_master_reference260: masterReference } : {}),
              ...(masterAudit ? { winerim_master_evidence: masterAudit } : {}) } }, scanProfileRef.current, 'saved') : null;
          return {
          nombre: candidate.name,
          productor: candidate.producer,
          ...(global?.photo ? { imagen_url: global.photo } : {}),
          anada: candidate.vintage,
          region: candidate.region,
          pais: candidate.country,
          uvas: candidate.grapes,
          alcohol: candidate.alcohol,
          notas_cata: candidate.evidence.join('. ') || null,
          matchrim_affinity: candidate.affinity,
          sensory_attributes: candidate.sensoryAttributes,
          affinity_reason: candidate.affinityReason,
          affinity_details: details,
          };
        }),
        results: [],
      };
    }
    const batch = batchRef.current;
    const generation = saveLifetime.current.generation;
    const isCurrent = () => saveLifetime.current.active && saveLifetime.current.generation === generation;
    const historyContext = { ownerId: batch.ownerId, isCurrent };
    savingRef.current = true;
    setSaving(true);
    setBatchLocked(true);
    const goesOn201 = () => isNative ? localAccount198() === batch.ownerId : isCurrent(), turn = isNative ? batch.ownerId : null;
    const notYet201 = (said: string) => { savingRef.current = false; setSaving(false); closeAfterSave146.current = false; if (!batch.results.some(Boolean)) { batchRef.current = null; setBatchLocked(false); } toast.error(said); };
    for (let before = turn && batches201.get(turn); turn && before; before = batches201.get(turn)) {
      const ended = await Promise.race([before.then(() => true), new Promise<boolean>(go => { window.setTimeout(() => go(false), PATIENCE201); })]);
      if (!goesOn201()) return;
      if (!ended && isCurrent()) { notYet201('Todavía se están guardando los vinos de antes. Prueba otra vez en un momento.'); return; } } // whoever left is not there to try again: it waits for its turn
    let ended201: () => void = () => undefined;
    if (turn) batches201.set(turn, new Promise<void>(done => { ended201 = () => { batches201.delete(turn); done(); }; }));
    const left201 = (sent: boolean) => { const names = batch.wines.filter((_, index) => batch.results[index]?.status !== 'saved').map(wine => wine.nombre), one = names.length === 1;
      return `${sent ? `Puede que no se ${one ? 'haya' : 'hayan'} guardado` : 'No hemos podido guardar'}: ${names.join(', ')}. ${sent ? '' : 'Comprueba la conexión y '}${sent ? 'Míralo' : 'míralo'} en Mis vinos.`; };
    const ends = (wine: { nombre: string }) => turn ? ends201(wineLine201(turn, wine.nombre)) : 0;
    const send201 = async () => { const before201 = batch.wines.map(ends);
    if (isNative && user && !isMatchrimFixtureQaEnabled) {
      const stop = new AbortController(), timer = window.setTimeout(() => stop.abort(), 10_000), names = batch.wines.filter((_, index) => batch.results[index]?.status !== 'saved').map(wine => wine.nombre);
      const mine = offline198() ? null : await supabase.from('user_wines').select('id,name,producer,vintage,status,rating').eq('user_id', user.id).filter('name', 'in', namesIn198(names)).limit(500).abortSignal(stop.signal)
        .then(({ data, error }) => error ? null : data as Mine198[], () => null); window.clearTimeout(timer);
      if (!goesOn201()) return null;
      if (!mine) { // nothing has been sent: the list can be corrected and saved again
        if (isCurrent()) notYet201(batch.results.some(Boolean) ? 'No hemos podido comprobar lo que falta. Prueba otra vez cuando tengas conexión.' : 'Todavía no se ha guardado: no hay conexión. Prueba otra vez en un momento.');
        else toast.error(left201(false)); return null; }
      const before = beforeSaving198(batch, mine, user.id); batch.had198 = batch.wines.map((_, index) => batch.had198?.[index] ?? before.had[index]);
      batch.results.splice(0, batch.results.length, ...before.results); if (isCurrent()) setSaveResults([...batch.results]);
    }
    // With the screen left, a bottle may have been saved meanwhile from its own sheet: each one is looked for before adding it.
    const one201: LabelSaveCallback = async (wine, context) => { const index = batch.wines.indexOf(wine as typeof batch.wines[number]);
      if (turn && (!isCurrent() || ends(wine) !== before201[index]) && !isMatchrimFixtureQaEnabled) { const taken = new Set(batch.results.flatMap(result => result?.status === 'saved' ? [result.rowId] : []));
        const stop = new AbortController(), timer = window.setTimeout(() => stop.abort(), 10_000);
        const seen = await supabase.from('user_wines').select('id,name,producer,vintage,status,rating').eq('user_id', turn).eq('name', wine.nombre).limit(200).abortSignal(stop.signal)
          .then(({ data, error }) => error ? null : data as Mine198[], () => null); window.clearTimeout(timer);
        if (!seen) return { status: 'rejected' }; // nothing was sent
        const found = beforeSaving198({ wines: [wine], results: [] }, seen.filter(row => !taken.has(row.id)), turn);
        if (found.results[0]) { batch.had198 = Object.assign([...(batch.had198 ?? [])], { [index]: found.had[0] }); return found.results[0]; } }
      return onExtractComplete(wine, context); };
    const save201: LabelSaveCallback = (wine, context) => turn ? inLine201(turn, wine.nombre, () => one201(wine, context)) : one201(wine, context);
    return saveLabelBatch(batch, save201, goesOn201, () => { if (isCurrent()) setSaveResults([...batch.results]); else if (turn) tellLate201(); }); };
    const outcome = await send201().finally(() => ended201()); if (!outcome) return;
    if (turn && !isCurrent() && goesOn201() && outcome !== 'confirmed') toast.error(left201(true));
    if (isNative) batch.groups.forEach((group, index) => {
      const result = batch.results[index];
      const crop = regions.find(region => region.id === group.regionIds[0])?.cropDataUrl || (localBatch && batch.groups.length === 1 ? preview : null);
      if (result?.status === 'saved' && !batch.had198?.[index]) void saveOwnWinePhoto133(result.rowId, crop);
    });
    // 212: the tab leads to where they are: in Por probar the ones added now, in their section the ones there were already.
    const went212 = isNative && batch.ownerId && goesOn201() ? batch.results.flatMap((result, index) => result?.status === 'saved' ? [batch.had198?.[index] ?? 'wishlist'] : []) : [];
    if (batch.ownerId && went212.length) savedIn212(batch.ownerId, went212.includes('wishlist') ? 'wishlist' : went212[0]);
    if (!isCurrent()) return;
    savingRef.current = false;
    setSaving(false);
    if (outcome !== 'confirmed') return;
    recordOwnedScanHistory(historyContext, {
      type: 'label',
      title: `${groups.length} referencia${groups.length === 1 ? '' : 's'} confirmada${groups.length === 1 ? '' : 's'}`,
      subtitle: `${regions.length} objetos · ${summary.uncertain} dudosos · ${summary.unrecognized} sin reconocer${summary.errors ? ` · ${summary.errors} con error tecnico` : ''}`,
      route: '/escanear/etiqueta',
      payload: {
        batch: groups.map((group) => ({ name: group.candidate.name, count: group.count, affinity: group.candidate.affinity ?? null })),
      },
    });
    setConfirmed(true);
    keepShelf198.current?.();
    // 146: saved from the bottle's own sheet: the scan is over, so the camera screen comes back instead of «Lectura terminada · Vinos (1)».
    if (closeAfterSave146.current) { closeAfterSave146.current = false; toast.success(savedSaid198(batch.had198 ?? [], 1, groups[0]?.candidate.name)); resetAfterSave146.current?.(); return; }
    toast.success(isNative ? savedSaid198(batch.had198 ?? [], groups.length, groups[0]?.candidate.name) : `Lote confirmado: ${groups.length} referencias`);
  };

  // 204: a bottle that could not be read was «Lectura terminada», with «Ver si me gustará», «Vinos (0)» and «Comparar», and no way to take another photo.
  const unread204 = isNative && phase === 'ready' && rankedGroups.length === 0 && regions.some(region => region.status !== 'discarded');
  // The reader did not answer (no connection, or the service): it is not the photo, and asking for a closer one does not help.
  const failed204 = unread204 && regions.some(region => region.status !== 'discarded' && Boolean(region.error))
    && regions.every(region => region.status === 'discarded' || (region.candidates.length === 0 && (Boolean(region.error) || ['automatic_limit', 'request_limit'].includes(region.deferral?.code ?? ''))));
  const scanDiagnostics = <>
    <div className="mt-1 text-xs matchrim-muted">
      {quality ? `${quality.megapixels} MP · brillo ${quality.brightness ?? '-'} · contraste ${quality.contrast ?? '-'}` : 'Preparando imagen'}
    </div>
    {(phase === 'analyzing' || phase === 'ready' || phase === 'cancelled') && regions.length > 0 && (
      <div className="mt-1 text-xs text-slate-600" role="status" data-testid="scan-region-progress">
        {regionProgress}
      </div>
    )}
    {phase === 'ready' && scanMetrics && (
      <div className="mt-1 text-xs matchrim-muted" data-testid="scan-performance-summary">
        {regions.length} regiones en {(scanMetrics.totalMs / 1000).toFixed(1)} s
        {scanMetrics.detectionRefined ? ' · detección refinada por zonas' : ''}
        {scanMetrics.retries > 0 ? ` · ${scanMetrics.retries} reintento${scanMetrics.retries === 1 ? '' : 's'}` : ''}
      </div>
    )}
  </>;
  // 140 (iOS): `short140` is the sheet of a wine linked from the list once its verdict is on screen. `facts140` shows
  // the Winerim photo and data inside the app (they replace «Ver ficha original Winerim», which opened Safari) unless
  // the public-store block, which carries its own photo, is on screen.
  const linkedFromList140 = isNative && Boolean(selectedCandidate) && fromList140 === selectedCandidate;
  // 144: while the wine is still being chosen the sheet asks one plain question instead of «Etiqueta por identificar · Bodega sin confirmar».
  const picking144 = isNative && Boolean(selectedCandidate && isPendingLocalIdentity109(selectedCandidate));
  const autoLinkedNow140 = Boolean(selectedCandidate && autoLinked139?.linked === selectedCandidate);
  const short140 = linkedFromList140 && Boolean(nativeConsumer?.canExplainAffinity);
  // 148: with one bottle picked from the candidates (or linked by its label), closing its sheet ends the scan:
  // «Lectura terminada · Foto · Vinos (1) · Comparar» said nothing the sheet had not said. A wine identified by hand
  // (the correction form) keeps the page, as does anything half done (a save in course, a batch already saved).
  const endsOnClose148 = isNative && regions.length === 1 && phase === 'ready' && short140 && !saving && !confirmed && !closeAfterSave146.current;
  const facts140 = isNative && selectedCandidate && !isPendingLocalIdentity109(selectedCandidate) && selectedCandidate.name
    ? { name: selectedCandidate.name, producer: selectedCandidate.producer, vintage: selectedCandidate.vintage } : null;
  const candidateDiagnostics = selectedCandidate && selectedRegion && <>
    <div className="matchrim-data-rail grid grid-cols-3 gap-2 rounded-lg px-2 py-3 text-center text-xs text-slate-500">
      <div><span className="block text-lg font-bold text-slate-900">{Math.round(selectedRegion.detectionConfidence * 100)}%</span>Detección</div>
      <div><span className="block text-lg font-bold text-slate-900">{selectedCandidate.source === 'manual' ? autoLinkedNow140 ? 'Etiqueta' : 'Por ti' : `${Math.round(selectedCandidate.confidence * 100)}%`}</span>Identidad</div>
      <div><span className="block text-lg font-bold text-slate-900">{selectedCandidate.affinityConfidence == null ? '-' : `${Math.round(selectedCandidate.affinityConfidence * 100)}%`}</span>Respaldo afinidad</div>
    </div>
    {isNative && <p className="text-xs text-stone-600" title="Confianza orientativa, sin validación estadística independiente.">Señales orientativas · sin calibrar</p>}
    {selectedCandidate.affinityReason && (
      <p className="text-sm leading-6 text-slate-600">{selectedCandidate.affinityReason}</p>
    )}
    {selectedCandidate.uncertaintyReasons.length > 0 && (
      <div className="rounded-lg border-l-4 border-amber-500 bg-amber-50 px-3 py-3 text-sm text-amber-950">
        <div className="font-semibold">Duda:</div>
        <p className="mt-1">{selectedCandidate.uncertaintyReasons.join(' ')}</p>
      </div>
    )}
  </>;
  const identityEvidence = selectedCandidate && selectedCandidate.evidence.length > 0 && (
    <div className="text-sm">
      <div className="font-semibold text-slate-900">Evidencia de identidad</div>
      <ul className="mt-1 space-y-1 text-slate-600">{selectedCandidate.evidence.map((item) => <li key={item}>{item}</li>)}</ul>
    </div>
  );
  const contextGuidance = selectedCandidate && selectedRegion && <AiRimContextGuide
    profile={scanProfile?.profile ?? null}
    context="label"
    name={selectedCandidate.name}
    identityConfidence={selectedCandidate.confidence}
    identityReviewedByUser={selectedCandidate.source === 'manual'}
    catalogIdentityLinked={isNative ? nativeConsumer?.catalogIdentityLinked : Boolean(selectedCandidate.originalSheet?.detailVerified)}
    affinity={isNative && !nativeConsumer?.canExplainAffinity ? null : selectedCandidate.affinity}
    attributes={isNative && !nativeConsumer?.canExplainAffinity ? null : selectedCandidate.sensoryAttributes}
    sensorySource={selectedCandidate.sensorySource ?? 'inference'}
    uncertaintyReasons={selectedCandidate.uncertaintyReasons}
    hasAlternatives={selectedRegion.candidates.length > 1 || duplicateGroups.length > 1}
    primaryAction={!regionActionsLocked && selectedRegion.status === 'uncertain'
      ? { label: 'Confirmar este candidato', onClick: confirmSelectedCandidate }
      : null}
    secondaryAction={!regionActionsLocked && selectedRegion.status === 'uncertain'
      ? { label: 'Reanalizar región', onClick: () => void reanalyzeSelected() }
      : null}
  />;
  const affinityExplanation = selectedCandidate && (isNative ? <NativeAffinitySummary kind206={sheetType200(selectedCandidate) ?? savedKind195({ name: selectedCandidate.name, producer: selectedCandidate.producer, grape_varieties: selectedCandidate.grapes } as Parameters<typeof savedKind195>[0])}
    profile={scanProfile?.profile ?? null} score={selectedCandidate.affinity}
    attributes={selectedCandidate.sensoryAttributes} sensorySource={selectedCandidate.sensorySource ?? 'inference'}
    catalogIdentityLinked={Boolean(nativeConsumer?.catalogIdentityLinked)} personalRating={selectedPersonalVerdict} own={selectedOwn202} named207={selectedCandidate} evolutionAdvice={selectedEvolutionAdvice164}
    personalHistoryUnavailable={Boolean(user && nativeVerdicts?.status === 'unavailable')}
  /> : <AffinityExplanation
    profile={scanProfile?.profile ?? null}
    wineKey={selectedCandidate.id}
    score={selectedCandidate.affinity}
    identificationConfidence={selectedCandidate.confidence}
    identityReviewedByUser={selectedCandidate.source === 'manual'}
    attributes={selectedCandidate.sensoryAttributes}
    sensorySource={selectedCandidate.sensorySource ?? 'inference'}
    catalogIdentityLinked={isNative ? Boolean(nativeConsumer?.catalogIdentityLinked) : Boolean(selectedCandidate.originalSheet?.detailVerified)}
  />);
  const referenceReview = selectedCandidate && selectedRegion && <>
    <WinerimOriginalSheet sheet={selectedCandidate.originalSheet} externalLink={false} />
    {!localBatch && !selectedCandidate.originalSheet?.detailVerified && (!isNative || !selectedCandidate.globalRecord)
      && (!isNative || selectedCandidate.source !== 'manual') && <WinerimSheetLookup identity={{
      name: selectedCandidate.name, producer: selectedCandidate.producer, vintage: selectedCandidate.vintage,
      inferredFields: selectedCandidate.inferredFields,
      region: selectedCandidate.inferredFields.includes('region') ? null : selectedCandidate.region,
      country: selectedCandidate.inferredFields.some(field => /^(country|pais|país)$/i.test(field)) ? null : selectedCandidate.country,
    }} onVerified={(sheet) => {
      updateRegion(selectedRegion.id, current => ({ ...current, candidates: current.candidates.map(candidate => {
        if (candidate.id !== selectedCandidate.id) return candidate;
        const catalog = catalogWineFromVerifiedSheet(candidate, sheet);
        return catalog ? applyScanWineEvidence(candidate, scanProfileRef.current?.profile ?? null, catalog) : candidate;
      }) }));
    }} />}
    {isNative && !regionActionsLocked && <GlobalWinePicker103
      key={manualLookupKey} candidate={selectedCandidate} contextKey={manualLookupKey}
      ownerId={user?.id ?? null} savedVerdicts={nativeVerdicts}
      disabled={manualLookupContext.locked} profile={scanProfile?.profile ?? null}
      onConfirmed={confirmed => {
        if (currentManualLookupKey.current !== manualLookupKey) return;
        const expected = selectedCandidate;
        updateRegion(selectedRegion.id, current => {
          if (current.selectedCandidateId !== expected.id) return current;
          const candidate = current.candidates.find(value => value.id === expected.id);
          if (!candidate || candidate.name !== expected.name || candidate.producer !== expected.producer || candidate.vintage !== expected.vintage) return current;
          return isGlobalWine103(confirmed, confirmed.globalRecord) ? { ...current, status: 'recognized', error: null, fallback: null,
            candidates: current.candidates.map(value => value.id === expected.id ? confirmed : value) } : current;
        });
      }}
    />}
    {!isNative && selectedCandidate.source === 'manual' && (
      <div role="status" data-testid="manual-identity-notice" className="rounded-lg border-l-4 border-slate-500 bg-slate-50 px-3 py-2 text-sm text-slate-800">
        {manualWineIdentityNotice(selectedCandidate.affinity)}
      </div>
    )}
    {isNative ? <NativeLabelIdentityEditor218 key={selectedCandidate.id} identity={selectedCandidate}
      disabled={regionActionsLocked} onApply={editNativeIdentity218} /> : <div className="grid gap-3 sm:grid-cols-2">
      <label className="text-sm font-medium text-slate-800">
        Vino
        <Input id="region-wine-name" disabled={regionActionsLocked} className="mt-1 min-h-11" value={selectedCandidate.name} onChange={(event) => editCandidate({ name: event.target.value })} />
      </label>
      <label className="text-sm font-medium text-slate-800">
        Bodega
        <Input disabled={regionActionsLocked} className="mt-1 min-h-11" value={selectedCandidate.producer ?? ''} onChange={(event) => editCandidate({ producer: event.target.value || null })} />
      </label>
    </div>}
  </>;
  const sceneDiagnostics = <>
    {summary.deferred > 0 && (
      <div className="border-l-4 border-stone-400 bg-stone-50 px-3 py-3 text-sm text-stone-800" data-testid="scan-deferred-summary" role="status">
        <strong>{summary.deferred} regiones sin analizar.</strong> Se conservan en la escena y en la lista; no cuentan como vinos sin reconocer. Continúa la lectura pendiente o revisa los recortes con poca calidad.
      </div>
    )}
    <div className="matchrim-data-rail grid grid-cols-3 gap-2 break-words rounded-lg px-2 py-3 text-center sm:grid-cols-5">
      <div><div className="text-xl font-bold text-emerald-700">{summary.recognized}</div><div className="text-xs text-slate-500">Reconocidos</div></div>
      <div><div className="text-xl font-bold text-amber-700">{summary.uncertain}</div><div className="text-xs text-slate-500">Dudosos</div></div>
      <div><div className="text-xl font-bold text-red-700">{summary.unrecognized}</div><div className="text-xs text-slate-500">Sin reconocer</div></div>
      <div className="hidden sm:block"><div className="text-xl font-bold text-slate-800">{duplicateGroups.length}</div><div className="text-xs text-slate-500">Referencias</div></div>
      <div className="hidden sm:block"><div className="text-xl font-bold text-slate-800">{regions.length}</div><div className="text-xs text-slate-500">Regiones</div></div>
    </div>
    {summary.errors > 0 && (
      <p role="status" className="text-sm text-red-800" data-testid="scan-technical-errors">
        {summary.errors} regiones con error técnico. No cuentan como vinos sin reconocer; puedes reintentar cada región.
      </p>
    )}
    <div className={`rounded-lg border-l-4 px-3 py-3 text-sm ${coverage?.status === 'reported_complete' ? 'border-emerald-600 bg-emerald-50 text-emerald-950' : coverage?.status === 'partial' ? 'border-amber-500 bg-amber-50 text-amber-950' : 'border-slate-400 bg-slate-50 text-slate-800'}`}>
      <div className="flex items-center gap-2 font-semibold">
        <Eye className="h-4 w-4" />
        {coverage?.status === 'reported_complete'
          ? 'Detección estimada completa'
          : coverage?.status === 'partial'
            ? 'Cobertura parcial'
            : 'Cobertura sin verificar'}
      </div>
      <p className="mt-1 leading-5">
        {coverage?.estimatedVisibleObjects
          ? `${coverage.detectedObjects} regiones de unos ${coverage.estimatedVisibleObjects} objetos estimados. No es un inventario confirmado.`
          : localBatch ? 'Una etiqueta seleccionada para lectura local. No se ha hecho una detección multibotella.'
            : `${regions.length} regiones detectadas. No sabemos cuántas botellas visibles quedaron fuera.`}
      </p>
      {coverage?.notes.length ? (
        <details className="mt-2 text-xs opacity-80">
          <summary className="min-h-11 cursor-pointer py-3">Detalles de la detección</summary>
          <p>{coverage.notes.join(' ')}</p>
        </details>
      ) : null}
    </div>
  </>;

  return (
    <div className={closing148 ? 'space-y-5 [&>*:not([data-closing148])]:hidden' : 'space-y-5'}>
      {/* 148: while a wine saved from its sheet is being stored, the old result page flashed for half a second. */}
      {closing148 && <p data-closing148 role="status" className="flex min-h-24 items-center justify-center gap-2 text-sm text-stone-600"><Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />Guardando…</p>}
      {isMatchrimFixtureQaEnabled && (
        <div role="status" className="rounded-lg border-l-4 border-amber-500 bg-amber-50 px-3 py-2 text-sm text-amber-950">
          QA local: respuestas deterministas. Este build valida el flujo, no la precisión del OCR.
        </div>
      )}
      <input ref={cameraInputRef} type="file" accept="image/*" capture="environment" onChange={handleFileSelect} className="hidden" />
      <input ref={fileInputRef} type="file" accept="image/*,.jpg,.jpeg,.png,.webp,.heic,.heif" onChange={handleFileSelect} className="hidden" />

      {!preview ? (
        <div className="scan-upload-empty matchrim-surface rounded-lg p-4 sm:p-6">
          {/* 163 (owner's video of the 162: «la pantalla de escanear a nivel de diseño me parece un poco pobre»): a
              viewfinder in the app's wine colour says what to do before any word is read. Decoration only. */}
          {isNative && <div aria-hidden="true" data-testid="scan-hero163" className="relative -mx-4 -mt-4 mb-4 flex h-40 items-center justify-center overflow-hidden rounded-t-lg bg-gradient-to-br from-red-950 via-red-900 to-stone-900 [html.matchrim-accessibility-text_&]:hidden">
            <span className="absolute h-28 w-24 rounded-sm">
              <span className="absolute left-0 top-0 h-5 w-5 rounded-tl-md border-l-[3px] border-t-[3px] border-white/90" /><span className="absolute right-0 top-0 h-5 w-5 rounded-tr-md border-r-[3px] border-t-[3px] border-white/90" />
              <span className="absolute bottom-0 left-0 h-5 w-5 rounded-bl-md border-b-[3px] border-l-[3px] border-white/90" /><span className="absolute bottom-0 right-0 h-5 w-5 rounded-br-md border-b-[3px] border-r-[3px] border-white/90" />
            </span>
            {scanMode === 'local-single'
              ? <Wine className="h-16 w-16 text-white/90" strokeWidth={1.25} />
              : <span className="flex items-end gap-1 text-white/90"><Wine className="h-10 w-10" strokeWidth={1.25} /><Wine className="h-14 w-14" strokeWidth={1.25} /><Wine className="h-10 w-10" strokeWidth={1.25} /></span>}
          </div>}
          <div className="flex items-start gap-3 text-left [html.matchrim-accessibility-text_&]:flex-col">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-900 [html.matchrim-accessibility-text_&]:h-[48px] [html.matchrim-accessibility-text_&]:w-[48px]">
              <ScanLine className="scan-upload-empty-icon h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="text-lg font-bold text-slate-950">{isNative && scanMode === 'local-single' ? 'Fotografía una etiqueta' : 'Fotografía las botellas'}</h2>
              <p className="mt-1 max-w-md text-sm leading-5 text-slate-600">
                {isNative && scanMode === 'local-single' ? 'Haz la foto a la etiqueta de una botella. Si fotografías una carta de vinos, la app lo nota y la lee como carta. La foto de una botella se queda en este iPhone.' : 'Una botella o varias a la vez (una estantería, una vitrina). Te decimos cuánto encaja cada una contigo.'}
              </p>
            </div>
          </div>
          {/* 150: the choice of one or several was drawn like the «Hacer foto» button (three dark-red blocks in a row).
              It is now a switch on a grey track, the photo button is the only filled one, and the gallery is a quiet link. */}
          {isNative && localOCRAvailable106() && <div role="group" aria-label="Tipo de lectura" className="mt-4 grid grid-cols-3 gap-1 rounded-xl bg-stone-200/70 p-1 [.matchrim-accessibility-text_&]:grid-cols-1" data-testid="scan-mode150">
            {([['local-single', Smartphone, 'Una etiqueta'], ['cloud', ScanLine, 'Varias botellas']] as const).map(([mode, Icon, label]) =>
              <button key={mode} type="button" aria-pressed={scanMode === mode} disabled={loading || saving} onClick={() => setScanMode(mode)}
                className={`flex min-h-11 items-center justify-center gap-2 rounded-lg px-2 py-2 text-sm font-semibold disabled:opacity-50 ${scanMode === mode ? 'bg-white text-stone-950 shadow-sm' : 'text-stone-600'}`}>
                <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />{label}</button>)}
            {/* 156: «¿y la lista de vinos?» The app tells a list from a bottle by itself, but nothing said so: the
                wine list has its own place in the switch and opens its reader. */}
            <button type="button" disabled={loading || saving} onClick={() => navigate('/escanear/carta-vinos')} data-testid="scan-list156"
              className="flex min-h-11 items-center justify-center gap-2 rounded-lg px-2 py-2 text-sm font-semibold text-stone-600 disabled:opacity-50">
              <BookOpen aria-hidden="true" className="h-4 w-4 shrink-0" />Carta de vinos</button>
          </div>}
          <div className="scan-upload-actions mt-5 grid gap-2 sm:grid-cols-2">
            <Button type="button" disabled={loading || saving} className={`matchrim-pressable gap-2 bg-red-900 hover:bg-red-800 ${isNative ? 'min-h-14 rounded-xl text-base font-bold shadow-[0_8px_18px_-8px_rgba(127,29,29,.6)]' : 'min-h-12'}`} onClick={() => void openCamera133(cameraInputRef.current)}>
              <Camera className={isNative ? 'h-5 w-5' : 'h-4 w-4'} /> Hacer foto
            </Button>
            <div className={isNative ? 'grid grid-cols-2 gap-2 [.matchrim-accessibility-text_&]:grid-cols-1' : 'contents'}>
            <Button type="button" disabled={loading || saving} variant={isNative ? 'ghost' : 'outline'} className={`matchrim-pressable min-h-12 gap-2 ${isNative ? 'px-2 font-semibold text-red-900' : 'border-slate-300 bg-white'}`} onClick={() => void openGallery168(fileInputRef.current)}>
              <FolderOpen className="h-4 w-4" /> Elegir de galería
            </Button>
            {isNative && <Button type="button" disabled={loading || saving} variant="ghost" className="matchrim-pressable min-h-12 gap-2 px-2 font-semibold text-red-900" data-testid="paste-photo151" onClick={() => void pastePhoto151()}>
              <ClipboardPaste className="h-4 w-4" /> Pegar foto
            </Button>}
            </div>
          </div>
          {loading && (isNative ? <div className="mt-4 space-y-2">
            <ScanWaiting139 steps={SCAN_STEPS139} current={waitStep139} />
            <Button type="button" variant="outline" className="min-h-11 gap-2 bg-white" onClick={cancelScan}><X className="h-4 w-4" /> Cancelar</Button>
          </div> : (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p role="status" className="flex items-center gap-2 text-sm text-slate-700"><Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />{PHASE_LABELS[phase]}</p>
              <Button type="button" variant="outline" className="min-h-11 gap-2 bg-white" onClick={cancelScan}><X className="h-4 w-4" /> Cancelar</Button>
            </div>
          ))}
          {(phase === 'error' || phase === 'cancelled') && (
            <div role={phase === 'error' ? 'alert' : 'status'} data-testid={phase === 'error' ? 'scan-input-error' : 'scan-input-cancelled'} className="mt-4 rounded-lg border border-slate-300 bg-slate-50 p-3 text-sm text-slate-800">
              <p className="font-semibold">{phase === 'error' ? 'No se pudo preparar la foto' : PHASE_LABELS.cancelled}</p>
              {errorMessage && <p className="mt-1 leading-5">{errorMessage}</p>}
              {lastFileRef.current && (
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button type="button" variant="outline" className="min-h-11 gap-2 bg-white" onClick={retryScan}><RefreshCw className="h-4 w-4" /> Reintentar</Button>
                  <Button type="button" variant="outline" size="icon" className="h-11 w-11 bg-white" onClick={resetScan} aria-label="Descartar imagen"><X className="h-4 w-4" /></Button>
                </div>
              )}
            </div>
          )}
          {isNative && shelf198 && phase === 'idle' && <div className="mt-4"><LastReadingCard198 title={`Volver a las ${shelf198.data.regions.length} botellas que leíste ${readingAge198(shelf198.at)}`} detail={shelfNames198(shelf198.data.regions)} onOpen={openShelf198} /></div>}
        </div>
      ) : (
        <>
          {/* 140: while loading on iOS this box held nothing but «Cancelar»; it now sits under the waiting card (QA keeps the box for its data). */}
          {(!(isNative && loading) || isMatchrimFixtureQaEnabled) && <div className="matchrim-surface flex flex-wrap items-center justify-between gap-3 rounded-lg p-4">
            <div>
              {/* 139: while it works, the shared wait below names the real step; megapixels, brightness and region counts are QA data. */}
              {!(isNative && loading) && <div className="text-sm font-semibold text-slate-950" aria-live="polite">{unread204 ? failed204 ? 'No hemos podido mirar la foto' : 'No hemos podido leer la etiqueta' : PHASE_LABELS[phase]}</div>}
              {isNative ? isMatchrimFixtureQaEnabled && <details data-testid="native-scan-diagnostics">
                <summary className="min-h-11 cursor-pointer py-3 text-sm text-stone-600">Detalles del análisis</summary>
                {scanDiagnostics}
              </details> : scanDiagnostics}
            </div>
            <div className="flex gap-2">
              {loading && !isNative && (
                <Button type="button" variant="outline" className="matchrim-pressable min-h-11 gap-2 bg-white" onClick={cancelScan}>
                  <X className="h-4 w-4" /> Cancelar
                </Button>
              )}
              {phase === 'error' && regions.length === 0 && lastFileRef.current && (
                <Button type="button" variant="outline" className="matchrim-pressable min-h-11 gap-2 bg-white" onClick={retryScan}>
                  <RefreshCw className="h-4 w-4" /> Reintentar
                </Button>
              )}
              {!loading && (
                <Button type="button" variant="outline" size="icon" className="matchrim-pressable h-11 w-11 bg-white" onClick={resetScan} disabled={saving} aria-label="Cerrar análisis">
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>}

          {isNative ? loading && <div className="min-w-0 space-y-2">
            <ScanWaiting139 steps={SCAN_STEPS139} current={waitStep139} />
            <Button type="button" variant="outline" className="matchrim-pressable min-h-11 gap-2 bg-white" onClick={cancelScan}><X aria-hidden="true" className="h-4 w-4" /> Cancelar</Button>
          </div>
            : (loading || phase === 'ready') && <Progress value={progress} aria-label="Progreso estimado del escaneo de etiquetas" className="h-2" />}

          {unread204 && <section className="min-w-0 space-y-2 break-words" aria-label="Qué puedes hacer" data-testid="label-unread204">
            <p role="status" className="text-sm leading-6 text-stone-700">{failed204 ? `${offline198() ? 'No hay conexión.' : 'El lector no ha contestado.'} La foto sigue aquí: vuelve a intentarlo.` : 'Acércate hasta que la etiqueta llene la pantalla, busca luz sin reflejos y espera a que enfoque. Si la etiqueta tiene poco texto, prueba con la de detrás.'}</p>
            {failed204 && <Button type="button" disabled={saving} className="h-auto min-h-12 w-full gap-2 whitespace-normal bg-red-900 py-3 text-white hover:bg-red-950" onClick={retryScan}><RefreshCw aria-hidden="true" className="h-5 w-5 shrink-0" />Reintentar esta foto</Button>}
            <Button type="button" disabled={saving} variant={failed204 ? 'outline' : 'default'} className={`h-auto min-h-12 w-full gap-2 whitespace-normal py-3 ${failed204 ? 'bg-white' : 'bg-red-900 text-white hover:bg-red-950'}`} onClick={() => void openCamera133(cameraInputRef.current)}><Camera aria-hidden="true" className="h-5 w-5 shrink-0" />Hacer otra foto</Button>
            <Button type="button" variant="outline" disabled={saving} className="h-auto min-h-12 w-full whitespace-normal bg-white py-3" onClick={() => { setNativeResultView('wines'); setSelectedRegionId((nativeReviewTarget ?? regions.find(region => region.status !== 'discarded') ?? regions[0]).id); }}>Escribir el nombre</Button>
          </section>}
          {isNative && phase === 'ready' && !unread204 && <section className="min-w-0 space-y-2 break-words" aria-label="Revisión de vinos">
            <p role="status" className="text-sm text-stone-700">{nativeReviewTarget
              ? confirmableGroups.length > 0 ? (regions.length === 1 ? 'Hemos encontrado tu vino.' : 'Toca un vino para ver cuánto encaja contigo.') : 'Revisa el vino antes de guardarlo.'
              : 'No quedan vinos por revisar en esta foto.'}</p>
            <Button type="button" disabled={saving} className="h-auto min-h-12 w-full gap-2 whitespace-normal bg-red-950 py-3" onClick={() => {
              if (nativeReviewTarget) { setNativeResultView('wines'); setSelectedRegionId(nativeReviewTarget.id); }
              else resetScan();
            }}><Eye aria-hidden="true" className="h-4 w-4 shrink-0" />{nativeReviewTarget ? (regions.length === 1 ? 'Ver si me gustará' : 'Ver los vinos uno a uno') : 'Elegir otra foto'}</Button>
          </section>}

          {quality?.warnings.length && (!isNative || noWineRead139) && !unread204 ? (
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-950">
              <div className="flex items-center gap-2 font-semibold"><AlertTriangle className="h-4 w-4" /> Calidad con avisos</div>
              <ul className="mt-2 space-y-1">{quality.warnings.map((warning) => <li key={warning}>{warning}</li>)}</ul>
            </div>
          ) : null}

          {errorMessage && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-900">{errorMessage}</div>
          )}

          {continuationPlan.automatic.length > 0 && !batchLocked && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-l-4 border-stone-400 bg-stone-50 p-3" data-testid="scan-continue-batch">
              <p className="text-sm text-stone-800">{isNative ? <>
                Puedes seguir leyendo {continuationPlan.automatic.length + continuationPlan.deferred.length} zonas de esta foto.
                {nativeCloserPhotoCount > 0 && <> Para otras {nativeCloserPhotoCount}, haz una foto más cercana.</>}
              </> : <>{continuationPlan.automatic.length + continuationPlan.deferred.length} regiones pendientes de lectura.</>}</p>
              <Button type="button" variant="outline" disabled={loading || saving} className="min-h-11 max-w-full gap-2 whitespace-normal bg-white" onClick={() => void continueScan()}>
                <ScanLine aria-hidden="true" className="h-4 w-4 shrink-0" /> {`Analizar siguientes ${continuationPlan.automatic.length}`}
              </Button>
            </div>
          )}

          <div
            ref={overlay.ref}
            hidden={isNative && regions.length > 0 && nativeResultView !== 'scene'}
            className="matchrim-scan-stage relative mx-auto overflow-hidden rounded-lg"
            style={{
              aspectRatio: quality?.width && quality?.height ? `${quality.width} / ${quality.height}` : undefined,
              width: '100%',
              maxWidth: quality?.width && quality?.height
                ? `min(100%, ${68 * quality.width / quality.height}vh)`
                : '100%',
            }}
          >
            <img src={preview} alt="Foto analizada con regiones numeradas" className="absolute inset-0 block h-full w-full object-contain" />
            {regions.filter((region) => region.status !== 'discarded' && region.id === selectedRegionId).map((region) => (
                <div
                  key={region.id}
                  className={`pointer-events-none absolute border-2 transition ${selectedRegionId === region.id ? 'ring-2 ring-white ring-offset-1 ring-offset-black' : ''} ${statusClass(region)}`}
                  style={{ left: `${region.box.x}%`, top: `${region.box.y}%`, width: `${region.box.width}%`, height: `${region.box.height}%`, backgroundColor: 'transparent' }}
                  data-testid={`region-outline-${region.index}`}
                  aria-hidden="true"
                />
			))}
            {regionPinClusters.map((cluster) => {
              const first = cluster.items[0].value;
              const clustered = cluster.items.length > 1;
              const active = cluster.items.some((item) => item.value.id === selectedRegionId);
              const labels = cluster.items.map((item) => `${item.value.index} ${statusLabel(item.value)}`).join(', ');

              return (
                <button
                  key={cluster.key}
                  type="button"
                  className={`absolute z-10 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${active ? 'ring-2 ring-white/80' : ''}`}
                  style={{ left: `${cluster.x}%`, top: `${cluster.y}%` }}
                  onClick={() => setSelectedRegionId(first.id)}
                  aria-label={clustered ? `Grupo de ${cluster.items.length} regiones: ${labels}` : `Región ${first.index}, ${statusLabel(first)}`}
                  data-testid={clustered ? `region-pin-cluster-${first.index}` : `region-pin-${first.index}`}
                >
				  <span className={`flex h-7 min-w-7 items-center justify-center rounded-full border px-1 text-xs font-bold shadow ${statusClass(first)}`}>
					{clustered ? `+${cluster.items.length}` : first.status === 'analyzing' ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : first.index}
				  </span>
				</button>
              );
            })}
          </div>

          {regions.length > 0 && (
            <div className="space-y-4">
              {isNative && !unread204 && (
                <div className="matchrim-result-tabs grid grid-cols-[repeat(auto-fit,minmax(min(6rem,100%),1fr))] rounded-lg bg-slate-100 p-1" role="tablist" aria-label="Vista de resultados">
                  {([
                    ['scene', 'Foto'],
                    ['wines', `Vinos (${rankedGroups.length})`],
                    ['compare', 'Comparar'],
                  ] as const).filter(([view]) => view !== 'compare' || rankedGroups.length > 1).map(([view, label]) => (
                    <button
                      key={view}
                      type="button"
                      role="tab"
                      aria-selected={nativeResultView === view}
                      onClick={() => setNativeResultView(view)}
                      className={`matchrim-pressable min-h-11 rounded-md px-2 text-sm font-semibold ${nativeResultView === view ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-500'}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              )}

              <div hidden={isNative && nativeResultView !== 'scene'} className="space-y-4">
              {isNative ? <details data-testid="native-scene-diagnostics" className="space-y-3">
                <summary className="min-h-11 cursor-pointer py-3 text-sm text-stone-600">Detalles de la detección</summary>
                {sceneDiagnostics}
              </details> : sceneDiagnostics}
              </div>

              <div hidden={isNative && nativeResultView !== 'compare'}>
              <WineComparisonWorkspace
                wines={rankedGroups.map((group) => {
                  const consumer = isNative ? nativeWineConsumerResult(group.candidate, scanProfile?.profile ?? null) : null;
                  return {
                  id: group.key,
                  name: group.candidate.name,
                  producer: group.candidate.producer,
                  region: group.candidate.region,
                  personalRating: isNative ? ratingOfState202(own202(group.candidate)?.state ?? null) : undefined, ...(isNative ? { personal202: own202(group.candidate) } : {}),
                  affinity: isNative && !consumer?.canExplainAffinity ? rowFigure204[group.key]?.affinity ?? null : group.candidate.affinity,
                  ...(isNative ? { shown204: own202(group.candidate)?.score ? String(own202(group.candidate)!.score!.value) : consumer?.canExplainAffinity ? consumer.affinityValue.replace('/100', '') : rowFigure204[group.key]?.shown ?? null,
                    known204: Boolean(consumer?.canExplainAffinity || rowFigure204[group.key]?.sure || own202(group.candidate)?.score),
                    ...(!consumer?.canExplainAffinity && rowFigure204[group.key]?.sure === false && !own202(group.candidate)?.state ? { place204: rowFigure204[group.key]!.affinity - 1000 } : {}) /* «64–79», one of several wines: behind the sure ones, as in a menu */ } : {}),
                  confidence: group.candidate.confidence,
                  identityReviewedByUser: group.candidate.source === 'manual',
                  identityConfirmed: isNative ? consumer?.catalogIdentityLinked
                    : Boolean(group.candidate.originalSheet?.detailVerified)
                      || group.regionIds.some((id) => regions.some((region) => region.id === id && region.status === 'recognized')),
                  attributes: (!isNative || consumer?.canExplainAffinity) && group.candidate.sensoryAttributes ? {
                    body: group.candidate.sensoryAttributes.potencia,
                    acidity: group.candidate.sensoryAttributes.acidez,
                    sweetness: group.candidate.sensoryAttributes.dulzura,
                    tannin: group.candidate.sensoryAttributes.taninos,
                    fruit: group.candidate.sensoryAttributes.afrutado,
                    wood: group.candidate.sensoryAttributes.madera,
                    intensity: group.candidate.sensoryAttributes.intensidad,
                  } : null,
                }; })}
              />
              </div>

              <div hidden={isNative && nativeResultView !== 'wines'} className="space-y-4">
              {scanProfile && <p className={isNative && regions.length === 1 ? 'sr-only' : 'text-sm text-stone-600'} data-testid="scan-profile-source">{isNative && scanProfile.status === 'ready'
                ? scanProfile.source === 'learned' ? 'Basado en tu test y en tus valoraciones.' : 'Basado en tu test de paladar.' : scanProfile.note}</p>}
              {isNative && user && nativeVerdicts?.status === 'unavailable' && <p className="text-sm text-stone-600" role="status">No se pudieron consultar tus valoraciones guardadas para este análisis.</p>}
              <div className="matchrim-surface divide-y divide-stone-100 overflow-hidden rounded-lg">
                {rankedGroups.map((group, index) => {
                  const savedIndex = batchRef.current?.groups.findIndex((item) => item.key === group.key) ?? -1;
                  const saveResult = savedIndex < 0 ? undefined : saveResults[savedIndex];
                  const identityConfirmed = group.regionIds.some((id) => (
                    regions.some((region) => region.id === id && region.status === 'recognized')
                  ));
                  const consumer = isNative ? nativeWineConsumerResult(group.candidate, scanProfile?.profile ?? null) : null;
                  const personalVerdict = own202(group.candidate), mine202 = personalVerdict?.score ? personalVerdict : null, beside202 = matchrimLine202(mine202, group.candidate.affinity ?? null);
                  const pendingRow163 = isNative && isPendingLocalIdentity109(group.candidate);
                  return (
                  <button
                    key={group.key}
                    type="button"
                    className={isNative
                      ? 'matchrim-pressable relative flex min-h-16 w-full min-w-0 flex-col items-stretch gap-2 px-3 py-3 text-left hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-800'
                      : 'matchrim-pressable flex min-h-16 w-full items-center gap-3 px-3 py-3 text-left hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-800'}
                    onClick={() => setSelectedRegionId(regions.find((region) => (
                      group.regionIds.includes(region.id) && getSelectedCandidate(region)?.id === group.candidate.id
                    ))?.id ?? group.regionIds[0])}
                    aria-label={isNative ? [
                      `Abrir detalle de ${group.candidate.name}`, group.candidate.producer,
                      group.candidate.vintage ? `Añada indicada: ${group.candidate.vintage}` : null,
                      consumer?.identityLabel, ...(rowSpoken172[group.key] ? [rowSpoken172[group.key]] : mine202 ? [ownTitle202(mine202), beside202] : [`${consumer?.affinityLabel}: ${consumer?.affinityValue}`,
                      consumer?.pending?.summary]), personalVerdict && !mine202 ? ownTitle202(personalVerdict) : null,
                    ].filter(Boolean).join('. ') : `Abrir detalle de ${group.candidate.name}`}
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-red-950 text-sm font-bold text-white">{index + 1}</span>
                    {/* 160 (video of the 159): «en esta lista deberían salir las imágenes»: each row shows its bottle, cut from the person's own photo. */}
                    {/* 163 (video of the 162: «si es el Vidure y lo has detectado, me tienes que sacar la foto de Winerim»): the store's
                        bottle photo when the store has the wine; the person's own crop while it is not known or not found. */}
                    {isNative && (regions.length > 1 || pendingRow163) && (() => { const crop = regions.find(region => group.regionIds.includes(region.id))?.cropDataUrl;
                      return <RowPhoto163 identity={pendingRow163 ? null : group.candidate} crop={crop ?? null} />; })()}
                    <span className={isNative ? `min-w-0 w-full${regions.length > 1 || pendingRow163 ? ' pr-16 [html.matchrim-accessibility-text_&]:pr-0' : ''}` : 'min-w-0 flex-1'}>
                      <span className={`block font-semibold text-slate-950${isNative ? ' break-words [overflow-wrap:anywhere]' : ''}`}>{pendingRow163 ? 'Tu botella' : group.candidate.name}</span>
                      <span className={`block text-xs leading-5 text-slate-500${isNative ? ' break-words [overflow-wrap:anywhere]' : ''}`}>
                        {pendingRow163 ? 'Todavía no has elegido cuál es. Toca para elegirla.' : [group.candidate.producer, group.candidate.region].filter(Boolean).join(' · ') || (isNative ? 'Bodega sin leer' : 'Identidad parcial')}
                        {group.count > 1 ? ` · ${group.count} regiones agrupadas` : ''}
                      </span>
                      <span className={`${pendingRow163 ? 'sr-only' : 'block'} text-[11px] font-semibold ${isNative ? consumer?.catalogIdentityLinked ? 'text-emerald-700' : 'text-stone-600' : identityConfirmed ? 'text-emerald-700' : 'text-amber-700'}`}>
                        {isNative ? consumer?.identityLabel : group.candidate.source === 'manual' ? 'Identidad confirmada por ti' : identityConfirmed ? 'Nombre leído · revisa la referencia' : `Por confirmar · ${Math.round(group.candidate.confidence * 100)}% identidad`}
                      </span>
                      {isNative && savedOne158[group.regionIds[0]] && <span className="mt-1 flex items-center gap-1 text-xs font-semibold text-emerald-800" data-testid="row-saved158"><Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />{savedPlace158[savedOne158[group.regionIds[0]]]}</span>}
                      {batchLocked && savedIndex >= 0 && (
                        <span className="mt-1 block text-xs font-medium text-slate-700">
                          {saveResult?.status === 'saved' ? (isNative ? batchRef.current?.had198?.[savedIndex] ? savedSaid198([batchRef.current.had198[savedIndex]], 1) : 'Guardado en Por probar' : 'Guardado en Quiero Probar')
                            : saveResult?.status === 'rejected' ? 'No guardado: rechazo'
                              : saveResult ? 'Guardado sin confirmar' : 'Pendiente de guardar'}
                        </span>
                      )}
                    </span>
                    <span className={pendingRow163 ? 'sr-only' : isNative ? 'min-w-0 w-full text-left [overflow-wrap:anywhere]' : 'shrink-0 text-right'}>
                      {(() => { const words = <>
                      <span data-testid="scan-affinity-value" className="block font-bold text-red-900">{isNative ? consumer?.affinityValue : group.candidate.affinity == null ? '-' : `${identityConfirmed ? '' : '≈'}${Math.round(group.candidate.affinity)}%`}</span>
                      <span className="block text-[11px] text-slate-500">{isNative ? consumer?.affinityLabel : group.candidate.affinity == null ? 'Sin datos' : identityConfirmed ? 'Afinidad' : 'Estimación'}</span>
                      {isNative && consumer?.pending && <span className="mt-1 block text-xs leading-5 text-stone-700" data-testid="native-affinity-gap-summary">{consumer.pending.summary}</span>}</>;
                        return mine202 && !consumer?.pending ? <OwnRow202 own={mine202} calculated={group.candidate.affinity ?? null} /> : isNative && consumer?.pending && !isPendingLocalIdentity109(group.candidate)
                          ? <RowEstimate156 own={personalVerdict} identity={group.candidate} profile={scanProfile?.profile ?? null} onFigure204={figure => setRowFigure204(current => current[group.key]?.shown === figure?.shown && current[group.key]?.sure === figure?.sure ? current : { ...current, [group.key]: figure ?? undefined })} onSpoken172={spoken => setRowSpoken172(current => current[group.key] === (spoken ?? undefined) ? current : { ...current, [group.key]: spoken ?? undefined })}>{words}</RowEstimate156> : words; })()}
                      {personalVerdict && !mine202 && <span className="mt-1 block font-semibold text-stone-900" data-testid="native-rescan-personal-verdict">{ownTitle202(personalVerdict)}</span>}
                      {personalVerdict && evolutionAdvice164(resolveNativeRescanEvolution164(user?.id ?? null, nativeVerdicts, group.candidate)) && <span className="mt-1 block text-stone-700" data-testid="native-rescan-evolution164">{evolutionAdvice164(resolveNativeRescanEvolution164(user?.id ?? null, nativeVerdicts, group.candidate))}</span>}
                    </span>
                  </button>
                  );
                })}
              </div>

              {regions.some((region) => region.status === 'deferred' || region.status === 'unrecognized') && (
                <section aria-label="Regiones pendientes de identificar" className="divide-y divide-stone-200">
                  {regions.filter((region) => region.status === 'deferred' || region.status === 'unrecognized').map((region) => (
                    <button key={region.id} type="button" onClick={() => setSelectedRegionId(region.id)}
                      className={isNative
                        ? 'relative flex min-h-16 w-full min-w-0 flex-col items-stretch gap-2 px-3 py-3 text-left focus-visible:ring-2 focus-visible:ring-red-800'
                        : 'flex min-h-16 w-full items-start gap-3 px-3 py-3 text-left focus-visible:ring-2 focus-visible:ring-red-800'}
                      aria-label={`Revisar región ${region.index}: ${statusLabel(region)}`}>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-stone-200 text-sm font-semibold">{region.index}</span>
                      {/* 163 (video of the 162): a bottle that was not recognised shows itself and says what can be done with it. */}
                      {isNative && region.cropDataUrl && <img src={region.cropDataUrl} alt="" aria-hidden="true" data-testid="row-photo160" className="absolute right-3 top-3 h-20 w-14 rounded-lg object-cover shadow-sm [html.matchrim-accessibility-text_&]:static [html.matchrim-accessibility-text_&]:h-[120px] [html.matchrim-accessibility-text_&]:w-[84px]" />}
                      <span className={isNative ? `min-w-0 w-full [overflow-wrap:anywhere]${region.cropDataUrl ? ' pr-16 [html.matchrim-accessibility-text_&]:pr-0' : ''}` : 'min-w-0'}><span className="block font-semibold">{statusLabel(region)}</span>
                        <span className="block text-xs leading-5 text-stone-600">{region.deferral?.message ?? region.fallback?.message ?? region.error ?? 'Revisa el recorte o identifica el vino manualmente.'}</span>
                        {isNative && region.status === 'unrecognized' && region.fallback?.code !== 'not_wine' && <span className="mt-1 block text-sm font-semibold text-red-900" data-testid="row-search163">Buscarlo por su nombre</span>}
                      </span>
                    </button>
                  ))}
                </section>
              )}

              {phase === 'ready' && (
                <div className="space-y-3" aria-busy={saving}>
                {batchLocked && (
                  <p role="status" className="text-sm leading-6 text-slate-700">
                    {savedCount} de {batchRef.current?.wines.length ?? 0} {isNative ? 'vinos guardados en Por probar' : 'referencias guardadas en Quiero Probar'}.
                  </p>
                )}
                {saveFailure && !saving && (
                  <div role="alert" className="border-l-4 border-amber-600 bg-amber-50 p-3 text-sm leading-6 text-amber-950">
                    {saveFailure.status === 'rejected'
                      ? `${saveResults.filter(result => result?.status === 'rejected').length === 1 ? 'Una referencia no se pudo guardar' : 'Algunas referencias no se pudieron guardar'}: sus datos no son válidos. El resto del lote se ha guardado; puedes reintentar las pendientes sin repetir las guardadas.`
                      : looksFirst198 ? 'No sabemos si uno de los vinos se ha guardado. Vuelve a intentarlo: antes de guardarlo miramos si ya está.'
                      : 'No podemos confirmar el guardado de una referencia. Puede haberse guardado. Revisa tu Bodega antes de volver a escanear; no repetiremos esta inserción.'}
                  </div>
                )}
                {isNative && confirmableGroups.length === 0 && !batchLocked ? regions.length === 1 && !allSaved158 && nativeReviewTarget
                  /* 172: with a single wine this block repeated the button above the list («Ver si me gustará») under it («Ver el primer vino»). */
                  ? null : <div className="space-y-2" data-testid="native-review-before-save">
                  <p role="status" className="text-sm text-stone-700" data-testid={allSaved158 ? 'all-saved158' : undefined}>{allSaved158 ? 'Ya has guardado los vinos de esta foto.' : nativeReviewTarget ? 'Toca un vino para ver si te gustará y guardarlo.' : 'Todos los vinos de esta foto están descartados.'}</p>
                  <Button type="button" className="h-auto min-h-12 w-full gap-2 whitespace-normal bg-red-950 py-3" onClick={() => {
                    if (allSaved158) resetScan();
                    else if (nativeReviewTarget) setSelectedRegionId((regions.find(region => !savedOne158[region.id] && region.status !== 'pending' && !isPendingLocalIdentity109(getSelectedCandidate(region))) ?? nativeReviewTarget).id);
                    else resetScan();
                  }}><Eye aria-hidden="true" className="h-4 w-4 shrink-0" />{allSaved158 ? 'Escanear otra foto' : nativeReviewTarget ? 'Ver el primer vino' : 'Elegir otra foto'}</Button>
                </div> : <Button
                  type="button"
                  className="matchrim-pressable h-auto min-h-12 w-full gap-2 whitespace-normal bg-red-950 py-3 hover:bg-red-900"
                  onClick={() => void confirmBatch()}
                  disabled={saving || confirmed || confirmableGroups.length === 0 || Boolean(saveFailure && saveFailure.status !== 'rejected' && !looksFirst198)}
                >
                  {saving ? <Loader2 aria-hidden="true" className="h-4 w-4 shrink-0 animate-spin motion-reduce:animate-none" />
                    : saveFailure ? <AlertTriangle aria-hidden="true" className="h-4 w-4 shrink-0" /> : <Check aria-hidden="true" className="h-4 w-4 shrink-0" />}
                  {saving ? (isNative ? 'Guardando' : 'Guardando lote') : confirmed ? (isNative ? 'Guardado en Por probar' : 'Lote confirmado') : saveFailure?.status === 'rejected' ? 'Reintentar pendientes' : saveFailure && looksFirst198 ? 'Guardar lo que falta' : saveFailure ? 'Guardado sin confirmar'
                    : isNative ? confirmableGroups.length === 1 ? 'Guardar este vino en Por probar' : `Guardar los ${confirmableGroups.length} vinos en Por probar`
                    : `Confirmar ${confirmableGroups.length} referencia${confirmableGroups.length === 1 ? '' : 's'}`}
                </Button>}
                </div>
              )}
              </div>
            </div>
          )}
        </>
      )}

      <Drawer handleOnly={isNative && picking144} open={Boolean(selectedRegion)} onOpenChange={(open) => { if (open) return; setSelectedRegionId(null); if (endsOnClose148) resetScan(); }} repositionInputs={!isNative} shouldScaleBackground={!isNative}>
        <DrawerContent className="matchrim-scan-region-sheet w-full min-w-0 max-w-[100vw] max-h-[calc(100dvh-var(--matchrim-safe-top))] border-stone-200 bg-stone-50 pb-[var(--matchrim-safe-bottom)]">
          {selectedRegion && (
            <div ref={isNative ? regionEditorLayout : undefined} role={isNative ? 'region' : undefined} aria-label={isNative ? `Panel desplazable de la región ${selectedRegion.index}` : undefined} tabIndex={isNative ? 0 : undefined} className="matchrim-scan-region-layout mx-auto flex w-full min-w-0 max-w-2xl min-h-0 flex-1 flex-col">
              <DrawerHeader className={isNative ? `relative max-h-[40dvh] min-w-0 shrink-0 overflow-y-auto break-words border-b border-stone-200 bg-white text-left [overflow-wrap:anywhere] ${picking144 ? 'sheet-pick178' : ''} ${picking144 && selectedRegion.cropDataUrl ? 'sheet-head162 min-h-[88px] pr-[76px]' : ''}` : 'min-w-0 shrink-0 break-words border-b border-stone-200 bg-white text-left'}>
                {/* 162 (owner's video of the 159: «la foto, a nada que toque la pantalla, se pira»): while choosing among
                    candidates the photo just taken stays in sight, beside the question, to compare against. Sized in points, not rem:
                    at the largest text sizes a rem thumbnail grew over the title and squeezed the list (native QA r235). */}
                {isNative && picking144 && selectedRegion.cropDataUrl && <img src={selectedRegion.cropDataUrl} alt="Tu foto de la etiqueta" draggable={false} data-testid="sheet-photo162"
                  className="absolute right-4 top-3 h-[72px] w-[56px] rounded-lg bg-stone-100 object-cover ring-1 ring-stone-200" />}
                <DrawerTitle>{isNative ? picking144 ? '¿Cuál es tu vino?' : <>{selectedCandidate?.name || 'Etiqueta sin identificar'}{selectedCandidate?.vintage ? ` · ${selectedCandidate.vintage}` : ''}</> : <>Región {selectedRegion.index}: {statusLabel(selectedRegion)}</>}</DrawerTitle>
                <DrawerDescription data-needs-candidates150={isNative && picking144 ? '' : undefined}>
                  {isNative ? picking144 ? 'Toca el que coincide con tu botella.' : !selectedCandidate ? 'Escribe qué vino es o hazle otra foto.' : [selectedCandidate.producer, selectedCandidate.vintage ? null : 'Añada no indicada'].filter(Boolean).join(' · ') : `Detección ${Math.round(selectedRegion.detectionConfidence * 100)}%. La identidad y la afinidad se muestran por separado.`}
                </DrawerDescription>
                {isNative && autoLinked139 && autoLinked139.regionId === selectedRegion.id && autoLinked139.linked === selectedCandidate
                  && !regionActionsLocked && !saving && <button type="button" onClick={reopenCandidates139}
                  className="min-h-11 self-start justify-self-start text-left text-sm text-stone-600 underline underline-offset-4 [html.matchrim-accessibility-text_&]:sticky [html.matchrim-accessibility-text_&]:bottom-[-1px] [html.matchrim-accessibility-text_&]:w-full [html.matchrim-accessibility-text_&]:bg-white">¿No es este? Cambiar</button>}
              </DrawerHeader>

              <div ref={isNative ? regionEditorBody : undefined} role="region" aria-label={`Contenido de la región ${selectedRegion.index}`} tabIndex={0} className="matchrim-scan-region-body min-h-0 min-w-0 flex-1 space-y-4 overflow-y-auto break-words px-4 pb-4">
                {loading && (
                  <p role="status" className="text-sm text-slate-600" data-testid="region-analysis-lock">
                    Análisis del lote en curso. Las identidades aún pueden cambiar.
                  </p>
                )}
                {isNative && selectedPersonalVerdict && !nativeConsumer?.canExplainAffinity && (!selectedOwn202?.score || selectedEvolutionAdvice164) && <section className="min-w-0 border-y border-stone-200 py-3" aria-label="Tu valoración guardada">
                  <h4 className="font-semibold text-slate-950">{ownTitle202(selectedOwn202)}</h4>
                  {selectedEvolutionAdvice164 && <p className="mt-1 text-sm font-semibold leading-6 text-stone-900" data-testid="native-evolution164">{selectedEvolutionAdvice164}</p>}
                  <p className="mt-1 text-sm leading-6 text-stone-600">Es tu valoración guardada de esta referencia. No sustituye la ficha sensorial ni verifica una añada desconocida.</p>
                </section>}
                {isNative && user && nativeVerdicts?.status === 'unavailable' && !nativeConsumer?.canExplainAffinity && <p role="status" className="text-sm leading-6 text-stone-600">No se pudieron consultar tus valoraciones guardadas para este vino.</p>}
                {isNative && selectedCandidate && <LabelAnalysisView isNativePlatform={isNative} showIdentity={false}
                  identity={selectedCandidate} identityLabel={nativeConsumer?.identityLabel ?? 'Nombre leído en la etiqueta'}
                  catalogIdentityLinked={Boolean(nativeConsumer?.catalogIdentityLinked)}
                  canExplainAffinity={Boolean(nativeConsumer?.canExplainAffinity)} hasProfile={Boolean(scanProfile?.profile)}
                  pendingAffinity={nativeConsumer?.pending}
                  affinity={affinityExplanation} disabled={regionActionsLocked}
                  photo={facts140 && <NativeWinerimFacts140 identity={facts140} part="photo" />}
                  facts={facts140 && <NativeWinerimFacts140 identity={facts140} part="facts" profile={scanProfile?.profile ?? null} />}
                  estimate={!isPendingLocalIdentity109(selectedCandidate) && selectedCandidate.name
                    ? <NativeStoreEstimate139 own={selectedOwn202} identity={selectedCandidate} profile={scanProfile?.profile ?? null}
                      onScore={score => recordScannedWine139(user?.id ?? null, { name: selectedCandidate.name, winery: selectedCandidate.producer, vintage: selectedCandidate.vintage, score })} /> : null}
                  catalogueReference={nativeMasterLink259(selectedCandidate)
                    ? <NativeMasterReference259 candidate={selectedCandidate} />
                    : isGlobalWine103(selectedCandidate, selectedCandidate.globalRecord)
                      ? <GlobalWineReference103 candidate={selectedCandidate} profile={scanProfile?.profile ?? null} /> : null}
                  onReturnToBatch={phase === 'ready' ? () => {
                    setNativeResultView('wines');
                    setSelectedRegionId(null);
                    if (saveSingle137) void confirmBatch();
                  } : undefined}
                  saveChoice={saveSingle137 && user ? <NativeSaveChoice142 key={selectedCandidate.id}
                    wine={{ name: selectedCandidate.name, producer: selectedCandidate.producer, vintage: selectedCandidate.vintage, region: selectedCandidate.region, country: selectedCandidate.country, type: sheetType200(selectedCandidate), labelPhoto: selectedRegion?.cropDataUrl || preview }}
                    onWishlist={() => { setNativeResultView('wines'); setSelectedRegionId(null); closeAfterSave146.current = true; setClosing148(true); void confirmBatch().finally(() => setClosing148(false)); }}
                    onSaved={place => { if (place === 'tasted') markScannedSaved144(user.id, { name: selectedCandidate.name, winery: selectedCandidate.producer ?? null, vintage: selectedCandidate.vintage == null ? null : String(selectedCandidate.vintage) });
                      toast.success(place === 'tasted' ? 'Guardado en Probados' : 'Guardado en tu bodega'); resetScan(); }} />
                    : saveMulti158 && selectedRegion ? savedOne158[selectedRegion.id]
                      ? <p role="status" data-testid="sheet-saved158" className="flex items-center gap-2 rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900"><Check className="h-5 w-5 shrink-0" aria-hidden="true" />{savedPlace158[savedOne158[selectedRegion.id]]}</p>
                      : <NativeSaveChoice142 key={selectedCandidate.id}
                        wine={{ name: selectedCandidate.name, producer: selectedCandidate.producer, vintage: selectedCandidate.vintage, region: selectedCandidate.region, country: selectedCandidate.country, type: sheetType200(selectedCandidate), labelPhoto: selectedRegion.cropDataUrl || null }}
                        onSaved={place => { const ids = duplicateGroups.find(group => group.regionIds.includes(selectedRegion.id))?.regionIds ?? [selectedRegion.id];
                          setSavedOne158(current => ({ ...current, ...Object.fromEntries(ids.map(id => [id, place])) }));
                          if (place === 'tasted' && user) markScannedSaved144(user.id, { name: selectedCandidate.name, winery: selectedCandidate.producer ?? null, vintage: selectedCandidate.vintage == null ? null : String(selectedCandidate.vintage) });
                          toast.success(savedPlace158[place]); setNativeResultView('wines'); setSelectedRegionId(null); }} /> : undefined}
                  returnLabel={saveSingle137 ? 'Guardar en Por probar' : confirmed || confirmableGroups.length === 0 ? 'Volver a la lista' : 'Volver a la lista para guardar'}
                  onFindSheet={() => {
                    const details = document.getElementById('native-label-reference');
                    if (!(details instanceof HTMLDetailsElement)) return;
                    details.open = true;
                    details.querySelector('summary')?.focus({ preventScroll: true });
                    details.scrollIntoView({ block: 'start', behavior: 'instant' });
                  }}
                  lookup={!nativeConsumer?.catalogIdentityLinked ? <div className="min-w-0" data-testid="native-manual-affinity-lookup">
                    <NativeMasterLookup259 key={manualLookupKey} candidate={selectedCandidate}
                      contextKey={manualLookupKey} ownerId={user?.id ?? null} disabled={manualLookupContext.locked}
                      profile={manualLookupContext.profile}
                      invoke={(operation, signal) => invokeEdgeFunction('matchrim-master-catalog', operation, signal)}
                      onConfirmed={confirmed => {
                        if (currentManualLookupKey.current !== manualLookupKey || !nativeMasterLink259(confirmed)) return;
                        updateRegion(selectedRegion.id, region => {
                          const candidate = region.candidates.find(value => value.id === selectedCandidate.id);
                          if (region.status === 'discarded' || region.selectedCandidateId !== selectedCandidate.id || !candidate
                            || JSON.stringify({ ...manualLookupContext, candidate }) !== manualLookupKey) return region;
                          return { ...region, status: 'recognized', error: null, fallback: null,
                            candidates: region.candidates.map(value => value.id === selectedCandidate.id ? confirmed : value) };
                        });
                      }} fallback={localBatch && selectedCandidate.source !== 'manual' && isPendingLocalIdentity109(selectedCandidate)
                    ? <CandidateRecovery286 key={manualLookupKey} contextKey={manualLookupKey} disabled={manualLookupContext.locked}
                      reading={localReading?.regionId === selectedRegion.id ? localReading.value : undefined} labelPhoto={selectedRegion.cropDataUrl || preview} onRescan={regions.length === 1 ? resetScan : undefined}
                      profile={manualLookupContext.profile} candidate={selectedCandidate} ownerId={user?.id ?? null}
                      invoke={(operation, signal) => invokeEdgeFunction('matchrim-master-catalog', operation, signal)}
                      autoLink={isNative && manualList139?.candidate !== selectedCandidate}
                      resume={manualList139?.candidate === selectedCandidate ? manualList139.resume : undefined}
                      onKept={place => { toast.success(place === 'wishlist' ? 'Guardado en Por probar' : place === 'tasted' ? 'Guardado en Probados' : 'Guardado en tu bodega'); resetScan(); }}
                      onConfirmed={(confirmed, auto) => {
                        if (currentManualLookupKey.current !== manualLookupKey) return;
                        updateRegion(selectedRegion.id, region => {
                          const candidate = region.candidates.find(value => value.id === selectedCandidate.id);
                          if (region.status === 'discarded' || region.selectedCandidateId !== selectedCandidate.id || !candidate
                            || JSON.stringify({ ...manualLookupContext, candidate }) !== manualLookupKey
                            || !(nativeMasterLink259(confirmed) || isGlobalWine103(confirmed, confirmed.globalRecord))) return region;
                          return { ...region, status: 'recognized', error: null, fallback: null,
                            candidates: region.candidates.map(value => value.id === selectedCandidate.id ? confirmed : value) };
                        });
                        setFromList140(confirmed);
                        // 139: linked without a tap. Keep the verdict sheet in front and offer the way back to the list.
                        if (auto && (nativeMasterLink259(confirmed) || isGlobalWine103(confirmed, confirmed.globalRecord))) {
                          setAutoLinked139({ regionId: selectedRegion.id, previous: selectedCandidate, linked: confirmed, resume: auto });
                          setNativeResultView('wines'); setSelectedRegionId(selectedRegion.id);
                        }
                      }} />
                    : <GlobalWineRecovery104 key={manualLookupKey} contextKey={manualLookupKey} disabled={manualLookupContext.locked}
                      image={selectedRegion.cropDataUrl}
                      reading={localReading?.regionId === selectedRegion.id ? localReading.value : undefined}
                      autoSearch={localBatch && selectedCandidate.source !== 'manual' && isPendingLocalIdentity109(selectedCandidate)}
                      profile={manualLookupContext.profile} candidate={selectedCandidate}
                      onConfirmed={confirmed => {
                        if (currentManualLookupKey.current !== manualLookupKey) return;
                        updateRegion(selectedRegion.id, region => {
                          const candidate = region.candidates.find(value => value.id === selectedCandidate.id);
                          if (region.status === 'discarded' || region.selectedCandidateId !== selectedCandidate.id || !candidate
                            || JSON.stringify({ ...manualLookupContext, candidate }) !== manualLookupKey
                            || !isGlobalWine103(confirmed, confirmed.globalRecord)) return region;
                          return { ...region, status: 'recognized', error: null, fallback: null,
                            candidates: region.candidates.map(value => value.id === selectedCandidate.id ? confirmed : value) };
                        });
                      }} />
                    } />
                  </div> : null}
                  onCorrect={() => {
                    const input = document.getElementById('region-wine-name');
                    const details = input?.closest('details');
                    if (details) details.open = true;
                    input?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
                    input?.focus({ preventScroll: true });
                  }} />}
                {/* 140: under a verdict this block said the same again (name, winery, «Vino encontrado en Winerim», the 0-5 note). */}
                {isNative && selectedCandidate && nativeConsumer?.canExplainAffinity && !short140 && (nativeMasterLink259(selectedCandidate)
                  ? <NativeMasterReference259 candidate={selectedCandidate} />
                  : isGlobalWine103(selectedCandidate, selectedCandidate.globalRecord)
                    && <GlobalWineReference103 candidate={selectedCandidate} profile={scanProfile?.profile ?? null} />)}
                {isNative && selectedCandidate && nativeMasterAudit102(selectedCandidate) && <p className="text-sm leading-6 text-stone-700" role="note">
                  {selectedCandidate.affinityReason}
                </p>}
                {selectedRegion.error && selectedRegion.candidates.length > 0 && (
                  <div role="alert" data-testid="region-analysis-error" className="border-l-4 border-red-700 bg-red-50 px-3 py-3 text-sm text-red-950">
                    <p className="font-semibold">Error de análisis</p>
                    <p className="mt-1">{selectedRegion.error}</p>
                    <p className="mt-1">Resultado anterior: este intento no ha podido actualizar la identificación ni la afinidad.</p>
                  </div>
                )}

                {selectedRegion.cropDataUrl && (
                  isNative ? <details className="min-w-0 border-b border-stone-200 pb-3" data-testid="native-label-photo">
                    <summary className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-medium text-stone-700"><Camera aria-hidden="true" className="h-4 w-4 shrink-0" /> Foto de la etiqueta</summary>
                    <img src={selectedRegion.cropDataUrl} alt={`Recorte de la región ${selectedRegion.index}`} className="matchrim-scan-region-crop mx-auto mt-2 max-h-64 w-auto max-w-full rounded-md bg-stone-100 object-contain" />
                  </details> : <img src={selectedRegion.cropDataUrl} alt={`Recorte de la región ${selectedRegion.index}`} className="matchrim-scan-region-crop max-h-48 w-full rounded-lg bg-black object-contain" />
                )}

                {selectedRegion.candidates.length === 0 ? (
                  <div className="space-y-4">
                    {!isNative && !selectedRegion.error && selectedRegion.status !== 'deferred' && selectedRegion.fallback?.code !== 'not_wine' && <AiRimContextGuide
                      profile={scanProfile?.profile ?? null}
                      context="label"
                      name={null}
                      identityConfidence={0}
                      affinity={null}
                      attributes={null}
                      primaryAction={regionActionsLocked ? null : { label: 'Reanalizar región', onClick: () => void reanalyzeSelected() }}
                    />}
                      <div role={selectedRegion.error ? 'alert' : undefined} data-testid={selectedRegion.error ? 'region-analysis-error' : undefined} className={`rounded-lg border-l-4 px-3 py-3 text-sm ${selectedRegion.status === 'deferred' ? 'border-stone-400 bg-stone-100 text-stone-900' : 'border-red-700 bg-red-50 text-red-950'}`}>
                      <div className="flex items-center gap-2 font-semibold"><CircleHelp className="h-4 w-4" /> {isNative ? selectedRegion.status === 'deferred' && !selectedRegion.error ? 'Esta botella no se ha leído' : 'No hemos podido leer esta etiqueta' : selectedRegion.error ? 'Error de análisis' : selectedRegion.status === 'deferred' ? 'Región sin analizar' : 'Sin identidad fiable'}</div>
                      <p className="mt-1">{selectedRegion.error ?? selectedRegion.deferral?.message ?? selectedRegion.fallback?.message ?? 'No hay evidencia visual suficiente para asignar un vino.'}</p>
                      {!isNative && <p className="mt-1 font-medium">No se asignara una identidad ni una afinidad inventadas.</p>}
                      {!isNative && selectedRegion.fallback?.suggestedActions.length ? (
                        <ul className="mt-2 list-disc space-y-1 pl-5">
                          {selectedRegion.fallback.suggestedActions.map((action) => <li key={action}>{action}</li>)}
                        </ul>
                      ) : null}
                    </div>

                    <form className="matchrim-surface space-y-3 rounded-lg p-4" onSubmit={identifySelectedManually}>
                      <div>
                        <h4 className="text-sm font-semibold text-slate-950">{isNative ? 'Escribe qué vino es' : 'Identificación manual'}</h4>
                        <p className="mt-1 text-xs text-slate-600">{isNative ? 'Con el nombre lo buscamos en Winerim y te decimos cuánto encaja contigo.' : 'Confirma solo lo que conoces. La afinidad quedará pendiente hasta disponer de datos del vino.'}</p>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <label className="text-sm font-medium text-slate-800">
                          Vino
                          <Input name="manual-wine-name" disabled={regionActionsLocked} className="mt-1 min-h-11" autoComplete="off" required />
                        </label>
                        <label className="text-sm font-medium text-slate-800">
                          Bodega (opcional)
                          <Input name="manual-wine-producer" disabled={regionActionsLocked} className="mt-1 min-h-11" autoComplete="off" />
                        </label>
                      </div>
                      <Button type="submit" disabled={regionActionsLocked} className={`min-h-11 gap-2${isNative ? ' h-auto max-w-full whitespace-normal' : ''}`}><Check className="h-4 w-4" /> {isNative ? 'Buscar este vino' : 'Aplicar identidad manual'}</Button>
                    </form>
                  </div>
                ) : (
                  <>
                    {(!isNative || selectedRegion.candidates.length > 1) && <div>
                      <h4 className="text-sm font-semibold text-slate-950">Candidatos</h4>
                      <div className="matchrim-surface mt-2 divide-y divide-stone-100 overflow-hidden rounded-lg">
                        {selectedRegion.candidates.map((candidate, index) => {
                          const active = candidate.id === selectedCandidate?.id;
                          return (
                            <button
                              key={candidate.id}
                              type="button"
                              className={`matchrim-pressable flex min-h-14 w-full items-center gap-3 px-3 py-2 text-left ${active ? 'bg-red-50' : 'bg-white'}`}
                              onClick={() => selectCandidate(candidate.id)}
                              disabled={regionActionsLocked}
                              aria-pressed={active}
                            >
                              <span className="text-xs font-bold text-red-900">{index + 1}</span>
                              <span className="min-w-0 flex-1">
                                <span className={`block font-semibold text-slate-950${isNative ? ' break-words [overflow-wrap:anywhere]' : ''}`}>{candidate.name}</span>
                                <span className={`block text-xs text-slate-500${isNative ? ' break-words [overflow-wrap:anywhere]' : ''}`}>{candidate.producer || 'Bodega no confirmada'}</span>
                              </span>
                              <span className="shrink-0 text-xs font-semibold text-slate-700">{isNative ? active ? 'Seleccionado' : 'Propuesto' : candidate.source === 'manual' ? 'Manual' : `Identidad ${Math.round(candidate.confidence * 100)}%`}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>}

                    {selectedCandidate && (
                      <>
                        {/* 140: the correction form is no longer a third disclosure that is always there: closed, it is not shown;
                            «Corregir» (and «Revisar ficha») open it, and its own summary closes it again. */}
                        {isNative ? <details id="native-label-reference" className="space-y-3 [&:not([open])]:hidden" data-testid="native-reference-details">
                          <summary className="min-h-11 cursor-pointer py-3 text-sm font-medium text-stone-700">Ficha e identificación</summary>
                          {referenceReview}
                          {!regionActionsLocked && selectedRegion.status === 'uncertain' && (!localBatch || !isPendingLocalIdentity109(selectedCandidate)) && <Button type="button" variant="outline" className="h-auto min-h-11 max-w-full gap-2 whitespace-normal" onClick={confirmSelectedCandidate}>
                            <Check aria-hidden="true" className="h-4 w-4 shrink-0" /> Confirmar este candidato
                          </Button>}
                          {short140 && <Button type="button" variant="outline" disabled={regionActionsLocked} className="h-auto min-h-11 max-w-full gap-2 whitespace-normal text-red-800" onClick={discardSelected}>
                            <Trash2 aria-hidden="true" className="h-4 w-4 shrink-0" /> Descartar este vino
                          </Button>}
                        </details> : referenceReview}

                        {/* 140: detection percentages and raw evidence are QA data on iOS, and a wine linked by its label was not «revisada por ti». */}
                        {isNative ? isMatchrimFixtureQaEnabled && <details className="space-y-3" data-testid="native-wine-diagnostics">
                          <summary className="min-h-11 cursor-pointer py-3 text-sm text-stone-600">Detalles de lectura</summary>
                          {candidateDiagnostics}
                          {identityEvidence}
                          {selectedCandidate.source === 'manual' && !autoLinkedNow140 && <p className="text-sm text-stone-600" data-testid="manual-identity-notice">{manualWineIdentityNotice(selectedCandidate.affinity)}</p>}
                        </details> : <>{candidateDiagnostics}{contextGuidance}{identityEvidence}</>}

                        {!isNative && affinityExplanation}
                      </>
                    )}
                  </>
                )}
              </div>

              <DrawerFooter className="min-w-0 shrink-0 border-t border-stone-200 bg-white">
                {/* 140: one bottle has no previous or next; and the short sheet keeps only «Cerrar» (discarding moves to «Corregir»). */}
                <div className={`matchrim-region-footer-actions grid ${isNative ? regions.length > 1 ? 'grid-cols-4' : 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-4'} gap-2`}>
                  {!(isNative && regions.length === 1) && <><Button type="button" variant="outline" title="Anterior" className="matchrim-pressable h-auto min-h-11 min-w-0 flex-wrap gap-1 whitespace-normal bg-white px-2" disabled={regions.findIndex((region) => region.id === selectedRegion.id) <= 0} onClick={() => moveSelection(-1)}>
                    <ChevronLeft className="h-4 w-4" /><span className={isNative ? 'sr-only' : undefined}>Anterior</span>
                  </Button>
                  <Button type="button" variant="outline" title="Siguiente" className="matchrim-pressable h-auto min-h-11 min-w-0 flex-wrap gap-1 whitespace-normal bg-white px-2" disabled={regions.findIndex((region) => region.id === selectedRegion.id) >= regions.length - 1} onClick={() => moveSelection(1)}>
                    <span className={isNative ? 'sr-only' : undefined}>Siguiente</span><ChevronRight className="h-4 w-4" />
                  </Button></>}
                  {!(short140 && regions.length === 1) && <><Button type="button" variant="outline" title="Reanalizar" disabled={regionActionsLocked || (localBatch && selectedRegion.status === 'recognized')} className="matchrim-pressable h-auto min-h-11 min-w-0 flex-wrap gap-1 whitespace-normal bg-white px-2" onClick={isNative ? async () => {
                    if (localBatch || await confirm135('Se enviará de nuevo el recorte al servicio de lectura con IA. ¿Quieres continuar?', { ok: 'Continuar' })) void reanalyzeSelected();
                  } : () => void reanalyzeSelected()}>
                    <RefreshCw className="h-4 w-4" /><span className={isNative && regions.length > 1 ? 'sr-only' : undefined}>Reanalizar</span>
                  </Button>
                  <Button type="button" variant="outline" title="Descartar" disabled={regionActionsLocked} className="matchrim-pressable h-auto min-h-11 min-w-0 flex-wrap gap-1 whitespace-normal bg-white px-2 text-red-800" onClick={discardSelected}>
                    <Trash2 className="h-4 w-4" /><span className={isNative && regions.length > 1 ? 'sr-only' : undefined}>Descartar</span>
                  </Button></>}
                </div>
                <DrawerClose asChild><Button type="button" variant="secondary" className={isNative ? 'matchrim-region-close-action min-h-11' : 'min-h-11'}
                  aria-label={isNative ? 'Cerrar' : undefined} title={isNative ? 'Cerrar' : undefined}>
                  {isNative ? <><X className="matchrim-region-close-icon" aria-hidden="true" /><span className="matchrim-region-close-text">Cerrar</span></> : 'Cerrar'}
                </Button></DrawerClose>
              </DrawerFooter>
            </div>
          )}
        </DrawerContent>
      </Drawer>
    </div>
  );
};

export const MultiWineLabelScanner = (props: MultiWineLabelScannerProps) => {
  const { user } = useAuth();
  return <MultiWineLabelScannerSession key={user?.id ?? 'anonymous'} {...props} />;
};
