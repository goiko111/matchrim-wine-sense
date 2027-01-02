import { sameSaved196 } from '@/utils/sameSaved196';
import { readSoon200 } from '@/services/teach200';
import { localAccount198 } from '@/utils/matchrimLocalOwner';
import { apart191 } from '@/utils/twinWines191';
import { byGrapes200, colour200 } from '@/utils/teach200';
import { offline198 } from '@/utils/keptSession198';
import { tellLate201, turn201, wineLine201 } from '@/utils/turn201';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { optionalScanNumber, normalizeScanSensoryValue } from '../../../supabase/functions/_shared/matchrim-scan-values';
import { useLocation, useNavigate } from "react-router-dom";
import { Capacitor } from '@capacitor/core';
import { Utensils } from 'lucide-react';
import { readRestaurantCarry } from '@/utils/restaurantPairingContext';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { AffinityExplanation } from "@/components/AffinityExplanation";
import { ScorePill150 } from '@/components/Relief150';
import { NativeAffinitySummary } from '@/components/NativeAffinitySummary';
import { nativeLiteralMenuEvidence95, nativeMenuWineAffinity } from '@/utils/menuWineConsumer95';
import { isLiteralWineStyle95, isNativeWineMenuItem95 } from '@/utils/menuLiteralStyle95';
import { nativeMenuScanFailure, severalPhotosFailure204 } from '@/utils/menuScanFailure95';
import { watchAway198 } from '@/utils/away198';
import { arePhotos198, dropFiles198, keepFiles198, readFiles198, type Photos216 } from '@/utils/keptFiles198';
import { menuRecoveryTiles95, type MenuRecoveryLayout } from '@/utils/menuRecovery95';
import { MenuRecoveryControls95 } from './MenuRecoveryControls95';
import { inspectRestaurantFile, renderRestaurantPage, RestaurantDocumentError91 } from '@/utils/restaurantDocuments91';
import { AiRimContextGuide } from "@/components/AiRimContextGuide";
import { WineComparisonWorkspace } from "@/components/wine-import/WineComparisonWorkspace";
import { MenuPriceEditor } from '@/components/wine-import/MenuPriceEditor';
import { MenuLineFix198 } from '@/components/wine-import/MenuLineFix198';
import { sameWineLine198 } from '@/utils/menuLineFix198';
import { clearMenuManualPriceOrigin, formatMenuPriceAmount, manualMenuPriceLines } from '@/utils/menuPriceReview';
import { menuReadingSourceLabel96, nativeMenuTakeawayText96 } from '@/utils/menuReadingPresentation96';
import { menuWineSensorySimilarity, menuWineSimilarityBand, menuWineSimilarityUnavailable } from '@/utils/menuWineSimilarity';
import { Loader2, Upload, Camera, X, CheckCircle, AlertCircle, Sparkles, BookmarkPlus, Edit3, Mail, MessageCircle, Trophy, CircleSlash, Target, Heart, ScanLine, ZoomIn, ZoomOut, ChevronLeft, ChevronRight, RefreshCw, ArrowUp, List, Images } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import type { Json } from "@/integrations/supabase/types";
import { useAuth } from "@/contexts/AuthContext";
import { useRatedWines157 } from "@/hooks/useRatedWines157";
import { ofYear202, ownOpinion202, ownText202, ownTitle202, ownTone202 } from "@/utils/ownShow202";
import { saidLine202, saidRank202, saidVerdict202, sortSaid202, type SaidVerdict202 } from "@/utils/ownMenu202";
import { CompanyBar206, TableFigures206 } from '@/components/Company206';
import { flavourOf206, toAll206, useCompany206 } from '@/utils/company206';
import { OrderedThis207 } from '@/components/Ordered207';
import { among207, besides207, menuOrders207, orderedAt207, readOrdered207, refreshOrder207, useOrdered207, type Draft207 } from '@/utils/ordered207';
import { tableLine206 } from '@/utils/menuCompany206';
import { OwnFigure202 } from "@/components/OwnScore202";
import { ratingOfState202 } from "@/utils/ownScore202";
import { buildAuthRedirectPath } from "@/utils/navigation";
import { trackAppEvent } from "@/lib/analytics";
import { toast } from "sonner";
import { cropImageRegion, NATIVE_IMAGE_PREPARATION_LIMITS, prepareImageForAnalysis, shouldRejectTextAnalysis } from "@/utils/imageAnalysis";
import { invokeEdgeFunction } from "@/utils/invokeEdgeFunction";
import { ListLinkForm210, pdfSaid210, PdfPages210, PhotoCode210, useListLink210 } from "@/components/ListLink210";
import { listInPhoto210 } from "@/utils/nativeCodes210";
import type { ListLink210 } from "@/utils/listLink210";
import { withNote210, withoutNote210 } from "@/utils/lineNote210";
import { fresh210, fromTitle210, fromWords210, type From210 } from "@/utils/from210";
import { shopLines210 } from "@/utils/winerimList210";
import { createMenuScanRun93, planNativeMenuInitialRead96, planNativeMenuRefinement93, type MenuScanMetrics93 } from '@/utils/wineMenuExecution93';
import { isMatchrimFixtureQaEnabled } from "@/utils/matchrimQaMode";
import { isWineMenuItem } from "@/utils/wineMenuGrounding";
import { normalizeScanCurrency, singlePriceCurrency } from '@/utils/scanMoney';
import { clusterScreenOverlayPins } from "@/utils/screenOverlayPins";
import { useOverlayViewport } from "@/hooks/useOverlayViewport";
import { applyMenuWineEvidence, menuWinePriceEvidence, toldByHand211, updateMenuWineEvidence } from '@/utils/scanWineEvidence';
import { confirmsMenuInsert, menuFinancialPrice, menuPriceSnapshot, menuSaveEvidence } from '@/utils/menuWineSave';
import { labelInsertErrorResult } from '@/utils/labelScanSave';
import { confirmsMenuAction, menuCardIdentity, menuIntentChanges, type SavedMenuCard } from '@/utils/menuWineActions';
import { presentMenuAffinity } from '@/utils/menuAffinityPresentation';
import { someFormat204, wineComparisonPrice, wineComparisonPriceFormat, type WineServiceFormat } from '@/utils/wineComparison';
import { findWinerimWineForLabel, type WinerimWine } from '@/services/winerimApi';
import { WinerimOriginalSheet } from '@/components/WinerimOriginalSheet';
import { WinerimSheetLookup } from '@/components/WinerimSheetLookup';
import { WinerimCandidatePicker95 } from '@/components/WinerimCandidatePicker95';
import { confirmedMenuCatalogIdentity95 } from '@/utils/confirmedCatalogIdentity95';
import { catalogWineFromVerifiedSheet } from '@/utils/winerimOriginalSheet';
import { normalizeWineAttributesForInsight } from '@/utils/wineAffinityExplanation';
import { loadMatchrimScanProfile } from '@/services/matchrimScanProfile';
import { awaitMenuCatalog } from '@/utils/menuCatalogAwait';
import type { ScanProfileSnapshot } from '@/utils/scanProfile';
import { confirmsCellarSaveEvidence, makeCellarCatalogEvidence, withCellarInitialAffinity } from '@/utils/bodegaAffinity';
import { canRetryScanProfile } from '@/utils/scanProfile';
import { refreshMenuProfileAffinity } from '@/utils/menuProfileRecovery';
import { mapWithConcurrency } from '@/utils/multiWineScan';
import {
  normalizeMenuAffinity,
  calibrateMenuIdentityConfidence,
  getConfidenceBand,
} from "@/utils/scanConfidence";
import {
  buildMenuScanTiles,
  getFullMenuScanTile,
  getRightFocusMenuScanTile,
  resolveMenuTileResults,
  literalMenuServingFormat95,
  shouldRunRightFocusMenuScan,
  needsMenuRefinement,
  mayHaveUnreadMenuColumn,
  isMenuIdentityConfirmed,
  canResolveMenuCatalogIdentity,
  type MenuScanResponse as WineMenuScanResponse,
  type MenuScanTile,
  type MenuTileResult,
  type MenuScanWine as ScannedWine,
} from "@/utils/wineMenuScan";
import { openCamera133, openGallery168 } from '@/utils/nativeCamera133';
import { ScanWaiting139 } from '@/components/ScanWaiting139';
import { confirm135 } from '@/utils/nativeConfirm135';
import { addToMenuTray141, menuBadge141, menuBadgePlacement141, menuPhotoReliable141, menuReadingLabel141, menuTrayFull141, menuTrayHint141,
  menuTrayLabel141, removeFromMenuTray141, shouldAutoRetry141, type MenuReading141 } from '@/utils/menuScan141';
import { MENU_BADGE_HEIGHT143, MENU_BADGE_WIDTH143, matchMenuPositions143, menuBadgePlacement143, menuPositionBox143, spreadMenuBadges143,
  type MenuPosition143, type MenuRow143 } from '@/utils/menuPositions143';
import { readPageLines143, type PageLines143 } from '@/utils/nativeOcrLines143';
import { devicePrices197, lacksPrice197, rowPrices197, withDevicePrice197 } from '@/utils/devicePrices197';
import { menuName197 } from '@/utils/menuName197';
import { yearAfter212 } from '@/utils/yearAfter212';
import { savedIn212 } from '@/utils/cellarSection212';
import { changed202, createSheetQueue202, giveSheets202, knownSheets202, movedIndex202, placeRows202, readSoFar202, rowKey202, rowPage202, rowRead202, sheetQuery202, steadyOrder202, tagRows202, unasked202, wantsSheet202, type LiveWine202 } from '@/utils/menuLive202';
import { SteadyList202 } from '@/components/wine-import/SteadyList202';
import { choiceKey197, choiceOf197, withChoice197, withoutChoice197 } from '@/utils/menuChoice197';
import { takeMenuPhoto144 } from '@/utils/scanKind144';
import { MenuQuickPreview145 } from '@/components/wine-import/MenuQuickPreview145';
import { EvolutionAdvice166 } from '@/components/EvolutionAdvice166';
import { clearPendingMenu166, keepPendingMenu166, PENDING_MENU_ID166, PENDING_MENU_RETURN166, pendingOf216, readPendingMenu166 } from '@/utils/pendingMenu166';
import { MapLinks163, MenuKept198, SaveMenu162, SavedMenus162 } from '@/components/SavedMenus162';
import { LastReadingCard198 } from '@/components/LastReading198';
import { dropReading198, keepReading198 } from '@/utils/lastReading198';
import { AnonymousTest196 } from '@/components/AnonymousTest196';
import { readAnonymousTest196 } from '@/utils/anonymousTest196';
import { readingAt216, readingOfMenu216, readReading216 } from '@/utils/readings216';
import { useNoteReading216 } from '@/hooks/useNoteReading216';
import { areHalf203, HALF_OPEN_MS203, halfPhoto203, halfRows203, keptMenu203, keptMenuWords203, photoLost203, restoreRows203, type HalfPhoto203, type HalfRows203, type KeptMenu203 } from '@/utils/halfMenu203';
import { useWineLevel188 } from '@/utils/wineLevel188';
import { askWaiter189, levelPhrase189, levelPhrases189 } from '@/utils/affinityLevel189';
import { fixListed211, unchosen211 } from '@/utils/chosenWine211';
import { listed211 } from '@/utils/waiterCard211';
import { ShowWaiter211, WaiterCard211 } from '@/components/WaiterCard211';
import { waiterCard211, type WaiterCard211 as WaiterText211 } from '@/utils/waiterCard211';
import { SharedListCard211 } from '@/components/SharedList211';
import { dropShared211, sharedPdf211, SHARED_LIST_ROUTE211, useWaitingList211 } from '@/utils/sharedList211';
import { GoodPriceNote209, GoodPriceTag209, useGoodPrices209, type GoodPrice209 } from '@/components/GoodPrice209';
import { MenuChips210, WineFacts210 } from '@/components/MenuSummary210';
import { menuChips210, STYLE210, wineFacts210, type Chip210 } from '@/utils/menuSummary210';
import { SayName215 } from '@/components/SayName215';
import { WantedHere215, WantedTag215 } from '@/components/Wanted215';
import { useWanted215 } from '@/hooks/useWanted215';
import { harvest215, sameHarvest215, saysMore215, wantedBest215, wantedRow215, wantedText215, type Wanted215 } from '@/utils/wanted215';
import { tableState210, type TableLine210 } from '@/utils/listToTable210';
import { pricedLine209 } from '@/utils/goodPriceLine209';
import { listSavedMenus162, menuLines199, saveMenu162, type SavedMenu162, MAX_LINES162 } from '@/utils/savedMenus162';
import { NativeWinePhoto98 } from '@/components/NativeWinePhoto98';
import { choiceAmong191, kindOfWine191, plainPrice191, withoutCurrency191 } from '@/utils/menuWords191';
import { estimateListing139, readListingLine139, storeAffinity139, type ListingMatch139 } from '@/utils/storeListing139';
import { usableStoreSensory138, type StoreEstimate138 } from '@/utils/storeEstimate138';
import { NativeStoreSearch139 } from '@/components/NativeStoreSearch139';
import { menuCoverageWarning139, menuLikelyText140, menuLineKey139, menuRowName140, menuVerdict139, menuVerdictCertain140, menuVerdictScore140,
  menuVerdictText139, mergeMenuPages139, shownMenuOptions140, sortMenuVerdicts139, storeOptionName139, type MenuOption140, type MenuVerdict139 } from '@/utils/menuEstimates139';

const MERGE202 = { preserveNumericReferences: true, preserveServingFormats: true, preserveReadingAlternatives: true } as const;
// 139: the wait names the real step instead of «2/4 lecturas terminadas».
const MENU_STEPS139 = ['Leyendo la carta', 'Buscando los vinos en Winerim', 'Comparando con tus gustos'] as const;

type PdfJsLib = typeof import('pdfjs-dist');

let pdfJsPromise: Promise<PdfJsLib> | null = null;
let pdfWorkerUrl: string | null = null;

const loadPdfJs = async () => {
  if (!pdfJsPromise) {
    pdfJsPromise = Promise.all([
      import('pdfjs-dist'),
      import('pdfjs-dist/build/pdf.worker.mjs'),
    ]).then(([pdfjsLib, pdfjsWorker]) => {
      if (!pdfWorkerUrl) {
        pdfWorkerUrl = URL.createObjectURL(
          new Blob([pdfjsWorker.default], { type: 'application/javascript' })
        );
      }

      pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;
      return pdfjsLib;
    });
  }

  return pdfJsPromise;
};

interface WineMenuScannerProps {
  restaurantName?: string;
  matchrimCode?: string;
  restaurantSessionId?: string | null;
  pairingDishName?: string | null;
  similarWineName?: string | null;
  onScanComplete?: (winesDetected: number) => void;
}

type ScannedWineSortMode = 'compatibility' | 'price-asc' | 'price-desc' | 'name';
type NativeMenuReadMode95 = 'full' | 'regions' | 'failed-regions';
type PartialMenuReading95 = { file: File; ownerId: string | null; successful: MenuTileResult[]; failed: MenuScanTile[] };

// 140: only a bottle price in euros says which wine of a winery a line is: the store's prices are restaurant bottle
// prices, and a glass price (or one that may be either) would point at a cheaper wine.
const menuBottlePrice140 = (wine: ScannedWine): number | null => {
  const currency = normalizeScanCurrency(wine.moneda);
  if (currency && currency !== 'EUR') return null;
  const evidence = menuWinePriceEvidence(wine);
  if (typeof evidence.prices?.bottle === 'number') return evidence.prices.bottle;
  if (evidence.service === 'glass' || evidence.service === 'both' || typeof evidence.prices?.glass === 'number') return null;
  return typeof evidence.price === 'number' ? evidence.price : null;
};
// 141: with several photos in one list each row remembers the photo it was read from: its position is a place on
// that photo only. A row without the mark is from the first photo.
const menuPage141 = (wine: ScannedWine) => (wine as ScannedWine & { pagina141?: number }).pagina141 ?? 0;
// 143: what the on-device line matcher needs from a row: the name, the row as the list prints it (kept by the reader,
// so a name corrected by hand still finds its line), words that may sit beside the name, and every price of the row.
/** 197: what the person can change of a list: with nothing changed there is nothing to save. */
const menuSignature197 = (wines: readonly ScannedWine[]) => JSON.stringify(wines.map(wine => [wine.nombre, wine.productor ?? null, wine.anada ?? null, wine.region ?? null, wine.tipo ?? null, wine.precio ?? null,
  wine.precios?.copa ?? null, wine.precios?.botella ?? null, wine.precios?.llevar ?? null, wine.moneda ?? null, wine.uvas ?? [], wine.pais ?? null, wine.descripcion ?? null, wine.servicio ?? null, wine.formato ?? null, wine.canonicalId ?? null, choiceKey197(wine), wine.lista211 ? [wine.lista211.nombre, wine.lista211.productor ?? null, wine.lista211.anada ?? null, wine.lista211.leido?.region ?? null, wine.lista211.leido?.tipo ?? null] : null]));
const menuRow143 = (wine: ScannedWine): MenuRow143 => ({ name: wine.nombre, producer: wine.productor, source: wine.texto_fuente,
  extra: [wine.region, ...(wine.uvas ?? [])], prices: [wine.precio, wine.precios?.copa, wine.precios?.botella] });
const formatWineType = (type?: string | null) => type?.trim() || 'Sin tipo';
const formatPrice = formatMenuPriceAmount;

const parseNullableNumber = (value: string) => {
  if (!value.trim()) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};

const normalizePercentage = (value: unknown) => {
  const numeric = optionalScanNumber(value);
  if (numeric === null) return null;
  return Math.max(0, Math.min(100, numeric));
};

const normalizeAttributeTo5 = (value: unknown) => {
  const numeric = normalizeScanSensoryValue(value);
  return numeric === null ? null : Math.round(numeric);
};

const normalizeAttributesTo5 = (attributes: ScannedWine['atributos']) => {
  if (!attributes) return null;
  if (attributes.scale === 'winerim-0-5') {
    const exact = normalizeWineAttributesForInsight(attributes);
    return exact ? { scale: attributes.scale, potencia: exact.potente, acidez: exact.acidez,
      dulzura: exact.dulce, taninos: exact.tanico, afrutado: exact.afrutado } : null;
  }

  const normalized = {
    potencia: normalizeAttributeTo5(attributes.potencia),
    acidez: normalizeAttributeTo5(attributes.acidez),
    dulzura: normalizeAttributeTo5(attributes.dulzura),
    taninos: normalizeAttributeTo5(attributes.taninos),
    afrutado: normalizeAttributeTo5(attributes.afrutado),
  };

  if (Object.values(normalized).some((value) => value === null)) return null;
  return normalized as NonNullable<ScannedWine['atributos']>;
};

const normalizePositionConfidence = (value: unknown) => {
  const numeric = optionalScanNumber(value);
  if (numeric === null) return null;
  return numeric > 1 ? Math.max(0, Math.min(1, numeric / 100)) : Math.max(0, Math.min(1, numeric));
};

const normalizeScannedWine = (wine: ScannedWine): ScannedWine => {
  const x = normalizePercentage(wine.posicion?.x);
  const y = normalizePercentage(wine.posicion?.y);
  const positionConfidence = normalizePositionConfidence(wine.posicion?.confidence ?? wine.posicion?.confianza);
  const hasReliablePosition = x !== null && y !== null && positionConfidence !== null && positionConfidence >= 0.7;
  const confidence = calibrateMenuIdentityConfidence({
    rawConfidence: wine.confidence ?? positionConfidence,
    hasReliablePosition,
    hasTextEvidence: Boolean(wine.texto_fuente?.trim()),
    hasProducer: Boolean(wine.productor?.trim()),
    hasRegion: Boolean(wine.region?.trim()),
    hasPrice: typeof wine.precio === 'number' && Number.isFinite(wine.precio),
  });

  return {
    ...wine,
    atributos: normalizeAttributesTo5(wine.atributos),
    compatibilidad: normalizeMenuAffinity(wine.compatibilidad, wine.affinity_calibrated === true),
    confidence,
    posicion: hasReliablePosition
      ? {
          x,
          y,
          width: normalizePercentage(wine.posicion?.width),
          height: normalizePercentage(wine.posicion?.height),
          confidence: positionConfidence,
        }
      : null,
  };
};

const getWinePosition = (wine: ScannedWine) => {
  const x = normalizePercentage(wine.posicion?.x);
  const y = normalizePercentage(wine.posicion?.y);
  const width = normalizePercentage(wine.posicion?.width);
  const confidence = normalizePositionConfidence(wine.posicion?.confidence ?? wine.posicion?.confianza);

  if (x === null || y === null || confidence === null || confidence < 0.7) return null;
  const anchorX = width !== null ? Math.min(92, x + width + 2) : x;
  return { x: Math.max(8, Math.min(92, anchorX)), y: Math.max(4, Math.min(96, y)) };
};

const calculateWineSimilarity = (source: ScannedWine, candidate: ScannedWine) => {
  return menuWineSensorySimilarity(source, candidate)?.score ?? 0;
};

const WineMenuScannerSession = ({
  restaurantName,
  matchrimCode,
  restaurantSessionId,
  pairingDishName,
  similarWineName,
  onScanComplete,
}: WineMenuScannerProps = {}) => {
  const { user, expired198 } = useAuth();
  const level189 = useWineLevel188(user?.id);
  const navigate = useNavigate();
  const location = useLocation();
  const isNative = Capacitor.isNativePlatform();
  // 184: a wine of this list the person has already rated says so on its row.
  const rated184 = useRatedWines157(isNative);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [scannedWines, setScannedWines] = useState<ScannedWine[]>([]);
  const [savingWineKey, setSavingWineKey] = useState<string | null>(null);
  const [savedWineKeys, setSavedWineKeys] = useState<Set<string>>(new Set());
  const [unconfirmedWineIndexes, setUnconfirmedWineIndexes] = useState<Set<number>>(new Set());
  const [identityHoldIndexes, setIdentityHoldIndexes] = useState<Set<number>>(new Set());
  const [hasProfile, setHasProfile] = useState(false);
  const [scanProfile, setScanProfile] = useState<ScanProfileSnapshot | null>(null);
  // 166: someone who has not done the test found out after the photo and the wait. Known before the photo, said there.
  const [noQuiz166, setNoQuiz166] = useState(false);
  useEffect(() => { if (!Capacitor.isNativePlatform()) return; const controller = new AbortController();
    void loadMatchrimScanProfile(user?.id ?? null, controller.signal).then(snapshot => { if (!controller.signal.aborted) setNoQuiz166(snapshot.status === 'missing'); }, () => undefined);
    return () => controller.abort(); }, [user?.id]);
  const [retryingProfile, setRetryingProfile] = useState(false);
  const [fileType, setFileType] = useState<'image' | 'pdf' | null>(null);
  const [convertingPdf, setConvertingPdf] = useState(false);
  const [scanSortMode, setScanSortMode] = useState<ScannedWineSortMode>('compatibility');
  const [scanTypeFilter, setScanTypeFilter] = useState('all');
  const [scanRegionFilter, setScanRegionFilter] = useState('all');
  const [scanServiceFilter, setScanServiceFilter] = useState('all');
  const [scanMinScore, setScanMinScore] = useState('all');
  const [scanMinConfidence, setScanMinConfidence] = useState('all');
  const [scanMaxPrice, setScanMaxPrice] = useState('');
  const [editingWineIndex, setEditingWineIndex] = useState<number | null>(null);
  const [expandedWineActionsIndex, setExpandedWineActionsIndex] = useState<number | null>(null);
  const [highlightedWineIndex, setHighlightedWineIndex] = useState<number | null>(null);
  const [scanFeedback, setScanFeedback] = useState<string | null>(null);
  const [menuQualityWarnings, setMenuQualityWarnings] = useState<string[]>([]);
  const [scanPhase, setScanPhase] = useState<'quality' | 'profile' | 'ocr' | 'refinement' | 'ranking'>('quality');
  const [nativeScanMetrics, setNativeScanMetrics] = useState<MenuScanMetrics93 | null>(null);
  const [recoveryLayout, setRecoveryLayout] = useState<MenuRecoveryLayout>('auto');
  const [recoveryColumnSplit, setRecoveryColumnSplit] = useState(50);
  const [failedRegionCount, setFailedRegionCount] = useState(0);
  const [imageZoom, setImageZoom] = useState(1), [group204, setGroup204] = useState<number[]>([]);
  const [selectedPinIndex, setSelectedPinIndex] = useState<number | null>(null);
  // 139: store estimates by printed line (null = not in the store), the wine picked from a winery range, and how
  // many photos make up this list. Display only: none of this is saved or reaches the profile.
  const [estimates139, setEstimates139] = useState<Map<string, ListingMatch139 | null>>(new Map());
  const [picked139, setPicked139] = useState<Map<string, number>>(new Map());
  // 178: a line matched by itself to a wine of the store could not be told «no es este»; the note stood. Lines the
  // person rejects show no note until they say otherwise.
  const [rejected178, setRejected178] = useState<Set<string>>(new Set());
  const [hand197, setHand197] = useState<Map<string, StoreEstimate138>>(new Map()); // the wine the person looked for by hand
  const [lineQuery163, setLineQuery163] = useState<Map<string, string>>(new Map());
  const [menuPages139, setMenuPages139] = useState(1);
  // 140: which lines have their other wines open. Closed until asked: six options under every line made the list endless.
  const [openChoices140, setOpenChoices140] = useState<Set<string>>(new Set());
  // 141: photos gathered before the read (iOS), and what each read left: one photo and one set of unread parts per
  // page, so a page can be shown with its numbers and asked again on its own.
  const [tray141, setTray141] = useState<readonly { file: File; url: string }[]>([]);
  const [reading141, setReading141] = useState<MenuReading141 | null>(null);
  const [pagePhotos141, setPagePhotos141] = useState<string[]>([]);
  const [previewPage141, setPreviewPage141] = useState(0);
  const [missing141, setMissing141] = useState<number[]>([]);
  // 198: a photo of the list that could not be read at all (no network, the phone locked half-way) was lost: its wines were
  // missing, nobody said so and the photo was gone.
  const [unread198, setUnread198] = useState<File[]>([]);
  const outcome198 = useRef<'completed' | 'failed' | 'cancelled' | 'blurred'>('completed');
  const [blurred198, setBlurred198] = useState(0); // photos too small and out of focus: reading them again does nothing, taking them again does
  const trayRef141 = useRef(tray141); trayRef141.current = tray141;
  const traySource141 = useRef<'camera' | 'file'>('camera');
  const trayRun141 = useRef<File[] | null>(null);
  // 144: a list photographed through «Botellas» arrives here already taken: it waits in the tray like any other photo.
  const [handed144, setHanded144] = useState(false);
  const run141 = useRef<{ page: number; replacePage: boolean; quiet: boolean; forget202?: boolean }>({ page: 0, replacePage: false, quiet: false });
  const driving141 = useRef(false);
  const pageCount141 = useRef(0);
  const partials141 = useRef<(PartialMenuReading95 | null)[]>([]);
  const edited141 = useRef(new Set<number>());
  const wines141 = useRef<ScannedWine[]>([]);
  // 143: on a real list the server's read did not place the wines and the photo never opened. For such a photo the
  // phone finds the printed lines itself (on the device, after the list is on screen); kept with the photo they
  // belong to, so a new photo in the same slot never borrows them. The photo's height on screen sizes the badges.
  const [pageLines143, setPageLines143] = useState<({ src: string; read: PageLines143 | null } | undefined)[]>([]);
  const [photoHeights143, setPhotoHeights143] = useState<Record<number, number>>({});
  const asked143 = useRef(new Map<number, string>());
  const rendered197 = useRef<File | null>(null);
  const [opened163, setOpened163] = useState<SavedMenu162 | null>(null);
  // 210: the list came from its QR or its link, and not from a photo.
  const [from210, setFrom210] = useState<From210 | null>(null), [code210, setCode210] = useState<{ url: string; code: ListLink210 | null } | null>(null);
  // 198: the list as it was last saved from this screen, and whether something was corrected on it afterwards.
  const past216 = useRef(false), [history216, setHistory216] = useState<{ at: number; name: string } | null>(null);
  const [kept198, setKept198] = useState<SavedMenu162 | null>(null), [changed198, setChanged198] = useState(false), [failed198, setFailed198] = useState(false);
  // 202: a photo's wines are shown as each part of it is read, and Winerim's sheets come after the list is on screen.
  // What the person changed of a row while the rest arrives, the photo being read, and the lookups of this list.
  const touched202 = useRef(new Map<number, Partial<ScannedWine>>()), livePage202 = useRef(0);
  const sheets202 = useRef<ReturnType<typeof createSheetQueue202> | null>(null), asked202 = useRef(new Set<ScannedWine>()), known202 = useRef(new Map<string, WinerimWine>());
  const live202 = isNative && loading && scannedWines.length > 0 && !isMatchrimFixtureQaEnabled;
  // 203: the photo being read with what has answered of it, the photos after it, and a list opened again that was left half-way.
  const reading203 = useRef<{ page: number; file: File; before: MenuTileResult[]; parts: { tile: MenuScanTile; response: WineMenuScanResponse | null }[] } | null>(null), rest203 = useRef<File[]>([]);
  const keptHalf203 = useRef<string | null>(null), wrote203 = useRef<number | null>(null), lost203 = useRef(false), [left203, setLeft203] = useState(false), half203 = left203 && !loading, partial204 = isNative && !loading && (left203 || missing141.length > 0 || unread198.length > 0);
  // The finger on the list: while it is there, and a moment after, nothing changes place.
  const finger202 = useRef({ down: false, until: 0, used: false }), order202 = useRef<{ keys: string[]; by: string }>({ keys: [], by: '' }), [, settle202] = useState(0);
  const resting202 = () => !finger202.current.down && performance.now() >= finger202.current.until;
  const touching202 = (down: boolean) => { finger202.current = { down, until: performance.now() + 700, used: true }; };
  const queue143 = useRef<Promise<void>>(Promise.resolve());
  const alive143 = useRef(true);
  const estimateRequested139 = useRef(new Set<string>());
  const estimateAbort139 = useRef<AbortController | null>(null);
  const addCameraInputRef139 = useRef<HTMLInputElement>(null);
  const addFileInputRef139 = useRef<HTMLInputElement>(null);
  const moreRef139 = useRef<HTMLDetailsElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const detailPreviousRef = useRef<HTMLButtonElement>(null);
  const detailNextRef = useRef<HTMLButtonElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const fullActionsSummaryRef = useRef<HTMLElement>(null);
  const wineListHeadingRef = useRef<HTMLHeadingElement>(null);
  const comparisonPanelRef = useRef<HTMLDetailsElement>(null);
  const comparisonReturnCleanup = useRef<(() => void) | null>(null);
  const scanAbortRef = useRef<AbortController | null>(null);
  const lastScanInputRef = useRef<{ file: File; type: 'image' | 'pdf' } | null>(null);
  const partialMenuReadingRef = useRef<PartialMenuReading95 | null>(null);
  const saveLifetime = useRef({ active: false, generation: 0, ownerId: user?.id });
  const savingRef = useRef(false);
  const unconfirmedRef = useRef(new Set<number>());
  const savedCardsRef = useRef(new Map<number, SavedMenuCard>());
  const pendingIdentitiesRef = useRef(new Map<number, string>());
  const identityHoldsRef = useRef(new Set<number>());
  const profileRetryRef = useRef<AbortController | null>(null);
  const profileRetryLifetime = useRef({ active: false, generation: 0, ownerId: user?.id });
  const detectionNoticeRef = useRef({ active: false, generation: 0, id: null as string | number | null });
  const [waiter211, setWaiter211] = useState<WaiterText211 | null>(null), waiterFrom211 = useRef<HTMLElement | null>(null);
  const detailFocusRef = useRef({ active: false, open: false, generation: 0, opener: null as HTMLElement | null });

  useLayoutEffect(() => () => comparisonReturnCleanup.current?.(), [user?.id, preview, loading]);

  // 202: what is open on the screen is a row, not a place: when rows arrive before it, it stays open.
  const keys202 = useMemo(() => scannedWines.map(rowKey202), [scannedWines]), [placed202, setPlaced202] = useState(keys202);
  if (placed202 !== keys202) {
    setPlaced202(keys202);
    ([[selectedPinIndex, setSelectedPinIndex], [highlightedWineIndex, setHighlightedWineIndex], [editingWineIndex, setEditingWineIndex], [expandedWineActionsIndex, setExpandedWineActionsIndex]] as const)
      .forEach(([index, put]) => { const at = movedIndex202(placed202, keys202, index); if (at !== index) put(at); });
  }
  const touchRow202 = (before: ScannedWine, after: ScannedWine) => { const key = rowKey202(before);
    if (key !== null) touched202.current.set(key, { ...touched202.current.get(key), ...changed202(before, after) }); };
  // The wine the person chose, rejected or is looking for belongs to the line as it was on screen.
  const keepLine202 = (wine: ScannedWine) => { const key = rowKey202(wine), { nombre, productor, anada, tipo } = wine;
    if (key !== null) touched202.current.set(key, { nombre, productor, anada, tipo, ...touched202.current.get(key) }); };

  const goToWineList = () => {
    const heading = wineListHeadingRef.current;
    if (!isNative || !heading?.isConnected) return;
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({ behavior: 'instant', block: 'center' });
  };

  const goToEditing = () => {
    const summary = fullActionsSummaryRef.current;
    if (!isNative || !summary?.isConnected) return;
    if (moreRef139.current) moreRef139.current.open = true;
    summary.focus({ preventScroll: true });
    summary.scrollIntoView({ behavior: 'instant', block: 'center' });
  };

  const returnToComparison = () => {
    if (!isNative) return;
    comparisonReturnCleanup.current?.();
    const panel = comparisonPanelRef.current;
    const summary = panel?.querySelector('summary');
    if (!panel?.isConnected || !(summary instanceof HTMLElement)) return;
    if (moreRef139.current) moreRef139.current.open = true;
    (document.activeElement as HTMLElement | null)?.blur();
    panel.open = true;
    let frame = 0;
    let active = true;
    const viewport = window.visualViewport;
    const reveal = () => {
      cancelAnimationFrame(frame);
      // Recenter after WebKit's keyboard-dismissal scroll restoration, not before it.
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          if (!active || comparisonPanelRef.current !== panel || !panel.isConnected || !panel.open) return;
          summary.focus({ preventScroll: true });
          summary.scrollIntoView({ behavior: 'instant', block: 'center' });
        });
      });
    };
    const observer = new MutationObserver(reveal);
    const cleanup = () => {
      active = false;
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.removeEventListener('resize', reveal);
      viewport?.removeEventListener('resize', reveal);
      document.removeEventListener('pointerdown', cleanup);
      document.removeEventListener('keydown', cleanup);
      observer.disconnect();
      if (comparisonReturnCleanup.current === cleanup) comparisonReturnCleanup.current = null;
    };
    const timer = window.setTimeout(cleanup, 1000);
    comparisonReturnCleanup.current = cleanup;
    window.addEventListener('resize', reveal);
    viewport?.addEventListener('resize', reveal);
    document.addEventListener('pointerdown', cleanup);
    document.addEventListener('keydown', cleanup);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    reveal();
  };

  useEffect(() => {
    if (!isNative || !loading) return;
    const timer = window.setInterval(() => setNativeScanMetrics(current => current && !current.outcome
      ? { ...current, elapsedMs: Math.max(0, performance.now() - current.startedAt) } : current), 1000);
    return () => window.clearInterval(timer);
  }, [isNative, loading]);

  const invalidateDetailFocus = useCallback(() => {
    const focus = detailFocusRef.current;
    focus.generation += 1;
    focus.opener = null;
    focus.open = false;
  }, []);

  useLayoutEffect(() => {
    const focus = detailFocusRef.current;
    focus.active = true;
    return () => {
      focus.active = false;
      invalidateDetailFocus();
    };
  }, [user?.id, invalidateDetailFocus]);

  const detailFocusGeneration = detailFocusRef.current.generation;
  const restoreDetailFocus = (event: Event) => {
    event.preventDefault();
    const focus = detailFocusRef.current;
    if (!focus.active || focus.open || focus.generation !== detailFocusGeneration) return;
    const opener = focus.opener;
    focus.opener = null;
    if (opener?.isConnected) opener.focus({ preventScroll: true });
  };

  const dismissDetectionNotice = useCallback(() => {
    const id = detectionNoticeRef.current.id;
    detectionNoticeRef.current.id = null;
    detectionNoticeRef.current.generation += 1;
    if (id !== null) toast.dismiss(id);
  }, []);

  useLayoutEffect(() => {
    const notice = detectionNoticeRef.current;
    notice.active = true;
    return () => {
      notice.active = false;
      dismissDetectionNotice();
    };
  }, [user?.id, dismissDetectionNotice]);

  const invalidateProfileRetry = () => {
    profileRetryLifetime.current.generation += 1;
    profileRetryRef.current?.abort();
    profileRetryRef.current = null;
    setRetryingProfile(false);
  };

  useLayoutEffect(() => {
    profileRetryLifetime.current = { active: true, generation: profileRetryLifetime.current.generation + 1, ownerId: user?.id };
    return () => {
      profileRetryLifetime.current.active = false;
      profileRetryLifetime.current.generation += 1;
      profileRetryRef.current?.abort();
    };
  }, [user?.id]);

  useLayoutEffect(() => {
    saveLifetime.current = { active: true, generation: saveLifetime.current.generation + 1, ownerId: user?.id };
    savingRef.current = false;
    unconfirmedRef.current.clear();
    savedCardsRef.current.clear();
    pendingIdentitiesRef.current.clear();
    identityHoldsRef.current.clear();
    return () => { saveLifetime.current.active = false; saveLifetime.current.generation += 1; };
  }, [user?.id]);

  const resetEstimates139 = () => {
    estimateAbort139.current?.abort();
    estimateAbort139.current = null;
    estimateRequested139.current.clear();
    sheets202.current?.stop(); sheets202.current = null; asked202.current.clear(); known202.current.clear(); touched202.current.clear();
    setEstimates139(new Map());
    setPicked139(new Map());
    setRejected178(new Set());
    setHand197(new Map());
    setOpenChoices140(new Set());
    setMenuPages139(1);
  };

  const resetSaveBatch = () => {
    saveLifetime.current.generation += 1;
    savingRef.current = false;
    unconfirmedRef.current.clear();
    savedCardsRef.current.clear();
    pendingIdentitiesRef.current.clear();
    identityHoldsRef.current.clear();
    setSavingWineKey(null);
    setSavedWineKeys(new Set());
    setUnconfirmedWineIndexes(new Set());
    setIdentityHoldIndexes(new Set());
  };

  // 141: the tray holds object URLs for its thumbnails; they are released when a photo leaves it.
  const clearTray141 = () => { trayRef141.current.forEach(item => URL.revokeObjectURL(item.url)); trayRef141.current = []; setTray141([]); };
  const fillTray216 = (files: readonly File[]) => { const next = files.reduce<readonly { file: File; url: string }[]>((all, file) => addToMenuTray141(all, { file, url: URL.createObjectURL(file) }), []); trayRef141.current = next; setTray141(next); };
  const reset141 = () => { setUnread198([]); setBlurred198(0); partials141.current = []; pageCount141.current = 0; edited141.current.clear();
    setPagePhotos141([]); setPreviewPage141(0); setMissing141([]);
    asked143.current.clear(); setPageLines143([]); setPhotoHeights143({}); };
  const pendingPages141 = () => Array.from(partials141.current, (partial, page) => partial?.failed.length ? page : -1).filter(page => page >= 0);
  useLayoutEffect(() => { wines141.current = scannedWines; }, [scannedWines]);
  useEffect(() => () => trayRef141.current.forEach(item => URL.revokeObjectURL(item.url)), []);
  // 198: photos of a list still to be read are kept: the camera needs memory and the iPhone may close the page to give it,
  // and another tab emptied the tray. They stay until they have been read, or two hours.
  const trayKept198 = useRef(false), trayReading198 = useRef(false);
  // 216: a list of the history, or a saved one, is open and there are photos still to be read that are not of it: they are not on screen, and nothing that is done with the list takes them away. On closing it they are back in the tray.
  const waits216 = useRef<Photos216 | null>(null);
  const keepTray216 = (owner: string | null, files: readonly File[]) => keepFiles198('menu-photos', owner, files, Date.now(), waits216.current), dropTray216 = (owner: string | null) => waits216.current ? keepFiles198('menu-photos', owner, waits216.current.data, waits216.current.at, waits216.current.then) : dropFiles198('menu-photos', owner);
  useEffect(() => { if (!isNative || isMatchrimFixtureQaEnabled || !trayKept198.current) return;
    if (tray141.length) { trayReading198.current = false; void keepTray216(user?.id ?? null, tray141.map(item => item.file)); } else if (!trayReading198.current) void dropTray216(user?.id ?? null); }, [tray141]); // eslint-disable-line react-hooks/exhaustive-deps -- the account's own effect empties the tray
  useEffect(() => { alive143.current = true; return () => { alive143.current = false; }; }, []);
  // 143: only once the list is on screen (never during the read, so the list is not delayed), only for a photo whose
  // wines the server did not place, once per photo, one photo at a time (the plugin has a single worker). No plugin,
  // a failure or too few lines found: nothing changes and nothing is said.
  useEffect(() => {
    if (!isNative || loading || convertingPdf) return;
    pagePhotos141.forEach((src, page) => {
      if (!src || asked143.current.get(page) === src) return;
      const rows = scannedWines.filter(wine => menuPage141(wine) === page);
      // 197: also when a wine came without its price: the phone looks for it on the wine's own line.
      if (!rows.length || (menuPhotoReliable141(rows.map(wine => wine.posicion)) && !rows.some(lacksPrice197))) return;
      asked143.current.set(page, src);
      const found204 = (read: Awaited<ReturnType<typeof readPageLines143>>) => {
        if (alive143.current && asked143.current.get(page) === src) setPageLines143(current => { const next = current.slice(); next[page] = { src, read }; return next; });
      };
      queue143.current = queue143.current.then(() => readPageLines143(src)).then(found204, () => found204(null)); // 204: a failure is an answer too
    });
  }, [isNative, loading, convertingPdf, pagePhotos141, scannedWines]);
  useEffect(() => {
    if (!isNative || loading || convertingPdf || editingWineIndex !== null) return;
    const give = new Map<ScannedWine, ScannedWine>();
    pageLines143.forEach((found, page) => {
      if (!found?.read || found.src !== pagePhotos141[page]) return;
      // The lines of a saved list have no page: only those of a photo added to it are on this one.
      const rows = scannedWines.filter(wine => menuPage141(wine) === page && (!opened163 || (wine as ScannedWine & { pagina141?: number }).pagina141 !== undefined)); if (!rows.some(lacksPrice197)) return;
      const prices = devicePrices197(found.read.lines, matchMenuPositions143(found.read.lines, rows.map(menuRow143), found.read.aspect), rows.map(rowPrices197), rows.map(wine => `${wine.nombre} ${wine.productor ?? ''}`));
      const coins = new Set(rows.filter(wine => !lacksPrice197(wine)).map(wine => wine.moneda ?? null)), coin = coins.size === 1 ? [...coins][0] : null;
      rows.forEach((wine, index) => { const price = prices[index]; if (price && lacksPrice197(wine)) give.set(wine, withDevicePrice197(wine, price, coin)); });
    });
    if (give.size) setScannedWines(current => current.map(wine => give.get(wine) ?? wine));
  }, [isNative, loading, convertingPdf, editingWineIndex, opened163, pageLines143, pagePhotos141, scannedWines]);
  // 143: each wine's printed line on its photo. Kept only when 70 % or more of the photo's wines found theirs, the
  // rule the server's positions already had to pass; matched again whenever a row changes.
  const devicePlaces143 = useMemo(() => {
    const places = new Map<number, (MenuPosition143 | null)[]>();
    if (!isNative) return places;
    pageLines143.forEach((found, page) => {
      if (!found?.read || found.src !== pagePhotos141[page]) return;
      const rows = scannedWines.filter(wine => menuPage141(wine) === page);
      if (!rows.length || menuPhotoReliable141(rows.map(wine => wine.posicion))) return;
      const matched = matchMenuPositions143(found.read.lines, rows.map(menuRow143), found.read.aspect);
      if (menuPhotoReliable141(matched.map(menuPositionBox143))) places.set(page, matched);
    });
    return places;
  }, [isNative, pageLines143, pagePhotos141, scannedWines]);

  useEffect(() => {
    // The session ended by itself while a list was on screen: it can still be read; saving asks to sign in.
    if (isNative && expired198 && !user && wines141.current.length > 0) { scanAbortRef.current?.abort(); setLoading(false); return; }
    owner198.current = user?.id ?? null;
    scanAbortRef.current?.abort();
    lastScanInputRef.current = null;
    partialMenuReadingRef.current = null;
    setFailedRegionCount(0);
    setScannedWines([]);
    setPreview(null);
    setSelectedPinIndex(null);
    setSavedWineKeys(new Set());
    setUnconfirmedWineIndexes(new Set());
    setIdentityHoldIndexes(new Set());
    setScanProfile(null);
    setHasProfile(false);
    setLoading(false);
    resetEstimates139();
    clearTray141(); reset141(); setReading141(null);
    // 144: picked up here, after the tray of the previous account is emptied, so the handed photo is the one that stays.
    const handed = isNative ? takeMenuPhoto144() : null;
    if (handed) { const next = addToMenuTray141([], { file: handed, url: URL.createObjectURL(handed) }); trayRef141.current = next; setTray141(next); setHanded144(true); }
    let live198 = true; waits216.current = null; trayKept198.current = Boolean(handed) && isMatchrimFixtureQaEnabled; trayReading198.current = false;
    // 203: back shortly after leaving a list half-way, it is there with the wines already read; and from «Escanear», any kept list.
    const asked = new URLSearchParams(location.search), half = isNative && !handed && !isMatchrimFixtureQaEnabled && (asked.has('seguir') || (!pairingDishName && !similarWineName)) && !asked.has('carta') && !asked.has('lectura') ? keptMenu203(user?.id ?? null) : null;
    // 211: photos kept after that list was left (the pages of a PDF somebody sent, whose reading was left at once) are what the person was at.
    const left211 = half?.half && Date.now() - half.half.left < HALF_OPEN_MS203 ? half.half.left : null;
    const resume211 = half && asked.has('seguir') ? Promise.resolve(true) : left211 !== null ? readFiles198<File[]>('menu-photos', user?.id ?? null, arePhotos198).then(photos => !(photos && photos.at > left211)) : Promise.resolve(false);
    if (isNative && !isMatchrimFixtureQaEnabled) void resume211.then(yes => yes && half && live198 ? openKept203(half, () => live198 && !trayRef141.current.length) : false).then(opened =>
      readFiles198<File[]>('menu-photos', user?.id ?? null, arePhotos198).then(kept => ({ kept: kept as Photos216 | null, opened }))).then(({ kept, opened }) => {
      if (!live198) return; trayKept198.current = true;
      // Photographed meanwhile, or brought from «Escanear»: the ones that were waiting are of another moment, and come back after these.
      if (trayRef141.current.length) { waits216.current = kept; void keepTray216(user?.id ?? null, trayRef141.current.map(item => item.file)); return; }
      if (!kept || driving141.current) return; if (opened || asked.has('lectura') || wines141.current.length) { waits216.current = kept; return; }
      waits216.current = kept.then ?? null; fillTray216(kept.data); });
    return () => { live198 = false; scanAbortRef.current?.abort(); estimateAbort139.current?.abort(); sheets202.current?.stop(); sheets202.current = null; lastScanInputRef.current = null; partialMenuReadingRef.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  // 139: iOS only. Every line the verified path could not score is looked up in Winerim's public store and shown
  // as soon as it resolves. Lookups are not cancelled when the list changes (a second page, an edit): only a new
  // list, another account or leaving the screen stops them. Typing in the editor waits before asking.
  const profile139 = scanProfile?.profile ?? null;
  // 163 (owner's video of the 162): a saved list opened again showed «Haz el test de paladar» on every wine and no
  // photos, because the person's profile is only loaded by a scan. Opening a saved list loads it too, and the notes
  // and bottle photos are worked out again from the lines kept.
  const openSaved163 = (menu: SavedMenu162, saved = true, half: HalfRows203 | null = null) => {
    if (isNative) link210.cancel(); // 210: a link still opening, or a PDF waiting for its pages, does not come over the list opened now
    const kept = menu.wines as unknown as ScannedWine[]; readAt198.current = saved ? null : menu.at; setLeft203(Boolean(half));
    resetEstimates139(); setOpened163(saved ? menu : null); setKept198(null); setChanged198(false); setFailed198(false); setFrom210(null);
    // 202: a sheet still to be looked for when the list was left is looked for now.
    if (half) { const back = restoreRows203(kept.map(withoutChoice197), half); back.touched.forEach((change, key) => touched202.current.set(key, change as Partial<ScannedWine>)); setScannedWines(back.wines as ScannedWine[]); }
    else setScannedWines(tagRows202(kept.map(withoutChoice197), -1).map((wine, line) => (wine as LiveWine202).pendiente202 ? wine : withoutChoice197(kept[line]))); setHasProfile(true);
    // 197: what the person said about a line comes back with it and is not looked up again.
    const said = kept.flatMap(wine => { const choice = choiceOf197(wine); return choice ? [{ key: menuLineKey139(wine), choice }] : []; });
    const chosen = said.flatMap(({ key, choice }): [string, StoreEstimate138][] => 'none' in choice ? [] : [[key, choice.estimate]]);
    setRejected178(new Set(said.filter(({ choice }) => 'none' in choice).map(({ key }) => key))); setHand197(new Map(chosen));
    const known = [...shopLines210(kept), ...chosen]; // 210: those of a list of Winerim come with their sheet
    setEstimates139(new Map(known.map(([key, estimate]) => [key, { kind: 'exact', estimate }]))); known.forEach(([key]) => estimateRequested139.current.add(key));
    if (!scanProfile?.profile) loadProfile203();
  };
  const loadProfile203 = () => void loadMatchrimScanProfile(user?.id ?? null, new AbortController().signal).then(snapshot => {
    setNoQuiz166(snapshot.status === 'missing'); setScanProfile(snapshot); setHasProfile(Boolean(snapshot.profile));
    setScannedWines(current => current.map(wine => refreshMenuProfileAffinity(wine, snapshot.profile)));
  }).catch(() => { setHasProfile(false); setScanProfile({ profile: null, source: 'unavailable', samples: null, status: 'base-error', note: 'No se pudo cargar tu perfil; afinidad pendiente.' }); });
  // 203: whoever did the test and then signed in was told here that they had not done it.
  const here203 = useMemo(() => Boolean(isNative && user?.id && readAnonymousTest196()), [isNative, user?.id]), test203 = noQuiz166 && here203;
  const askedMenu163 = useRef(false);
  useEffect(() => {
    if (askedMenu163.current || !isNative) return;
    const params216 = new URLSearchParams(location.search), id = params216.get('carta'), from216 = params216.get('lectura'); if (!id && !from216) return;
    // 216: any list of the history, also one never saved: with its wines and what was corrected on it. It does not take the place of the one left half-way.
    if (!id) { const owner = user?.id ?? null; void readReading216(owner, from216!).then(found => { const wines = menuLines199(found?.body?.lines ?? []); if (!alive143.current || askedMenu163.current || owner198.current !== owner || !found || !wines.length) return;
      // The last one read is opened as «Escanear» opens it: what is corrected on it goes to both sides.
      const day = keptMenu203(owner), shown = { at: found.row.at, name: found.row.title }, said = (lines: unknown) => menuSignature197((lines as ScannedWine[]).map(wine => ({ ...wine, canonicalId: null }))); askedMenu163.current = true; if (day && (found.row.last ?? found.row.at) === day.at && said(day.data) === said(wines)) { void openKept203(day).then(done => { if (done) setHistory216(shown); }); return; }
      openSaved163({ id: 'ultima198', at: found.row.at, place: { name: 'Carta' } as SavedMenu162['place'], wines }, false); past216.current = true; noted216.goOn(found.row.id, owner); setHistory216(shown); }); return; }
    askedMenu163.current = true;
    // 166: the list read before the test comes back on its own after it, with its notes.
    if (id === PENDING_MENU_ID166) { const owner = user?.id ?? null, wines = readPendingMenu166(owner), of = pendingOf216(owner), same = (list: readonly Record<string, unknown>[]) => list.length === wines?.length && list.every((wine, index) => wine.nombre === wines[index].nombre); clearPendingMenu166(owner); if (!wines) return;
      // 203: left half-read, it comes back with what is missing, and not as if it were whole.
      const last = of.past ? null : keptMenu203(owner), kept = last && same(last.data) ? last : null; if (kept?.half) { void openKept203(kept); return; }
      // 216: it is the one it was: a saved list, one of the history or the last one read. It was noted over the last one read, whichever it was.
      const saved = of.menu ? listSavedMenus162(owner).find(item => item.id === of.menu) : undefined;
      if (saved && same(saved.wines)) openSaved163(saved); else { openSaved163({ id, at: Date.now(), place: { name: 'Carta' } as SavedMenu162['place'], wines }, false); if (saved) setKept198(saved); else if (of.past) { past216.current = true; setHistory216(of.past); } }
      noted216.goOn(of.reading ?? (saved ? readingOfMenu216(owner, saved.id) : kept ? readingAt216(owner, kept.at) : null), owner); if (kept?.from210) setFrom210(kept.from210); return; }
    const menu = listSavedMenus162(user?.id ?? null).find(item => item.id === id);
    if (menu) { openSaved163(menu); const owner = user?.id ?? null; noted216.goOn(readingOfMenu216(owner, menu.id), owner); }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search, user?.id]);
  const estimatesOn139 = isNative && !isMatchrimFixtureQaEnabled;
  useEffect(() => {
    if (!estimatesOn139 || (loading && !live202) || !profile139) return;
    const timer = window.setTimeout(() => {
      const controller = estimateAbort139.current ?? new AbortController();
      estimateAbort139.current = controller;
      const requested = estimateRequested139.current;
      scannedWines.forEach(wine => {
        const key = menuLineKey139(wine);
        if (requested.has(key) || isLiteralWineStyle95(wine) || nativeMenuWineAffinity(wine, profile139).state === 'ready') return;
        requested.add(key);
        void estimateListing139({ name: wine.productor ? wine.nombre : menuName197(wine), producer: wine.productor, vintage: wine.anada, type: wine.tipo, grapes: wine.uvas }, controller.signal)
          .then(match => { if (!controller.signal.aborted) setEstimates139(current => new Map(current).set(key, match)); })
          .catch(() => { if (!controller.signal.aborted) setEstimates139(current => new Map(current).set(key, null)); });
      });
    }, editingWineIndex === null ? 0 : 900);
    return () => window.clearTimeout(timer);
  }, [estimatesOn139, loading, live202, profile139, scannedWines, editingWineIndex]);
  // 202: the sheets of the rows already on screen, six at once; each goes to its row, whatever has changed meanwhile. What
  // the person chose for that line, a saved wine and a wine being saved stay as they are.
  const giving202 = useRef<{ profile: typeof profile139; keeps: (wine: ScannedWine, index: number) => boolean }>({ profile: null, keeps: () => false });
  giving202.current = { profile: profile139, keeps: (wine, index) => { const key = menuLineKey139(wine);
    return picked139.has(key) || rejected178.has(key) || hand197.has(key) || savedCardsRef.current.has(index) || pendingIdentitiesRef.current.has(index) || unconfirmedRef.current.has(index) || identityHoldsRef.current.has(index); } };
  useEffect(() => {
    if (!isNative || isMatchrimFixtureQaEnabled) return;
    const next = unasked202(scannedWines as LiveWine202[], asked202.current);
    if (!next.length) return;
    next.forEach(({ read }) => asked202.current.add(read));
    sheets202.current ??= createSheetQueue202({
      lookup: (wine, signal) => findWinerimWineForLabel({ name: wine.nombre, producer: wine.productor, vintage: wine.anada, region: wine.region, country: wine.pais, inferredFields: wine.campos_inferidos }, { signal, later: true })
        .then(found => { if (found && !signal.aborted) known202.current.set(sheetQuery202(wine), found.wine); return found?.wine ?? null; }),
      wanted: (_, wine) => wines141.current.some(row => rowRead202(row) === rowRead202(wine)),
      give: found => setScannedWines(current => giveSheets202(current, found, giving202.current.profile, (wine, index) => giving202.current.keeps(wine, index))),
    });
    sheets202.current.add(next);
  }, [isNative, scannedWines]);
  // 197: the lines with what the person said about each one, as they are saved.
  const said197 = isNative ? scannedWines.map(wine => { const key = menuLineKey139(wine), id = picked139.get(key), match = estimates139.get(key);
    if (id === undefined && rejected178.has(key)) return withChoice197(wine, { none: true });
    const estimate = id !== undefined && match ? (match.kind === 'exact' ? [match.estimate] : match.options).find(option => option.row.id === id) : hand197.get(key);
    return withChoice197(wine, estimate ? { estimate } : null); }) : scannedWines;
  // 198: what is corrected on a saved list is kept on its own (it asked to save again, from a card at the top that was
  // out of sight, and after the first save not even that). Pages added are another matter: those are saved by hand.
  const menu198 = opened163 ?? kept198, signed198 = isNative && scannedWines.length ? menuSignature197(said197.slice(0, MAX_LINES162)) : '';
  const stale198 = Boolean(menu198 && signed198 && signed198 !== menuSignature197(menu198.wines as unknown as ScannedWine[])), added198 = Boolean(menu198 && Math.min(300, said197.length) > menu198.wines.length);
  // 198: a list read and not saved waits on this phone for a day, corrections included.
  // 216: opened from the history: it is not «the last one read», and does not put that one away.
  if (loading || !scannedWines.length) past216.current = false;
  const owner198 = useRef(user?.id ?? null), readAt198 = useRef<number | null>(null), write198 = useRef<(() => void) | null>(null);
  if (!scannedWines.length || loading) readAt198.current = null;
  if (!scannedWines.length) { wrote203.current = null; lost203.current = false; }
  const lines198 = () => said197.slice(0, MAX_LINES162).map(wine => { const { posicion: _p, pagina141: _g, ...line } = wine as ScannedWine & { pagina141?: number }; return line; });
  // 203: what is still missing of this list, in the order its photos were taken: photos read in part and photos not read.
  const missing203 = () => {
    const pages = new Map<number, HalfPhoto203>(); let rest = loading ? rest203.current : unread198;
    partials141.current.forEach((partial, page) => { if (partial?.failed.length) pages.set(page, { file: partial.file, successful: partial.successful, failed: partial.failed }); });
    const now = loading ? reading203.current : null;
    if (now && (now.parts.length || !now.before.length)) { const half = halfPhoto203(now.file, now.before, now.parts); if (half) pages.set(now.page, half); else rest = [now.file, ...rest]; }
    return { pages, rest };
  };
  const keepList203 = () => {
    const { pages, rest } = missing203(), owner = owner198.current, order = [...pages.keys()], half = loading || order.length > 0 || (left203 && (rest.length > 0 || lost203.current));
    // Its sheets are looked for when it is opened again, as when «Parar» is pressed.
    const lines = lines198().map((line, index) => loading && wantsSheet202(scannedWines[index]) && !scannedWines[index].canonicalId ? { ...line, pendiente202: true as const } : line);
    const at = readAt198.current ??= Date.now(), rows = half ? { ...halfRows203(scannedWines.slice(0, MAX_LINES162), order, wine => touched202.current.get(rowKey202(wine) ?? -1)), ...(lost203.current ? { lost: true } : {}), ...(menu198 ? { saved: menu198.id } : {}) } : undefined;
    // With no room for the list, its photos stay where they are: the tray still has them on coming back.
    if (!keepReading198('wine-menu', owner, lines, at, rows, wrote203.current ?? at, from210 ?? undefined)) return; wrote203.current = at;
    const what = JSON.stringify([[...pages.values()].map(({ file, failed }) => [file.name, file.size, failed.map(tile => tile.id)]), loading ? rest.map(file => [file.name, file.size]) : null]);
    if (what === keptHalf203.current) return; keptHalf203.current = what;
    // With no room for its photos, those of an earlier list are not left under this one: «Leer lo que falta» read the photo of another restaurant.
    let lost = false; const photos = (kind: 'menu-half' | 'menu-unread', files: unknown[]) => !files.length ? dropFiles198(kind, owner) : keepFiles198(kind, owner, files).then(done => { if (done) return true; lost = true; return dropFiles198(kind, owner).then(() => false); });
    // The photos that were waiting are kept here, with their list: they no longer go back to the tray to be read all over again.
    void Promise.all([photos('menu-half', [...pages.values()]), loading ? photos('menu-unread', rest) : true]).then(done => {
      if (lost) photoLost203(owner, wrote203.current ?? at); if (keptHalf203.current === what && (pages.size || (loading && rest.length))) lost203.current = lost;
      return loading && done.every(Boolean) ? dropTray216(owner) : null; });
  };
  write198.current = loading ? live202 && !menu198 && owner198.current === (user?.id ?? null) ? keepList203 : null : !signed198 || owner198.current !== (user?.id ?? null) || isMatchrimFixtureQaEnabled ? null : menu198 ? half203 && !opened163 && (!stale198 || added198 || failed198) ? keepList203 : !stale198 || added198 || failed198 ? null : () => {
    const done = saveMenu162(owner198.current, menu198.place, said197 as unknown as Record<string, unknown>[], menu198.at, menu198.id);
    if (!done) { setFailed198(true); return; }
    // 202: a sheet that arrives after saving goes into the saved list too, but it is not a change of the person's.
    const own202 = (wines: readonly unknown[]) => menuSignature197((wines as ScannedWine[]).map(wine => ({ ...wine, canonicalId: null })));
    if (own202(menu198.wines) !== own202(said197.slice(0, MAX_LINES162))) setChanged198(true);
    if (opened163) setOpened163(done); else { setKept198(done); if (half203) keepList203(); }
  } : past216.current ? null : keepList203;
  useEffect(() => { const timer = window.setTimeout(() => write198.current?.(), editingWineIndex === null ? 0 : 900); return () => window.clearTimeout(timer); }, [signed198, stale198, added198, failed198, loading, editingWineIndex, kept198?.id]);
  useEffect(() => () => write198.current?.(), []); // leaving while still typing
  // 216: what was read goes to the history by itself, with its photos. A list saved before the history existed stays as it was: with no reading of its own, nothing is added for opening it.
  const noting216 = scannedWines.length > 0 && !(opened163 && !pagePhotos141.some(Boolean)) && owner198.current === (user?.id ?? null);
  const noted216 = useNoteReading216(user?.id ?? null, !noting216 ? null : { what: 'carta', coming: loading, title: from210?.name ?? '', count: Math.min(said197.length, MAX_LINES162), lines: () => lines198() as unknown as Record<string, unknown>[], mark: signed198, pages: pagePhotos141, from: from210 ? 'enlace' : 'foto',
    last: () => past216.current ? null : readAt198.current, ...(menu198 ? { menu: menu198.id } : {}) }, editingWineIndex === null ? 120 : 900);
  // Another list takes the place of this one: what it reads is another reading. Not when the same photo is looked at again, and not on opening one that is still on its way to the screen.
  const had216 = useRef(false), again216 = useRef(false), fresh216 = () => { again216.current = past216.current = false; noted216.leave(); setHistory216(null); };
  useEffect(() => { const any = scannedWines.length > 0; if (had216.current && !any && !again216.current) { noted216.leave(); setHistory216(null); } had216.current = any; if (any) again216.current = false; }, [scannedWines.length, noted216]);
  const lastMenu198 = useMemo(() => isNative && scannedWines.length === 0 ? keptMenu203(user?.id ?? null) : null, [isNative, scannedWines.length, user?.id]);
  // 216: a list opened after a photo that could not be read is not of that photo: it was put in its reading, and «Volver a leer la foto» read the one of the other restaurant over it. The photo still waits in the tray.
  const noPhoto216 = () => { const owner = user?.id ?? null; if (lastScanInputRef.current && !waits216.current) void readFiles198<File[]>('menu-photos', owner, arePhotos198).then(kept => { if (kept && alive143.current && owner198.current === owner && !trayRef141.current.length) waits216.current ??= kept; }); reset141(); setPreview(null); lastScanInputRef.current = null; partialMenuReadingRef.current = null; setFailedRegionCount(0); };
  // 203: the list with the photos that were missing. Nothing is read again until the person asks.
  const openKept203 = async (kept: KeptMenu203, wanted: () => boolean = () => true) => {
    const owner = user?.id ?? null, [parts, rest] = await Promise.all([kept.half ? readFiles198<HalfPhoto203[]>('menu-half', owner, areHalf203) : null, readFiles198<File[]>('menu-unread', owner, arePhotos198)]);
    if (!alive143.current || !wanted() || owner198.current !== owner || wines141.current.length || driving141.current) return false; noPhoto216();
    partials141.current = (parts?.data ?? []).map(part => ({ ...part, ownerId: owner })); pageCount141.current = Math.max(partials141.current.length, 0, ...(kept.half?.rows ?? []).map(page => page + 1));
    kept.half?.touched.forEach(([index]) => edited141.current.add(kept.half!.rows[index]));
    openSaved163({ id: 'ultima198', at: kept.at, place: { name: 'Carta' } as SavedMenu162['place'], wines: kept.data }, false, kept.half ?? null); setFrom210(kept.from210 ?? null);
    const saved = kept.half?.saved ? listSavedMenus162(owner).find(item => item.id === kept.half!.saved) : undefined; const bare203 = (wines: readonly unknown[]) => menuSignature197((wines as ScannedWine[]).map(wine => ({ ...wine, canonicalId: null })));
    if (saved && bare203(saved.wines) === bare203(kept.data)) setKept198(saved); // saved half-way: what is read now goes into that one
    wrote203.current = kept.at; lost203.current = Boolean(kept.half) && !partials141.current.length && !rest?.data.length;
    noted216.goOn(readingAt216(owner, kept.at), owner);
    setMissing141(pendingPages141()); setUnread198(rest?.data ?? []); return true;
  };
  const verdict139 = (wine: ScannedWine): MenuVerdict139 => {
    const verified = nativeMenuWineAffinity(wine, profile139);
    if (verified.state === 'ready') return menuVerdict139({ score: verified.score, title: verified.title }, null, profile139);
    if (isLiteralWineStyle95(wine)) return { kind: 'pending' };
    const key = menuLineKey139(wine);
    if (rejected178.has(key) && !picked139.has(key)) return { kind: 'none' };
    return menuVerdict139(null, estimates139.has(key) ? estimates139.get(key) : undefined, profile139, picked139.get(key), estimatesOn139,
      { name: wine.nombre, bottlePrice: menuBottlePrice140(wine) });
  };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const verdicts139 = useMemo(() => isNative ? scannedWines.map(verdict139) : [], [isNative, scannedWines, estimates139, picked139, rejected178, profile139, estimatesOn139]);
  // 202: with what the person said of each wine, by its name in Winerim or as the list prints it; «said202» is what is shown and ordered.
  const ownOf202 = (wine: ScannedWine, verdict: MenuVerdict139) => { const row = verdict.kind === 'estimate' || verdict.kind === 'likely' ? verdict.estimate.row : null, listed = menuName197(wine), named = menuRowName140(listed, verdict).name, producer = wine.productor || row?.winery || null, type = wine.tipo || row?.type || null;
    return ownOpinion202(rated184, { name: named, producer, vintage: wine.anada, type }) ?? (named === listed ? null : ownOpinion202(rated184, { name: listed, producer, vintage: wine.anada, type })); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const said202 = useMemo(() => verdicts139.map((verdict, index) => saidVerdict202(verdict, ownOf202(scannedWines[index], verdict))), [verdicts139, scannedWines, rated184]);
  const pendingEstimates139 = verdicts139.filter(verdict => verdict.kind === 'loading').length;
  // 215: the ones they had in «Por probar», by the same names. What they have already rated says that instead.
  const wishes215 = useWanted215(user?.id ?? null, isNative && scannedWines.length > 0);
  const wanted215 = useMemo((): ReadonlyMap<number, Wanted215> => { const all = new Map<number, Wanted215>(); if (!wishes215.length) return all;
    scannedWines.forEach((wine, index) => { const verdict = said202[index]; if (!verdict || verdict.own202 || isLiteralWineStyle95(wine)) return; const row = verdict.kind === 'estimate' || verdict.kind === 'likely' ? verdict.estimate.row : null, listed = menuName197(wine), producer = wine.productor || row?.winery || null, type = wine.tipo || row?.type || null;
      const known = menuRowName140(listed, verdict).name, vintage = harvest215(wine), found = wantedRow215(wishes215, { name: known, producer, type, vintage }) ?? (saysMore215(known, listed, producer) ? null : wantedRow215(wishes215, { name: listed, producer, type, vintage })); if (found) all.set(index, found); });
    return all; }, [wishes215, scannedWines, said202]);
  const firsts215 = useMemo(() => { const seen = new Set<Wanted215>(); return new Set([...wanted215].filter(([, wish]) => !seen.has(wish) && seen.add(wish)).map(([index]) => index)); }, [wanted215]); // the same one by the glass and by the bottle is one wine
  const [onlyWanted215, setOnlyWanted215] = useState(false), showWanted215 = onlyWanted215 && wanted215.size > 0; useEffect(() => { if (wanted215.size === 0) setOnlyWanted215(false); }, [wanted215.size]);
  // 209: the wines that cost clearly less here than in other restaurants. Of the rest nothing is said.
  const lines209 = useMemo(() => isNative ? scannedWines.map((wine, index) => pricedLine209(wine, verdicts139[index], menuBottlePrice140(wine))) : [], [isNative, scannedWines, verdicts139]);
  const good209 = useGoodPrices209(lines209, !loading && !live202 && pendingEstimates139 === 0), [onlyGood209, setOnlyGood209] = useState(false);
  // 206: with somebody else at the table, each line has the number of everybody, and the one who would enjoy it least decides the order and the choice.
  const { seated: seated206 } = useCompany206(isNative ? user?.id : null), company206 = profile139 ? seated206 : [];
  const table206 = useMemo(() => company206.length ? verdicts139.map((verdict, index) => tableLine206(verdict, said202[index], company206, profile139, () => nativeMenuWineAffinity(scannedWines[index], profile139), scannedWines[index].tipo, { name: scannedWines[index].nombre, producer: scannedWines[index].productor, vintage: scannedWines[index].anada })) : null,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [verdicts139, said202, seated206, profile139, scannedWines]);
  // 207: «Hemos pedido este»: the wine as it is known now, by its name in Winerim or as the list prints it. While the list is open, what is corrected in
  // a line, or its sheet if it arrives later, goes to what was kept.
  const orders207 = useOrdered207(isNative ? user?.id : null), lines207 = useMemo(() => isNative && user ? scannedWines.map(menuLineKey139) : [], [isNative, user, scannedWines]), here207 = useMemo(() => menuOrders207(orders207, lines207), [orders207, lines207]);
  // 212: a list opened from its link knows whose it is: what is asked for or kept from it said nowhere where it was.
  const place212 = restaurantName || menu198?.place.name || from210?.name || null;
  const ordering207 = (index: number): Draft207 => { const wine = scannedWines[index], raw = verdicts139[index], said = said202[index], found = raw?.kind === 'estimate' || raw?.kind === 'likely' ? raw.estimate : null, certain = Boolean(raw && menuVerdictCertain140(raw)), snapshot = menuPriceSnapshot(wine);
    const fit = !certain ? null : found ? storeAffinity139(profile139, found.attributes) : nativeMenuWineAffinity(wine, profile139);
    return { line: menuLineKey139(wine), among: among207(lines207, menuLineKey139(wine)), rowId: null, known: certain, name: found ? withNote210(storeOptionName139(found), wine.nombre) : wine.nombre, producer: found?.row.winery || wine.productor || null, vintage: Number(wine.anada) || null, type: found?.row.type || wine.tipo || null,
      region: found?.row.region || wine.region || null, country: found?.row.country || wine.pais || null, grapes: wine.uvas ?? [], photo: found?.row.photo || null, storeId: found?.row.id ?? null, storeSlug: found?.row.slugname ?? null, place: place212, price: menuFinancialPrice(snapshot),
      details: { scanned_price: wine.precio ?? null, scanned_currency: normalizeScanCurrency(wine.moneda), menu_price_snapshot: snapshot, ...(wine.tipo ? { scanned_type: wine.tipo } : {}) }, estimate: certain && said ? said.matchrim202 ?? ('score' in said ? said.score : null) : null, flavour: fit?.state === 'ready' ? flavourOf206(fit.dimensions) : null }; };
  useEffect(() => { if (!user) return; for (const order of here207) { const lines = lines207.flatMap((line, index) => line === order.line ? [index] : []), raw = verdicts139[lines[0]]; if (!raw || raw.kind === 'loading') continue;
    const { price, details, ...draft } = ordering207(lines[0]); if (order.known && !draft.known && !rejected178.has(order.line)) continue; // 212: many restaurants have the same wine: the list of another one, opened by its link at the same meal, does not change where this one was asked for, nor its price.
    if (!restaurantName && !menu198?.place.name && from210?.name && order.place && order.place !== from210.name) continue;
    refreshOrder207(user.id, order, { ...draft, place: draft.place ?? order.place, ...(lines.length === 1 ? { price, details } : {}) }); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [here207, verdicts139, scannedWines, rejected178, place212, user]);
  // A line corrected by hand, whichever way, or found by them in Winerim, is still the one they asked for.
  const follow207 = (wine: ScannedWine, next: ScannedWine) => { const from = menuLineKey139(wine), to = menuLineKey139(next); if (!isNative || !user || to === from) return;
    for (const order of menuOrders207(readOrdered207(user.id), lines207)) { const among = besides207(order, from, to); if (among) refreshOrder207(user.id, order, { among });
      if (order.line === from) refreshOrder207(user.id, order, { line: to, vintage: Number(next.anada) || null, known: false, name: next.nombre.trim() || order.name, producer: next.productor || null, type: next.tipo || null, photo: null, storeId: null, storeSlug: null, estimate: null, flavour: null }); } };

  const scannedWineTypes = useMemo(
    () => Array.from(new Set(scannedWines.map((wine) => formatWineType(wine.tipo)))).sort(),
    [scannedWines]
  );
  const scannedWineRegions = useMemo(
    () => Array.from(new Set(scannedWines.map((wine) => wine.region?.trim()).filter((region): region is string => Boolean(region)))).sort(),
    [scannedWines]
  );
  // 204: the number of each row, for the filter and the comparison: theirs, the verified one or the estimate (the middle of «64–79»).
  const figure204 = useMemo(() => said202.map((verdict, index) => { const own = verdict.own202, score = menuVerdictScore140(verdict);
    return { score, affinity: own ? verdict.matchrim202 ?? (own.score ? null : score) : score, /* 209: of two wines with the same score, the comparison chose the first of the alphabet and the card the first of the list. */ place: saidRank202(verdict) - index / 1e6, known: menuVerdictCertain140(verdict),
      shown: own?.score ? String(own.score.value) : verdict.kind === 'range' && verdict.low !== verdict.high ? `${verdict.low}–${verdict.high}` : score === null ? null : `≈${Math.round(score)}` }; }), [said202]);
  // 204: the group keeps places in the list: with another menu, or a page more, they are other wines.
  useEffect(() => { setGroup204([]); }, [scannedWines.length, loading]);
  const selectedPinWine = selectedPinIndex === null ? null : scannedWines[selectedPinIndex] ?? null;
  const requestedServiceFormat: WineServiceFormat = scanServiceFilter === 'copa' ? 'glass'
    : scanServiceFilter === 'botella' ? 'bottle' : 'any';
  const priceEligibleWines = useMemo(() => scannedWines
    .map((wine, index) => ({ wine, index, priceEvidence: {
      id: `menu-row-${index}`, name: wine.nombre, ...menuWinePriceEvidence(wine),
    } }))
    .filter(({ wine }) => scanTypeFilter === 'all' || (isNative ? formatWineType(wine.tipo).toLowerCase() === scanTypeFilter.toLowerCase() : formatWineType(wine.tipo) === scanTypeFilter))
    .filter(({ wine }) => scanRegionFilter === 'all' || wine.region === scanRegionFilter)
    .filter(({ priceEvidence }) => requestedServiceFormat === 'any' || priceEvidence.service === requestedServiceFormat || priceEvidence.service === 'both')
    .filter(({ wine, index }) => scanMinScore === 'all' || ((isNative ? figure204[index]?.score : wine.compatibilidad) ?? -1) >= Number(scanMinScore))
    .filter(({ wine }) => scanMinConfidence === 'all' || (wine.confidence ?? 0) >= Number(scanMinConfidence)),
  [requestedServiceFormat, scanMinConfidence, scanMinScore, scanRegionFilter, scanTypeFilter, scannedWines, isNative, figure204]);
  const listPriceFormat = wineComparisonPriceFormat(priceEligibleWines.map(({ priceEvidence }) => priceEvidence), requestedServiceFormat);
  const menuPriceRows = priceEligibleWines.map((row) => ({
    ...row, price: listPriceFormat ? wineComparisonPrice(row.priceEvidence, listPriceFormat) : null,
    currency: row.priceEvidence.currency,
  }));
  const menuCurrency = listPriceFormat ? singlePriceCurrency(menuPriceRows) : null;

  useEffect(() => { setScanMaxPrice(''); }, [listPriceFormat, menuCurrency]);
  // 209: with the glass prices on the screen the tag of the bottle would stand next to them.
  const tagged209 = useMemo((): ReadonlyMap<number, GoodPrice209> => listPriceFormat === 'glass' ? new Map() : good209, [listPriceFormat, good209]), showGood209 = onlyGood209 && tagged209.size > 0;
  useEffect(() => { if (tagged209.size === 0) setOnlyGood209(false); }, [tagged209.size]); // 210: «por copas» puts «a buen precio» out, which is about bottles; pressing this one brings the bottles back
  useEffect(() => {
    if (!menuCurrency && (scanSortMode === 'price-asc' || scanSortMode === 'price-desc')) setScanSortMode('name');
  }, [menuCurrency, scanSortMode]);
  const overlay = useOverlayViewport(scannedWines.length);
  const menuPinClusters = useMemo(() => clusterScreenOverlayPins(
    scannedWines.flatMap((wine, index) => {
      // 141: «Ver carta» shows the last photo read; a row of another photo has no place on it.
      const position = menuPage141(wine) === previewPage141 ? getWinePosition(wine) : null;
      return position ? [{
        key: `wine-${index}`,
        order: index,
        x: position.x,
        y: position.y,
        value: { wine, index },
      }] : [];
    }),
    overlay.viewport,
  ), [overlay.viewport, scannedWines, previewPage141]);

  const menuDecision = useMemo(() => {
    if (scannedWines.length === 0) return null;

    // 139: on iOS the choice also counts store estimates; they are flagged so the block says «estimación». A verified
    // sheet keeps its own score and the web ranking is unchanged.
    // 140: one wine with one score (verified, exact or likely) always goes before a range, which counts by its
    // midpoint: a range is the top pick only when the list has nothing certain.
    type Scored139 = { wine: ScannedWine; index: number; score: number; verdict?: SaidVerdict202 };
    const scored: Scored139[] = isNative ? scannedWines
      .flatMap((wine, index) => { const verdict = said202[index], score = verdict ? menuVerdictScore140(verdict) : null;
        return verdict && score !== null ? [{ wine, index, verdict, score: Math.round(score) }] : []; })
      .sort((a, b) => table206 ? table206[b.index].rank - table206[a.index].rank : saidRank202(b.verdict!) - saidRank202(a.verdict!)) : scannedWines
      .map((wine, index) => ({ wine, index, score: wine.compatibilidad as number }))
      .filter(({ wine }) => typeof wine.compatibilidad === 'number' && isMenuIdentityConfirmed(wine))
      .sort((a, b) => b.score - a.score);

    const forAll206 = (entry: Scored139) => table206 ? table206[entry.index].worst ?? 0 : entry.score;
    const best = scored[0] ?? null;
    const secondaries = scored.slice(1, 3);
    const safeAlternative = scored[1] ?? null;
    const maxPrice = menuCurrency ? parseNullableNumber(scanMaxPrice.replace(',', '.')) : null;
    const value = scored
      .map((entry) => ({ ...entry, price: menuPriceRows.find((row) => row.index === entry.index)?.price ?? null }))
      .filter((entry): entry is typeof entry & { price: number } => Boolean(
        listPriceFormat && menuCurrency && entry.wine.moneda === menuCurrency && (!entry.verdict || entry.verdict.kind === 'verified')
        && entry.wine.sensorySource === 'catalog' && entry.wine.canonicalId && entry.wine.affinity_calibrated === true
        && typeof entry.price === 'number' && entry.price > 0 && (maxPrice === null || entry.price <= maxPrice)
        && Number.isFinite(entry.score) && forAll206(entry) >= 60,
      ))
      .sort((a, b) => (forAll206(b) / b.price) - (forAll206(a) / a.price))[0] ?? null;
    const adventurous = scored.find(({ score }, index) => index > 0 && score >= 60 && score < 75) ?? scored[2] ?? null;
    const caution = [...scored].reverse().find(({ score }) => score < 60) ?? null;
    const anchored = scannedWines.filter((wine) => getWinePosition(wine) && wine.compatibilidad != null).length;
    const highMatches = scored.filter(({ score }) => score >= 80).length;
    const mediumMatches = scored.filter(({ score }) => score >= 60 && score < 80).length;

    return {
      best,
      secondaries,
      safeAlternative,
      value,
      adventurous,
      caution,
      anchored,
      highMatches,
      mediumMatches,
    };
  }, [scannedWines, menuCurrency, listPriceFormat, menuPriceRows, scanMaxPrice, isNative, said202, table206]);
  // 190: one way to say why a wine of the list fits, for the best one and for the other good options.
  type Entry190 = NonNullable<NonNullable<typeof menuDecision>['best']>;
  const affinity190 = (entry: Entry190) => { const verdict = entry.verdict;
    return verdict?.kind === 'estimate' || verdict?.kind === 'likely' ? storeAffinity139(profile139, verdict.estimate.attributes) : nativeMenuWineAffinity(entry.wine, scanProfile?.profile ?? null); };
  const reasonText190 = (result: ReturnType<typeof affinity190>) => result.state !== 'ready' ? ''
    : levelPhrases189(result.matches.slice(0, 2), level189).join(' ') || (result.caution ? levelPhrase189(result.caution, level189) : '') || result.title;
  const reason190 = (entry: Entry190) => reasonText190(affinity190(entry));
  const best206 = table206 && menuDecision?.best && table206[menuDecision.best.index].figures.length > 1 ? table206[menuDecision.best.index] : null;
  const far206 = Boolean(best206) && (best206!.worst ?? 0) < 65, lead206 = `${far206 ? 'El más cercano a lo que os gusta' : 'El que mejor os va'} ${toAll206(company206)}`;

  const visibleScannedWines = useMemo(() => {
    const maxPrice = menuCurrency ? parseNullableNumber(scanMaxPrice.replace(',', '.')) : null;

    const rows = menuPriceRows
      .filter(({ index }) => (!showGood209 || tagged209.has(index)) && (!showWanted215 || wanted215.has(index)))
      .filter(({ price, currency }) => maxPrice === null || (currency === menuCurrency && price !== null && price <= maxPrice));
    // 139: iOS orders verified and estimated scores together, unmatched lines last.
    // 140: ranges go below every certain answer, by their midpoint (see menuVerdictRank139).
    if (table206 && scanSortMode === 'compatibility') return rows.map((row, at) => ({ row, at })).sort((a, b) => table206[b.row.index].rank - table206[a.row.index].rank || a.at - b.at).map(({ row }) => row);
    if (isNative && scanSortMode === 'compatibility') return sortSaid202(rows.map(row => ({ ...row, verdict: said202[row.index] ?? { kind: 'pending' as const } })));
    return rows
      .sort((a, b) => {
        if ((scanSortMode === 'price-asc' || scanSortMode === 'price-desc') && menuCurrency) {
          const left = a.currency === menuCurrency ? a.price : null;
          const right = b.currency === menuCurrency ? b.price : null;
          if (left === null || right === null) return left === right ? 0 : left === null ? 1 : -1;
          return scanSortMode === 'price-asc' ? left - right : right - left;
        }
        if (scanSortMode === 'name') {
          return a.wine.nombre.localeCompare(b.wine.nombre, 'es');
        }

        return (b.wine.compatibilidad ?? -1) - (a.wine.compatibilidad ?? -1);
      });
  }, [scanMaxPrice, scanSortMode, menuPriceRows, menuCurrency, isNative, said202, table206, showGood209, tagged209, showWanted215, wanted215]);

  // 204: with a filter on, the list said «(20)» over two rows, and the filters are at the end of the page.
  const filtered204 = isNative && (showGood209 || showWanted215 || [scanTypeFilter, scanRegionFilter, scanServiceFilter, scanMinScore, scanMinConfidence].some(value => value !== 'all') || (menuCurrency !== null && scanMaxPrice.trim() !== ''));
  const clearFilters204 = () => { setScanTypeFilter('all'); setScanRegionFilter('all'); setScanServiceFilter('all'); setScanMinScore('all'); setScanMinConfidence('all'); setScanMaxPrice(''); setOnlyGood209(false); setOnlyWanted215(false); };
  // 210: what the list has, over the whole of it and not over what the filters leave: the figures do not move while one chooses.
  const chips210 = useMemo((): Chip210[] => !isNative || live202 || loading || pendingEstimates139 > 0 ? [] : menuChips210(scannedWines.map((wine, index) => { const { service } = menuWinePriceEvidence(wine);
    return { score: figure204[index]?.score ?? null, type: formatWineType(wine.tipo), glass: service === 'glass' || service === 'both', good: good209.has(index), wanted: firsts215.has(index) }; })), [isNative, live202, loading, pendingEstimates139, scannedWines, figure204, good209, firsts215]);
  const chipOn210 = (chip: Chip210) => chip.key === 'wanted' ? showWanted215 : chip.key === 'good' ? showGood209 : (chip.key === 'style' ? scanMinScore : chip.key === 'glass' ? scanServiceFilter : scanTypeFilter.toLowerCase()) === chip.value;
  const flipChip210 = (chip: Chip210, on: boolean) => { if (chip.key === 'wanted') { setOnlyWanted215(!on); return; } if (chip.key === 'good') { if (!on && listPriceFormat === 'glass') setScanServiceFilter('all'); setOnlyGood209(!on); return; } if (chip.key === 'glass') setScanMaxPrice('');
    (chip.key === 'style' ? setScanMinScore : chip.key === 'glass' ? setScanServiceFilter : setScanTypeFilter)(on ? 'all' : chip.key === 'type' ? scannedWineTypes.find(type => type.toLowerCase() === chip.value) ?? 'all' : chip.value); };
  // 215: said over the list when there is one that was already in «Por probar» before this list (saving one from here is not news), and that the answer above has not told.
  const heading215 = useRef<HTMLHeadingElement>(null), list215 = useRef<HTMLDivElement>(null), here215 = !isNative || live202 || loading ? [] : (all => all.some(index => !savedWineKeys.has(`wishlist-${scannedWines[index].nombre}-${index}`)) && !(menuDecision?.best && all.every(index => wanted215.get(index) === wanted215.get(menuDecision.best!.index))) ? all : [])([...wanted215.keys()]);
  // 202: while the list is being read, or under the finger, the rows on screen keep their place and the new ones go last.
  const rowId202 = ({ wine, index }: { wine: ScannedWine; index: number }) => String(rowKey202(wine) ?? `i${index}`);
  const by202 = [scanSortMode, scanTypeFilter, scanRegionFilter, scanServiceFilter, scanMinScore, scanMinConfidence, scanMaxPrice, String(showGood209), String(showWanted215), ...company206.map(person => `${person.id}${person.at}`)].join('|');
  const listRows202 = isNative && order202.current.keys.length > 0 && order202.current.by === by202 && (live202 || !resting202())
    ? steadyOrder202(visibleScannedWines, rowId202, order202.current.keys) : visibleScannedWines;
  // 204: in a wine's sheet, «Siguiente» is the next one of the list they have just seen; it was the next one on the paper, and «5 de 8» its place there.
  const walk204 = isNative ? listRows202.map(row => row.index) : [], walked204 = selectedPinIndex !== null && walk204.includes(selectedPinIndex) ? walk204 : scannedWines.map((_, index) => index), step204 = selectedPinIndex === null ? 0 : walked204.indexOf(selectedPinIndex);
  const late202 = listRows202 !== visibleScannedWines && listRows202.some((row, at) => row !== visibleScannedWines[at]);
  useLayoutEffect(() => { order202.current = { keys: listRows202.map(rowId202), by: by202 }; });
  useEffect(() => { if (!late202 || live202) return; let timer = 0;
    const wait = () => { timer = window.setTimeout(() => { if (resting202()) settle202(turn => turn + 1); else wait(); }, 200); }; wait(); return () => window.clearTimeout(timer); }, [late202, live202]);
  useEffect(() => { if (!isNative) return; const extend = () => { const finger = finger202.current; if (finger.used && performance.now() < finger.until) finger.until = Math.max(finger.until, performance.now() + 250); };
    window.addEventListener('scroll', extend, { passive: true, capture: true }); return () => window.removeEventListener('scroll', extend, { capture: true }); }, [isNative]);

  const shownName140 = (wine: ScannedWine, verdict?: MenuVerdict139) => menuRowName140(menuName197(wine), verdict ?? { kind: 'pending' });
  const listPriceText = (wine: ScannedWine, index: number, only = listPriceFormat) => {
    if (wine.precio_manual_pendiente) return `Precio manual ${formatPrice(wine.precio, wine.moneda) ?? 'sin importe'}${isNative ? '' : ' · formato pendiente'}`;
    const evidence = { id: `menu-row-${index}`, name: wine.nombre, ...menuWinePriceEvidence(wine) };
    if (wine.precio_manual_asignacion) {
      const manual = wine.precio_manual_asignacion;
      const byFormat = (['glass', 'bottle'] as const).flatMap((format) => {
        if (only && only !== format) return [];
        const amount = formatPrice(wineComparisonPrice(evidence, format), evidence.currency);
        const unit = format === 'glass' ? 'copa' : 'botella';
        return amount ? [`${manual.prices[unit] !== null ? 'Manual' : 'Carta'} · ${unit === 'copa' ? 'Copa' : 'Botella'} ${amount}`] : [];
      });
      return byFormat.join(' · ') || 'Precio pendiente';
    }
    const prefix = wine.precio_origen === 'manual' ? 'Precio manual · ' : '';
    if (only) return prefix + (formatPrice(wineComparisonPrice(evidence, only), evidence.currency) ?? 'Precio pendiente');
    const byFormat = (['glass', 'bottle'] as const).flatMap((format) => {
      const amount = formatPrice(wineComparisonPrice(evidence, format), evidence.currency);
      return amount ? [`${format === 'glass' ? 'Copa' : 'Botella'} ${amount}`] : [];
    });
    return prefix + (byFormat.join(' · ') || (formatPrice(evidence.price, evidence.currency)
      ? `${formatPrice(evidence.price, evidence.currency)}${isNative ? '' : ' · formato pendiente'}` : 'Precio pendiente'));
  };

  // 191: a list without a currency says so once, above its wines, and each price is only the figure.
  const noCurrency191 = isNative && withoutCurrency191(scannedWines.map((wine, index) => listPriceText(wine, index)));
  // 204: the missing prices are looked for on the photo by the phone, a second or two after the list is on screen: until then nobody can say that there is none.
  // It needs three prices already read to know the column (devicePrices197): in a list without them there is nothing to wait for.
  const pricesComing204 = isNative && (loading || pagePhotos141.some((src, page) => { if (!src || pageLines143[page]?.src === src) return false;
    const rows = scannedWines.filter(wine => menuPage141(wine) === page && (!opened163 || (wine as ScannedWine & { pagina141?: number }).pagina141 !== undefined));
    return rows.some(lacksPrice197) && rows.filter(wine => Object.values(rowPrices197(wine)).some(value => value !== null)).length >= 3; }));
  // 204: «Precio pendiente» on every row of a list without prices, as if they were to come.
  const noPrices204 = isNative && !pricesComing204 && scannedWines.length > 0 && scannedWines.every(wine => { const { price, prices } = menuWinePriceEvidence(wine); return !wine.precio_manual_pendiente && ![price, prices?.glass, prices?.bottle].some(value => typeof value === 'number'); });
  const rowPrice191 = (wine: ScannedWine, index: number) => isNative && listPriceText(wine, index) === 'Precio pendiente' ? pricesComing204 ? 'Precio pendiente' : noPrices204 ? '' : 'Sin precio' : noCurrency191 ? plainPrice191(listPriceText(wine, index)) : listPriceText(wine, index);
  const kind191 = (wine: ScannedWine, verdict?: MenuVerdict139) => { const row = verdict?.kind === 'estimate' || verdict?.kind === 'likely' ? verdict.estimate.row : null;
    return kindOfWine191(row?.type || wine.tipo, row?.region || wine.region); };
  // 211: a copy of the words of now: with the list still being read, a row may change place or name under the card.
  const showWaiter211 = (index: number, from: HTMLElement) => { const wine = scannedWines[index], card = wine && waiterCard211(wine, listPriceText(wine, index, null)); if (card) { waiterFrom211.current = from; setWaiter211(card); } };
  const among191 = isNative ? choiceAmong191(verdicts139.filter(verdict => menuVerdictScore140(verdict) !== null).length, scannedWines.length, pendingEstimates139, best206 ? lead206 : null) : null;

  // 210: the list goes to «Comida y vino» as it was read. Coming back opens this list, and not the screen to take a photo.
  const chooseByFood210 = () => {
    const lines = scannedWines.flatMap((wine, index): TableLine210[] => { if (!wine.nombre?.trim() || isLiteralWineStyle95(wine)) return []; const { price, prices, service, currency } = menuWinePriceEvidence(wine), guessed = wine.campos_inferidos ?? [], verdict = verdicts139[index];
      const glass = prices?.glass ?? (service === 'glass' ? price : null) ?? undefined, bottle = prices?.bottle ?? (service === 'bottle' ? price : null) ?? undefined;
      return [{ name: wine.nombre, producer: guessed.includes('productor') ? undefined : wine.productor ?? undefined, vintage: wine.anada ? String(wine.anada) : undefined, glass, bottle, price: glass === undefined && bottle === undefined ? price ?? undefined : undefined, currency: normalizeScanCurrency(currency) ?? undefined, source: wine.texto_fuente ?? undefined,
        taste: verdict?.kind === 'estimate' || verdict?.kind === 'likely' ? verdict.estimate.attributes : undefined, known: ((name: string) => name === wine.nombre ? undefined : name)(menuRowName140(menuName197(wine), verdict).name) }]; });
    // A saved list opens by its name; the others are the last one read, which stays on this phone.
    const here = new URLSearchParams(location.search); here.delete('carta'); here.delete('seguir'); askedMenu163.current = true;
    if (menu198) here.set('carta', menu198.id); else here.set('seguir', '1'); navigate(`${location.pathname}?${here}`, { replace: true, state: location.state });
    navigate('/restaurante', { state: tableState210({ ownerId: user?.id ?? null, restaurant: restaurantName || menu198?.place.name || from210?.name || readRestaurantCarry(location.state, user?.id ?? null).restaurantName, dish: pairingDishName?.trim() ?? '', lines }) });
  };
  const renderNativeTakeawayPrice = (wine: ScannedWine, filteredFormat: 'glass' | 'bottle' | null = null) => {
    const text = isNative ? nativeMenuTakeawayText96(wine, filteredFormat) : null;
    return text ? <span data-testid="native-menu-takeaway-price" className="block whitespace-normal break-words text-xs text-slate-600">{text}</span> : null;
  };

  const lived202 = useRef({ rows: 0, live: false });
  useEffect(() => {
    const { rows, live } = lived202.current; lived202.current = { rows: scannedWines.length, live: live202 };
    if (scannedWines.length === 0) { finger202.current.used = false; return; }
    // 202: the first wines bring the list into view; when the rest arrives, whoever is already using it stays where they are.
    if (loading ? !live202 || rows > 0 : live && finger202.current.used) return;
    // 204: a saved list opened with its restaurant and its date above the screen.
    if (opened163) { window.scrollTo({ top: 0, left: 0, behavior: 'auto' }); return; }

    resultsRef.current?.scrollIntoView({ behavior: 'auto', block: 'start' });
  }, [loading, live202, scannedWines.length]);

  const dishContext = pairingDishName?.trim() || '';
  const similarWineContext = similarWineName?.trim() || '';
  const restaurantShareText = restaurantName
    ? `Hola, he intentado usar mi código Winerim${matchrimCode ? ` ${matchrimCode}` : ''} en ${restaurantName}. Me gustaría poder filtrar vuestra carta con mi perfil de vino. Podéis verlo en https://winerim.wine`
    : '';
  const restaurantMailtoHref = restaurantShareText
    ? `mailto:?subject=${encodeURIComponent('Clientes pidiendo Winerim')}&body=${encodeURIComponent(restaurantShareText)}`
    : '';
  const restaurantWhatsappHref = restaurantShareText
    ? `https://wa.me/?text=${encodeURIComponent(restaurantShareText)}`
    : '';

  const getSimilarWines = (sourceWine: ScannedWine, sourceIndex: number) =>
    scannedWines
      .map((candidate, candidateIndex) => ({
        wine: candidate,
        index: candidateIndex,
        score: candidateIndex === sourceIndex ? 0 : calculateWineSimilarity(sourceWine, candidate),
      }))
      .filter((candidate) => candidate.index !== sourceIndex && candidate.score >= 50)
      .sort((a, b) => {
        const compatibilityDelta = (b.wine.compatibilidad ?? 0) - (a.wine.compatibilidad ?? 0);
        if (compatibilityDelta !== 0) return compatibilityDelta;
        return b.score - a.score;
      })
      .slice(0, 2);

  const openWineDetail = (index: number, opener?: HTMLElement) => {
    const focus = detailFocusRef.current;
    if (focus.active && !focus.open) {
      focus.generation += 1;
      focus.opener = opener ?? null;
      focus.open = true;
    }
    dismissDetectionNotice();
    setHighlightedWineIndex(index);
    setSelectedPinIndex(index);
  };

  const openAiRimForWine = (wine: ScannedWine) => {
    const wineDescription = [
      wine.nombre,
      wine.productor,
      wine.anada,
      wine.region,
      wine.pais,
      wine.uvas?.join(', '),
    ].filter(Boolean).join(' · ');

    navigate(`/inteligencia-liquida?function=wine-fit&wine=${encodeURIComponent(wineDescription)}`);
  };

  // 139: `addPage` (iOS, «Añadir otra página») reads another photo and appends its wines to the current list.
  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>, addPage = false) => {
    const file = e.target.files?.[0];
    if (!file) return;
    // 141: on iOS a photo waits in the tray, so a list of several pages is photographed first and read in one go.
    // «Analizar la carta» comes back here with the whole tray. A PDF, «Añadir otra página» and the deterministic
    // fixture QA build (its journeys deliver one file and expect the list) are read at once, as before.
    const batch = trayRun141.current; trayRun141.current = null; if (isNative) link210.cancel(); // 210: a link still opening does not come later over this photo
    if (!batch && isNative && !addPage && !isMatchrimFixtureQaEnabled && file.type.startsWith('image/')) {
      if (menuTrayFull141(trayRef141.current.length)) return;
      traySource141.current = e.target === cameraInputRef.current ? 'camera' : 'file';
      const next = addToMenuTray141(trayRef141.current, { file, url: URL.createObjectURL(file) });
      trayRef141.current = next; setTray141(next);
      return;
    }
    // 210: of a PDF only the first page was read, and nobody was told. With several, the person says which ones. Nothing is being read yet: the list,
    // the photos or the failed photo on screen stay as they are until there is something to read.
    if (isNative && !batch && !addPage && !isMatchrimFixtureQaEnabled && file.type === 'application/pdf') {
      scanAbortRef.current?.abort(); const controller = scanAbortRef.current = new AbortController(), input = e.target; let pages = 0;
      setConvertingPdf(true);
      try { pages = (await inspectRestaurantFile(file, controller.signal)).pageCount; }
      catch (failure) { if (!controller.signal.aborted && alive143.current) { const said = pdfSaid210(failure);
        if (scannedWines.length || trayRef141.current.length || preview || scanFeedback) toast.error(said, { duration: 9000 }); else { outcome198.current = 'failed'; setScanFeedback(said); } } }
      if (scanAbortRef.current !== controller || !alive143.current) return;
      setConvertingPdf(false);
      if (pages !== 1 || controller.signal.aborted) { if (pages > 1 && !controller.signal.aborted) link210.showPdf({ file, pages }); try { input.value = ''; } catch { /* it is not the field */ } return; }
    }
    if (trayRef141.current.length) clearTray141();
    if (isNative && !batch && !addPage && !isMatchrimFixtureQaEnabled) void dropTray216(user?.id ?? null); // another list instead of those photos
    const append = addPage && isNative && scannedWines.length > 0 && file.type.startsWith('image/');

    const isImage = file.type.startsWith('image/');
    const isPDF = file.type === 'application/pdf';

    if (!isImage && !isPDF) {
      toast.error("Por favor selecciona una imagen o PDF válido");
      return;
    }

    // Activar loader inmediatamente
    invalidateDetailFocus();
    dismissDetectionNotice();
    const noticeGeneration = detectionNoticeRef.current.generation;
    invalidateProfileRetry();
    // Once a second photo is tried, «Volver a leer la imagen» (which replaces the list) is no longer offered.
    if (append) setMenuPages139(pages => pages + 1);
    else { resetSaveBatch(); resetEstimates139(); }
    setLoading(true);
    // 196: a new reading is not the saved list that was open: saving it would have taken that list's place.
    if (!append) { fresh216(); setScannedWines([]); setOpened163(null); setKept198(null); setChanged198(false); setFailed198(false); setFrom210(null); }
    setScanFeedback(null);
    setFileType(isPDF ? 'pdf' : 'image');
    if (isNative && !append) {
      setRecoveryLayout('auto'); setRecoveryColumnSplit(50);
      // 134: filters and row state from the previous menu hid rows of the new one.
      setScanSortMode('compatibility'); setScanTypeFilter('all'); setScanRegionFilter('all'); setScanServiceFilter('all');
      setScanMinScore('all'); setScanMinConfidence('all'); setScanMaxPrice(''); setOnlyGood209(false); setOnlyWanted215(false);
      setEditingWineIndex(null); setExpandedWineActionsIndex(null); setHighlightedWineIndex(null); setImageZoom(1);
    }
    trackAppEvent("wine_menu_scan_started", {
      userId: user?.id,
      metadata: {
        file_type: isPDF ? "pdf" : "image",
        restaurant_name: restaurantName || null,
        has_matchrim_code: Boolean(matchrimCode),
        pairing_dish_name: pairingDishName || null,
        similar_wine_name: similarWineName || null,
      },
    });

    if (isPDF) {
      setConvertingPdf(true);
      setPreview(null); // Limpiar preview anterior
      await convertPdfToImage(file, noticeGeneration);
    } else {
      // Preparation owns the single read and its preview; a second unguarded
      // reader could publish the cancelled file after this session ended.
      setPreview(null);
      if (isNative) await readPages141(batch ?? [file], noticeGeneration, append);
      else
      await processFile(file, 'image', noticeGeneration, 'full', append);
    }
  };

  const convertPdfToImage = async (file: File, noticeGeneration: number, readMode: NativeMenuReadMode95 = 'full') => {
    if (isNative) {
      scanAbortRef.current?.abort();
      const controller = new AbortController();
      scanAbortRef.current = controller;
      lastScanInputRef.current = { file, type: 'pdf' };
      setNativeScanMetrics(null);
      try {
        const image = await renderRestaurantPage(file, 1, controller.signal);
        if (controller.signal.aborted || scanAbortRef.current !== controller || !detectionNoticeRef.current.active
          || detectionNoticeRef.current.generation !== noticeGeneration) return;
        setConvertingPdf(false);
        rendered197.current = image;
        await untilRead198(noticeGeneration, () => processFile(image, 'image', noticeGeneration, readMode));
      } catch (failure) {
        if (scanAbortRef.current !== controller || !detectionNoticeRef.current.active) return;
        outcome198.current = controller.signal.aborted ? 'cancelled' : 'failed';
        setScanFeedback(controller.signal.aborted ? 'Conversión cancelada. El PDF sigue disponible para reintentar.'
          : failure instanceof RestaurantDocumentError91 ? failure.message : nativeMenuScanFailure(failure));
      } finally {
        if (scanAbortRef.current === controller && detectionNoticeRef.current.active) { setLoading(false); setConvertingPdf(false); }
      }
      return;
    }
    try {
      toast.info("Convirtiendo PDF a imagen...");
      
      const arrayBuffer = await file.arrayBuffer();
      const pdfjsLib = await loadPdfJs();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      
      // Renderizar la primera página
      const page = await pdf.getPage(1);
      const viewport = page.getViewport({ scale: 2.0 }); // Escala 2x para mejor calidad
      
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      if (!context) throw new Error('No se pudo crear el contexto del canvas');
      
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      
      await page.render({
        canvasContext: context,
        viewport: viewport,
        canvas: canvas
      }).promise;
      
      // Convertir canvas a blob y luego a base64
      const blob = await new Promise<Blob>((resolve) => {
        canvas.toBlob((blob) => resolve(blob!), 'image/jpeg', 0.95);
      });
      
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64 = reader.result as string;
        setPreview(base64);
        setConvertingPdf(false);
        
        // Crear un archivo temporal con la imagen
        const imageFile = new File([blob], 'pdf-page.jpg', { type: 'image/jpeg' });
        await processFile(imageFile, 'image', noticeGeneration);
      };
      reader.readAsDataURL(blob);
      
    } catch (error) {
      console.error('Error converting PDF:', error);
      toast.error("Error al convertir el PDF. Por favor intenta con una imagen.");
      setLoading(false);
      setConvertingPdf(false);
    }
  };

  const processFile = async (file: File, type: 'image' | 'pdf', noticeGeneration: number, readMode: NativeMenuReadMode95 = 'full', append = false) => {
    const retained = isNative && readMode === 'failed-regions' ? partialMenuReadingRef.current : null;
    if (readMode === 'failed-regions' && (!retained || retained.file !== file || retained.ownerId !== (user?.id ?? null)
      || retained.failed.length === 0)) return;
    if (isNative && readMode !== 'failed-regions') { partialMenuReadingRef.current = null; setFailedRegionCount(0); }
    if (isNative) lastScanInputRef.current = { file, type };
    // 141: which photo of the list this read is, whether its rows replace the ones that photo already gave (a
    // retry of its unread parts) and whether the caller announces the result itself. A new list starts from page 0.
    const { page: page141, replacePage: replacePage141, quiet: quiet141, forget202 = false } = run141.current;
    if (isNative && !append && readMode !== 'failed-regions') reset141();
    pageCount141.current = Math.max(pageCount141.current, page141 + 1);
    // Mantener el loader activo durante todo el proceso real
    setLoading(true);
    if (!append) { setScannedWines([]); setLeft203(false); setOpened163(null); setKept198(null); setFrom210(null); setChanged198(false); setFailed198(false); if (isNative) resetEstimates139(); }
    setScanFeedback(null);
    setMenuQualityWarnings([]);
    scanAbortRef.current?.abort();
    const controller = new AbortController();
    scanAbortRef.current = controller;
    const nativeRun = isNative ? createMenuScanRun93({ signal: controller.signal,
      onChange: metrics => {
        if (scanAbortRef.current === controller && !controller.signal.aborted) setNativeScanMetrics(metrics);
      },
    }) : null;
    if (nativeRun) setNativeScanMetrics(nativeRun.snapshot());
    let outcome: 'completed' | 'failed' | 'cancelled' = 'failed', tooBlurred198 = false, profile202 = false;
    livePage202.current = page141;
    // 202: what has been read of this photo so far, in the order of its parts, and those still to come.
    const parts202: { tile: MenuScanTile; response: WineMenuScanResponse | null; settled: boolean }[] = []; let shown202 = false;
    if (isNative) reading203.current = { page: page141, file, before: retained?.successful ?? [], parts: parts202 };

    try {
      setScanPhase('quality');
      const prepared = await prepareImageForAnalysis(file, 2400, controller.signal, isNative ? NATIVE_IMAGE_PREPARATION_LIMITS : undefined);
      if (scanAbortRef.current !== controller || controller.signal.aborted) return;
      const base64File = prepared.dataUrl;
      setPreview(prepared.dataUrl);
      if (isNative) { setPreviewPage141(page141);
        setPagePhotos141(current => { const next = current.slice(); next[page141] = prepared.dataUrl; return next; }); }
      // 197: a PDF has no light, focus or reflections: «hay mucha luz» was said of a white page.
      setMenuQualityWarnings(isNative && rendered197.current === file ? prepared.quality.warnings.filter(warning => !/mucha luz|oscura|contraste|desenfocada/.test(warning)) : prepared.quality.warnings);
      if (controller.signal.aborted) return;
      if (shouldRejectTextAnalysis(prepared.quality)) {
        tooBlurred198 = true;
        setScanFeedback('La imagen es demasiado pequeña y desenfocada para leer la carta. Acerca la cámara o fotografía una sección con el texto enfocado.');
        if (append && !replacePage141 && (!isNative || wines141.current.length > 0)) toast.error('No hemos podido leer esa página. La lista se queda como estaba.');
        trackAppEvent('wine_menu_scan_quality_rejected', {
          userId: user?.id,
          metadata: {
            width: prepared.quality.width,
            height: prepared.quality.height,
            sharpness: prepared.quality.sharpness,
          },
        });
        return;
      }
      setScanPhase('ocr');
      if (nativeRun) { setScanPhase('profile'); nativeRun.phase('profile'); }
      const profileSnapshot = await loadMatchrimScanProfile(user?.id ?? null, controller.signal);
      if (controller.signal.aborted) return;
      const profile = profileSnapshot.profile;
      profile202 = Boolean(profile);
      setScanProfile(profileSnapshot);
      if (nativeRun) { setScanPhase('ocr'); nativeRun.phase('ocr'); }

      const invokeScan = async (tile: MenuScanTile, tileImage: string, attempt = 1): Promise<WineMenuScanResponse> => {
	        const payload = {
	          image: tileImage,
	          qa_fixture_name: `${file.name}:${tile.id}`,
	          scan_region: tile,
	          matchrimProfile: profile,
	          pairingDishName: pairingDishName || null,
	          similarWineName: similarWineName || null,
	        };
          if (nativeRun) return nativeRun.request(signal => invokeEdgeFunction<WineMenuScanResponse>('scan-wine-menu', payload, signal));
	        try {
	          return await invokeEdgeFunction<WineMenuScanResponse>('scan-wine-menu', payload, controller.signal);
	        } catch (error) {
	          if (error instanceof DOMException && error.name === 'AbortError') throw error;
	          const rawMessage = error instanceof Error ? error.message : String(error);
	          const isTransient = /non-2xx|fetch|network|timeout|error 5\d\d/i.test(rawMessage);
	          if (attempt < 2 && isTransient) {
	            await new Promise((resolve) => window.setTimeout(resolve, 1200));
	            return invokeScan(tile, tileImage, attempt + 1);
	          }
	          throw error;
	        }
      };

      const readLines202 = (found: WineMenuScanResponse | null) => (Array.isArray(found?.vinos) ? found.vinos as ScannedWine[] : [])
        // 197: «Cabernet Sauvignon» with its brand only in the printed text was taken for a heading and left out of the list.
        .map(wine => isNative && wine && !wine.productor ? { ...wine, nombre: menuName197({ ...wine, nombre: wine.nombre ?? '' }) } : wine)
        .filter(isNative ? isNativeWineMenuItem95 : isWineMenuItem).map(clearMenuManualPriceOrigin).map(normalizeScannedWine);
      const evidence202 = (wine: ScannedWine, catalog?: Parameters<typeof applyMenuWineEvidence>[2]) => { const evidence = applyMenuWineEvidence(wine, profile, catalog);
        return isNative && isLiteralWineStyle95(wine) ? nativeLiteralMenuEvidence95(evidence) : evidence; };
      // 202: each part of the photo shows its wines when it arrives; the last one joins them all below, as always. A photo
      // whose unread parts are asked again keeps its rows until that answer.
      const showSoFar202 = () => {
        const read = parts202.flatMap(({ tile, response }) => response ? [{ tile, response }] : []);
        if (!isNative || isMatchrimFixtureQaEnabled || readMode === 'failed-regions' || !read.length || parts202.every(part => part.settled)
          || scanAbortRef.current !== controller || controller.signal.aborted) return;
        try {
          const found = readSoFar202(read, MERGE202), rows = tagRows202(readLines202(found).map(wine => evidence202(wine)), page141);
          if (!rows.length) return;
          shown202 = true;
          const next = append ? rows.map(row => ({ ...row, pagina141: page141 })) : rows;
          setScannedWines(current => placeRows202(current, next, { page: page141, append, touched: touched202.current, merge: MERGE202 }));
        } catch (error) { console.warn('[Matchrim] partial list not shown', error); }
      };
      const part202 = async (tile: MenuScanTile, read: () => Promise<WineMenuScanResponse>) => {
        const part: (typeof parts202)[number] = { tile, response: null, settled: false }; parts202.push(part);
        try { const response = await read(); part.response = response; part.settled = true; showSoFar202(); return { tile, response }; } finally { part.settled = true; }
      };

      const fullTile = getFullMenuScanTile();
      const successfulTiles: MenuTileResult[] = [];
      const failedTiles: MenuScanTile[] = [];
      let failedTileCount = 0;
      let attemptedTileCount = 1;
      let fullFailure: unknown;
      const nativeInitialTiles = nativeRun && readMode === 'full' && !isMatchrimFixtureQaEnabled
        ? planNativeMenuInitialRead96(prepared.width, prepared.height) : [];
      if (nativeInitialTiles.length || (isNative && readMode !== 'full')) {
        const initialTiles = nativeInitialTiles.length ? nativeInitialTiles : retained?.failed ?? (recoveryLayout === 'auto'
          ? buildMenuScanTiles(prepared.width, prepared.height, 'unknown', { preserveRowContext: true })
          : menuRecoveryTiles95(prepared.width, prepared.height, recoveryLayout, recoveryColumnSplit));
        if (retained) successfulTiles.push(...retained.successful);
        attemptedTileCount = successfulTiles.length + initialTiles.length;
        const initial = await Promise.allSettled(initialTiles.map(tile => part202(tile, async () => invokeScan(tile, tile.id === 'full' ? base64File
            : await cropImageRegion(base64File, tile.box, 0, 1800, controller.signal)))));
        if (scanAbortRef.current !== controller || controller.signal.aborted) throw new DOMException('Aborted', 'AbortError');
        successfulTiles.push(...initial.flatMap(result => result.status === 'fulfilled' ? [result.value] : []));
        initial.forEach((result, index) => { if (result.status === 'rejected') failedTiles.push(initialTiles[index]); });
        failedTileCount += initial.filter(result => result.status === 'rejected').length;
        if (!successfulTiles.length) {
          const failure = initial.find(result => result.status === 'rejected');
          throw failure?.status === 'rejected' ? failure.reason : new Error('No se pudo leer ninguna zona');
        }
      } else try {
        successfulTiles.push({ tile: fullTile, response: await invokeScan(fullTile, base64File) });
      } catch (error) {
        if (controller.signal.aborted) throw error;
        // Native retries require an explicit user action, not another paid full-page pass.
        if (nativeRun) throw error;
        fullFailure = error;
        failedTileCount += 1;
      }
      const fullResponse = nativeInitialTiles.length
        ? successfulTiles.find(({ tile }) => tile.id === 'full')?.response : successfulTiles[0]?.response;
      const scanTiles = isMatchrimFixtureQaEnabled || nativeInitialTiles.length || (isNative && readMode !== 'full') ? []
        : nativeRun && fullResponse ? planNativeMenuRefinement93(prepared.width, prepared.height, fullResponse, { preserveRowContext: true })
          : !fullResponse || needsMenuRefinement(fullResponse)
            ? buildMenuScanTiles(prepared.width, prepared.height, fullResponse?.layout) : [];
      if (nativeRun && scanTiles.length) { setScanPhase('refinement'); nativeRun.phase('refinement'); }
      attemptedTileCount += scanTiles.length;
      if (nativeRun && scanTiles.length && fullResponse) parts202.push({ tile: fullTile, response: fullResponse, settled: true });
      const settledTiles = await Promise.allSettled(scanTiles.map((tile, at) => {
        const reading = part202(tile, async () => invokeScan(tile, await cropImageRegion(base64File, tile.box, 0, 1800, controller.signal)));
        if (at === scanTiles.length - 1) showSoFar202(); // the whole page is already read: it is shown while its parts are looked at closer
        return reading;
      }));
      if (controller.signal.aborted) throw new DOMException('Aborted', 'AbortError');
      successfulTiles.push(...settledTiles.flatMap((result) => result.status === 'fulfilled' ? [result.value] : []));
      settledTiles.forEach((result, index) => { if (result.status === 'rejected') failedTiles.push(scanTiles[index]); });
      if (successfulTiles.length === 0) {
        const firstFailure = settledTiles.find((result) => result.status === 'rejected');
        throw firstFailure?.status === 'rejected' ? firstFailure.reason : fullFailure ?? new Error('No se pudo analizar la carta');
      }
      failedTileCount += settledTiles.filter((result) => result.status === 'rejected').length;
      if (isNative) {
        partialMenuReadingRef.current = failedTiles.length ? { file, ownerId: user?.id ?? null,
          successful: successfulTiles, failed: failedTiles } : null;
        setFailedRegionCount(failedTiles.length);
        partials141.current[page141] = partialMenuReadingRef.current;
      }
      let data = resolveMenuTileResults(successfulTiles, { preserveNumericReferences: isNative, preserveServingFormats: isNative, preserveReadingAlternatives: isNative });
      if (!nativeRun && !isMatchrimFixtureQaEnabled && mayHaveUnreadMenuColumn({ ...data, layout: fullResponse?.layout }) && shouldRunRightFocusMenuScan(
        data.coverage?.status,
        data.vinos?.length ?? 0,
        successfulTiles.some(({ tile }) => tile.id === 'left')
          && successfulTiles.some(({ tile }) => tile.id === 'right'),
      )) {
        const focusTile = getRightFocusMenuScanTile();
        attemptedTileCount += 1;
        try {
          const focusImage = await cropImageRegion(base64File, focusTile.box, 0, 1800, controller.signal);
          successfulTiles.push({ tile: focusTile, response: await invokeScan(focusTile, focusImage) });
          data = resolveMenuTileResults(successfulTiles, { preserveNumericReferences: isNative, preserveServingFormats: isNative, preserveReadingAlternatives: isNative });
        } catch (error) {
          if (error instanceof DOMException && error.name === 'AbortError') throw error;
          failedTileCount += 1;
        }
      }
      if (failedTileCount > 0) {
        if (isNative) setMenuQualityWarnings(warnings => [...warnings,
          'No hemos podido leer toda la carta.']);
        data.coverage = {
          ...data.coverage,
          status: 'partial',
          notes: [
            ...(data.coverage?.notes ?? []),
            `${failedTileCount} de ${attemptedTileCount} regiones no terminaron; vuelve a analizar esa zona.`,
          ],
        };
      }

      setScanPhase('ranking');
      nativeRun?.phase('ranking');
      // 202: on the iPhone the list is on screen now and its sheets come afterwards, each to its row (see giveSheets202).
      const normalizedWines = isNative ? readLines202(data).map(wine => evidence202(wine)) : await mapWithConcurrency(
        readLines202(data),
        3,
        async (wine) => {
          if (controller.signal.aborted) throw new DOMException('Cancelled', 'AbortError');
          const catalog = !isMatchrimFixtureQaEnabled && isMenuIdentityConfirmed(wine)
            ? await awaitMenuCatalog(
              () => findWinerimWineForLabel({ name: wine.nombre, producer: wine.productor, vintage: wine.anada }),
              controller.signal,
            )
            : null;
          if (controller.signal.aborted) throw new DOMException('Cancelled', 'AbortError');
          return evidence202(wine, catalog?.wine);
        },
      );
      if (shown202) { // not under the finger
        const patience = performance.now() + 1500;
        while (!resting202() && performance.now() < patience && !controller.signal.aborted) await new Promise(resolve => window.setTimeout(resolve, 60));
        if (scanAbortRef.current !== controller) return;
      }
      // Only the rows the person touched stay of a photo that in the end has no wines.
      if (shown202 && !normalizedWines.length) setScannedWines(current => placeRows202(current, [], { page: page141, append, touched: touched202.current, merge: MERGE202 }));
      if (normalizedWines.length > 0) {
	      setScanPhase('ranking');
	        if (data.coverage?.status === 'partial') {
	          const expected = data.coverage.estimated_visible_wines;
	          // 139: on iOS «Cobertura parcial» appeared with all 19 lines read. Warn only when clearly fewer lines
	          // were read than the reader saw; unread zones keep their own notice above.
	          const nativeWarning = isNative ? menuCoverageWarning139(normalizedWines.length, expected) : null;
	          if (!isNative || nativeWarning) setMenuQualityWarnings((warnings) => [
	            ...warnings,
	            nativeWarning ?? (expected && expected > normalizedWines.length
                ? `Cobertura parcial: ${normalizedWines.length} de aproximadamente ${expected} líneas legibles.`
              : 'Cobertura parcial: revisa la imagen y vuelve a escanear la sección que falte.'),
	          ]);
	        }
        // 139: earlier pages keep their rows (and row numbers); their pins belonged to the previous photo.
        const before = append ? scannedWines.length : 0;
        const merged = append ? mergeMenuPages139<ScannedWine>(scannedWines.map(wine => ({ ...wine, posicion: null })), normalizedWines) : normalizedWines;
        // 141: each row keeps the photo it came from and its place on it. A retry of a photo's unread parts reads
        // that whole photo again: its rows are swapped only now that the new read is in, so a failed retry loses nothing.
        const settled202 = isMatchrimFixtureQaEnabled ? normalizedWines : normalizedWines.map(wine => wantsSheet202(wine) ? { ...wine, pendiente202: true as const } : wine);
        const tagged141 = (append ? settled202.map(wine => ({ ...wine, pagina141: page141 })) : settled202) as ScannedWine[];
        // 202: what the person had changed on a row while the rest was read stays on that row. Asking again by hand gives it up, as it says.
        if (forget202) { edited141.current.delete(page141);
          wines141.current.forEach(wine => { const key = rowKey202(wine); if (key !== null && rowPage202(wine) === page141) touched202.current.delete(key); }); }
        if (isNative) { const rows = tagRows202(tagged141, page141); reading203.current = null;
          setScannedWines(current => { const placed = placeRows202(current, rows, { page: page141, append, touched: touched202.current, merge: MERGE202 });
            return giveSheets202(placed, knownSheets202(placed, known202.current), profile, (wine, index) => giving202.current.keeps(wine, index)); }); }
        else setScannedWines(normalizedWines);
        setHasProfile(Boolean(profile));
        onScanComplete?.(normalizedWines.length);
        trackAppEvent("wine_menu_scan_completed", {
          userId: user?.id,
          metadata: {
            wines_detected: normalizedWines.length,
            has_profile: Boolean(data.has_profile),
            restaurant_name: restaurantName || null,
            pairing_dish_name: pairingDishName || null,
            similar_wine_name: similarWineName || null,
          },
        });

        if (restaurantSessionId) {
          const { error: sessionError } = await supabase
            .from('restaurant_matchrim_sessions')
            .update({
              menu_scan_used: true,
              wines_detected: normalizedWines.length,
            })
            .eq('id', restaurantSessionId);

          if (sessionError) {
            console.error('Error updating restaurant Matchrim session:', sessionError);
          }
        }

        if (detectionNoticeRef.current.active && detectionNoticeRef.current.generation === noticeGeneration
          && scanAbortRef.current === controller && !controller.signal.aborted && !quiet141) {
          const added = merged.length - before;
          detectionNoticeRef.current.id = toast.success(append ? added > 0 ? `${added} ${added === 1 ? 'vino añadido' : 'vinos añadidos'} a la lista` : 'Esa página no añade vinos nuevos'
            : isNative ? `${normalizedWines.length} ${normalizedWines.length === 1 ? 'vino leído' : 'vinos leídos'} en la carta`
            : `✨ ${normalizedWines.length} vinos detectados en la carta`);
        }
      } else if (append) {
        if (!replacePage141 && (!isNative || wines141.current.length > 0)) toast.info('No hemos encontrado vinos en esa página. La lista se queda como estaba.');
      } else {
        if (!shown202) setScannedWines([]);
        setScanFeedback(data?.vinos?.length
          ? 'He leído categorías o descripciones, pero no una referencia de vino verificable. Prueba con una foto más cercana que incluya el nombre y la bodega.'
          : "No he encontrado vinos claros en el documento. Prueba con una foto más cercana o con una sección más pequeña de la carta.");
        if (!isNative) toast.info("No se encontraron vinos en el documento");
      }
      outcome = 'completed';
    } catch (error) {
      if (scanAbortRef.current !== controller) return;
	    if (error instanceof DOMException && error.name === 'AbortError') {
      outcome = 'cancelled';
      if (scanAbortRef.current === controller) {
        setScanFeedback('Análisis cancelado. Puedes reintentarlo con la misma imagen o elegir otra.');
        // 202: stopped with wines on screen: they stay, their sheets are looked for, and the parts that were not read can be asked again.
        const missing = parts202.filter(part => !part.response).map(part => part.tile);
        if (shown202) {
          partials141.current[page141] = missing.length ? { file, ownerId: user?.id ?? null, successful: parts202.flatMap(({ tile, response }) => response ? [{ tile, response }] : []), failed: missing } : null;
          setScannedWines(current => current.map(wine => rowPage202(wine) === page141 && wantsSheet202(wine) ? { ...wine, pendiente202: true as const } : wine));
          setHasProfile(profile202);
        }
      }
	      return;
	    }
      console.error('Error processing file:', error);
      if (shown202) setScannedWines(current => placeRows202(current, [], { page: page141, append, touched: touched202.current, merge: MERGE202 }));
      const rawMessage = error instanceof Error ? error.message : 'Error al procesar el documento';
      const message = isNative ? nativeMenuScanFailure(error) : /scanline|scanlines/i.test(rawMessage)
        ? 'No he podido leer esta imagen correctamente. Repite la foto con más luz o sube la carta desde archivo'
        : /non-2xx|FunctionsHttpError|User not authenticated|auth/i.test(rawMessage)
          ? 'No he podido analizar esta carta ahora. Reintenta en unos segundos o prueba con una foto más cercana'
        : rawMessage;
      trackAppEvent("wine_menu_scan_failed", {
        userId: user?.id,
        metadata: {
          error: message,
          restaurant_name: restaurantName || null,
          pairing_dish_name: pairingDishName || null,
          similar_wine_name: similarWineName || null,
        },
      });
      setScanFeedback(isNative ? message : `${message}. Si la carta es grande, prueba a escanear solo una página o una sección con menos vinos.`);
      if (append && !replacePage141 && (!isNative || wines141.current.length > 0)) toast.error('No hemos podido leer esa página. La lista se queda como estaba.');
      if (!isNative) toast.error(message);
    } finally {
      if (nativeRun) {
        const metrics = nativeRun.finish(controller.signal.aborted ? 'cancelled' : outcome);
        console.info('matchrim.menu_scan.metrics', JSON.stringify(metrics));
      }
      outcome198.current = controller.signal.aborted ? 'cancelled' : tooBlurred198 ? 'blurred' : outcome;
      if (isNative && outcome === 'completed' && !driving141.current && !isMatchrimFixtureQaEnabled) { void dropTray216(owner198.current); if (append && !replacePage141) setBlurred198(count => Math.max(0, count - 1)); else if (!append) void dropFiles198('menu-unread', owner198.current); }
      if (scanAbortRef.current === controller) setLoading(false);
      if (isNative && scanAbortRef.current === controller && !driving141.current) setMissing141(pendingPages141());
    }
  };

  // 141: one wait for the whole list. Photos are read one after another into the same list; the parts of a photo
  // the reader left unread are asked again once, without a question, as the end of the same wait.
  const stopped141 = (generation: number) => Boolean(scanAbortRef.current?.signal.aborted) || !detectionNoticeRef.current.active
    || detectionNoticeRef.current.generation !== generation;
  const untilRead198 = async (generation: number, read: () => Promise<void>) => { const watch = watchAway198();
    try { await read(); if (outcome198.current !== 'failed' || !watch.away() || stopped141(generation)) return;
      await watch.back(); if (!stopped141(generation)) await read(); } finally { watch.stop(); } };
  const retryUnread198 = async () => {
    if (!unread198.length || loading || savingRef.current || driving141.current) return;
    if (isNative) link210.cancel(); // 211: a list still opening does not come in the middle; what was shared goes on waiting
    invalidateDetailFocus(); dismissDetectionNotice(); invalidateProfileRetry(); resetSaveBatch();
    setScanFeedback(null); setEditingWineIndex(null); setExpandedWineActionsIndex(null); setHighlightedWineIndex(null); setSelectedPinIndex(null);
    const files = unread198; setUnread198([]);
    await readPages141(files, detectionNoticeRef.current.generation, wines141.current.length > 0);
  };
  const readPages141 = async (files: File[], generation: number, append: boolean) => {
    const before = append ? wines141.current.length : 0, unread: File[] = []; let blurred = 0;
    // 202: stopped with wines on screen, they stay: the photos that were not read are said, and kept with the list.
    const waiting = append && files !== unread198 ? unread198 : [];
    const leftUnread202 = (rest: File[]) => { const left = [...waiting, ...unread, ...rest];
      if (!wines141.current.length || !detectionNoticeRef.current.active || detectionNoticeRef.current.generation !== generation) return;
      setUnread198(left); setBlurred198(count => count + blurred);
      if (!isMatchrimFixtureQaEnabled) void (left.length ? keepFiles198('menu-unread', owner198.current, left) : dropFiles198('menu-unread', owner198.current)); };
    driving141.current = true;
    try {
      for (let index = 0; index < files.length; index += 1) {
        const later = append || index > 0, page = later ? pageCount141.current : 0;
        if (index > 0) setMenuPages139(pages => pages + 1);
        setReading141({ index, total: files.length, finishing: false }); rest203.current = [...waiting, ...unread, ...files.slice(index + 1)];
        await untilRead198(generation, () => { run141.current = { page, replacePage: false, quiet: true }; return processFile(files[index], 'image', generation, 'full', later); });
        pageCount141.current = page + 1;
        if (stopped141(generation)) { leftUnread202(files.slice(partials141.current[page] || wines141.current.some(wine => rowPage202(wine) === page) ? index + 1 : index)); return; }
        if (outcome198.current === 'failed') unread.push(files[index]); else if (outcome198.current === 'blurred') blurred += 1;
        if (shouldAutoRetry141({ pending: partials141.current[page]?.failed.length ?? 0, retried: false, cancelled: false })) {
          setReading141({ index, total: files.length, finishing: true });
          run141.current = { page, replacePage: true, quiet: true };
          await processFile(files[index], 'image', generation, 'failed-regions', true);
          if (stopped141(generation)) { leftUnread202(files.slice(index + 1)); return; }
        }
      }
      // The last photo's rows reach the screen on the next paint: count after it.
      await new Promise(resolve => window.setTimeout(resolve, 80));
      if (stopped141(generation)) return;
      const total = wines141.current.length, added = total - before;
      if (left203) unread.unshift(...waiting); // not tried yet
      setUnread198(unread); setBlurred198(count => total ? (append ? count : 0) + blurred : 0); trayReading198.current = false;
      if (added > 0 && !unread.length && !blurred) setLeft203(left => left && (pendingPages141().length > 0 || unread198.length > 0)); // 203: the photo that was missing has been taken again
      if (!isMatchrimFixtureQaEnabled) { // with nothing read they go back to the tray; with something, they come back with the list
        void (unread.length && !total ? keepTray216(owner198.current, unread) : dropTray216(owner198.current));
        if (total) void (unread.length ? keepFiles198('menu-unread', owner198.current, unread) : dropFiles198('menu-unread', owner198.current)); }
      if (append && added === 0 && unread.length + blurred === files.length) return; // it has just been said that it could not be read
      if (!total) setScanFeedback(current => current ?? 'No he encontrado vinos claros en las fotos. Prueba con una foto más cercana o con una sección más pequeña de la carta.');
      else detectionNoticeRef.current.id = toast.success(append ? added > 0 ? `${added} ${added === 1 ? 'vino añadido' : 'vinos añadidos'} a la lista` : 'Esa página no añade vinos nuevos'
        : `${total} ${total === 1 ? 'vino leído' : 'vinos leídos'} en la carta`);
    } finally {
      driving141.current = false; run141.current = { page: 0, replacePage: false, quiet: false }; rest203.current = [];
      setReading141(null); setMissing141(pendingPages141());
    }
  };
  // 141: «Volver a intentar» asks again for what is still unread. It replaces the rows of that photo, so a person who
  // corrected one of them by hand is asked first; nobody else is.
  const retryMissing141 = async (keep203 = false) => {
    if (loading || savingRef.current || driving141.current) return;
    const pages = pendingPages141();
    if (!pages.length) { setMissing141([]); return; }
    if (isNative) link210.cancel();
    if (!keep203 && pages.some(page => edited141.current.has(page))
      && !await confirm135('Al leer lo que falta se perderán las correcciones que has hecho en esta carta.', { ok: 'Leer lo que falta' })) return;
    invalidateDetailFocus(); dismissDetectionNotice(); invalidateProfileRetry(); resetSaveBatch();
    setScanFeedback(null); setEditingWineIndex(null); setExpandedWineActionsIndex(null); setHighlightedWineIndex(null); setSelectedPinIndex(null);
    const generation = detectionNoticeRef.current.generation;
    driving141.current = true;
    try {
      for (const page of pages) {
        const partial = partials141.current[page];
        if (!partial) continue;
        partialMenuReadingRef.current = partial;
        setReading141({ index: 0, total: 1, finishing: true });
        run141.current = { page, replacePage: true, quiet: true, forget202: !keep203 }; rest203.current = unread198;
        await processFile(partial.file, 'image', generation, 'failed-regions', true);
        if (stopped141(generation)) return;
      }
      if (pendingPages141().length) toast.info('No hemos podido leer más. Prueba con otra foto de la parte que falta.');
      else toast.success('Lista actualizada');
    } finally {
      driving141.current = false; run141.current = { page: 0, replacePage: false, quiet: false };
      setReading141(null); setMissing141(pendingPages141());
    }
  };
  // 203: a list left half-way goes on from where it was, with what the person had corrected.
  const finishHalf203 = async () => {
    if (loading || savingRef.current || driving141.current) return;
    if (isNative) link210.cancel();
    const missed = pendingPages141().length > 0; await retryMissing141(true);
    if (!alive143.current || (scanAbortRef.current?.signal.aborted && (missed || pendingPages141().length))) return;
    if (unread198.length) await retryUnread198();
    if (alive143.current && !scanAbortRef.current?.signal.aborted) setLeft203(false);
  };
  const analyseTray141 = () => {
    const files = trayRef141.current.map(item => item.file);
    if (!files.length || loading) return;
    trayReading198.current = true; clearTray141();
    trayRun141.current = files;
    void handleFileSelect({ target: { files: [files[0]] } } as unknown as React.ChangeEvent<HTMLInputElement>);
  };
  // 210: the list behind a QR or a link opens as a saved one does: with no photo, and with everything one can do with a list.
  const openList210 = (wines: readonly ScannedWine[], from: Omit<From210, 'at'>) => {
    // The photos of another list, also those left unread, are not of this one. The profile already loaded stays while it is read again.
    const profile = scanProfile, at = Date.now(); clearScan(true); void dropTray216(user?.id ?? null); for (const kind of ['menu-half', 'menu-unread'] as const) void dropFiles198(kind, user?.id ?? null);
    openSaved163({ id: 'enlace210', at, place: { name: from.name || 'Carta' } as SavedMenu162['place'], wines: wines as unknown as Record<string, unknown>[] }, false); setFrom210({ ...from, at }); if (profile?.profile) { setScanProfile(profile); loadProfile203(); }
    window.setTimeout(() => window.scrollTo({ top: 0 }), 80); };
  const readPages210 = (files: File[]) => { if (!files.length || loading) return; if (trayRef141.current.length) clearTray141(); trayReading198.current = true; trayRun141.current = files;
    if (!isMatchrimFixtureQaEnabled) void keepTray216(user?.id ?? null, files); // 211: leaving before the first wine brings them back, as the photos of the tray
    void handleFileSelect({ target: { files: [files[0]] } } as unknown as React.ChangeEvent<HTMLInputElement>); };
  // 211: what came with «Compartir» goes when it has been opened. `sharing211`: which of them is being opened; what the link does is then said in its card and nowhere else.
  const shared211 = useWaitingList211(), [sharing211, setSharing211] = useState<string | null>(null), sharingNow211 = useRef<string | null>(null), aboutShared211 = (id: string | null) => { sharingNow211.current = id; setSharing211(id); };
  const arrived211 = () => { const id = sharingNow211.current; aboutShared211(null); if (id) dropShared211(id); };
  const opening210 = useListLink210({ userId: user?.id ?? null, onWinerim: list => { arrived211(); openList210(list.wines, { name: list.name, host: null, soldOut: list.soldOut, more: list.more }); }, onLines: (lines, host, more) => { arrived211(); openList210(lines, { name: restaurantName || '', host, soldOut: 0, more }); }, onPages: files => { if (loading) { aboutShared211(null); return; } arrived211(); readPages210(files); } }); // with another reading started meanwhile, it goes on waiting
  const link210 = { ...opening210, open: (...given: Parameters<typeof opening210.open>) => { aboutShared211(null); opening210.open(...given); }, showPdf: (...given: Parameters<typeof opening210.showPdf>) => { aboutShared211(null); opening210.showPdf(...given); }, cancel: () => { aboutShared211(null); opening210.cancel(); } };
  // Another thing shared while the one before was being opened: its pages, its error or its reading are not of the new one.
  const stopOpening211 = opening210.cancel, came211 = useRef(shared211?.id ?? null), otherPdf211 = Boolean(opening210.pdf || opening210.busy);
  useEffect(() => { const id = shared211?.id ?? null, before = came211.current, about = sharingNow211.current; if (id === before) return; came211.current = id;
    if (about ? about === id : !(id && otherPdf211)) return; // the pages of another PDF, open or still to come, would hide what has just been shared, and be taken for it
    sharingNow211.current = null; setSharing211(null); stopOpening211(); }, [shared211?.id, stopOpening211, otherPdf211]);
  const openShared211 = () => { if (!shared211 || loading || convertingPdf) return; aboutShared211(shared211.id); if (shared211.kind === 'link') opening210.open(shared211.link); else if (shared211.kind === 'pdf') opening210.openFile(signal => sharedPdf211(shared211, signal)); };
  // The photo of a list may be the photo of its QR: the phone looks at it by itself, without sending it.
  const lonePhoto210 = isNative && !isMatchrimFixtureQaEnabled && tray141.length === 1 ? tray141[0] : null;
  useEffect(() => { if (!lonePhoto210) return; const controller = new AbortController(), { url, file } = lonePhoto210; void listInPhoto210(file, controller.signal).then(code => { if (!controller.signal.aborted) setCode210({ url, code }); }); return () => controller.abort(); }, [lonePhoto210]);
  const removeTrayPhoto141 = (index: number) => { const item = trayRef141.current[index]; if (!item) return;
    URL.revokeObjectURL(item.url); const next = removeFromMenuTray141(trayRef141.current, index); trayRef141.current = next; setTray141(next); };
  const addTrayPhoto141 = () => { if (traySource141.current === 'camera') void openCamera133(cameraInputRef.current);
    else if (fileInputRef.current) { fileInputRef.current.value = ''; fileInputRef.current.click(); } };

  const retryNativeScan = (readMode: NativeMenuReadMode95) => {
    const input = lastScanInputRef.current;
    if (!input || loading || savingRef.current) return;
    // A saved list stays as it is, and what is read now is another reading; of one that is not, the new one takes its place.
    if (menu198) fresh216(); else again216.current = true;
    invalidateDetailFocus();
    dismissDetectionNotice();
    invalidateProfileRetry();
    resetSaveBatch();
    setScanFeedback(null);
    if (input.file.type === 'application/pdf') {
      setLoading(true); setConvertingPdf(true);
      void convertPdfToImage(input.file, detectionNoticeRef.current.generation, readMode);
    } else void processFile(input.file, input.type, detectionNoticeRef.current.generation, readMode);
  };

  const clearScan = (another = false) => {
    fresh216(); setLeft203(false); setOpened163(null); setKept198(null); setChanged198(false); setFailed198(false); setFrom210(null); link210.cancel();
    invalidateDetailFocus();
    dismissDetectionNotice();
    invalidateProfileRetry();
    scanAbortRef.current?.abort();
    lastScanInputRef.current = null;
    partialMenuReadingRef.current = null;
    setFailedRegionCount(0);
    clearTray141(); reset141(); setReading141(null);
    const back216 = waits216.current; if (back216 && !another) { waits216.current = back216.then ?? null; fillTray216(back216.data); }
    resetSaveBatch();
    resetEstimates139();
    setPreview(null);
    setScannedWines([]);
    setSavedWineKeys(new Set());
    setHasProfile(false);
    setScanProfile(null);
    setFileType(null);
    setConvertingPdf(false);
    setScanSortMode('compatibility');
    setScanTypeFilter('all');
    setScanRegionFilter('all');
    setScanServiceFilter('all');
    setScanMinScore('all');
    setScanMinConfidence('all');
    setScanMaxPrice('');
    setOnlyGood209(false); setOnlyWanted215(false);
    setEditingWineIndex(null);
    setExpandedWineActionsIndex(null);
    setHighlightedWineIndex(null);
    setScanFeedback(null);
    setMenuQualityWarnings([]);
    setNativeScanMetrics(null);
    setRecoveryLayout('auto');
    setRecoveryColumnSplit(50);
    setImageZoom(1);
    setSelectedPinIndex(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
  };

  const updateScannedWine = (index: number, given: Partial<ScannedWine>) => {
    const guesses211 = isNative && !('campos_inferidos' in given) ? scannedWines[index]?.campos_inferidos : null, told211 = guesses211?.length ? toldByHand211(guesses211, given) : null;
    const updates = guesses211 && told211 && told211.length < guesses211.length ? { ...given, campos_inferidos: told211 } : given;
    const boundIdentity = savedCardsRef.current.get(index)?.identity ?? pendingIdentitiesRef.current.get(index);
    const currentWine = scannedWines[index];
    if (currentWine) edited141.current.add(menuPage141(currentWine));
    if (boundIdentity && currentWine && menuCardIdentity({ ...currentWine, ...updates }) !== boundIdentity) {
      identityHoldsRef.current.add(index);
      setIdentityHoldIndexes(new Set(identityHoldsRef.current));
    }
    if (currentWine) { const next = updateMenuWineEvidence(currentWine, updates); touchRow202(currentWine, next); follow207(currentWine, next); }
    setScannedWines((currentWines) =>
      currentWines.map((wine, wineIndex) =>
        wineIndex === index ? updateMenuWineEvidence(wine, updates) : wine
      )
    );
  };

  const fixLine198 = (index: number, given: Partial<ScannedWine>) => { const wine = scannedWines[index]; if (!wine) return;
    const fix = fixListed211(wine, given) as Partial<ScannedWine>; // 211: of a wine chosen in the shop, what is corrected is what the list says
    if (sameWineLine198(wine, fix)) { const before = menuLineKey139(wine), after = menuLineKey139({ ...wine, ...fix }), chosen = hand197.get(before), match = estimates139.get(before), pick = picked139.get(before); // what the person chose or rejected is still said of this wine
      if (chosen) setHand197(current => new Map(current).set(after, chosen));
      if (chosen || (pick !== undefined && match)) { estimateRequested139.current.add(after); setEstimates139(current => new Map(current).set(after, chosen ? { kind: 'exact', estimate: chosen } : match!)); }
      if (pick !== undefined && match) setPicked139(current => new Map(current).set(after, pick));
      if (rejected178.has(before)) setRejected178(current => new Set(current).add(after)); }
    updateScannedWine(index, fix); };

  const getCompatibilityColor = (score: number) => {
    if (score >= 80) return "bg-green-500";
    if (score >= 60) return "bg-yellow-500";
    return "bg-red-500";
  };

  const getCompatibilityIcon = (score: number) => {
    if (score >= 80) return <CheckCircle className="h-5 w-5 text-green-600" />;
    if (score >= 60) return <AlertCircle className="h-5 w-5 text-yellow-600" />;
    return <AlertCircle className="h-5 w-5 text-red-600" />;
  };

  const getWineDecision = (wine: ScannedWine) => {
    if (isNative) {
      const result = nativeMenuWineAffinity(wine, scanProfile?.profile ?? null);
      const presentation = presentMenuAffinity(result.state === 'ready' ? result.score : null, result.state === 'ready',
        result.state === 'pending' ? result.description : null);
      return result.state === 'ready' ? { ...presentation, label: result.title,
        description: result.matches[0] ?? result.caution ?? 'Compara la ficha de este vino con tus gustos actuales.' } : presentation;
    }
    return presentMenuAffinity(wine.compatibilidad, wine.affinity_calibrated === true && Boolean(scanProfile?.profile),
      scanProfile?.source === 'unavailable' ? scanProfile.note : wine.razon);
  };
  const retryScanProfile = async () => {
    const ownerId = user?.id;
    if (!ownerId || loading || !scannedWines.length || profileRetryRef.current || !canRetryScanProfile(scanProfile)) return;
    const controller = new AbortController();
    profileRetryRef.current = controller;
    const generation = profileRetryLifetime.current.generation;
    const isCurrent = () => profileRetryLifetime.current.active && profileRetryLifetime.current.generation === generation
      && profileRetryLifetime.current.ownerId === ownerId && profileRetryRef.current === controller && !controller.signal.aborted;
    setRetryingProfile(true);
    try {
      const snapshot = await loadMatchrimScanProfile(ownerId, controller.signal);
      if (!isCurrent()) return;
      setScanProfile(snapshot);
      setHasProfile(Boolean(snapshot.profile));
      setScannedWines((current) => current.map((wine) => refreshMenuProfileAffinity(wine, snapshot.profile)));
    } catch {
      if (!isCurrent()) return;
      setScanProfile({ profile: null, source: 'unavailable', samples: null, status: 'base-error', note: 'No se pudo cargar tu perfil; afinidad pendiente.' });
      setHasProfile(false);
      setScannedWines((current) => current.map((wine) => refreshMenuProfileAffinity(wine, null)));
    } finally {
      if (isCurrent()) { profileRetryRef.current = null; setRetryingProfile(false); }
    }
  };
  const renderProfileRecovery = () => scanProfile && (
    <div role="status" aria-label="Estado del perfil del escáner" data-testid="scan-profile-recovery" className="mt-2 space-y-2 text-sm text-stone-600">
      <p data-testid="scan-profile-source">{retryingProfile ? 'Cargando perfil...' : isNative && scanProfile.status === 'ready'
        ? scanProfile.source === 'learned' ? 'Basado en tu test y en tus valoraciones.' : 'Basado en tu test de paladar.'
        : isNative && scanProfile.status === 'missing' ? null : scanProfile.note}</p>
      {user && canRetryScanProfile(scanProfile) && (
        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" variant="outline" className="min-h-11 gap-2" disabled={retryingProfile} onClick={retryScanProfile}>
            {retryingProfile ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
            Reintentar perfil
          </Button>
          {retryingProfile && <Button type="button" variant="ghost" size="icon" className="h-11 w-11" aria-label="Cancelar carga del perfil" title="Cancelar carga del perfil" onClick={invalidateProfileRetry}><X className="h-4 w-4" /></Button>}
        </div>
      )}
    </div>
  );
  const selectedPinDecision = selectedPinWine ? getWineDecision(selectedPinWine) : null;
  const selectedReadingEvidence = selectedPinWine && (
    <div className="matchrim-soft-surface mb-4 rounded-lg p-3 text-sm text-slate-600">
      {selectedPinWine.texto_fuente ? (
        <p><span className="font-semibold text-slate-900">{isNative ? 'Transcripción automática, sin verificar:' : 'Texto visible:'}</span> {selectedPinWine.texto_fuente}</p>
      ) : (
        <p>No hay una transcripción enlazada a esta fila. Productor, región y estilo pueden ser inferencias y requieren confirmación.</p>
      )}
      {selectedPinWine.dudas && selectedPinWine.dudas.length > 0 && (
        <p className="mt-1"><span className="font-semibold text-slate-900">Dudas:</span> {selectedPinWine.dudas.join(', ')}</p>
      )}
      {selectedPinWine.campos_inferidos && selectedPinWine.campos_inferidos.length > 0 && (
        <p className="mt-1"><span className="font-semibold text-slate-900">Datos inferidos:</span> {selectedPinWine.campos_inferidos.join(', ')}</p>
      )}
      {isNative && selectedPinIndex !== null && Boolean(selectedPinWine.lecturas_alternativas?.length) && (
        <div className="mt-3 min-w-0 space-y-3 border-t border-stone-300 pt-3">
          <p className="font-semibold text-stone-800">Otra lectura de esta zona, sin verificar</p>
          <p>Los recortes discrepan. Revisa la imagen antes de elegir un nombre; ninguna lectura confirma la botella.</p>
          {selectedPinWine.lecturas_alternativas.map(reading => (
            <div key={`${reading.tile.id}-${reading.rawIndex}`} className="min-w-0 space-y-2 break-words">
              <p className="font-medium">{reading.nombre}</p>
              <p>Productor leído, sin verificar: {reading.productor || 'No indicado'}</p>
              <p>{menuReadingSourceLabel96(reading.tile.id)} · Lectura {reading.rawIndex + 1}</p>
              <p>Transcripción alternativa, sin verificar: {reading.texto_fuente}</p>
              <Button type="button" variant="outline" className="h-auto min-h-[44px] max-w-full whitespace-normal px-[12px] py-[8px] text-left"
                disabled={loading || selectedPinWine.nombre === reading.nombre}
                onClick={() => updateScannedWine(selectedPinIndex, { nombre: reading.nombre, productor: null })}>
                Usar este nombre como edición manual
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
  // 139: a winery-only line: the wines of that winery with their score; picking one fixes the row.
  // 140: at most five, the one whose usual price is closest to the list's first, and never open by default.
  const pickChoice140 = (wine: ScannedWine, id: number) => { const key = menuLineKey139(wine); keepLine202(wine);
    setPicked139(current => new Map(current).set(key, id));
    setOpenChoices140(current => { const next = new Set(current); next.delete(key); return next; }); };
  const renderChoices140 = (wine: ScannedWine, options: readonly MenuOption140[]) => <div className="mt-2 min-w-0 space-y-2" data-testid="native-menu-range139">
    {shownMenuOptions140(options).map(option => <Button key={option.estimate.row.id} type="button" variant="outline"
      className="h-auto min-h-[44px] w-full min-w-0 justify-between gap-3 whitespace-normal px-[12px] py-[8px] text-left"
      onClick={() => pickChoice140(wine, option.estimate.row.id)}>
      <span className="min-w-0 break-words">{storeOptionName139(option.estimate)}
        {/* 209 (owner, 30-dic-2026): a price is only compared in favour of the restaurant. Above the usual one nothing is said, here either. */}
        {typeof option.estimate.typicalPrice === 'number' && option.estimate.typicalPrice >= (menuBottlePrice140(wine) ?? 0) && <span className="block text-xs font-normal text-stone-500">Suele costar unos {Math.round(option.estimate.typicalPrice)} €</span>}</span>
      <span className="shrink-0 font-semibold text-red-900">≈{option.score}/100</span>
    </Button>)}
  </div>;
  const closedChoices140 = (wine: ScannedWine, label: string, options: readonly MenuOption140[]) => options.length > 0 && <details className="mt-2 min-w-0">
    <summary className="flex min-h-[44px] cursor-pointer items-center text-sm font-medium text-red-900">{label}</summary>
    {renderChoices140(wine, options)}
  </details>;
  // 202: what the person said of a wine that has no sheet yet, above why it has none.
  const renderWineAffinityExplanation = (wine: ScannedWine, bare = false) => { const body = renderAffinity202(wine, bare); if (!isNative) return body; const verdict = verdict139(wine), own = ownOf202(wine, verdict);
    return own?.state && (verdict.kind === 'range' || verdict.kind === 'mismatch' || verdict.kind === 'none' || verdict.kind === 'loading') ? <><div className="mb-3 rounded-2xl bg-gradient-to-b from-stone-200 to-stone-50 px-4 py-5 text-center" data-testid="native-menu-own202"><OwnFigure202 own={own} calculated={null} /></div>{body}</> : body; };
  const renderAffinity202 = (wine: ScannedWine, /** 210: under its facts, which already show the bottle and the name. */ bare = false) => {
    const decision = getWineDecision(wine);
    if (isNative) {
      // 139: a line without a verified sheet shows its store estimate, labelled as such, instead of «Primero,
      // confirmemos el vino». The verified path above it is untouched.
      const verdict = verdict139(wine);
      // 140: a wine the list price points at is shown like an exact one, saying why, with the others one tap away.
      if (verdict.kind === 'estimate' || verdict.kind === 'likely') { const { row } = verdict.estimate; return <div className="min-w-0" data-testid="native-menu-estimate139">
        {verdict.kind === 'likely' && <p className="mb-3 text-sm font-medium leading-6 text-stone-800" data-testid="native-menu-likely140">{menuLikelyText140(verdict)}</p>}
        {!bare && <div className="flex min-w-0 flex-wrap items-start gap-4">
          {row.photo && <NativeWinePhoto98 src={row.photo} name={storeOptionName139(verdict.estimate)} type={row.type || wine.tipo} className="h-[144px] w-[88px]" />}
          <div className="min-w-[min(100%,10rem)] flex-1"><p className="break-words text-base font-semibold leading-6 text-stone-950">{storeOptionName139(verdict.estimate)}</p>
            <p className="mt-1 break-words text-sm text-stone-600">{[row.winery, row.region].filter(Boolean).join(' · ')}</p></div>
        </div>}
        <div className="mt-3"><NativeAffinitySummary kind206={verdict.estimate.row.type || wine.tipo} named207={{ name: storeOptionName139(verdict.estimate), producer: verdict.estimate.row.winery, vintage: wine.anada }} own={ownOf202(wine, verdict)} result={storeAffinity139(profile139, verdict.estimate.attributes)} /></div>
        <p className="mt-3 text-xs leading-5 text-stone-500">Estimación con los datos de la tienda de Winerim.</p>
        {verdict.kind === 'estimate' && verdict.chosen && <Button type="button" variant="ghost" className="mt-1 h-auto min-h-[44px] whitespace-normal px-0 text-left text-sm font-medium text-red-900 underline underline-offset-4"
          onClick={() => setPicked139(current => { const next = new Map(current); next.delete(menuLineKey139(wine)); return next; })}>Elegir otro vino de esta bodega</Button>}
        {verdict.kind === 'likely' && closedChoices140(wine, '¿Es otro? Elegir', verdict.options)}
        {verdict.kind === 'estimate' && !verdict.chosen && <Button type="button" variant="ghost" data-testid="menu-reject178" className="mt-1 h-auto min-h-[44px] whitespace-normal px-0 text-left text-sm font-medium text-red-900 underline underline-offset-4"
          onClick={() => { keepLine202(wine); setRejected178(current => new Set(current).add(menuLineKey139(wine))); }}>¿No es este vino? Quitar la nota</Button>}
      </div>; }
      if (verdict.kind === 'range') return <section className="min-w-0 border-y border-stone-200 py-4" aria-label="Cuánto encaja contigo" data-testid="native-menu-range-detail139">
        <h4 className="text-lg font-semibold leading-6 text-slate-950">{menuVerdictText139(verdict)}</h4>
        <p className="mt-2 text-sm leading-6 text-stone-600">La carta solo indica la bodega. Elige el vino y te decimos cuánto encaja contigo.</p>
        {closedChoices140(wine, 'Elegir el vino', verdict.options)}
        <p className="mt-3 text-xs leading-5 text-stone-500">Estimación con los datos de la tienda de Winerim.</p>
      </section>;
      // 140: «– Syrah» with no Syrah of that winery in the store: its other wines are not offered as if they were it.
      if (verdict.kind === 'mismatch') return <section className="min-w-0 border-y border-stone-200 py-4 text-sm" data-testid="native-menu-mismatch140">
        <h4 className="text-base font-semibold text-slate-950">{menuVerdictText139(verdict)}</h4>
        <p className="mt-2 leading-6 text-stone-600">No significa que no te vaya a gustar. Puedes buscarlo tú mismo aquí abajo.</p>
        {closedChoices140(wine, 'Ver otros vinos de la bodega', verdict.options)}
      </section>;
      if (verdict.kind === 'loading') return <p role="status" className="flex items-center gap-2 border-y border-stone-200 py-4 text-sm text-stone-700"><Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />Buscando en Winerim…</p>;
      if (verdict.kind === 'none') return <section className="min-w-0 border-y border-stone-200 py-4 text-sm" data-testid="native-menu-none139">
        <h4 className="text-base font-semibold text-slate-950">{rejected178.has(menuLineKey139(wine)) ? 'Hemos quitado la nota: no era el mismo vino' : 'No lo hemos encontrado en Winerim'}</h4>
        <p className="mt-2 leading-6 text-stone-600">No significa que no te vaya a gustar. Puedes buscarlo tú mismo aquí abajo.</p>
        {rejected178.has(menuLineKey139(wine)) && <Button type="button" variant="ghost" data-testid="menu-unreject178" className="mt-1 h-auto min-h-[44px] whitespace-normal px-0 text-left text-sm font-medium text-red-900 underline underline-offset-4"
          onClick={() => setRejected178(current => { const next = new Set(current); next.delete(menuLineKey139(wine)); return next; })}>Sí era este vino. Volver a mostrar la nota</Button>}
      </section>;
      return <NativeAffinitySummary kind206={wine.tipo} named207={{ name: wine.nombre, producer: wine.productor, vintage: wine.anada }} own={ownOf202(wine, verdict)} result={nativeMenuWineAffinity(wine, scanProfile?.profile ?? null)} />;
    }
    return decision.state === 'pending' ? (
      <div role="status" aria-label={`Estado de afinidad de ${wine.nombre}`} className="matchrim-soft-surface rounded-lg p-3 text-sm text-stone-600">
        <p className="font-medium text-stone-800">Afinidad pendiente</p>
        <p className="mt-1 leading-5">{decision.description}</p>
        <p className="mt-1 leading-5">No es un resultado negativo ni significa que este vino no te guste.</p>
      </div>
    ) : (
      <AffinityExplanation
        profile={scanProfile?.profile ?? null}
        wineKey={`${wine.nombre}-${wine.productor ?? ''}-${wine.anada ?? 'nv'}`}
        score={decision.score}
        identificationConfidence={wine.confidence}
        attributes={wine.atributos}
        sensorySource={wine.sensorySource ?? 'inference'}
        catalogIdentityLinked={Boolean(wine.originalSheet?.detailVerified)}
      />
    );
  };
  // 139: on iOS the manual search for a verified sheet stays available, closed, under the verdict.
  const wrapLookup139 = (pending: boolean, children: ReactNode) => isNative && pending
    ? <details className="my-3 min-w-0 text-sm" data-testid="native-menu-lookup139">
      <summary className="min-h-11 cursor-pointer py-3 font-medium text-stone-700">Más formas de buscarlo</summary>
      <div className="min-w-0">{children}</div>
    </details> : children;
  const renderOptionalNativePanel = (kind: 'comparison' | 'filters', title: string, children: ReactNode) => isNative
    ? <details ref={kind === 'comparison' ? comparisonPanelRef : undefined} className={fold204} data-testid={`native-menu-${kind}`}>
      <summary className={foldHead204}><span className="min-w-0">{title}</span><ChevronRight aria-hidden="true" className={foldMark204} /></summary>
      <div className={kind === 'comparison' ? 'min-w-0 pt-2 [html.matchrim-accessibility-text_&_label]:flex-wrap [html.matchrim-accessibility-text_&_label]:px-[12px] [html.matchrim-accessibility-text_&_label>span]:basis-full' : 'min-w-0 pt-2'}>{children}</div>
    </details> : children;

  // 140: `winerim` is the name and winery Winerim knows the line as (exact or likely store match). Only those two
  // words are saved over the capitals of the list: no store flavour data, score or training flag travels with them.
  const saveScannedWine = async (wine: ScannedWine, index: number, status: 'wishlist' | 'tasted', favorite = false,
    winerim: { nombre: string; productor: string } | null = null) => {
    if (isNative && isLiteralWineStyle95(wine)) {
      toast.info('Identifica primero la botella concreta para guardarla en Bodega.');
      return;
    }
    if (!user) {
      toast.error("Inicia sesión para guardar vinos");
      navigate(buildAuthRedirectPath(`${location.pathname}${location.search}`));
      return;
    }

    const saveKey = `${favorite ? 'favorite' : status}-${wine.nombre}-${index}`;
    if (isNative && offline198()) { toast.error(unconfirmedRef.current.has(index) ? 'No hay conexión: todavía no podemos comprobar si se ha guardado. Prueba otra vez en un momento.' : 'Todavía no se ha guardado: no hay conexión. Prueba otra vez en un momento.'); return; }
    if (savingRef.current || !isNative && unconfirmedRef.current.has(index) || identityHoldsRef.current.has(index) || savedWineKeys.has(saveKey)) return;
    const ownerId = user.id;
    const generation = saveLifetime.current.generation;
    const isCurrent = () => saveLifetime.current.active && saveLifetime.current.generation === generation
      && saveLifetime.current.ownerId === ownerId;
    const markUnconfirmed = () => {
      unconfirmedRef.current.add(index);
      setUnconfirmedWineIndexes(new Set(unconfirmedRef.current));
      toast.warning(isNative ? 'No sabemos si se ha guardado. Toca otra vez y lo comprobamos.' : 'Guardado sin confirmar. Revisa Bodega antes de repetirlo.');
    };
    savingRef.current = true;
    let ended201: () => void = () => undefined;
    const identity = menuCardIdentity(wine);
    pendingIdentitiesRef.current.set(index, identity);
    setSavingWineKey(saveKey);

    try {
      const sensoryAttributes = normalizeAttributesTo5(wine.atributos);
      const evidence = menuSaveEvidence(wine, sensoryAttributes as Json);
      const priceSnapshot = menuPriceSnapshot(wine);
      // 212: whoever has tried a wine of the list on screen has not said that it was there; whoever wants to try it has seen it there.
      const seen212 = (isNative && status === 'wishlist' ? place212 : restaurantName) || null;
      const draftPayload = {
          user_id: ownerId,
          name: winerim?.nombre || wine.nombre,
          producer: winerim?.productor || wine.productor || null,
          vintage: wine.anada || (winerim ? harvest215(wine) : null), // 215: «Sei Solo 2021» is saved with the name of Winerim, which does not say the year
          region: wine.region || null,
          country: wine.pais || null,
          grape_varieties: wine.uvas || null,
          tasting_notes: wine.descripcion || wine.razon || null,
          status,
          is_favorite: favorite,
          matchrim_affinity: evidence.matchrim_affinity,
          sensory_attributes: evidence.sensory_attributes,
          use_for_profile_training: false,
          consumption_place: seen212,
          consumption_place_type: seen212 ? "restaurant" : null,
          price: menuFinancialPrice(priceSnapshot),
          place_details: {
            source: "menu_scanner",
            restaurant_session_id: restaurantSessionId || null,
            matchrim_code: matchrimCode || null,
            pairing_dish_name: pairingDishName || null,
            similar_wine_name: similarWineName || null,
            scanned_price: wine.precio ?? null,
            scanned_currency: normalizeScanCurrency(wine.moneda),
            menu_price_snapshot: priceSnapshot,
            menu_wine_evidence: evidence.trace,
            ...(isNative && wine.tipo ? { scanned_type: wine.tipo } : {}),
          } as Json,
        };
      if (isNative && wine.canonicalId && evidence.sensory_attributes) {
        const catalog = makeCellarCatalogEvidence(draftPayload, wine.canonicalId, sensoryAttributes);
        if (catalog) draftPayload.place_details = withCellarInitialAffinity({ ...draftPayload,
          place_details: { ...(draftPayload.place_details as Record<string, Json>), bodega_sensory_evidence: catalog } },
        scanProfile, 'saved');
      }
      const saved = savedCardsRef.current.get(index);
      if (saved && (saved.ownerId !== ownerId || saved.identity !== identity)) {
        identityHoldsRef.current.add(index);
        setIdentityHoldIndexes(new Set(identityHoldsRef.current));
        return;
      }
      if (isNative && !saved) { // 201: the list opened again does not remember what was saved from it
        ended201 = await turn201(wineLine201(ownerId, draftPayload.name));
        if (localAccount198() !== ownerId) return;
        const { data: mine, error: unread } = await readSoon200(() => supabase.from('user_wines').select('id,producer,vintage,status,rating,quantity,is_favorite,sensory_attributes,place_details,grape_varieties').eq('user_id', ownerId).eq('name', draftPayload.name).limit(200).retry(false));
        // Asked for before leaving: it is still saved, for whoever asked for it.
        if (localAccount198() !== ownerId) return;
        if (unread) { toast.error(!isCurrent() ? `No se ha guardado «${wine.nombre}»: no hay conexión.` : unconfirmedRef.current.has(index) ? 'No hay conexión: todavía no podemos comprobar si se ha guardado. Prueba otra vez en un momento.' : 'Todavía no se ha guardado: no hay conexión. Prueba otra vez en un momento.'); return; }
        // The red and the white of a house may have the same name: by the colour read on each line; without it, by the grapes; and what was
        // saved from another line of this list is another wine unless both say the same colour.
        const kind = colour200(wine.tipo), others = new Set([...savedCardsRef.current].flatMap(([line, card]) => line === index ? [] : [card.rowId]));
        const other = (row: { id: string; place_details: unknown; grape_varieties: string[] | null }) => { const own = row.place_details as Record<string, Json> | null, read = colour200(own?.wine_type) ?? colour200(own?.scanned_type), grapes = byGrapes200(row.grape_varieties);
          if (kind && read) return kind !== read; return others.has(row.id) || (kind === 'tinto' && grapes === 'blanco') || (kind === 'blanco' && grapes === 'tinto'); };
        const had = sameSaved196((mine ?? []).filter(row => !other(row) && !apart191({ place_details: { wine_type: wine.tipo } }, row)), draftPayload);
        if (had) { const change = { ...(status === 'tasted' && had.status === 'wishlist' ? { status: 'tasted' as const } : {}), ...(favorite && !had.is_favorite ? { is_favorite: true } : {}) };
          if (Object.keys(change).length) { const { error: failed } = await supabase.from('user_wines').update(change).eq('id', had.id).eq('user_id', ownerId); if (localAccount198() !== ownerId) return; if (failed) { toast.error(isCurrent() ? 'No se ha podido guardar. Toca otra vez.' : `No se ha podido guardar «${wine.nombre}». Míralo en Mis vinos.`); return; } }
          if (isCurrent()) { savedIn212(ownerId, change.status ?? had.status ?? 'collection'); unconfirmedRef.current.delete(index); setUnconfirmedWineIndexes(new Set(unconfirmedRef.current)); setSavedWineKeys(keys => new Set(keys).add(saveKey).add(`wishlist-${wine.nombre}-${index}`)); }
          toast.info(Object.keys(change).length ? `${draftPayload.name}: guardado` : 'Ya lo tenías en Mis vinos'); return; } }
      const changes = saved ? menuIntentChanges(saved, status, favorite) : null;
      if (saved && Object.keys(changes).length === 0) {
        setSavedWineKeys((keys) => new Set(keys).add(saveKey));
        return;
      }
      const payload = saved ? { ...saved.payload, ...changes } : draftPayload;
      const query = saved
        ? supabase.from("user_wines").update(changes).eq('id', saved.rowId).eq('user_id', ownerId)
        : supabase.from("user_wines").insert(draftPayload);
      const { data, error } = await query
        .select('id, user_id, name, producer, vintage, region, country, status, is_favorite, rating, price, place_details, sensory_attributes, matchrim_affinity, use_for_profile_training').single();
      if (!isCurrent()) { if (isNative && error && localAccount198() === ownerId) toast.error(`No sabemos si se ha guardado «${wine.nombre}». Míralo en Mis vinos.`); return; }
      if (error) {
        if (labelInsertErrorResult(error).status === 'rejected') toast.error('No se pudo guardar el vino');
        else markUnconfirmed();
        return;
      }
      if (!(saved ? confirmsMenuAction(data, payload, saved.rowId) : confirmsMenuInsert(data, payload)) || data.rating !== null) { markUnconfirmed(); return; }
      if (!saved && isNative && !confirmsCellarSaveEvidence(data, payload)) { markUnconfirmed(); return; }
      savedCardsRef.current.set(index, { rowId: data.id, ownerId, identity, payload });
      if (isNative) savedIn212(ownerId, payload.status);
      if (isNative) { unconfirmedRef.current.delete(index); setUnconfirmedWineIndexes(new Set(unconfirmedRef.current)); }
      if (identityHoldsRef.current.has(index)) return;

      setSavedWineKeys((currentKeys) => {
        const keys = new Set(currentKeys).add(`wishlist-${wine.nombre}-${index}`);
        if (payload.status === 'tasted') keys.add(`tasted-${wine.nombre}-${index}`);
        if (payload.is_favorite) keys.add(`favorite-${wine.nombre}-${index}`);
        return keys;
      });
      trackAppEvent("wine_saved", {
        userId: user.id,
        metadata: {
          source: "menu_scanner",
          status: payload.status,
          wine_name: wine.nombre,
          match: payload.matchrim_affinity,
          restaurant_name: restaurantName || null,
        },
      });
      toast.success(
        payload.is_favorite && payload.status !== 'tasted'
          ? `${payload.name} guardado en ${isNative ? 'Por probar' : 'Quiero Probar'} y Favoritos`
          : payload.status === 'wishlist'
          ? `${payload.name} guardado en ${isNative ? 'Por probar' : 'Quiero Probar'}`
          : `${payload.name} guardado en ${isNative ? 'Probados' : 'Ya Probados'}. Puntúalo para afinar tu Matchrim`
      );
    } catch (error) {
      if (!isCurrent()) { if (isNative && localAccount198() === ownerId) toast.error(`No sabemos si se ha guardado «${wine.nombre}». Míralo en Mis vinos.`); return; }
      console.error("Error saving scanned wine:", error);
      markUnconfirmed();
    } finally {
      ended201();
      if (isCurrent()) { pendingIdentitiesRef.current.delete(index); savingRef.current = false; setSavingWineKey(null); }
      else if (localAccount198() === ownerId) tellLate201();
    }
  };

  const saveWineToWishlist = (wine: ScannedWine, index: number) => saveScannedWine(wine, index, 'wishlist');
  const saveWineAsTasted = (wine: ScannedWine, index: number) => saveScannedWine(wine, index, 'tasted');
  const saveWineAsFavorite = (wine: ScannedWine, index: number) => saveScannedWine(wine, index, 'wishlist', true);

  const nativeResultPreview = isNative && Boolean(preview) && scannedWines.length > 0 && !loading && !convertingPdf;
  // 141: while photos wait in the tray the screen is only the tray; an earlier list comes back if the tray is emptied.
  // 210: the pages of a PDF go before the tray: the photo of its QR is still there. While a PDF is looked at or its pages are chosen, it is the only
  // thing on screen: what was there (a list, the ones kept) waits behind, untouched, and is back with the X.
  const pdfOpen210 = isNative && Boolean(link210.pdf) && !loading && !convertingPdf, onlyPdf210 = pdfOpen210 || (isNative && convertingPdf), trayOpen141 = isNative && tray141.length > 0 && !loading && !convertingPdf && !pdfOpen210;
  // 210: back from «¿Qué vais a comer?», the list comes first, and not the screen to photograph another one.
  const back210 = isNative && !pdfOpen210 && !opened163 && scannedWines.length > 0 && !preview && !loading && !convertingPdf && !trayOpen141 && (Boolean(from210) || new URLSearchParams(location.search).has('seguir'));
  const savedOnScreen197 = isNative && !pdfOpen210 && Boolean(opened163) && scannedWines.length > 0 && !preview && !loading && !convertingPdf && !trayOpen141;
  // 141: the photos that gave rows, each with its rows. A photo carries numbers only when the reader placed its wines.
  const photoPages141 = !isNative ? [] : Array.from(pagePhotos141, (src, page) => ({ src, page,
    rows: scannedWines.flatMap((wine, index) => menuPage141(wine) === page ? [{ wine, index }] : []) }))
    .filter(photo => photo.src && photo.rows.length > 0)
    .map(photo => ({ ...photo, reliable: menuPhotoReliable141(photo.rows.map(row => row.wine.posicion)) }))
    // 143: a photo the server did not place opens too when the phone found its lines. Every badge gets its spot here:
    // ending before the price, off the name, and moved sideways when the lines are closer than a badge is tall.
    .map(photo => {
      const device = photo.reliable ? null : devicePlaces143.get(photo.page) ?? null;
      // 145: on a real list the lines were closer together than a 28 pt badge is tall, so the numbers piled up over the
      // price column. When the phone placed the lines and they are that tight, the badge shrinks to the line pitch
      // and sits right after the wine's name: one per line, none on another. A line that is «one of several wines»
      // gets no badge on the photo (a «64–79» pill said nothing); the list below still offers the choice.
      const photoHeight = photoHeights143[photo.page] || 520;
      // 147: the pitch was taken from the wines that got a place, so on a real page (ten of twenty-two placed, two
      // columns) the lines looked far apart and the badges stayed large and spread over the gap before the prices.
      // The printed text's own height says how tight the page is: the badge is about one and a half lines tall.
      const heights = (device ?? []).flatMap(found => found ? [found.height] : []).sort((a, b) => a - b);
      const textPx = heights.length ? heights[Math.floor((heights.length - 1) / 2)] / 100 * photoHeight : MENU_BADGE_HEIGHT143;
      const compact = device !== null;
      const badgeHeight = compact ? Math.max(17, Math.min(MENU_BADGE_HEIGHT143, Math.round(textPx * 1.5))) : MENU_BADGE_HEIGHT143;
      const spots = !photo.reliable && !device ? [] : photo.rows.map(({ wine, index }, order) => {
        const badge = said202[index]?.kind === 'range' ? null : menuBadge141(said202[index]);
        if (!badge) return null;
        const width = compact ? 8 : badge.text.length > 2 ? MENU_BADGE_WIDTH143.range : MENU_BADGE_WIDTH143.score, found = device?.[order] ?? null;
        const place = found ? compact ? { right: 100 - Math.max(width + 1, Math.min(99, found.nameEnd + 1.5 + width)), top: Math.max(2, Math.min(98, found.y + found.height / 2)) }
          : menuBadgePlacement143(found, width) : device ? null : menuBadgePlacement141(wine.posicion, width);
        return place ? { ...place, width, nameEnd: found?.nameEnd ?? null } : null;
      });
      return { ...photo, reliable: photo.reliable || device !== null, badgeHeight145: badgeHeight, compact145: compact,
        places143: spreadMenuBadges143(spots, badgeHeight / photoHeight * 100) };
    });
  // 166: without the test the numbers on the photo carry no note: the photo stays in «Ver carta» and the way to the test comes first.
  const photosOpen141 = !loading && !convertingPdf && scanProfile?.status !== 'missing' && photoPages141.some(photo => photo.reliable);
  const renderMenuPreview = (image: ReactNode) => nativeResultPreview ? (
    <div className="min-w-0 space-y-[8px]" data-testid="native-menu-image-review">
      <div className="flex justify-end gap-[8px]">
        <Button type="button" variant="outline" size="icon" className="h-[44px] w-[44px] shrink-0 bg-white text-stone-900 hover:bg-stone-100"
          aria-label="Subir otra carta" title="Subir otra carta" onClick={() => {
            if (fileInputRef.current) { fileInputRef.current.value = ''; fileInputRef.current.click(); }
          }}><Upload aria-hidden="true" style={{ width: 20, height: 20 }} /></Button>
        <Button type="button" variant="destructive" size="icon" className="h-[44px] w-[44px] shrink-0"
          aria-label="Quitar carta" title="Quitar carta" onClick={() => clearScan()}>
          <X aria-hidden="true" style={{ width: 20, height: 20 }} />
        </Button>
      </div>
      <details className="group min-w-0" data-testid="native-menu-preview">
        <summary aria-label="Ver carta" className="flex min-h-[44px] cursor-pointer items-center gap-[8px] py-[8px] text-left text-sm font-semibold">
          <span aria-hidden="true">Ver carta</span><ChevronRight aria-hidden="true" className="ml-auto shrink-0 group-open:rotate-90" style={{ width: 20, height: 20 }} />
        </summary>
        <div className="min-w-0 pt-[8px]">{image}</div>
      </details>
    </div>
  ) : image;

  // 139: on a phone the answer is one row per wine. Comparing, filtering, editing and re-reading are the same
  // blocks as before; iOS shows them inside a single closed «Más opciones», the web keeps them in place.
  const menuTools139 = <>
              {(!isNative || scannedWines.length >= 2) && renderOptionalNativePanel('comparison', 'Comparar 2–5 vinos', <WineComparisonWorkspace
                wines={scannedWines.map((wine, index) => ({
                  id: `menu-row-${index}`,
                  ...menuWinePriceEvidence(wine),
                  name: wine.nombre,
                  producer: wine.productor,
                  region: wine.region,
                  affinity: isNative ? figure204[index]?.affinity ?? null : wine.compatibilidad,
                  ...(isNative ? { shown204: figure204[index]?.shown ?? null, place204: figure204[index]?.place ?? null, known204: figure204[index]?.known ?? false } : {}),
                  ...(isNative && said202[index]?.own202 ? { personalRating: ratingOfState202(said202[index].own202!.state), personal202: said202[index].own202 } : {}),
                  confidence: wine.confidence,
                  identityConfirmed: isMenuIdentityConfirmed(wine),
                  attributes: wine.sensorySource === 'catalog' && isMenuIdentityConfirmed(wine) && wine.atributos ? {
                    body: wine.atributos.potencia,
                    acidity: wine.atributos.acidez,
                    sweetness: wine.atributos.dulzura,
                    tannin: wine.atributos.taninos,
                    fruit: wine.atributos.afrutado,
                  } : null,
                }))}
              />)}

		          {renderOptionalNativePanel('filters', 'Filtrar y ordenar', <div className={isNative ? 'min-w-0 py-2' : 'matchrim-surface rounded-lg p-3'}>
		            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="scan-sort">Orden</Label>
                <Select value={scanSortMode} onValueChange={(value) => setScanSortMode(value as ScannedWineSortMode)}>
                  <SelectTrigger id="scan-sort">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="compatibility">{isNative ? 'Los que más encajan contigo' : 'Mejor match'}</SelectItem>
                    <SelectItem value="price-asc" disabled={!menuCurrency}>Precio menor</SelectItem>
                    <SelectItem value="price-desc" disabled={!menuCurrency}>Precio mayor</SelectItem>
                    <SelectItem value="name">Nombre</SelectItem>
                  </SelectContent>
                </Select>
              </div>
	              <div className="space-y-2">
	                <Label htmlFor="scan-type">Tipo</Label>
                <Select value={scanTypeFilter} onValueChange={setScanTypeFilter}>
                  <SelectTrigger id="scan-type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos los tipos</SelectItem>
                    {scannedWineTypes.map((type) => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
	                </Select>
	              </div>
	              <div className="space-y-2">
                <Label htmlFor="scan-region-filter">Región</Label>
	                <Select value={scanRegionFilter} onValueChange={setScanRegionFilter}>
	                  <SelectTrigger id="scan-region-filter"><SelectValue /></SelectTrigger>
	                  <SelectContent>
	                    <SelectItem value="all">Todas las regiones</SelectItem>
	                    {scannedWineRegions.map((region) => <SelectItem key={region} value={region}>{region}</SelectItem>)}
	                  </SelectContent>
	                </Select>
	              </div>
	              <div className="space-y-2">
	                <Label htmlFor="scan-service">Servicio</Label>
	                <Select value={scanServiceFilter} onValueChange={(value) => {
                    setScanMaxPrice('');
                    setScanServiceFilter(value);
                  }}>
	                  <SelectTrigger id="scan-service"><SelectValue /></SelectTrigger>
	                  <SelectContent>
	                    <SelectItem value="all">Copa o botella</SelectItem>
	                    <SelectItem value="copa">Por copa</SelectItem>
	                    <SelectItem value="botella">Por botella</SelectItem>
	                  </SelectContent>
	                </Select>
	              </div>
	              <div className="space-y-2">
                <Label htmlFor="scan-min-score">{isNative ? 'Cuánto encaja contigo' : 'Afinidad mínima'}</Label>
	                <Select value={scanMinScore} onValueChange={setScanMinScore}>
	                  <SelectTrigger id="scan-min-score"><SelectValue /></SelectTrigger>
	                  <SelectContent>
	                    <SelectItem value="all">{isNative ? 'Todos' : 'Cualquier afinidad'}</SelectItem>
	                    <SelectItem value="60">{isNative ? '60 o más' : '60% o más'}</SelectItem>
	                    <SelectItem value="75">{isNative ? '75 o más' : '75% o más'}</SelectItem>
	                    {isNative && <SelectItem value={String(STYLE210)}>80 o más, muy de tu estilo</SelectItem>}
	                    <SelectItem value="85">{isNative ? '85 o más' : '85% o más'}</SelectItem>
	                  </SelectContent>
	                </Select>
	              </div>
	              {!isNative && <div className="space-y-2">
	                <Label htmlFor="scan-min-confidence">Señal de identidad</Label>
	                <Select value={scanMinConfidence} onValueChange={setScanMinConfidence}>
	                  <SelectTrigger id="scan-min-confidence"><SelectValue /></SelectTrigger>
	                  <SelectContent>
	                    <SelectItem value="all">Cualquier confianza</SelectItem>
	                    <SelectItem value="0.5">50% o más</SelectItem>
	                    <SelectItem value="0.7">70% o más</SelectItem>
	                    <SelectItem value="0.85">85% o más</SelectItem>
	                  </SelectContent>
	                </Select>
	              </div>}
	              <div className="space-y-2">
                <Label htmlFor="scan-max-price">Precio máximo{menuCurrency ? ` (${menuCurrency})` : isNative ? (noPrices204 ? ' (la carta no los trae)' : listPriceFormat ? ' (no vemos la moneda)' : someFormat204(scannedWines.map(menuWinePriceEvidence)) ? ' (elige antes copa o botella)' : ' (la carta no dice si es por copa o por botella)') : listPriceFormat ? ' (moneda pendiente)' : ' (formato pendiente)'}</Label>
                <Input
                  id="scan-max-price"
                  value={menuCurrency ? scanMaxPrice : ''}
                  disabled={!menuCurrency}
                  onChange={(event) => setScanMaxPrice(event.target.value)}
                  inputMode="decimal"
                  placeholder="Sin límite"
                />
              </div>
            </div>
		          </div>)}
  </>;
  const menuSheets139 = (
	            <details className={isNative ? 'group/fold min-w-0 rounded-2xl border border-stone-200 bg-white' : 'rounded-lg border border-stone-200 bg-white'}>
	              <summary ref={isNative ? fullActionsSummaryRef : undefined} className={isNative ? `${foldHead204} px-4 [html.matchrim-accessibility-text_&]:px-[12px]` : 'flex min-h-12 cursor-pointer items-center px-4 py-3 text-sm font-semibold text-slate-900'}>{isNative ? <><span className="min-w-0">Guardar o corregir un vino</span><ChevronRight aria-hidden="true" className={foldMark204} /></> : 'Ver fichas completas y acciones'}</summary>
	              <div className="divide-y divide-stone-100 border-t border-stone-100">
			              {visibleScannedWines.map(({ wine, index }) => {
			                const isEditing = editingWineIndex === index;
			                const similarWines = getSimilarWines(wine, index);
			                  const wishlistSaveKey = `wishlist-${wine.nombre}-${index}`;
			                  const tastedSaveKey = `tasted-${wine.nombre}-${index}`;
			                  const favoriteSaveKey = `favorite-${wine.nombre}-${index}`;
			                  const wineDecision = getWineDecision(wine);

			                return (
			                  <div key={`menu-row-${index}-actions`}>
			                    <button
			                      type="button"
			                      className="flex min-h-14 w-full items-center justify-between gap-3 px-4 py-3 text-left hover:bg-stone-50"
			                      aria-expanded={expandedWineActionsIndex === index}
			                      aria-controls={`wine-actions-${index}`}
			                      onClick={() => setExpandedWineActionsIndex((current) => current === index ? null : index)}
			                    >
			                      <span className="min-w-0">
			                        <span className="block truncate text-sm font-semibold text-slate-950">{index + 1}. {wine.nombre}</span>
			                        <span className="block truncate text-xs text-slate-500">{wine.productor || (isNative ? '' : 'Identidad parcial')}</span>
			                      </span>
			                      <span className="shrink-0 text-xs font-medium text-red-900">Editar y guardar</span>
			                    </button>
			                    {expandedWineActionsIndex === index && (
			                    <div id={`wine-actions-${index}`} className={isNative ? 'min-w-0 bg-white' : "bg-stone-50 p-2 sm:p-3"}>
			              <Card
		                className={isNative ? 'min-w-0 rounded-none border-0 bg-transparent shadow-none' : `overflow-hidden rounded-lg transition ${
		                  highlightedWineIndex === index ? 'ring-2 ring-red-700 ring-offset-2' : ''
		                }`}
	              >
	                <CardContent className="p-0">
                    <div className={isNative ? 'min-w-0 border-b border-stone-200 px-[12px] py-[12px] text-stone-950' : "border-b border-white/10 matchrim-ink-panel px-3 py-4 text-white sm:px-5"}>
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
	                          {!isNative && <p className="text-xs font-semibold uppercase tracking-wide text-white/55">Ficha de carta</p>}
	                          <h4 className="mt-1 break-words text-xl font-bold leading-tight">{wine.nombre}</h4>
	                          {wine.productor && (
	                            <p className={isNative ? 'mt-1 break-words text-sm text-stone-600' : "mt-1 break-words text-sm text-white/68"}>{wine.productor}</p>
	                          )}
	                          {!isNative && <Badge variant="outline" className="mt-3 border-white/15 bg-white/10 text-white">
	                            {wineDecision.label}
	                          </Badge>}
	                        </div>
                        {!isNative && wineDecision.score !== null && (
                          <div className="shrink-0 rounded-md bg-white px-3 py-2 text-center text-red-950">
                            <div className="text-2xl font-bold leading-none">≈{wineDecision.score}{isNative ? '/100' : '%'}</div>
	                            <div className="mt-1 text-[10px] font-semibold uppercase text-red-900/70">Encaje</div>
	                          </div>
	                        )}
                      </div>
                    </div>
                    <div className={isNative ? 'min-w-0 p-[12px] [&_p]:break-words' : "p-3 sm:p-6 [&_p]:break-words"}>
                      {isNative && <div className="mb-[16px]">{renderWineAffinityExplanation(wine)}</div>}
	                  <div className="flex flex-col gap-4 lg:flex-row">
	                    {/* Wine Info */}
	                    <div className="flex-1 space-y-3">
	                      <div className={isNative ? 'flex min-w-0 flex-col gap-2' : 'flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between'}>
	                        <div className={isNative ? 'min-w-0 w-full' : 'min-w-0'}>
                            <p className="text-sm font-medium text-muted-foreground">
                              {[wine.region, wine.pais, wine.anada].filter(Boolean).join(' · ') || 'Origen por confirmar'}
                            </p>
	                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className={isNative ? 'h-auto min-h-[44px] w-full min-w-0 gap-[8px] whitespace-normal px-[12px] py-[8px] [&_svg]:shrink-0' : 'h-auto min-h-11 max-w-full gap-2 self-start whitespace-normal [&_svg]:shrink-0'}
                          onClick={() => setEditingWineIndex(isEditing ? null : index)}
                        >
                          <Edit3 className="h-4 w-4" />
                          {isEditing ? 'Cerrar edición' : 'Editar'}
                        </Button>
                        {isNative && scannedWines.length >= 2 && <Button
                          type="button"
                          variant="outline"
                          className="h-auto min-h-[44px] w-full min-w-0 gap-[8px] self-start whitespace-normal px-[12px] py-[8px]"
                          onClick={returnToComparison}
                        >
                          <ArrowUp aria-hidden="true" className="shrink-0" style={{ width: 20, height: 20 }} />
                          Ir al comparador
                        </Button>}
                      </div>

                      {isEditing && (
                        <div className={isNative ? 'matchrim-native-menu-editor-body matchrim-soft-surface rounded-lg p-0 sm:p-4' : 'matchrim-soft-surface rounded-lg p-0 sm:p-4'}>
                          <div className="grid gap-3 md:grid-cols-2">
                            <div className="space-y-1.5 md:col-span-2">
                              <Label htmlFor={`scan-name-${index}`}>Nombre</Label>
                              <Input
                                id={`scan-name-${index}`}
                                value={wine.nombre}
                                onChange={(event) => updateScannedWine(index, { nombre: event.target.value })}
                              />
                            </div>
                            <div className="space-y-1.5">
                              <Label htmlFor={`scan-producer-${index}`}>Productor</Label>
                              <Input
                                id={`scan-producer-${index}`}
                                value={wine.productor || ''}
                                onChange={(event) => updateScannedWine(index, { productor: event.target.value || null })}
                              />
                            </div>
                            <div className="space-y-1.5">
                              <Label htmlFor={`scan-vintage-${index}`}>Añada</Label>
                              <Input
                                id={`scan-vintage-${index}`}
                                value={wine.anada?.toString() || ''}
                                inputMode="numeric"
                                onChange={(event) => updateScannedWine(index, { anada: parseNullableNumber(event.target.value) })}
                              />
                            </div>
                            <div className="space-y-1.5">
                              <Label htmlFor={`scan-region-${index}`}>Región</Label>
                              <Input
                                id={`scan-region-${index}`}
                                value={wine.region || ''}
                                onChange={(event) => updateScannedWine(index, { region: event.target.value || null })}
                              />
                            </div>
                            <div className="space-y-1.5">
                              <Label htmlFor={`scan-country-${index}`}>País</Label>
                              <Input
                                id={`scan-country-${index}`}
                                value={wine.pais || ''}
                                onChange={(event) => updateScannedWine(index, { pais: event.target.value || null })}
                              />
                            </div>
                            <div className="space-y-1.5">
                              <Label htmlFor={`scan-type-${index}`}>Tipo</Label>
                              <Input
                                id={`scan-type-${index}`}
                                value={wine.tipo}
                                onChange={(event) => updateScannedWine(index, { tipo: event.target.value })}
                              />
                            </div>
                            <MenuPriceEditor wine={wine} index={index}
                              locked={Boolean(savedCardsRef.current.has(index) || pendingIdentitiesRef.current.has(index)
                                || unconfirmedWineIndexes.has(index) || identityHoldIndexes.has(index) || savingWineKey)}
                              onApply={(updated) => updateScannedWine(index, updated)} />
                            <div className="space-y-1.5 md:col-span-2">
                              <Label htmlFor={`scan-grapes-${index}`}>Uvas</Label>
                              <Input
                                id={`scan-grapes-${index}`}
                                value={wine.uvas?.join(', ') || ''}
                                onChange={(event) => updateScannedWine(index, {
                                  uvas: event.target.value.split(',').map((grape) => grape.trim()).filter(Boolean),
                                })}
                              />
                            </div>
                            <div className="space-y-1.5 md:col-span-2">
                              <Label htmlFor={`scan-description-${index}`}>Notas</Label>
                              <Textarea
                                id={`scan-description-${index}`}
                                value={wine.descripcion || ''}
                                onChange={(event) => updateScannedWine(index, { descripcion: event.target.value || null })}
                                rows={3}
                              />
                            </div>
                          </div>
	                        </div>
	                      )}

                      <div className="flex flex-wrap gap-2">
                        {wine.anada && (
                          <Badge variant="outline">{wine.anada}</Badge>
                        )}
                        {wine.region && (
                          <Badge variant="outline">{wine.region}</Badge>
                        )}
                        {wine.pais && (
                          <Badge variant="outline">{wine.pais}</Badge>
                        )}
                        <Badge variant="secondary" className="capitalize">{wine.tipo}</Badge>
                        {wine.precio !== null && (
                          <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">
                            {wine.precio_manual_asignacion ? manualMenuPriceLines(wine).join(' · ') : formatPrice(wine.precio, wine.moneda)}
                          </Badge>
                        )}
                      </div>

                      {wine.uvas && wine.uvas.length > 0 && (
                        <div>
                          <span className="text-xs text-muted-foreground">Variedades: </span>
                          <span className="text-sm font-medium">{wine.uvas.join(', ')}</span>
                        </div>
                      )}

	                      {wine.descripcion && (
	                        <p className="text-sm text-muted-foreground leading-relaxed">
	                          {wine.descripcion}
	                        </p>
	                      )}

	                      {!isNative && <div className={`rounded-lg border p-3 text-sm leading-6 ${wineDecision.className}`}>
	                        <p className="font-semibold">{wineDecision.label}</p>
	                        <p className="mt-1">{wineDecision.description}</p>
	                      </div>}

	                    </div>

	                    {!isNative && wineDecision.score !== null && (
	                      <div className="matchrim-soft-surface flex flex-col justify-center gap-3 rounded-lg p-4 lg:min-w-[170px]">
                          <div className="flex items-center gap-2">
                            {getCompatibilityIcon(wineDecision.score)}
                            <span className="text-sm font-semibold">Encaje conmigo</span>
                          </div>
                          <div>
                            <div className="text-3xl font-bold">≈{wineDecision.score}{isNative ? '/100' : '%'}</div>
                            <div className={`mt-2 h-2 w-full rounded-full ${getCompatibilityColor(wineDecision.score)}`} />
                          </div>
                          <p className="text-xs leading-5 text-muted-foreground">
                            Calculado contra tu perfil Matchrim, no contra popularidad general.
                          </p>
	                      </div>
	                    )}
	                  </div>

		                  {!isNative && <div className="mt-4">
		                    {renderWineAffinityExplanation(wine)}
		                  </div>}

	                  {similarWines.length > 0 && (
	                    <div className="mt-4 rounded-lg border border-red-100 bg-red-50/70 p-3">
	                      <p className="text-sm font-semibold text-red-950">Fichas de estilo parecido en esta carta</p>
                          <p className="mt-1 text-xs text-red-900">Comparación de cinco atributos de fichas Winerim; no es afinidad personal.</p>
	                      <div className="mt-2 grid gap-2 sm:grid-cols-2">
	                        {similarWines.map(({ wine: similarWine, index: similarIndex, score }) => (
	                          <button
	                            key={`${similarWine.nombre}-${similarIndex}-similar`}
	                            type="button"
	                            className="matchrim-pressable rounded-md border bg-white p-3 text-left text-sm shadow-sm hover:border-red-300 hover:bg-red-50"
		                            onClick={(event) => openWineDetail(similarIndex, event.currentTarget)}
	                          >
	                            <div className="flex items-start justify-between gap-2">
	                              <span className="font-medium text-red-950">{similarWine.nombre}</span>
		                              {getWineDecision(similarWine).score !== null && (
	                                <Badge className="shrink-0 bg-red-800 hover:bg-red-800">
		                                  ≈{getWineDecision(similarWine).score}%
	                                </Badge>
	                              )}
	                            </div>
	                            <p className="mt-1 text-xs text-muted-foreground">
                              {menuWineSimilarityBand(score)}
	                            </p>
	                          </button>
	                        ))}
	                      </div>
	                    </div>
		          )}
                        {similarWines.length === 0 && <p id={`menu-similarity-pending-${index}`} className="mt-4 break-words text-sm text-slate-600">
                          {menuWineSimilarityUnavailable(wine, scannedWines.filter((_, candidateIndex) => candidateIndex !== index))}
                        </p>}

                        {unconfirmedWineIndexes.has(index) && (
                          <p role="status" className="mt-4 text-sm text-amber-900">{isNative ? 'No sabemos si se ha guardado. Toca otra vez y lo comprobamos.' : 'Guardado sin confirmar. Revisa Bodega antes de repetirlo.'}</p>
                        )}
                        {identityHoldIndexes.has(index) && (
                          <p role="status" className="mt-4 text-sm text-amber-900">Identidad editada; el guardado anterior no se modifica. Revisa la identificación en Bodega.</p>
                        )}
			                {isNative && isLiteralWineStyle95(wine) && <p role="status" className="mt-4 text-sm text-stone-700">Esta carta indica un estilo, no la botella. Corrige la identificación con su nombre y bodega antes de guardarla.</p>}
			                  <div className={isNative ? 'mt-[16px] grid min-w-0 grid-cols-1 gap-[8px] [&>button]:h-auto [&>button]:min-h-[44px] [&>button]:min-w-0 [&>button]:whitespace-normal [&>button]:px-[12px] [&>button]:py-[10px] [&>button_svg]:shrink-0' : "mt-4 grid min-w-0 grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5 [&>button]:h-auto [&>button]:min-h-11 [&>button]:whitespace-normal [&>button]:py-2 [&>button_svg]:shrink-0"}>
		                    <Button
		                      onClick={() => saveWineToWishlist(wine, index)}
		                      disabled={isNative && isLiteralWineStyle95(wine) || Boolean(savingWineKey) || !isNative && unconfirmedWineIndexes.has(index) || identityHoldIndexes.has(index) || savedWineKeys.has(wishlistSaveKey)}
		                      variant="outline"
		                      className="gap-2"
		                    >
		                      {savedWineKeys.has(wishlistSaveKey) ? (
		                        <CheckCircle className="h-4 w-4 text-green-600" />
		                      ) : savingWineKey === wishlistSaveKey ? (
		                        <Loader2 className="h-4 w-4 animate-spin" />
		                      ) : (
		                        <BookmarkPlus className="h-4 w-4" />
		                      )}
		                      {savedWineKeys.has(wishlistSaveKey) ? 'Guardado' : isNative ? 'Por probar' : 'Quiero Probar'}
		                    </Button>
			                    <Button
			                      onClick={() => saveWineAsTasted(wine, index)}
			                      disabled={isNative && isLiteralWineStyle95(wine) || Boolean(savingWineKey) || !isNative && unconfirmedWineIndexes.has(index) || identityHoldIndexes.has(index) || savedWineKeys.has(tastedSaveKey)}
			                      variant="outline"
		                      className="gap-2"
		                    >
		                      {savedWineKeys.has(tastedSaveKey) ? (
		                        <CheckCircle className="h-4 w-4 text-green-600" />
		                      ) : savingWineKey === tastedSaveKey ? (
		                        <Loader2 className="h-4 w-4 animate-spin" />
		                      ) : (
		                        <CheckCircle className="h-4 w-4" />
		                      )}
			                      {savedWineKeys.has(tastedSaveKey) ? 'Guardado' : 'Lo he probado'}
			                    </Button>
			                    <Button
			                      onClick={() => saveWineAsFavorite(wine, index)}
			                      disabled={isNative && isLiteralWineStyle95(wine) || Boolean(savingWineKey) || !isNative && unconfirmedWineIndexes.has(index) || identityHoldIndexes.has(index) || savedWineKeys.has(favoriteSaveKey)}
			                      variant="outline"
			                      className="gap-2"
			                    >
			                      {savedWineKeys.has(favoriteSaveKey) ? (
			                        <CheckCircle className="h-4 w-4 text-green-600" />
			                      ) : savingWineKey === favoriteSaveKey ? (
			                        <Loader2 className="h-4 w-4 animate-spin" />
				                      ) : (
				                        <Heart className="h-4 w-4" />
				                      )}
				                      {savedWineKeys.has(favoriteSaveKey) ? 'Favorito' : 'Añadir favorito'}
				                    </Button>
                        <Button
                          type="button"
                          variant="outline"
                          className="gap-2"
                          onClick={(event) => openWineDetail(similarWines[0]?.index ?? index, event.currentTarget)}
                          disabled={similarWines.length === 0}
                          aria-describedby={similarWines.length === 0 ? `menu-similarity-pending-${index}` : undefined}
                        >
	                          <ScanLine className="h-4 w-4" />
	                          Ver parecidos
	                        </Button>
		                    <Button
		                      type="button"
		                      variant="outline"
	                      className="gap-2"
	                      onClick={() => openAiRimForWine(wine)}
	                    >
	                      <Sparkles className="h-4 w-4" />
                          Consultar afinidad
		                    </Button>
		                  </div>
                    </div>
		                </CardContent>
			              </Card>
			                    </div>
			                    )}
			                  </div>
                );
	              })}
		              </div>
		            </details>
  );
  const menuReRead139 = isNative && menuPages139 === 1 && lastScanInputRef.current && !loading && <details className={fold204}>
            <summary className={foldHead204}><span className="min-w-0">Volver a leer la foto</span><ChevronRight aria-hidden="true" className={foldMark204} /></summary>
            <div className="min-w-0 space-y-[12px] py-[12px]">
              <p className="text-sm text-stone-600">La nueva lectura sustituirá a la actual.</p>
              <MenuRecoveryControls95 layout={recoveryLayout} columnSplit={recoveryColumnSplit} image={preview}
                disabled={Boolean(savingWineKey)} onLayout={setRecoveryLayout} onColumnSplit={setRecoveryColumnSplit}
                onRead={() => retryNativeScan('regions')} />
            </div>
          </details>;

  return (
    <div className="space-y-6">
      {isNative && shared211 && !onlyPdf210 && <SharedListCard211 shared={shared211} link={sharing211 === shared211.id ? opening210 : null} signedIn={Boolean(user)} wait={loading || savingWineKey !== null}
        replaces={trayRef141.current.length > 0 ? 'photos' : !scannedWines.length ? null : menu198 && !stale198 ? 'list' : 'unsaved'} onOpen={openShared211} onSignIn={() => navigate(buildAuthRedirectPath(SHARED_LIST_ROUTE211))}
        onDrop={() => { if (sharing211) link210.cancel(); dropShared211(shared211.id); }} />}
      {isMatchrimFixtureQaEnabled && (
        <div role="status" className="rounded-lg border-l-4 border-amber-500 bg-amber-50 px-3 py-2 text-sm text-amber-950">
          QA local: respuestas deterministas. Este build valida el flujo, no la precisión del OCR.
        </div>
      )}
      {(restaurantName || matchrimCode) && (
        <div className="matchrim-ink-panel rounded-lg p-4 text-white shadow-sm">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            {restaurantName && (
              <span className="font-medium">
                Restaurante: {restaurantName}
              </span>
            )}
            {matchrimCode && (
              <Badge variant="outline" className="border-white/20 bg-white/10 text-white">
                Código {matchrimCode}
              </Badge>
            )}
          </div>
          <p className="mt-2 text-sm text-white/70">
            {dishContext
              ? `Esta carta se analizará contra tu perfil Matchrim y el plato: ${dishContext}.`
              : similarWineContext
                ? `Esta carta se analizará para encontrar vinos parecidos a ${similarWineContext} que también encajen contigo.`
                : 'Esta carta se analizará contra tu perfil Matchrim para ordenar las mejores opciones.'}
          </p>
        </div>
      )}

      {/* 197 (owner's iPhone): a saved list opened again did not say whose it was: the card to upload another one came first. */}
      {savedOnScreen197 && opened163 && <section className="min-w-0 rounded-2xl bg-white p-4 text-left ring-1 ring-stone-200" aria-labelledby="opened-menu197" data-testid="menu-opened197">
        <div className="flex min-w-0 items-start gap-3 [html.matchrim-accessibility-text_&]:flex-wrap">
          <h2 id="opened-menu197" className="min-w-0 flex-1 text-xl font-bold leading-7 text-stone-950 [overflow-wrap:anywhere]">Carta de {opened163.place.name}</h2>
          <button type="button" className="flex min-h-11 shrink-0 items-center text-sm font-semibold text-red-900 underline underline-offset-4" onClick={() => clearScan()} data-testid="menu-close197">Cerrar</button>
        </div>
        <p className="mt-1 text-sm leading-5 text-stone-600 [overflow-wrap:anywhere]">Guardada el {new Date(opened163.at).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}{opened163.place.address ? ` · ${opened163.place.address}` : ''}. Los vinos y los precios pueden haber cambiado.</p>
        <MapLinks163 place={opened163.place} />
      </section>}
      {history216 && !menu198 && scannedWines.length > 0 && !loading && <section className="min-w-0 rounded-2xl bg-white p-4 text-left ring-1 ring-stone-200" aria-labelledby="menu-history216" data-testid="menu-history216">
        <div className="flex min-w-0 items-start gap-3 [html.matchrim-accessibility-text_&]:flex-wrap">
          <h2 id="menu-history216" className="min-w-0 flex-1 text-xl font-bold leading-7 text-stone-950 [overflow-wrap:anywhere]">{history216.name ? `Carta de ${history216.name}` : 'Carta de tu historial'}</h2>
          <button type="button" className="flex min-h-11 shrink-0 items-center text-sm font-semibold text-red-900 underline underline-offset-4" onClick={() => clearScan()}>Cerrar</button>
        </div>
        <p className="mt-1 text-sm leading-5 text-stone-600">La leíste el {new Date(history216.at).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}. Los vinos y los precios pueden haber cambiado.</p>
      </section>}
      {from210 && back210 && <section className="min-w-0 rounded-2xl bg-white p-4 text-left ring-1 ring-stone-200" aria-labelledby="menu-from210" data-testid="menu-from210">
        <div className="flex min-w-0 items-start gap-3 [html.matchrim-accessibility-text_&]:flex-wrap">
          <h2 id="menu-from210" className="min-w-0 flex-1 text-xl font-bold leading-7 text-stone-950 [overflow-wrap:anywhere]">{fromTitle210(from210)}</h2>
          <button type="button" className="flex min-h-11 shrink-0 items-center text-sm font-semibold text-red-900 underline underline-offset-4" onClick={() => clearScan()} data-testid="menu-from-close210">Cerrar</button>
        </div>
        <p className="mt-1 text-sm leading-5 text-stone-600 [overflow-wrap:anywhere]">{fromWords210(from210, scannedWines.some(wine => wine.precio || wine.precios?.botella || wine.precios?.copa))}</p>
      </section>}

      {/* 203: a photo that could not be read said so under itself, off the screen, and offered to read the same photo again or
          choose a file, never to take another one. It says what happened and what to do first, above the photo. */}
      {isNative && scanFeedback && scannedWines.length === 0 && !loading && !onlyPdf210 && !trayOpen141 && (() => {
        const how = unread198.length > 0 ? 'failed' : outcome198.current, again = <Button type="button" variant={how === 'blurred' || how === 'completed' ? 'default' : 'outline'} className={`h-auto min-h-12 w-full gap-2 whitespace-normal ${how === 'blurred' || how === 'completed' ? 'bg-red-900 text-white hover:bg-red-950' : 'bg-white'}`}
          data-testid="menu-photo-again203" onClick={() => void openCamera133(cameraInputRef.current)}><Camera aria-hidden="true" className="shrink-0" style={{ width: 20, height: 20 }} />Hacer otra foto</Button>;
        return <Card className="rounded-lg border-amber-200 bg-amber-50" data-testid="menu-failed203">
          <CardContent className="flex flex-col gap-3 p-4">
            <div role="status">
              <p className="text-lg font-semibold leading-6 text-amber-950">{how === 'blurred' ? 'La foto ha salido desenfocada' : how === 'completed' ? `No vemos vinos en ${fileType === 'pdf' ? 'el PDF' : 'la foto'}` : how === 'cancelled' ? 'Has parado la lectura' : unread198.length > 1 ? 'No hemos podido leer las fotos' : 'No hemos podido leer la carta'}</p>
              <p className="mt-1 text-sm leading-5 text-amber-900">{how === 'blurred' ? 'No se lee la letra. Acércate, espera a que enfoque y hazla otra vez. Si la carta es grande, hazla en varias fotos.'
                : how === 'cancelled' ? `${fileType === 'pdf' ? 'El PDF' : 'La foto'} sigue aquí: puedes leerl${fileType === 'pdf' ? 'o' : 'a'} cuando quieras.` : unread198.length > 1 ? severalPhotosFailure204(scanFeedback, unread198.length) : scanFeedback}</p>
            </div>
            <div className="flex min-w-0 flex-col gap-2" data-testid="native-menu-retry-actions">
              {(how === 'blurred' || how === 'completed') && again}
              {how !== 'blurred' && (unread198.length > 1 ? <Button className="h-auto min-h-12 w-full gap-2 whitespace-normal bg-red-900 text-white hover:bg-red-950" data-testid="menu-unread-all198" onClick={() => void retryUnread198()}>
                <RefreshCw aria-hidden="true" className="shrink-0" style={{ width: 20, height: 20 }} />Reintentar las {unread198.length} fotos</Button>
              : lastScanInputRef.current && <Button variant={how === 'completed' ? 'outline' : 'default'} className={`h-auto min-h-12 w-full gap-2 whitespace-normal ${how === 'completed' ? 'bg-white' : 'bg-red-900 text-white hover:bg-red-950'}`} onClick={() => retryNativeScan('full')}>
                <RefreshCw aria-hidden="true" className="shrink-0" style={{ width: 20, height: 20 }} />{how === 'cancelled' ? 'Leer' : 'Reintentar'} {fileType === 'pdf' ? 'este PDF' : 'esta foto'}</Button>)}
              {how !== 'blurred' && how !== 'completed' && again}
              <Button variant="ghost" className="h-auto min-h-11 min-w-0 whitespace-normal" onClick={() => {
                if (fileInputRef.current) { fileInputRef.current.value = ''; fileInputRef.current.click(); }
              }}>Elegir otra imagen o PDF</Button>
              {how !== 'blurred' && unread198.length < 2 && lastScanInputRef.current && <MenuRecoveryControls95 layout={recoveryLayout} columnSplit={recoveryColumnSplit} image={preview}
                disabled={Boolean(savingWineKey)} onLayout={setRecoveryLayout} onColumnSplit={setRecoveryColumnSplit}
                onRead={() => retryNativeScan('regions')} />}
            </div>
          </CardContent>
        </Card>; })()}

      {/* Scanner Section */}
      <section aria-labelledby="wine-menu-upload-title" hidden={savedOnScreen197} {...(live202 || back210 || (half203 && !trayOpen141 && !onlyPdf210) ? { hidden: true } : {})}>
          <div className={trayOpen141 || pdfOpen210 ? "min-w-0 rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
            // 141: the wait is the screen, not a small dark box: it takes the height there is, with the card in the middle.
            : isNative && (loading || convertingPdf) ? "flex min-h-[calc(100dvh-16rem)] min-w-0 flex-col justify-center"
            : nativeResultPreview ? "matchrim-scan-stage min-w-0 rounded-lg p-[12px] text-left text-white" : preview || loading || convertingPdf
            ? "matchrim-scan-stage rounded-lg p-4 text-center text-white"
            : "rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:p-5"}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,application/pdf"
              onChange={handleFileSelect}
              className="hidden"
              disabled={loading}
            />
            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleFileSelect}
              className="hidden"
              disabled={loading}
            />
            {pdfOpen210 && link210.pdf ? <PdfPages210 key={`${link210.pdf.file.name}${link210.pdf.file.size}`} pdf={link210.pdf} onCancel={link210.cancel} onRead={files => { arrived211(); link210.cancel(); readPages210(files); }} /> : null}
            {isNative && <>
              <input ref={addCameraInputRef139} type="file" accept="image/*" capture="environment" onChange={event => void handleFileSelect(event, true)} className="hidden" disabled={loading} />
              <input ref={addFileInputRef139} type="file" accept="image/*" onChange={event => void handleFileSelect(event, true)} className="hidden" disabled={loading} />
            </>}

	            {trayOpen141 ? (
              <div className="min-w-0 space-y-4 text-left" data-testid="native-menu-tray141">
                <div className="min-w-0">
                  <h2 id="wine-menu-upload-title" className="text-lg font-bold text-slate-950">{menuTrayLabel141(tray141.length)}</h2>
                  <p className="mt-1 text-sm leading-5 text-slate-600">{menuTrayHint141(tray141.length)}</p>
                  {handed144 && <p role="status" className="mt-2 rounded-xl bg-emerald-50 px-3 py-2 text-sm leading-5 text-emerald-900" data-testid="menu-handed144">Tu foto es una carta de vinos, no una botella: la leemos como carta para decirte cuál pedir.</p>}
                </div>
                <ul className="flex min-w-0 gap-3 overflow-x-auto">
                  {tray141.map((item, index) => <li key={item.url} className="relative h-[112px] w-[84px] shrink-0">
                    <img src={item.url} alt={`Foto ${index + 1}`} className="h-full w-full rounded-md border border-slate-200 object-cover" />
                    <button type="button" aria-label={`Quitar la foto ${index + 1}`} className="matchrim-pressable absolute right-0 top-0 flex h-[44px] w-[44px] items-start justify-end p-[4px]"
                      onClick={() => removeTrayPhoto141(index)}>
                      <span className="flex h-[24px] w-[24px] items-center justify-center rounded-full bg-stone-950/85 text-white"><X aria-hidden="true" style={{ width: 14, height: 14 }} /></span>
                    </button>
                  </li>)}
                </ul>
                {lonePhoto210 && code210?.url === lonePhoto210.url && code210.code && <PhotoCode210 code={code210.code} link={link210} quiet={sharing211 !== null} />}
                <div className="grid min-w-0 grid-cols-1 gap-2">
                  <Button type="button" className={`matchrim-pressable h-auto min-h-12 gap-2 whitespace-normal ${lonePhoto210 && code210?.url === lonePhoto210.url && code210.code ? 'border border-slate-300 bg-white text-slate-950 hover:bg-slate-50' : 'bg-red-900 text-white hover:bg-red-800'}`} data-testid="native-menu-analyse141"
                    onClick={analyseTray141}>Analizar la carta</Button>
                  <Button type="button" variant="outline" className="matchrim-pressable h-auto min-h-12 gap-2 whitespace-normal border-slate-300 bg-white text-slate-950 hover:bg-slate-50"
                    disabled={menuTrayFull141(tray141.length)} onClick={addTrayPhoto141}><Camera className="h-4 w-4 shrink-0" aria-hidden="true" />Añadir otra foto</Button>
                </div>
              </div>
            ) : pdfOpen210 ? null : (preview || convertingPdf) && !loading && !(isNative && convertingPdf) ? renderMenuPreview(
	              <div className="space-y-4">
	                <div className="relative inline-block max-w-full">
		                  {preview ? (
		                    <>
			                    <div className="overflow-auto rounded-lg bg-black shadow-2xl ring-1 ring-white/10" style={{ maxHeight: '68vh' }}>
			                      <div ref={overlay.ref} className="relative origin-top-left" style={{ width: `${imageZoom * 100}%` }}>
		                        <img
		                          src={preview}
		                          alt="Carta con vinos marcados mediante numeros"
			                          className="block h-auto w-full object-contain opacity-95"
		                        />
			                        {menuPinClusters.map((cluster) => {
			                          const first = cluster.items[0].value;
			                          const clustered = cluster.items.length > 1;
			                          const active = cluster.items.some((item) => item.value.index === highlightedWineIndex);
			                          const names = cluster.items.map((item) => item.value.wine.nombre).join(', ');

			                          return (
			                            <button
			                              key={cluster.key}
			                              type="button"
			                              className={`absolute z-10 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-transparent transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
			                                active ? 'ring-2 ring-black/70' : ''
			                              }`}
			                              style={{ left: `${cluster.x}%`, top: `${cluster.y}%` }}
			                              aria-label={clustered
			                                ? `Grupo de ${cluster.items.length} vinos: ${names}`
			                                : `Vino ${first.index + 1}: ${first.wine.nombre}`}
			                              data-testid={clustered ? `wine-pin-cluster-${first.index + 1}` : `wine-pin-${first.index + 1}`}
			                              onClick={(event) => { if (isNative && clustered) setGroup204(cluster.items.map((item) => item.value.index)); else { setGroup204([]); openWineDetail(first.index, event.currentTarget); } }}
			                            >
			                              <span className={`flex h-7 min-w-7 items-center justify-center rounded-full px-1 text-[11px] font-bold shadow ring-1 ring-white ${
			                                active ? 'bg-amber-400 text-stone-950' : 'bg-stone-950 text-white'
			                              }`}>
			                                {clustered ? `+${cluster.items.length}` : first.index + 1}
			                              </span>
			                            </button>
			                          );
			                        })}
		                      </div>
		                    </div>
		                    {scannedWines.length > 0 && (
		                      <div className="absolute bottom-2 right-2 z-20 flex gap-1 rounded-md bg-stone-950/90 p-1 shadow">
		                        <Button type="button" size="icon" variant="ghost" className="h-11 w-11 text-white hover:bg-white/15 hover:text-white" onClick={() => setImageZoom((zoom) => Math.max(1, zoom - 0.5))} disabled={imageZoom <= 1} aria-label="Alejar carta">
		                          <ZoomOut className="h-4 w-4" />
		                        </Button>
		                        <span className="flex min-w-10 items-center justify-center text-xs font-semibold text-white">{Math.round(imageZoom * 100)}%</span>
		                        <Button type="button" size="icon" variant="ghost" className="h-11 w-11 text-white hover:bg-white/15 hover:text-white" onClick={() => setImageZoom((zoom) => Math.min(3, zoom + 0.5))} disabled={imageZoom >= 3} aria-label="Acercar carta">
		                          <ZoomIn className="h-4 w-4" />
		                        </Button>
			                      </div>
			                    )}
		                    </>
	                  ) : convertingPdf ? (
		                    <div className="mx-auto flex max-h-60 flex-col items-center gap-4 rounded-md bg-white/8 p-8">
		                      <Loader2 className="h-12 w-12 animate-spin text-amber-400" />
		                      <p className="text-sm text-white/70">Convirtiendo PDF a imagen...</p>
                    </div>
                  ) : null}
	                {!nativeResultPreview && <Button
	                    onClick={() => clearScan()}
	                    variant="destructive"
	                    size="icon"
                    className="matchrim-pressable absolute right-2 top-2 h-11 w-11 rounded-md bg-red-700 hover:bg-red-800"
	                    aria-label="Quitar carta"
                  >
	                    <X className="h-4 w-4" />
	                  </Button>}
	                </div>
	                {preview && scannedWines.length > 0 && (!isNative || scannedWines.some((wine) => menuPage141(wine) === previewPage141 && getWinePosition(wine))) && (
		                  <div className="mx-auto max-w-2xl rounded-md border border-white/10 bg-white/8 p-3 text-left text-xs text-white/72">
	                    {scannedWines.some((wine) => getWinePosition(wine)) ? (
	                      isNative ? <div className="text-sm" data-testid="native-menu-group204" aria-live="polite">
                          {/* 204: «+4» opened one wine of the four and said nothing of the others. */}
                          {group204.some((index) => scannedWines[index]) ? <>
                            <p>En ese punto hay {group204.length} vinos juntos:</p>
                            <ul className="mt-1 divide-y divide-white/15">{group204.flatMap((index) => scannedWines[index] ? [<li key={index}><button type="button" style={{ width: '100%', height: 'auto' }} className="flex min-h-11 w-full items-center justify-between gap-3 py-2 text-left font-semibold text-white"
                              onClick={(event) => openWineDetail(index, event.currentTarget)}><span className="min-w-0 break-words">{shownName140(scannedWines[index], verdicts139[index]).name}</span>{figure204[index]?.shown && <span className="shrink-0 tabular-nums">{figure204[index]!.shown}</span>}</button></li>] : [])}</ul></>
                            : <p>{table206 ? 'Los números son los tuyos. Toca uno para ver ese vino.' : 'Toca un número para ver ese vino.'}{menuPinClusters.some((cluster) => cluster.items.length > 1) ? ' Donde pone «+» hay varios juntos.' : ''}</p>}
                        </div> : <p>
			                        Toca un número para revisar ese vino. Los detalles se abren fuera de la imagen y no tapan la carta.
	                      </p>
	                    ) : (
	                      <p>
		                        Esta lectura no devolvió posiciones fiables sobre la carta; mantengo el ranking completo debajo.
	                      </p>
	                    )}
	                  </div>
	                )}
	              </div>
            ) : (loading || convertingPdf) && isNative ? (
              <div className="min-w-0 space-y-4" data-testid="native-menu-waiting141">
                {/* 141: «esta pantalla es como muy pequeña»: larger steps and fact; the first step says which photo is being read. */}
                <ScanWaiting139 className="p-5 text-left [&_li]:text-[17px] [&_li]:leading-6 [&_[data-testid=scan-fact139]]:min-h-[7rem] [&_[data-testid=scan-fact139]]:text-lg [&_[data-testid=scan-fact139]]:leading-7"
                  steps={[menuReadingLabel141(reading141), MENU_STEPS139[1], MENU_STEPS139[2]]}
                  current={convertingPdf || scanPhase !== 'ranking' || Boolean(reading141 && reading141.index < reading141.total - 1) ? 0 : 1} />
                {!convertingPdf && !isMatchrimFixtureQaEnabled && <MenuQuickPreview145 file={lastScanInputRef.current?.file} profile={profile139} />}
                <p className="sr-only" aria-live="off" data-testid="menu-scan-progress">{Math.floor((nativeScanMetrics?.elapsedMs ?? 0) / 1000)} s</p>
                <Button type="button" variant="outline" aria-label="Cancelar análisis" className="min-h-12 w-full gap-2 border-stone-300 bg-white text-base text-stone-900 hover:bg-stone-50" onClick={() => {
                  partialMenuReadingRef.current = null; setFailedRegionCount(0);
                  scanAbortRef.current?.abort();
                }}>
                  <X className="h-4 w-4" aria-hidden="true" />Cancelar
                </Button>
              </div>
            ) : loading || convertingPdf ? (
              <div className="space-y-4">
	                <Loader2 className="mx-auto h-12 w-12 animate-spin text-amber-400" />
                <div>
	                  <p className="text-lg font-semibold mb-2">
	                    {convertingPdf
	                      ? 'Convirtiendo PDF a imagen...'
	                      : scanPhase === 'quality'
	                        ? 'Comprobando calidad y perspectiva...'
	                        : scanPhase === 'profile'
                            ? 'Preparando perfil...'
                          : scanPhase === 'refinement'
                            ? 'Leyendo zonas pendientes...'
	                        : scanPhase === 'ranking'
	                          ? 'Ordenando resultados...'
                          : 'Leyendo secciones, líneas y precios...'}
	                  </p>
	                  <p className="mb-3 text-sm text-white/65">
                    {convertingPdf 
                      ? 'Renderizando primera página del PDF' 
	                      : 'El texto se mantiene fuera de la imagen para no tapar la carta'}
                  </p>
	                    <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
	                      <div className="h-full bg-amber-400 animate-pulse" style={{ width: '70%' }} />
	                    </div>
	                    <p className="mt-2 text-xs text-white/50">
	                      Esto puede tardar 30-60 segundos dependiendo del tamaño de la carta
	                    </p>
	                  {!convertingPdf && (
	                    <Button type="button" variant="outline" className="mt-4 min-h-11 border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white" onClick={() => {
                          scanAbortRef.current?.abort();
                        }}>
                      <X className="mr-2 h-4 w-4" /> Cancelar análisis
	                    </Button>
	                  )}
                </div>
              </div>
            ) : (
              <div className="text-left">
                <div className="flex items-start gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-900">
                    <Camera className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
	                  <h2 id="wine-menu-upload-title" className="text-lg font-bold text-slate-950">
                      Fotografía la carta
	                  </h2>
	                  <p className="mt-1 text-sm leading-5 text-slate-600">
                      Haz una foto a la carta o a la pizarra y ordenamos sus vinos según tus gustos. También vale una imagen o un PDF.
	                  </p>
                  </div>
                </div>
                  {dishContext && (
                    <p className="mt-3 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-950">
                      Buscaré la mejor botella de esta carta para {dishContext}, equilibrando maridaje y tu Matchrim.
                    </p>
                  )}
                  {similarWineContext && (
                    <p className="mt-3 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-950">
                      Buscaré vinos parecidos a {similarWineContext} dentro de esta carta, priorizando los que encajen con tu Matchrim.
                    </p>
                  )}
                  {test203 && !scannedWines.length && <div className="mt-3"><AnonymousTest196 onDone={loadProfile203} /></div>}
                  {noQuiz166 && !scannedWines.length && <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-3 py-3 text-sm leading-5 text-amber-950" data-testid="menu-quiz-first166">
                    {test203 ? <p>Si no es tuyo, haz el test: sin él podemos leer la carta, pero no decirte cuál te gustará.</p> : <p><span className="font-semibold">Aún no has hecho el test de paladar.</span> Podemos leer la carta, pero no decirte cuál te gustará.</p>}
                    <Button type="button" variant="outline" className="mt-2 h-auto min-h-11 w-full whitespace-normal border-amber-300 bg-white py-2 text-amber-950" onClick={() => navigate(`/matchrim?returnTo=${encodeURIComponent('/escanear/carta')}`)}>Hacer el test · 2 min</Button>
                  </div>}
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <Button
                    onClick={() => void openCamera133(cameraInputRef.current)}
                    disabled={loading}
		                    className="matchrim-pressable min-h-12 gap-2 bg-red-900 text-white hover:bg-red-800"
                  >
                    <Camera className="h-4 w-4" />
                    Hacer foto
                  </Button>
	                  {/* 172: on iOS «Subir archivo» opened the web view's menu (Fototeca / Hacer foto / Seleccionar archivo) before the
	                      photos, the detour the bottle scanner lost in 168. The photos now open directly; files keep their own button. */}
	                  {isNative && <Button
	                    onClick={() => void openGallery168(fileInputRef.current)}
	                    disabled={loading}
	                    variant="outline"
	                    data-testid="menu-gallery172"
		                    className="matchrim-pressable min-h-12 gap-2 border-slate-300 bg-white text-slate-950 hover:bg-slate-50"
	                  >
	                    <Images className="h-4 w-4" />
	                    Elegir de galería
	                  </Button>}
	                  <Button
	                    onClick={() => fileInputRef.current?.click()}
	                    disabled={loading}
	                    variant="outline"
		                    className="matchrim-pressable min-h-12 gap-2 border-slate-300 bg-white text-slate-950 hover:bg-slate-50"
	                  >
	                    <Upload className="h-4 w-4" />
	                    Subir archivo
	                  </Button>
                </div>
                {isNative && !isMatchrimFixtureQaEnabled && !scannedWines.length && <ListLinkForm210 link={link210} quiet={sharing211 !== null} />}
              </div>
            )}
          </div>
	      </section>

	      {/* 139: «hay mucha luz» next to a list that was read fine only worried people; on iOS it shows when nothing was read. */}
	      {menuQualityWarnings.length > 0 && !(isNative && scannedWines.length > 0) && (
	        <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-950">
	          <div className="font-semibold">Avisos de calidad</div>
	          <ul className="mt-1 space-y-1">{menuQualityWarnings.map((warning) => <li key={warning}>{warning}</li>)}</ul>
	        </div>
	      )}

	      {!isNative && scanFeedback && scannedWines.length === 0 && !loading && (
        <Card className="rounded-lg border-amber-200 bg-amber-50">
          <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-semibold text-amber-950">No ha salido un escaneo útil</p>
              <p className="mt-1 text-sm text-amber-900">{scanFeedback}</p>
            </div>
            <Button
              variant="outline"
              className="gap-2 bg-white"
              onClick={() => {
                setScanFeedback(null);
                setPreview(null);
                void openCamera133(cameraInputRef.current);
              }}
            >
              <Camera className="h-4 w-4" />
              Reintentar foto
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Results Section */}
      {lastMenu198 && !loading && !convertingPdf && !onlyPdf210 && !trayOpen141 && <LastReadingCard198 {...keptMenuWords203(lastMenu198, Boolean(isNative && user?.id))}
        onOpen={() => void openKept203(lastMenu198)} />}
      {/* 162: lists kept on this phone with their restaurant open again without a photo. */}
      {isNative && scannedWines.length === 0 && !loading && !onlyPdf210 && !trayOpen141 && <SavedMenus162 ownerId={user?.id ?? null}
        onOpen={menu => { const owner = user?.id ?? null; noPhoto216(); openSaved163(menu); noted216.goOn(readingOfMenu216(owner, menu.id), owner); }} />}
      {scannedWines.length > 0 && !trayOpen141 && (
        <div ref={resultsRef} className="scroll-mt-24 space-y-4 break-words" {...(isNative ? { hidden: onlyPdf210, onPointerDownCapture: () => touching202(true), onPointerUpCapture: () => touching202(false), onPointerCancelCapture: () => touching202(false),
          onTouchMoveCapture: () => touching202(false), onTouchEndCapture: () => touching202(false) } : {})}>
          {/* 202: the wines read so far, while the rest of the photo is read. It says so above the list and at its end. */}
          {live202 && <div className="flex min-w-0 flex-wrap items-center gap-3 rounded-2xl bg-white p-4 text-left ring-1 ring-stone-200" data-testid="native-menu-live202">
            <Loader2 className="h-5 w-5 shrink-0 animate-spin text-red-900" aria-hidden="true" />
            <p role="status" className="min-w-0 flex-1 basis-40 text-sm leading-5 text-stone-700"><span className="block text-base font-semibold text-stone-950">{reading141 && reading141.total > 1 ? menuReadingLabel141(reading141) : 'Seguimos leyendo la carta'}</span>
              Puedes ir mirando estos vinos: faltan más por salir.</p>
            <Button type="button" variant="outline" aria-label="Dejar de leer y quedarme con estos vinos" className="h-auto min-h-[44px] shrink-0 gap-2 whitespace-normal border-stone-300 bg-white px-[12px] text-stone-900" data-testid="native-menu-stop202"
              onClick={() => scanAbortRef.current?.abort()}><X className="h-4 w-4 shrink-0" aria-hidden="true" />Parar</Button>
          </div>}
          {/* 203: a list left half-way says so before the answer: it is the best of what was read, not of the whole list. */}
          {half203 && <div className="min-w-0 space-y-3 rounded-2xl bg-white p-4 text-left ring-1 ring-stone-200" data-testid="native-menu-half203">
            <p role="status" className="text-sm leading-5 text-stone-700"><span className="block text-base font-semibold text-stone-950">Esta carta quedó a medias</span>
              {scannedWines.length === 1 ? 'Está el vino que ya habíamos leído' : `Están los ${scannedWines.length} vinos que ya habíamos leído`}.{missing141.length || unread198.length ? ' Faltan más.' : ' Faltan más, pero ya no tenemos la foto: hazla otra vez y añadimos los que falten.'}</p>
            <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2">
              {(missing141.length > 0 || unread198.length > 0) && <Button type="button" disabled={Boolean(savingWineKey)} className="h-auto min-h-[44px] max-w-full whitespace-normal px-[16px]" data-testid="native-menu-finish203" onClick={() => void finishHalf203()}>Leer lo que falta</Button>}
              {!missing141.length && !unread198.length && <Button type="button" disabled={Boolean(savingWineKey)} className="h-auto min-h-[44px] max-w-full gap-2 whitespace-normal px-[16px]" data-testid="native-menu-again203" onClick={() => void openCamera133(addCameraInputRef139.current)}><Camera aria-hidden="true" className="shrink-0" style={{ width: 18, height: 18 }} />Hacer la foto otra vez</Button>}
              <button type="button" disabled={Boolean(savingWineKey)} className="min-h-11 text-sm font-semibold text-red-900 underline underline-offset-4" data-testid="native-menu-other203" onClick={() => clearScan()}>Leer otra carta</button>
            </div>
          </div>}
          {/* 141: «¿eso qué es?». Unread parts were already asked again once during the wait; what is still missing is said with no reading jargon.
              204: above the answer and with the words it has when the list is opened again. Under the photo, a list stopped at 12 of 20 looked whole. */}
          {isNative && unread198.length > 0 && !loading && !half203 && <div role="status" className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl bg-red-950 p-4 text-white" data-testid="native-menu-unread198">
            <p className="min-w-0 flex-1 basis-48 text-sm leading-6">{unread198.length === 1 ? 'No hemos podido leer una de las fotos: faltan sus vinos. La conservamos.' : `No hemos podido leer ${unread198.length} de las fotos: faltan sus vinos. Las conservamos.`}</p>
            <Button type="button" variant="outline" disabled={Boolean(savingWineKey)} className="h-auto min-h-[44px] max-w-full shrink-0 gap-2 whitespace-normal border-0 bg-white px-[12px] text-stone-950"
              onClick={() => void retryUnread198()}><RefreshCw aria-hidden="true" className="shrink-0" style={{ width: 18, height: 18 }} />{unread198.length === 1 ? 'Volver a leerla' : 'Volver a leerlas'}</Button>
          </div>}
          {isNative && blurred198 > 0 && !loading && <div role="status" className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl bg-amber-50 p-4 text-amber-950" data-testid="native-menu-blurred198">
            <p className="min-w-0 flex-1 basis-48 text-sm leading-6">{blurred198 === 1 ? 'Una de las fotos ha salido desenfocada y no se lee: faltan sus vinos.' : `${blurred198} de las fotos han salido desenfocadas y no se leen: faltan sus vinos.`}</p>
            <Button type="button" variant="outline" disabled={Boolean(savingWineKey)} className="h-auto min-h-[44px] max-w-full shrink-0 gap-2 whitespace-normal bg-white px-[12px] text-stone-950"
              onClick={() => void openCamera133(addCameraInputRef139.current)}><Camera aria-hidden="true" className="shrink-0" style={{ width: 18, height: 18 }} />Hacerla otra vez</Button>
          </div>}
          {isNative && missing141.length > 0 && !loading && !half203 && <div className="min-w-0 space-y-3 rounded-2xl bg-white p-4 text-left ring-1 ring-stone-200" data-testid="native-menu-missing141">
            <p role="status" className="text-sm leading-5 text-stone-700"><span className="block text-base font-semibold text-stone-950">Esta carta quedó a medias</span>
              {scannedWines.length === 1 ? 'Está el vino que hemos leído' : `Están los ${scannedWines.length} vinos que hemos leído`}. Queda una parte por leer: puede que falten más.</p>
            <Button type="button" disabled={Boolean(savingWineKey)} className="h-auto min-h-[44px] max-w-full gap-2 whitespace-normal px-[16px]"
              onClick={() => void retryMissing141()}><RefreshCw aria-hidden="true" className="shrink-0" style={{ width: 18, height: 18 }} />Leer lo que falta</Button>
          </div>}
          {/* 137: the answer first; reading details and tools follow. */}
              {isNative && user && profile139 && <CompanyBar206 owner={user.id} />}
              {/* 210: it was a grey button under the last wine, and opened a form that asked for one wine in writing. */}
              {isNative && !live202 && !loading && !partial204 && scannedWines.some(wine => wine.nombre?.trim() && !isLiteralWineStyle95(wine)) && <button type="button" data-testid="menu-food210" onClick={chooseByFood210} className="matchrim-pressable flex min-h-[48px] w-full min-w-0 items-center gap-3 rounded-2xl bg-white px-4 py-3 text-left ring-1 ring-stone-200">
                <Utensils className="shrink-0 text-red-900" style={{ width: 22, height: 22 }} aria-hidden="true" /><span className="min-w-0"><span className="block text-sm font-semibold leading-5 text-stone-950">¿Qué vais a comer?</span><span className="block text-sm leading-5 text-stone-600">Di los platos y elegimos el vino</span></span></button>}
              {/* 154: the answer to «¿cuál pido?» is the one dark block of the wine list; it was a line of red text between two rules. */}
              {isNative && menuDecision && (!live202 || menuDecision.best) && <section className={`min-w-0 space-y-3 ${menuDecision.best ? 'rounded-2xl bg-red-950 p-4 [html.matchrim-accessibility-text_&]:p-[14px] shadow-[0_10px_22px_-12px_rgba(69,10,10,.7)]' : 'border-y border-stone-200 py-4'}`} aria-label="Tu elección en esta carta" data-hold204 data-testid="native-menu-decision" data-best154={menuDecision.best ? '' : undefined}>
                {menuDecision.best ? <>
                  <p className="text-sm font-semibold text-red-900" data-testid="native-menu-among191">{among191?.title ?? (best206 ? `${lead206}${live202 || partial204 ? ', de lo leído hasta ahora' : ''}` : null) ?? (live202 || partial204 ? 'El que más encaja contigo de lo leído hasta ahora' : 'El que más encaja contigo de esta carta')}</p>
                  <Button variant="ghost" className="h-auto min-h-11 w-full min-w-0 justify-between gap-3 whitespace-normal px-0 text-left [html.matchrim-accessibility-text_&]:flex-wrap [html.matchrim-accessibility-text_&]:gap-[8px]" onClick={(event) => openWineDetail(menuDecision.best!.index, event.currentTarget)}>
                    {/* 140: an exact or likely wine is named as Winerim knows it, not in the capitals of the list. */}
                    <span className="min-w-0 [html.matchrim-accessibility-text_&]:basis-full"><span className="block text-lg font-semibold leading-6 text-stone-950 [html.matchrim-accessibility-text_&]:leading-tight">{shownName140(menuDecision.best.wine, menuDecision.best.verdict).name}</span>{kind191(menuDecision.best.wine, menuDecision.best.verdict) && <span className="mt-1 block text-sm font-normal text-stone-600" data-testid="native-menu-kind191">{kind191(menuDecision.best.wine, menuDecision.best.verdict)}</span>}<span className="mt-1 block text-sm font-normal text-stone-600">{rowPrice191(menuDecision.best.wine, menuDecision.best.index)}{tagged209.has(menuDecision.best.index) && <GoodPriceTag209 dark className="ml-2 align-[1px]" />}</span>
                      {shownName140(menuDecision.best.wine, menuDecision.best.verdict).listed && <span className="block break-words text-xs font-normal leading-5 text-stone-500">En la carta: {menuDecision.best.wine.nombre}</span>}</span>
                    {!best206 && <span data-keep154 className="shrink-0 rounded-full bg-white px-3 py-1.5 text-xl font-bold tabular-nums text-red-950 [html.matchrim-accessibility-text_&]:px-[12px] [html.matchrim-accessibility-text_&]:py-[6px] [html.matchrim-accessibility-text_&]:text-[30px]">{menuDecision.best.verdict?.kind === 'range' && menuDecision.best.verdict.low !== menuDecision.best.verdict.high
                      ? `${menuDecision.best.verdict.low}–${menuDecision.best.verdict.high}` : `${menuDecision.best.verdict?.own202?.score ? '' : '≈'}${menuDecision.best.score}`}<span className="text-sm font-medium text-stone-500">/100</span></span>}
                  </Button>
                  {(() => {
                    // 139: the best wine may be a store estimate; say so next to the reason.
                    const verdict = menuDecision.best.verdict;
                    const result = affinity190(menuDecision.best);
                    return <>
                      {best206 && <TableFigures206 line={best206} className="text-base" />}
                      {far206 && !live202 && pendingEstimates139 === 0 && <p className="text-sm leading-6 text-stone-700" data-testid="native-menu-far206">{table206!.some(line => (line.worst ?? 0) >= 65) ? `No os encaja del todo ${company206.length > 1 ? 'a todos' : 'a los dos'}, pero es el que mejor hemos reconocido: mira también los demás.` : `Ninguno de los que conocemos os encaja del todo ${company206.length > 1 ? 'a todos' : 'a los dos'}. También podéis pedir por copas.`}</p>}
                      {verdict?.own202 && <p className="text-sm font-semibold leading-6 text-stone-950" data-testid="native-menu-best-own202">{ownText202(verdict.own202, verdict.matchrim202 ?? null).replace(/^./, first => first.toUpperCase())}.</p>}
                      {wanted215.has(menuDecision.best.index) && <p className="text-sm font-semibold leading-6 text-stone-950" data-testid="native-menu-best-wanted215">{wantedBest215(wanted215.get(menuDecision.best.index)!, harvest215(menuDecision.best.wine))}</p>}
                      {reasonText190(result) && <p className="text-sm leading-6 text-stone-700" data-testid="native-menu-reason189">{reasonText190(result)}</p>}
                      {/* 189: «Empiezo» also gets how to ask for it, with the list's own words. */}
                      {level189 === 'starting' && askWaiter189(listed211(menuDecision.best.wine).nombre, !live202 && !partial204) && <p className="text-sm leading-6 text-stone-700" data-testid="native-menu-ask189">{askWaiter189(listed211(menuDecision.best.wine).nombre, !live202 && !partial204)}</p>}
                      {verdict?.kind === 'range' && <p className="text-sm leading-6 text-stone-700">La carta solo indica la bodega: encaja más o menos según cuál de sus vinos sea.</p>}
                      {verdict?.kind === 'likely' && <p className="text-sm leading-6 text-stone-700" data-testid="native-menu-decision-likely140">Probablemente es este vino, por el precio de la carta.</p>}
                      {among191 && <p className="text-sm leading-6 text-stone-700" data-testid="native-menu-rest191">{live202 || partial204 ? among191.rest.replace('de la carta', 'que hemos leído') : among191.rest}</p>}
                      {verdict && verdict.kind !== 'verified' && !verdict.own202?.score && <p className="text-xs leading-5 text-stone-500" data-testid="native-menu-decision-estimate139">Es una estimación con los datos de la tienda de Winerim.</p>}
                    </>;
                  })()}
                  {!live202 && !partial204 && <ShowWaiter211 dark onShow={from => showWaiter211(menuDecision.best!.index, from)} />}
                  {/* 207: what they asked for in the end is what the app learns from. */}
                  {user && !live202 && !partial204 && !isLiteralWineStyle95(menuDecision.best.wine) && <OrderedThis207 owner={user.id} order={orderedAt207(here207, menuLineKey139(menuDecision.best.wine))} dark several={company206.length > 0} draft={ordering207(menuDecision.best.index)} />}
                  {[menuDecision.safeAlternative, menuDecision.value].some(entry => entry && entry.index !== menuDecision.best?.index) && <details className="border-t border-stone-200 pt-2">
                    <summary className="flex min-h-11 cursor-pointer items-center text-sm font-medium">{far206 || (table206 && menuDecision.safeAlternative && (table206[menuDecision.safeAlternative.index]?.worst ?? 0) < 65) ? 'Ver otras opciones' : 'Ver otras buenas opciones'}</summary>
                    {[menuDecision.safeAlternative && { entry: menuDecision.safeAlternative, label: !table206 ? 'Otra que encaja contigo' : (table206[menuDecision.safeAlternative.index]?.worst ?? 0) >= 65 ? 'Otra que os va bien' : 'La siguiente más cercana' },
                      menuDecision.value && menuDecision.value.index !== menuDecision.safeAlternative?.index && { entry: menuDecision.value, label: 'Por afinidad y precio' }]
                      .filter(option => option && option.entry.index !== menuDecision.best?.index)
                      .map(option => option && <div key={option.entry.index} data-testid="native-menu-other190"><Button variant="ghost" className={`h-auto min-h-11 w-full min-w-0 justify-between gap-3 whitespace-normal px-0 text-left [html.matchrim-accessibility-text_&]:flex-wrap [html.matchrim-accessibility-text_&]:gap-[4px] ${company206.length > 1 ? 'flex-wrap gap-y-1' : ''}`} onClick={(event) => openWineDetail(option.entry.index, event.currentTarget)}>
                        <span className="min-w-0 [html.matchrim-accessibility-text_&]:basis-full"><span className="block text-xs text-stone-500">{option.label}</span>{shownName140(option.entry.wine, option.entry.verdict).name}
                          {(kind191(option.entry.wine, option.entry.verdict) || rowPrice191(option.entry.wine, option.entry.index)) && <span className="block text-sm font-normal text-stone-600" data-testid="native-menu-other-kind191">{[kind191(option.entry.wine, option.entry.verdict), rowPrice191(option.entry.wine, option.entry.index)].filter(Boolean).join(' · ')}</span>}</span>
                        {(table206?.[option.entry.index].figures.length ?? 0) > 1 ? <TableFigures206 line={table206![option.entry.index]} className={company206.length > 1 ? 'w-full' : 'max-w-[45%] justify-end [html.matchrim-accessibility-text_&]:max-w-full'} /> : <span className="shrink-0 text-right text-red-900">{option.entry.verdict?.kind === 'range' && option.entry.verdict.low !== option.entry.verdict.high
                          ? `${option.entry.verdict.low}–${option.entry.verdict.high}` : `${option.entry.verdict?.own202?.score ? '' : '≈'}${option.entry.score}`}/100{option.entry.verdict?.own202?.score ? <span className="block text-xs font-normal text-stone-500">tu nota{ofYear202(option.entry.verdict.own202)}</span> : option.entry.verdict && option.entry.verdict.kind !== 'verified' && <span className="block text-xs font-normal text-stone-500">estimación</span>}</span>}
                      </Button>
                      {/* 190: the other options say why, as the best one does; «Empiezo» also gets how to ask for them. */}
                      {reason190(option.entry) && <p className="text-sm leading-6 text-stone-700" data-testid="native-menu-other-reason190">{reason190(option.entry)}</p>}
                      {level189 === 'starting' && askWaiter189(listed211(option.entry.wine).nombre, false) && <p className="pb-2 text-sm leading-6 text-stone-700" data-testid="native-menu-other-ask190">{askWaiter189(listed211(option.entry.wine).nombre, false)}</p>}
                      </div>)}
                  </details>}
                  {pendingEstimates139 > 0 && <p role="status" className="flex items-center gap-2 text-xs leading-5 text-stone-500"><Loader2 className="h-3 w-3 shrink-0 animate-spin" aria-hidden="true" />
                    {pendingEstimates139 === 1 ? 'Seguimos buscando 1 vino en Winerim; el orden puede cambiar.' : `Seguimos buscando ${pendingEstimates139} vinos en Winerim; el orden puede cambiar.`}</p>}
                </> : pendingEstimates139 > 0 ? <ScanWaiting139 steps={MENU_STEPS139} current={estimates139.size > 0 ? 2 : 1} />
                : hasProfile ? <p role="status" className="text-sm leading-6 text-stone-700">Hemos leído la carta, pero no hemos encontrado ninguno de estos vinos en Winerim para compararlo con tus gustos.</p>
                // 166: without the test the person waited for the list and then read «haz el test» on every wine. Said once, with the way to do it.
                : <div role="status" className="space-y-2" data-testid="menu-no-quiz166">
                  {test203 ? <><AnonymousTest196 onDone={loadProfile203} />
                    <p className="text-sm leading-6 text-stone-700">Si no es tuyo, haz el test: son 2 minutos y vuelves a esta carta, ya con sus notas, sin repetir la foto.</p></> : <>
                    <p className="text-base font-semibold leading-6 text-stone-950">Falta tu test de paladar</p>
                    <p className="text-sm leading-6 text-stone-700">Hemos leído la carta, pero sin el test no podemos decirte cuál te gustará. Son 2 minutos: al terminar vuelves a esta carta, ya con sus notas, sin repetir la foto.</p></>}
                  <Button type="button" variant={test203 ? 'outline' : 'default'} className="h-auto min-h-11 w-full whitespace-normal py-2" onClick={() => {
                    const kept = keepPendingMenu166(user?.id ?? null, scannedWines as unknown as Record<string, unknown>[], Date.now(), isNative ? { reading: noted216.id(), menu: menu198?.id, past: past216.current ? history216 : null } : undefined);
                    navigate(`/matchrim?returnTo=${encodeURIComponent(kept ? PENDING_MENU_RETURN166 : '/escanear/carta')}`); }}>Hacer el test · 2 min</Button>
                </div>}
              </section>}
              {here215.length > 0 && <WantedHere215 names={here215.filter(index => firsts215.has(index)).map(index => shownName140(scannedWines[index], said202[index]).name)} onOpen={from => { if (here215.length === 1) { openWineDetail(here215[0], from); return; }
                clearFilters204(); setOnlyWanted215(true); window.setTimeout(() => { heading215.current?.scrollIntoView({ behavior: 'instant', block: 'start' });
                  // at the largest text the title and what filters take two screens, and none of the wines asked for was in sight
                  if ((list215.current?.getBoundingClientRect().top ?? 0) > window.innerHeight * .7) list215.current?.scrollIntoView({ behavior: 'instant', block: 'start' }); heading215.current?.focus({ preventScroll: true }); }, 60); }} />}
          {/* 203: under the answer. While the list was read the answer was at the top, and the photo pushed it off the screen when the last part arrived. */}
          {/* 141: the photo with each wine's number where the list prints it. Only when the reader placed the wines:
              a number next to the wrong line is worse than none, and then the photo stays closed in «Ver carta». */}
          {isNative && photosOpen141 && <section aria-label="La carta con tu afinidad" className="min-w-0 space-y-2" data-testid="native-menu-photos141">
            <div className="flex min-w-0 snap-x snap-mandatory gap-2 overflow-x-auto">
              {photoPages141.map((photo, order) => <figure key={photo.page} className={`min-w-0 shrink-0 snap-center ${photoPages141.length > 1 ? 'w-[92%]' : 'w-full'}`}>
                <div className="max-h-[62vh] overflow-y-auto rounded-lg border border-stone-200 bg-stone-100">
                  <div className="relative">
                    {/* 143: the photo's height on screen tells how much of it a 28 pt badge takes. */}
                    <img src={photo.src} alt={`Foto ${order + 1} de la carta`} className="block h-auto w-full" onLoad={(event) => {
                      const height = event.currentTarget.clientHeight;
                      if (height > 0) setPhotoHeights143(current => current[photo.page] === height ? current : { ...current, [photo.page]: height });
                    }} />
                    {photo.reliable && photo.rows.map(({ wine, index }, row) => {
                      const badge = said202[index]?.kind === 'range' ? null : menuBadge141(said202[index]);
                      // The badge ends where the leader ends (before the price), so the wine's name stays readable.
                      // 143: large enough to read over paper at arm's length: 28 pt, white ring, soft shadow.
                      const place = badge && photo.places143[row];
                      return badge && place ? <button key={`${wine.nombre}-${index}-badge141`} type="button" data-testid="native-menu-badge141"
                        aria-label={`${shownName140(wine, verdicts139[index]).name}: ${badge.text} sobre 100`}
                        className={`absolute flex h-[28px] -translate-y-1/2 items-center rounded-full px-[8px] text-[13px] font-bold leading-none tabular-nums text-white shadow-md ring-2 ring-white ${badge.tone === 'good' ? 'bg-emerald-700' : 'bg-stone-700'}`}
                        style={{ right: `${place.right}%`, top: `${place.top}%`, ...(photo.compact145 ? { height: photo.badgeHeight145, fontSize: Math.max(11, Math.min(13, photo.badgeHeight145 - 6)), paddingLeft: 5, paddingRight: 5, boxShadow: '0 0 0 1px #fff' } : {}) }}
                        onClick={(event) => openWineDetail(index, event.currentTarget)}>{badge.text}</button> : null;
                    })}
                  </div>
                </div>
                {photoPages141.length > 1 && <figcaption className="mt-1 text-center text-xs text-stone-500">Foto {order + 1} de {photoPages141.length}</figcaption>}
              </figure>)}
            </div>
            <p className="text-xs text-stone-500">{table206 ? 'Los números de la foto son los tuyos. Toca uno para ver ese vino.' : 'Toca un número para ver ese vino.'}</p>
          </section>}
          {isNative && nativeScanMetrics?.outcome === 'completed' && <p className="sr-only" aria-hidden="true" data-testid="menu-scan-metrics">
            {Math.round(nativeScanMetrics.elapsedMs / 1000)} s · {nativeScanMetrics.requests} {nativeScanMetrics.requests === 1 ? 'solicitud' : 'solicitudes'} de lectura
          </p>}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <h3 ref={heading215} tabIndex={isNative ? -1 : undefined} className="scroll-mt-24 text-2xl font-bold outline-none">
                {isNative ? 'Vinos de la carta' : 'Vinos Detectados'} ({filtered204 ? `${visibleScannedWines.length} de ` : ''}{scannedWines.length}{live202 || partial204 ? ' hasta ahora' : ''})
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {isNative ? from210 && !from210.host && back210 && fresh210(from210) ? null : noPrices204 ? 'Comprueba los nombres con la carta. No hemos visto precios en ella.' : `Comprueba nombre y precio con la carta.${noCurrency191 ? ' La carta no indica la moneda de los precios.' : ''}` : 'La lectura puede tener errores: comprueba nombre, añada y precio con la carta.'}
              </p>
              {/* 210: what there is, and one tap to see only that. In a short list, the ones with a good price keep their line (209). */}
              <MenuChips210 chips={chips210} on={chipOn210} onFlip={flipChip210} />
              {tagged209.size > 0 && !filtered204 && !chips210.some(chip => chip.key === 'good') && <button type="button" className="matchrim-pressable mt-1 flex min-h-11 min-w-0 flex-wrap items-center gap-2 text-left text-sm font-semibold text-red-900 underline underline-offset-4" data-testid="native-menu-good209" onClick={() => setOnlyGood209(true)}>{tagged209.size === 1 ? 'Ver 1 vino a buen precio' : `Ver ${tagged209.size} vinos a buen precio`}</button>}
              {filtered204 && <button type="button" className="min-h-11 text-left text-sm font-semibold text-red-900 underline underline-offset-4" data-testid="native-menu-unfilter204" onClick={clearFilters204}>Quitar los filtros y ver los {scannedWines.length}</button>}
              {renderProfileRecovery()}
            </div>
            <div className="flex flex-wrap gap-2">
              {/* 203: a list left half-way was saved as if it were whole. What is missing can still be read afterwards, from «Escanear». */}
              {partial204 && !menu198 && <p className="w-full text-sm leading-5 text-stone-700" data-testid="native-menu-save-half203">Faltan vinos por leer. Si la guardas ahora, {scannedWines.length === 1 ? 'se guarda solo el que ya está leído' : `se guardan solo los ${scannedWines.length} que ya están leídos`}.</p>}
              {isNative && !live202 && (!menu198 || (stale198 && (added198 || failed198))) && <SaveMenu162 key={menu198 ? `${menu198.id}:${scannedWines.length}` : 'nueva'} ownerId={user?.id ?? null} wines={said197 as unknown as Record<string, unknown>[]} restaurantName={restaurantName || menu198?.place.name || from210?.name} place={menu198?.place ?? null} replaceId={menu198?.id}
                onSaved={(done, place216, sold216) => { noted216.say({ menu: done.id, place: place216.id, ...(sold216 ? { sold: sold216 } : {}) }); if (!half203 && !past216.current) dropReading198('wine-menu', user?.id ?? null); setFailed198(false); setChanged198(Boolean(menu198)); if (opened163) setOpened163(done); else setKept198(done);
                  // 204: the keyboard goes and what says «guardada» was left above the screen.
                  for (const wait of [80, 450]) window.setTimeout(() => document.querySelector('[data-testid="menu-saved162"]')?.scrollIntoView({ block: 'center' }), wait); }} />}
              {isNative && menu198 && !stale198 && (kept198 || changed198) && <MenuKept198 menu={menu198} changed={changed198} links={!opened163} />}
              {!hasProfile && !isNative && (
                <Badge variant="outline" className="gap-1">
                  <AlertCircle className="h-3 w-3" />
                  Afinidad pendiente: perfil no disponible
                </Badge>
              )}
              {fileType === 'pdf' && (
                <Badge variant="secondary">
                  PDF: primera página
                </Badge>
              )}
	            </div>
	          </div>

	          {!isNative && menuDecision && (
	            <Card className="matchrim-surface overflow-hidden rounded-lg border-red-100 bg-white">
	              <CardHeader className="border-b border-white/10 matchrim-ink-panel text-white">
	                <CardTitle className="flex items-center gap-2 text-xl">
	                  <Target className="h-5 w-5" />
	                  {dishContext
	                    ? `Decisión para ${dishContext}`
	                    : similarWineContext
	                      ? `Parecidos a ${similarWineContext}`
	                      : 'Decisión Matchrim'}
	                </CardTitle>
	                <CardDescription className="text-white/75">
	                  {dishContext || similarWineContext
	                    ? 'Ordeno esta carta para resolver esta decisión concreta, no para venderte una botella.'
	                    : 'No te vendo vino: ordeno esta carta para que aciertes con tu perfil.'}
	                </CardDescription>
	              </CardHeader>
		              <CardContent className="grid gap-3 p-4 md:grid-cols-2">
                <div className="min-w-0 rounded-lg border border-emerald-200 bg-emerald-50 p-4">
	                  <div className="mb-3 flex flex-wrap items-center gap-2 text-sm font-semibold text-emerald-900">
	                    <Trophy className="h-4 w-4" />
	                    Pediría primero
	                  </div>
	                  {menuDecision.best ? (() => {
	                    const best = menuDecision.best;
	                    return (
		                      <button
		                        type="button"
		                        aria-label={`Ver detalle de ${best.wine.nombre}, ${best.score}% de encaje`}
		                        className="min-w-0 w-full space-y-2 text-left"
		                        onClick={(event) => openWineDetail(best.index, event.currentTarget)}
	                      >
	                        <div className="flex items-start justify-between gap-3">
	                          <div className="min-w-0">
	                            <p className="break-words font-semibold leading-tight text-emerald-950">{best.wine.nombre}</p>
	                            {best.wine.productor && (
	                              <p className="mt-1 truncate text-sm text-emerald-900/70">{best.wine.productor}</p>
	                            )}
	                          </div>
	                          <Badge className="bg-emerald-700 hover:bg-emerald-700">{best.score}%</Badge>
	                        </div>
	                        {best.wine.razon && (
	                          <p className="break-words text-sm leading-5 text-emerald-900">{best.wine.razon}</p>
	                        )}
	                      </button>
	                    );
	                  })() : (
                    <p className="text-sm text-emerald-900">{scannedWines.some((wine) => wine.compatibilidad != null)
                      ? 'Confirma primero las identidades dudosas. La afinidad de esos candidatos es provisional.'
                      : hasProfile ? 'Tu perfil está listo. Faltan fichas sensoriales verificadas de estos vinos para calcular afinidad.'
                        : 'Completa tu test para que pueda elegir por encaje.'}</p>
	                  )}
	                </div>

		                <div className="min-w-0 rounded-md border border-amber-100 bg-amber-50 p-4">
		                  <div className="mb-3 flex flex-wrap items-center gap-2 text-sm font-semibold text-amber-950">
		                    <Sparkles className="h-4 w-4" />
		                    Alternativa más segura
		                  </div>
		                  {menuDecision.safeAlternative ? (() => {
		                    const safe = menuDecision.safeAlternative;
		                    return (
		                      <button
		                        type="button"
		                        aria-label={`Ver detalle de ${safe.wine.nombre}, ${safe.score}% de encaje`}
		                        className="flex min-w-0 w-full items-center justify-between gap-3 rounded-md border border-amber-200 bg-white px-3 py-2 text-left"
		                        onClick={(event) => openWineDetail(safe.index, event.currentTarget)}
		                      >
		                        <span className="min-w-0">
		                          <span className="block break-words text-sm font-semibold leading-tight text-amber-950">{safe.wine.nombre}</span>
		                          <span className="mt-1 block break-words text-xs leading-5 text-amber-900/70">
		                            {[formatPrice(safe.wine.precio, safe.wine.moneda), formatWineType(safe.wine.tipo)].filter(Boolean).join(' · ')}
		                          </span>
		                        </span>
		                        <Badge variant="outline" className="shrink-0 border-amber-300 text-amber-950">{safe.score}%</Badge>
		                      </button>
		                    );
		                  })() : (
		                    <p className="text-sm text-amber-900">No hay suficientes alternativas con encaje calculado.</p>
		                  )}
		                </div>

		                <div className="min-w-0 rounded-lg border border-stone-200 bg-stone-50 p-4">
		                  <div className="mb-3 flex flex-wrap items-center gap-2 text-sm font-semibold text-stone-950">
		                    <Target className="h-4 w-4" />
		                    Mejor calidad/precio para ti
		                  </div>
		                  {menuDecision.value ? (() => {
		                    const value = menuDecision.value;
		                    return (
		                      <button
		                        type="button"
		                        aria-label={`Ver detalle de ${value.wine.nombre}, ${value.score}% de encaje`}
		                        className="matchrim-pressable min-w-0 w-full rounded-md border bg-white p-3 text-left text-sm text-stone-950"
		                        onClick={(event) => openWineDetail(value.index, event.currentTarget)}
		                      >
		                        <span className="block break-words font-semibold leading-tight">{value.wine.nombre}</span>
		                        <span className="mt-1 block text-xs text-stone-500">
                          {[formatPrice(value.price, value.wine.moneda), `${value.score}%`].filter(Boolean).join(' · ')}
		                        </span>
		                      </button>
		                    );
		                  })() : (
		                    <p className="text-sm text-stone-600">Falta afinidad acreditada o precio comparable por formato y moneda.</p>
		                  )}
		                </div>

		                <div className="min-w-0 rounded-lg border border-orange-100 bg-orange-50 p-4">
		                  <div className="mb-3 flex flex-wrap items-center gap-2 text-sm font-semibold text-orange-950">
		                    <AlertCircle className="h-4 w-4" />
		                    Más arriesgado
		                  </div>
		                  {menuDecision.adventurous ? (() => {
		                    const adventurous = menuDecision.adventurous;
		                    return (
		                      <button
		                        type="button"
		                        aria-label={`Ver detalle de ${adventurous.wine.nombre}, ${adventurous.score}% de encaje`}
		                        className="matchrim-pressable min-w-0 w-full rounded-md border border-orange-200 bg-white p-3 text-left"
		                        onClick={(event) => openWineDetail(adventurous.index, event.currentTarget)}
		                      >
		                        <span className="block break-words text-sm font-semibold leading-tight text-orange-950">{adventurous.wine.nombre}</span>
		                        <span className="mt-1 block text-xs text-orange-900/70">
		                          {adventurous.score}% · puede sacarte de tu zona segura
		                        </span>
		                      </button>
		                    );
		                  })() : (
		                    <p className="text-sm text-orange-900">No veo una opción claramente más atrevida.</p>
		                  )}
		                </div>

		                <div className="min-w-0 rounded-lg border border-red-100 bg-red-50 p-4">
		                  <div className="mb-3 flex flex-wrap items-center gap-2 text-sm font-semibold text-red-950">
		                    <CircleSlash className="h-4 w-4" />
		                    No lo pediría para ti
		                  </div>
	                  {menuDecision.caution ? (() => {
	                    const caution = menuDecision.caution;
	                    return (
	                      <button
	                        type="button"
	                        aria-label={`Ver detalle de ${caution.wine.nombre}, ${caution.score}% de encaje`}
	                        className="min-w-0 w-full space-y-2 text-left"
	                        onClick={(event) => openWineDetail(caution.index, event.currentTarget)}
	                      >
	                        <div className="flex items-start justify-between gap-3">
	                          <div className="min-w-0">
	                            <p className="break-words font-semibold leading-tight text-red-950">{caution.wine.nombre}</p>
	                            <p className="mt-1 text-sm text-red-900/75">
	                              Puede ser buena botella, pero no parece tu mejor elección en esta carta.
	                            </p>
	                          </div>
	                          <Badge variant="outline" className="border-red-300 text-red-900">{caution.score}%</Badge>
	                        </div>
	                      </button>
	                    );
	                  })() : (
	                    <p className="text-sm text-red-900">
	                      No veo descartes claros. {menuDecision.highMatches} opciones superan el 80% y {menuDecision.mediumMatches} quedan en zona correcta.
	                    </p>
	                  )}
		                </div>

		                <div className="matchrim-soft-surface rounded-lg px-4 py-3 text-sm matchrim-muted md:col-span-2">
	                  {menuDecision.anchored > 0
		                    ? `${menuDecision.anchored} pin${menuDecision.anchored !== 1 ? 'es' : ''} se han anclado a posiciones fiables. La afinidad y el detalle permanecen en la lista para no tapar el texto.`
                    : 'La lectura no ha devuelto posiciones fiables para esta foto. Mantengo el ranking como lista y no invento marcadores sobre líneas dudosas.'}
	                </div>
	              </CardContent>
	            </Card>
		          )}

              {!isNative && menuTools139}

		          {visibleScannedWines.length > 0 && (
		            <div ref={list215} className={`matchrim-surface overflow-hidden rounded-lg bg-white${isNative ? ' scroll-mt-24' : ''}`}>
		              {/* 139: on iOS the heading above already names the list; the edit shortcut is not needed: editing lives in «Más opciones». */}
		              {!isNative && <div className="flex items-center justify-between gap-3 border-b border-stone-100 px-3 py-2">
		                <h3 className="font-semibold text-slate-950">Lista de la carta</h3>
		                <span role="status" aria-live="polite" aria-atomic="true" className="text-xs text-slate-500">{visibleScannedWines.length} {visibleScannedWines.length === 1 ? 'resultado' : 'resultados'}</span>
		              </div>}
		              <SteadyRows202 native={isNative} live={live202 || late202 || pricesComing204 || (isNative && (scannedWines as LiveWine202[]).some(wine => wine.pendiente202))} used={() => finger202.current.used}>
	                        {listRows202.map(({ wine, index }, at162) => isNative ? (() => {
                        // 139: one tappable row per wine: name, price and the answer to «¿me gustará?».
                        // 140: three short lines. An exact or likely wine shows its Winerim name and bottle, with the
                        // list's own words small; the other wines of a range stay closed behind one short control.
                        const verdict: SaidVerdict202 = said202[index] ?? { kind: 'pending' }, own = verdict.own202, saidLine = saidLine202(verdict);
                        const shown = shownName140(wine, verdict);
                        const pictured = verdict.kind === 'estimate' || verdict.kind === 'likely' ? verdict.estimate.row : null;
                        const price = [rowPrice191(wine, index), literalMenuServingFormat95(wine)].filter(Boolean).join(' · ');
                        const answer = own?.score ? '' : verdict.kind === 'verified' ? `${verdict.title} · Con ficha de Winerim`
                          : verdict.kind === 'estimate' ? `${verdict.title} (estimación)`
                            : verdict.kind === 'likely' ? `${verdict.title} · probablemente, por el precio`
                              : verdict.kind === 'pending' ? isLiteralWineStyle95(wine) ? 'Estilo de la carta \u00b7 botella sin identificar'
                                : profile139 ? 'Sin ficha de Winerim todavía' : scanProfile?.status === 'missing' ? '' : 'Sin nota: no hemos podido cargar tu perfil'
                                : menuVerdictText139(verdict);
                        const ordered207 = orderedAt207(here207, menuLineKey139(wine));
                        const line206 = table206 && table206[index].figures.length > 1 ? table206[index] : null;
                        const spoken = (own?.score ? `${ownTitle202(own)}. ${saidLine}` : verdict.kind === 'pending' ? answer : verdict.kind === 'verified' ? `${menuVerdictText139(verdict)} · Con ficha de Winerim` : menuVerdictText139(verdict)) + (line206 ? `. ${line206.figures.map(({ name, text }) => `${name}: ${text}`).join('. ')}` : '');
                        const choices = verdict.kind === 'likely' || verdict.kind === 'range' || verdict.kind === 'mismatch' ? verdict.options : [];
                        const lineKey = menuLineKey139(wine), choosing = choices.length > 0 && openChoices140.has(lineKey);
                        const score = !line206 && menuVerdictCertain140(verdict) && <ScorePill150 score={verdict.score} estimate={!own?.score} />;
                        // 162: the wines without a number sat at the end with nothing saying why, and read as «no los ha leído».
                        const blank162 = (kind: MenuVerdict139['kind']) => kind === 'none' || kind === 'pending';
                        const firstBlank162 = !live202 && !late202 && scanSortMode === 'compatibility' && blank162(verdict.kind) && at162 > 0
                          && !blank162((said202[listRows202[at162 - 1].index] ?? { kind: 'pending' }).kind);
                        return <div key={rowId202({ wine, index })} data-row202={rowId202({ wine, index })} role="listitem" className="min-w-0" data-testid="native-menu-row139">
                          {firstBlank162 && <p className="bg-stone-50 px-[12px] py-3 text-sm leading-5 text-stone-700" data-testid="native-menu-blank162">
                            <span className="block font-semibold text-stone-950">Leídos de la carta, sin nota todavía</span>
                            Están en la carta, pero aún no hemos dado con su ficha. Toca uno para buscarlo por su nombre.</p>}
                          <div className="flex min-w-0 items-stretch [html.matchrim-accessibility-text_&]:flex-col">
                            <button type="button" aria-label={`${shown.name}${yearAfter212(shown.name, wine.anada)}. ${shown.listed ? `En la carta: ${shown.listed}. ` : ''}${price}. ${tagged209.has(index) ? 'Buen precio. ' : ''}${wanted215.has(index) ? `${wantedText215(wanted215.get(index)!, harvest215(wine))}. ` : ''}${spoken}${ordered207 ? '. Pedido' : ''}`}
                              className={`matchrim-pressable flex min-h-[44px] min-w-0 flex-1 items-start gap-3 px-[12px] py-3 text-left [html.matchrim-accessibility-text_&]:flex-wrap [html.matchrim-accessibility-text_&]:gap-[8px] ${highlightedWineIndex === index ? 'bg-amber-50' : 'hover:bg-stone-50'}`}
                              onClick={(event) => openWineDetail(index, event.currentTarget)}>
                              {/* 209: without its photo, the bottle takes the colour of the wine: a list was a column of small grey bottles, all alike. */}
                              {pictured && <NativeWinePhoto98 src={pictured.photo} name={shown.name} type={pictured.type || wine.tipo} className="h-[56px] w-[40px] [&>img]:p-[2px] [&_span_span]:hidden" />}
                              <span className="min-w-0 flex-1 [html.matchrim-accessibility-text_&]:basis-full">
                                <span className="block whitespace-normal break-words font-semibold text-slate-950">{shown.name}{yearAfter212(shown.name, wine.anada)}</span>
                                <span className={"block whitespace-normal break-words text-sm text-slate-600"}>{price}{tagged209.has(index) && <GoodPriceTag209 className="ml-2 align-[1px]" />}</span>
                                {shown.listed && <span className="line-clamp-2 text-xs leading-4 text-stone-500 [overflow-wrap:anywhere]">En la carta: {shown.listed}</span>}
                                {renderNativeTakeawayPrice(wine, requestedServiceFormat === 'any' ? null : requestedServiceFormat)}
                                <span hidden={!answer} className={`mt-1 flex items-center gap-2 whitespace-normal break-words text-sm ${menuVerdictCertain140(verdict) || verdict.kind === 'range' ? 'text-stone-800' : 'text-stone-500'}`} data-testid="native-menu-verdict139">
                                  {verdict.kind === 'loading' && <Loader2 className="h-3 w-3 shrink-0 animate-spin" aria-hidden="true" />}{answer}</span>
                                {ordered207 && <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-red-900 px-2 py-0.5 text-xs font-semibold text-white" data-testid="row-ordered207"><CheckCircle className="shrink-0" style={{ width: 14, height: 14 }} aria-hidden="true" />Pedido</span>}
                                {wanted215.has(index) && <WantedTag215 text={wantedText215(wanted215.get(index)!, harvest215(wine))} className="mt-1" />}
                                {line206 && <TableFigures206 line={line206} className="mt-1" />}
                                {own && <span className={`mt-1 block w-fit whitespace-normal break-words rounded-xl px-2 py-0.5 text-sm font-semibold ${ownTone202(own.state)}`} data-testid="native-menu-own184">{saidLine}</span>}
                              </span>
                              {choices.length === 0 && score}
                              {choices.length === 0 && <ChevronRight aria-hidden="true" className="mt-1 shrink-0 text-stone-400 [html.matchrim-accessibility-text_&]:hidden" style={{ width: 20, height: 20 }} />}
                            </button>
                            {choices.length > 0 && <div className="flex shrink-0 flex-col items-end justify-between py-2 pr-[12px] [html.matchrim-accessibility-text_&]:items-start [html.matchrim-accessibility-text_&]:pl-[12px]">
                              {score}
                              <button type="button" aria-expanded={choosing} data-testid="native-menu-choose140"
                                className={`matchrim-pressable flex min-h-[44px] max-w-[7rem] items-center whitespace-normal text-right [html.matchrim-accessibility-text_&]:max-w-none [html.matchrim-accessibility-text_&]:text-left font-medium text-red-900 underline underline-offset-4 ${verdict.kind === 'range' ? 'text-sm' : 'text-xs'}`}
                                onClick={() => setOpenChoices140(current => { const next = new Set(current); if (!next.delete(lineKey)) next.add(lineKey); return next; })}>
                                {verdict.kind === 'likely' ? '¿Es otro? Elegir' : verdict.kind === 'range' ? 'Elegir el vino' : 'Ver otros vinos de la bodega'}</button>
                            </div>}
                          </div>
                          {choosing && <div className="min-w-0 px-[12px] pb-3">{renderChoices140(wine, choices)}</div>}
                        </div>;
                      })() : (
		                  <button
		                    key={`${wine.nombre}-${index}-list-row`}
		                    type="button"
                    aria-label={`Abrir ${isNative && isLiteralWineStyle95(wine) ? 'estilo' : 'vino'} ${index + 1}: ${wine.nombre}${isNative && literalMenuServingFormat95(wine) ? ` · ${literalMenuServingFormat95(wine)}` : ''}`}
			                    className={`matchrim-pressable flex min-h-16 w-full flex-wrap items-center gap-3 ${isNative ? 'px-[12px]' : 'px-3'} py-3 text-left ${highlightedWineIndex === index ? 'bg-amber-50' : 'hover:bg-stone-50'}`}
		                    onClick={(event) => openWineDetail(index, event.currentTarget)}
		                  >
	                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-stone-950 text-sm font-bold text-white">{index + 1}</span>
		                    <span className={isNative ? 'min-w-[min(6rem,100%)] flex-1 [html.matchrim-accessibility-text_&]:basis-full' : 'min-w-[min(6rem,100%)] flex-1'}>
	                      <span className="block whitespace-normal break-words font-semibold text-slate-950">
                            {wine.nombre}{wine.anada ? ` ${wine.anada}` : ''}
                          </span>
		                      <span className="block whitespace-normal break-words text-xs text-slate-500">
		                        {[wine.productor, wine.region, wine.campos_inferidos?.includes('servicio') ? 'Servicio sin confirmar' : wine.servicio, isNative ? literalMenuServingFormat95(wine) : null].filter(Boolean).join(' · ') || 'Datos por revisar'}
		                      </span>
                          <span className={`block whitespace-normal break-words text-xs ${wine.precio_manual_pendiente ? 'font-medium text-amber-800' : 'text-slate-500'}`}>{listPriceText(wine, index)}</span>
                          {renderNativeTakeawayPrice(wine, requestedServiceFormat === 'any' ? null : requestedServiceFormat)}
                          {isNative && Boolean(wine.lecturas_alternativas?.length) && <span className="block whitespace-normal break-words text-xs font-medium text-amber-800">Lecturas distintas: abre el detalle para revisar</span>}
		                    </span>
		                    <span className="shrink-0 text-right">
		                      {getWineDecision(wine).score !== null
                            ? <span className="block text-lg font-bold text-red-900">≈{getWineDecision(wine).score}{isNative ? '/100' : '%'}</span>
                            : <span className="block text-xs text-stone-600">Afinidad pendiente</span>}
		                      <span className="block text-[11px] text-slate-500">{isNative ? catalogWineFromVerifiedSheet({
                            name: wine.nombre, producer: wine.productor, vintage: wine.anada, region: wine.region, country: wine.pais,
                            inferredFields: wine.campos_inferidos,
                          }, wine.originalSheet) ? 'Con ficha de Winerim' : isLiteralWineStyle95(wine) ? 'Estilo de la carta \u00b7 botella sin identificar' : 'Sin ficha de Winerim todavía'
                            : `Identidad ${getConfidenceBand(wine.confidence)}`}</span>
		                    </span>
		                  </button>
		                ))}
		              </SteadyRows202>
		            </div>
		          )}

	          {visibleScannedWines.length === 0 ? (
            <Card className="rounded-lg">
              <CardContent className="p-8 text-center text-sm text-muted-foreground">
                {isNative ? 'Ningún vino de esta carta cumple lo que has filtrado.' : 'No hay vinos que cumplan esos filtros. Prueba a subir el precio máximo o cambiar el tipo.'}
              </CardContent>
            </Card>
	          ) : (
	            isNative ? null : menuSheets139
		          )}

              {/* 139: a wine list rarely fits in one photo; more photos add to the same list. */}
              {isNative && <div className="min-w-0 space-y-2" data-testid="native-menu-add-page139">
                {loading ? <p role="status" className="flex items-center gap-2 text-sm text-stone-700"><Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />{live202 && menuPages139 === 1 ? 'Seguimos leyendo la carta…' : 'Leyendo la nueva página…'}</p> : <>
                  <p className="text-sm text-stone-600">¿La carta sigue en otra página? Añádela a esta misma lista.</p>
                  <div className="grid min-w-0 grid-cols-1 gap-2">
                    <Button type="button" className="matchrim-pressable h-auto min-h-12 gap-2 whitespace-normal bg-red-900 text-white hover:bg-red-800" disabled={Boolean(savingWineKey)}
                      onClick={() => void openCamera133(addCameraInputRef139.current)}><Camera className="h-4 w-4 shrink-0" aria-hidden="true" />Añadir otra página</Button>
                    <Button type="button" variant="outline" className="h-auto min-h-[44px] gap-2 whitespace-normal" disabled={Boolean(savingWineKey)}
                      onClick={() => { if (addFileInputRef139.current) { addFileInputRef139.current.value = ''; addFileInputRef139.current.click(); } }}><Upload className="h-4 w-4 shrink-0" aria-hidden="true" />Añadir una foto de la galería</Button>
                  </div>
                </>}
              </div>}
              {isNative && !live202 && <details ref={moreRef139} className="group/more min-w-0" data-testid="native-menu-more139">
                <summary className={foldHead204}><span className="min-w-0">Más opciones</span><ChevronRight aria-hidden="true" className="shrink-0 text-stone-500 group-open/more:rotate-90" style={{ width: 20, height: 20 }} /></summary>
                <div className="min-w-0 space-y-3 pt-2">
                  {visibleScannedWines.length > 0 && menuSheets139}
                  {menuTools139}
                  {menuReRead139}
                </div>
              </details>}

		          {restaurantName && (
	            <div className="rounded-lg border border-red-100 bg-red-50/80 p-4">
	              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
	                <div>
	                  <p className="font-semibold text-red-950">Este restaurante todavía no usa Winerim</p>
	                  <p className="text-sm text-red-900/75">
	                    El escaneo queda como señal de demanda. También puedes enviárselo al restaurante.
	                  </p>
	                </div>
	                <div className="grid grid-cols-2 gap-2 sm:flex">
	                  <Button asChild variant="outline" size="sm" className="gap-2 bg-white">
	                    <a href={restaurantMailtoHref}>
	                      <Mail className="h-4 w-4" />
	                      Email
	                    </a>
	                  </Button>
	                  <Button asChild size="sm" className="gap-2 bg-red-800 hover:bg-red-900">
	                    <a href={restaurantWhatsappHref} target="_blank" rel="noopener noreferrer">
	                      <MessageCircle className="h-4 w-4" />
	                      WhatsApp
	                    </a>
	                  </Button>
	                </div>
	              </div>
	            </div>
	          )}
	        </div>
	      )}

	      {back210 && !half203 && <button type="button" disabled={Boolean(savingWineKey)} className="min-h-11 text-left text-sm font-semibold text-red-900 underline underline-offset-4" data-testid="native-menu-other210" onClick={() => clearScan()}>Leer otra carta</button>}
	      {isNative && <WaiterCard211 card={waiter211} onClose={() => setWaiter211(null)} onClosed={() => { if (waiterFrom211.current?.isConnected) waiterFrom211.current.focus(); }} />}
	      <Drawer autoFocus open={selectedPinIndex !== null} onOpenChange={(open) => {
          if (!open) { detailFocusRef.current.open = false; if (profileRetryRef.current) invalidateProfileRetry(); setSelectedPinIndex(null); }
        }}>
	        <DrawerContent onCloseAutoFocus={restoreDetailFocus} className={isNative ? 'w-full min-w-0 max-w-[100vw] max-h-[88vh] border-stone-200 bg-stone-50 [&>div:first-child]:mt-[8px] [&>div:first-child]:h-[4px]' : 'w-full min-w-0 max-w-[100vw] max-h-[88vh] border-stone-200 bg-stone-50'}>
	          {selectedPinWine && selectedPinIndex !== null && (
	            <>
	              <DrawerHeader className={isNative ? 'min-w-0 shrink-0 break-words border-b border-stone-200 bg-white py-[12px] pl-[16px] pr-[8px] text-left' : 'min-w-0 shrink-0 break-words border-b border-stone-200 bg-white text-left'}>
	                <div className={isNative ? 'flex min-w-0 items-start justify-between gap-[4px]' : 'flex items-start justify-between gap-3'}>
	                  <div className={isNative ? 'max-h-[40vh] min-w-0 flex-1 overflow-y-auto' : 'min-w-0'}>
	                    <DrawerTitle className={isNative ? 'tracking-normal' : undefined}>{!isNative && `${selectedPinIndex + 1}. `}{selectedPinWine.nombre}{isNative && literalMenuServingFormat95(selectedPinWine) && <span className="block text-sm font-normal leading-6 text-slate-600">{literalMenuServingFormat95(selectedPinWine)}</span>}</DrawerTitle>
	                    <DrawerDescription className={isNative ? 'sr-only' : 'mt-1'}>
	                      {[selectedPinWine.productor, selectedPinWine.region, formatPrice(selectedPinWine.precio, selectedPinWine.moneda)].filter(Boolean).join(' · ') || 'Datos por revisar'}
	                    </DrawerDescription>
	                  </div>
	                  <DrawerClose asChild>
	                    <Button type="button" variant="ghost" size="icon" className={isNative ? 'h-[44px] w-[44px] shrink-0' : 'h-11 w-11 shrink-0'} aria-label="Cerrar detalle"><X className={isNative ? 'h-[20px] w-[20px]' : 'h-4 w-4'} style={isNative ? { width: 20, height: 20 } : undefined} /></Button>
	                  </DrawerClose>
	                </div>
	              </DrawerHeader>
              <div role="region" aria-label="Contenido del vino" tabIndex={0} className={isNative ? 'min-h-[44px] min-w-0 flex-1 overflow-y-auto break-words p-[16px]' : 'min-h-0 min-w-0 flex-1 overflow-y-auto break-words p-4'}>
                {/* 210: the list already says what the figures are based on; here it stays only when there is something to do. */}
                {!(isNative && scanProfile?.status === 'ready' && !retryingProfile) && renderProfileRecovery()}
                {isNative && (() => { const verdict = verdicts139[selectedPinIndex], row = verdict && (verdict.kind === 'estimate' || verdict.kind === 'likely') ? verdict.estimate.row : null, sheet = verdict?.kind === 'verified' ? selectedPinWine.originalSheet : null, good = tagged209.get(selectedPinIndex);
                  const known = row ? { name: withNote210(storeOptionName139((verdict as { estimate: Parameters<typeof storeOptionName139>[0] }).estimate), selectedPinWine.nombre), winery: row.winery, region: row.region, country: row.country, grapes: row.grapes }
                    : sheet ? { name: sheet.name, winery: sheet.producer, region: sheet.region, country: sheet.country, grapes: sheet.grapes } : { winery: selectedPinWine.productor, region: selectedPinWine.region };
                  return <WineFacts210 photo={row?.photo ?? null} type={row?.type || sheet?.type || selectedPinWine.tipo} name={shownName140(selectedPinWine, verdict).name} facts={wineFacts210({ title: selectedPinWine.nombre, vintage: selectedPinWine.anada, type: row?.type || sheet?.type || selectedPinWine.tipo, ...known })}
                    price={rowPrice191(selectedPinWine, selectedPinIndex)} tag={good && <GoodPriceTag209 className="ml-2 align-[1px]" />}>
                    {renderNativeTakeawayPrice(selectedPinWine)}{good && <GoodPriceNote209 good={good} bare />}{wanted215.has(selectedPinIndex) && <WantedTag215 text={wantedText215(wanted215.get(selectedPinIndex)!, harvest215(selectedPinWine))} className="mt-3" />}</WineFacts210>; })()}
                {isNative && scannedWines[selectedPinIndex] && <ShowWaiter211 onShow={from => showWaiter211(selectedPinIndex, from)} />}
                {isNative && !isLiteralWineStyle95(selectedPinWine) && (() => { const verdict = verdicts139[selectedPinIndex], row = verdict && (verdict.kind === 'estimate' || verdict.kind === 'likely') ? verdict.estimate.row : null, sheet = verdict?.kind === 'verified' ? selectedPinWine.originalSheet : null;
                  return <SayName215 name={shownName140(selectedPinWine, verdict).name} winery={row?.winery ?? sheet?.producer ?? selectedPinWine.productor} country={row?.country ?? sheet?.country ?? selectedPinWine.pais} region={row?.region ?? sheet?.region ?? selectedPinWine.region} />; })()}
                {isNative && (() => { const verdict = verdicts139[selectedPinIndex]; const row = verdict && (verdict.kind === 'estimate' || verdict.kind === 'likely') ? verdict.estimate.row : null;
                  return <EvolutionAdvice166 name={row ? [row.name, row.subname].filter(Boolean).join(' ') : selectedPinWine.nombre} producer={row ? row.winery : selectedPinWine.productor} className="mb-3" />; })()}
                {isNative && renderWineAffinityExplanation(selectedPinWine, true)}
                {isNative && (!loading || live202) && <MenuLineFix198 key={`fix198-${rowKey202(selectedPinWine) ?? `i${selectedPinIndex}`}`} wine={selectedPinWine} index={selectedPinIndex} onFix={fix => fixLine198(selectedPinIndex, fix)} onPrice={updated => updateScannedWine(selectedPinIndex, updated)} onUnchoose={() => { const before = unchosen211(selectedPinWine); if (before) updateScannedWine(selectedPinIndex, before); }}
                  locked={Boolean(savedCardsRef.current.has(selectedPinIndex) || pendingIdentitiesRef.current.has(selectedPinIndex) || unconfirmedWineIndexes.has(selectedPinIndex) || identityHoldIndexes.has(selectedPinIndex) || savingWineKey)} />}
                {isNative && user && !isLiteralWineStyle95(selectedPinWine) && scannedWines[selectedPinIndex] && <OrderedThis207 key={`ordered207-${rowKey202(selectedPinWine) ?? selectedPinIndex}`} owner={user.id} order={orderedAt207(here207, lines207[selectedPinIndex])} several={company206.length > 0} disabled={live202 && rowPage202(selectedPinWine) === livePage202.current} draft={ordering207(selectedPinIndex)} />}
                {(() => {
                  // 140: saving a wine of the list took «Más opciones → Guardar o corregir un vino». A wine we are
                  // sure of (verified, exact or likely) is saved from its own sheet, with the same function and key.
                  const verdict = isNative ? verdicts139[selectedPinIndex] : null;
                  if (!verdict || !menuVerdictCertain140(verdict) || isLiteralWineStyle95(selectedPinWine)) return null;
                  const saveKey = `wishlist-${selectedPinWine.nombre}-${selectedPinIndex}`, wish = wanted215.get(selectedPinIndex), there = Boolean(wish) && sameHarvest215(wish!, harvest215(selectedPinWine)), saved = savedWineKeys.has(saveKey) || there;
                  // 202: the rows of the photo being read can still change place: they are saved when it is complete.
                  const unsettled = live202 && rowPage202(selectedPinWine) === livePage202.current;
                  const winerim = verdict.kind === 'verified' ? null : { nombre: withNote210(storeOptionName139(verdict.estimate), selectedPinWine.nombre), productor: verdict.estimate.row.winery };
                  return <div className="my-3 min-w-0" data-testid="native-menu-save140">
                    <Button type="button" variant="outline" className="h-auto min-h-[44px] w-full min-w-0 gap-2 whitespace-normal px-[12px] py-[10px]"
                      disabled={Boolean(savingWineKey) || !isNative && unconfirmedWineIndexes.has(selectedPinIndex) || identityHoldIndexes.has(selectedPinIndex) || saved || unsettled}
                      onClick={() => void saveScannedWine(selectedPinWine, selectedPinIndex, 'wishlist', false, winerim)}>
                      {saved ? <CheckCircle className="h-4 w-4 shrink-0 text-green-600" /> : savingWineKey === saveKey ? <Loader2 className="h-4 w-4 shrink-0 animate-spin" /> : <BookmarkPlus className="h-4 w-4 shrink-0" />}
                      {savedWineKeys.has(saveKey) ? 'Guardado en Por probar' : there ? 'Ya está en Por probar' : 'Guardar en Por probar'}</Button>
                    {unsettled && <p className="mt-2 text-sm text-stone-600">Podrás guardarlo en cuanto terminemos de leer la carta.</p>}
                    {unconfirmedWineIndexes.has(selectedPinIndex) && <p role="status" className="mt-2 text-sm text-amber-900">{isNative ? 'No sabemos si se ha guardado. Toca otra vez y lo comprobamos.' : 'Guardado sin confirmar. Revisa Bodega antes de repetirlo.'}</p>}
                  </div>;
                })()}
	                {!isNative && <div className="matchrim-data-rail mb-4 grid grid-cols-3 gap-3 rounded-lg px-2 py-3 text-center">
	                  <div><div className="text-xl font-bold text-red-900">{selectedPinDecision?.score == null ? '-' : `≈${selectedPinDecision.score}%`}</div><div className="text-xs text-slate-500">{selectedPinDecision?.state === 'pending' ? 'Afinidad pendiente' : 'Afinidad estimada'}</div></div>
	                  <div><div className="text-xl font-bold capitalize text-slate-900">{getConfidenceBand(selectedPinWine.confidence)}</div><div className="text-xs text-slate-500">Señal de identidad</div></div>
	                  <div><div className="truncate text-sm font-bold capitalize text-slate-900">{selectedPinWine.tipo || '-'}</div><div className="text-xs text-slate-500">Tipo</div></div>
	                </div>}
	                <WinerimOriginalSheet sheet={selectedPinWine.originalSheet} />
                    {/* 163 (owner's video of the 162: «vamos a buscar un Ondare… no está buscando nada»): the hand search
                        of a list line used the old strict lookup, which does not read the store. It is now the store's
                        own search, tolerant of slips; the wine chosen gives the line the same labelled estimate. */}
                    {(() => { const verdict = isNative ? verdicts139[selectedPinIndex] : null;
                      if (!isNative || !profile139 || selectedPinWine.originalSheet?.detailVerified || (verdict && menuVerdictCertain140(verdict))) return null;
                      const key = menuLineKey139(selectedPinWine);
                      return <section className="my-3 min-w-0 space-y-2 rounded-2xl bg-stone-50 p-3" aria-label="Buscar este vino en Winerim" data-testid="menu-line-search163">
                        <h4 className="text-base font-semibold text-stone-950">Búscalo tú en Winerim</h4>
                        <p className="text-sm leading-5 text-stone-600">Escribe el nombre o la bodega y toca tu vino: le pondremos su nota.</p>
                        <NativeStoreSearch139 key={key} quiet rated202={rated184} query={lineQuery163.get(key) ?? readListingLine139({ name: selectedPinWine.nombre }).query}
                          onQuery={value => { keepLine202(selectedPinWine); setLineQuery163(current => new Map(current).set(key, value)); }}
                          onSelect={row => { const attributes = usableStoreSensory138(row);
                            if (!attributes) { toast.error('Ese vino no tiene todavía los datos para calcular cuánto encaja contigo.'); return; }
                            edited141.current.add(menuPage141(selectedPinWine)); keepLine202(selectedPinWine);
                            const estimate: StoreEstimate138 = { row, attributes, typicalPrice: (row as { bottlePrice?: number | null }).bottlePrice ?? null, spread214: (row as StoreEstimate138).spread214 };
                            setEstimates139(current => new Map(current).set(key, { kind: 'exact', estimate })); setHand197(current => new Map(current).set(key, estimate));
                            // 197: after «¿No es este vino?» the one found by hand was not shown: the line stayed without a wine.
                            setRejected178(current => { const next = new Set(current); next.delete(key); return next; });
                            setPicked139(current => { const next = new Map(current); next.delete(key); return next; }); }} />
                      </section>; })()}
                    {wrapLookup139(!selectedPinWine.originalSheet?.detailVerified, <>
                    {!selectedPinWine.originalSheet?.detailVerified && <WinerimSheetLookup identity={{
                      name: selectedPinWine.nombre, producer: selectedPinWine.productor, vintage: selectedPinWine.anada,
                      inferredFields: selectedPinWine.campos_inferidos,
                      region: selectedPinWine.campos_inferidos?.includes('region') ? null : selectedPinWine.region,
                      country: selectedPinWine.campos_inferidos?.some(field => /^(country|pais|país)$/i.test(field)) ? null : selectedPinWine.pais,
                    }} onVerified={(sheet) => {
                      const identity = menuCardIdentity(selectedPinWine);
                      setScannedWines(current => current.map((wine, index) => {
                        if (index !== selectedPinIndex || menuCardIdentity(wine) !== identity) return wine;
                        const catalog = catalogWineFromVerifiedSheet({ name: wine.nombre, producer: wine.productor,
                          vintage: wine.anada, region: wine.region, country: wine.pais, inferredFields: wine.campos_inferidos }, sheet);
                        if (!catalog) return wine;
                        const next = applyMenuWineEvidence(wine, scanProfile?.profile ?? null, catalog); touchRow202(wine, next); return next;
                      }));
                    }} />}
	                {isNative && !loading && !retryingProfile && !selectedPinWine.originalSheet?.detailVerified && !savingRef.current
                    && !savedCardsRef.current.has(selectedPinIndex) && !unconfirmedRef.current.has(selectedPinIndex)
                    && !identityHoldsRef.current.has(selectedPinIndex) && <WinerimCandidatePicker95
                      initialQuery={withoutNote210(selectedPinWine.nombre)}
                      contextKey={JSON.stringify([selectedPinIndex, menuCardIdentity(selectedPinWine), scanProfile?.profile])}
                      onConfirmed={sheet => {
                        if (savingRef.current || savedCardsRef.current.has(selectedPinIndex) || unconfirmedRef.current.has(selectedPinIndex)
                          || identityHoldsRef.current.has(selectedPinIndex)) return;
                        const identity = menuCardIdentity(selectedPinWine);
                        edited141.current.add(menuPage141(selectedPinWine));
                        const found207 = confirmedMenuCatalogIdentity95(selectedPinWine, sheet, scanProfile?.profile ?? null); if (found207) { touchRow202(selectedPinWine, found207); follow207(selectedPinWine, found207); }
                        setScannedWines(current => current.map((wine, index) => index === selectedPinIndex && menuCardIdentity(wine) === identity
                          ? confirmedMenuCatalogIdentity95(wine, sheet, scanProfile?.profile ?? null) ?? wine : wine));
                      }}
                    />}
                    </>)}
	                {!isNative && selectedPinWine.descripcion && <p className="mb-4 text-sm leading-6 text-slate-600">{selectedPinWine.descripcion}</p>}
                    {isNative ? <details className="my-3 text-sm">
                      <summary className="min-h-11 cursor-pointer py-3 font-medium text-stone-700">Qué he leído en la carta</summary>
                      {selectedReadingEvidence}
                    </details> : selectedReadingEvidence}
			                <div className="mb-4">
			                  <AiRimContextGuide
                            profile={scanProfile?.profile ?? null}
			                    context="menu"
			                    name={selectedPinWine.nombre}
			                    identityConfidence={selectedPinWine.confidence}
			                    affinity={selectedPinDecision?.score ?? null}
			                    attributes={selectedPinWine.atributos}
			                    sensorySource={selectedPinWine.sensorySource ?? 'inference'}
                            catalogIdentityLinked={Boolean(selectedPinWine.originalSheet?.detailVerified)}
			                    uncertaintyReasons={selectedPinWine.dudas}
			                    hasAlternatives={scannedWines.length > 1}
			                  />
			                </div>
	                {!isNative && renderWineAffinityExplanation(selectedPinWine)}
	              </div>
	              <DrawerFooter className={isNative ? 'min-w-0 shrink-0 border-t border-stone-200 bg-white p-[12px]' : 'min-w-0 shrink-0 border-t border-stone-200 bg-white'}>
	                <div className={isNative ? 'grid grid-cols-[44px_minmax(0,1fr)_44px] items-center gap-2' : 'grid grid-cols-2 gap-2'}>
	                  <Button ref={detailPreviousRef} type="button" variant="outline" aria-label={isNative ? 'Anterior' : undefined} title={isNative ? 'Vino anterior' : undefined} className={isNative ? 'matchrim-pressable h-[44px] w-[44px] min-w-0 bg-white p-0' : 'matchrim-pressable h-auto min-h-11 min-w-0 flex-wrap gap-1 whitespace-normal bg-white px-2'} disabled={step204 === 0} onClick={(event) => {
	                    const next = Math.max(0, step204 - 1);
                      if (next === 0 && document.activeElement === event.currentTarget) {
                        detailNextRef.current?.focus({ preventScroll: true });
                      }
	                    openWineDetail(walked204[next]);
	                  }}><ChevronLeft className={isNative ? 'h-[20px] w-[20px]' : 'h-4 w-4'} />{!isNative && ' Anterior'}</Button>
                    {isNative && <span className="min-w-0 text-center text-sm text-slate-600" aria-live="polite">{step204 + 1} de {walked204.length}</span>}
	                  <Button ref={detailNextRef} type="button" variant="outline" aria-label={isNative ? 'Siguiente' : undefined} title={isNative ? 'Vino siguiente' : undefined} className={isNative ? 'matchrim-pressable h-[44px] w-[44px] min-w-0 bg-white p-0' : 'matchrim-pressable h-auto min-h-11 min-w-0 flex-wrap gap-1 whitespace-normal bg-white px-2'} disabled={step204 >= walked204.length - 1} onClick={(event) => {
	                    const next = Math.min(walked204.length - 1, step204 + 1);
                      if (next === walked204.length - 1 && document.activeElement === event.currentTarget) {
                        detailPreviousRef.current?.focus({ preventScroll: true });
                      }
	                    openWineDetail(walked204[next]);
	                  }}>{!isNative && 'Siguiente '}<ChevronRight className={isNative ? 'h-[20px] w-[20px]' : 'h-4 w-4'} /></Button>
	                </div>
	              </DrawerFooter>
	            </>
	          )}
	        </DrawerContent>
	      </Drawer>
    </div>
  );
};

// 204: «Comparar», «Filtrar» and «Volver a leer» were three lines of plain text between double rules; nobody would say they open.
const fold204 = 'group/fold min-w-0 rounded-2xl border border-stone-200 bg-white px-4 [html.matchrim-accessibility-text_&]:px-[12px]', foldMark204 = 'h-5 w-5 shrink-0 text-stone-500 group-open/fold:rotate-90';
const foldHead204 = 'flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-2 text-sm font-semibold text-stone-900 [&::-webkit-details-marker]:hidden';

const SteadyRows202 = ({ native, live, used, children }: { native: boolean; live: boolean; used: () => boolean; children: ReactNode }) => native
  ? <SteadyList202 className="divide-y divide-stone-100" role="list" live={live} used={used}>{children}</SteadyList202>
  : <div className="divide-y divide-stone-100">{children}</div>;

export const WineMenuScanner = (props: WineMenuScannerProps = {}) => {
  const { user } = useAuth();
  return <WineMenuScannerSession key={user?.id ?? 'anonymous'} {...props} />;
};

export default WineMenuScanner;
