import { newId201 } from '@/utils/newId201';
import { LATE200, tellLate201 } from '@/utils/turn201';
import { labelInsertErrorResult } from '@/utils/labelScanSave';
import { dayText199 } from '@/utils/day199';
import { ratedWinesChanged168, useRatedWines157 } from '@/hooks/useRatedWines157';
import { WRITTEN199 } from '@/utils/ratedEvent168';
import { readSoon200, saveOnRow200, TAUGHT200, teachFromRating200, tellTaught200 } from '@/services/teach200';
import { brought200, clearlyOther200, COLOUR200, colour200, counted200, flavour200, keptOut200, onRequest200, ONREQUEST200, rated202, rejected200, settled200, switched200, type Taught200 } from '@/utils/teach200';
import { movedFrom202 } from '@/utils/listTaps202';
import { lostScore202, marks202, opinion202, ownScore202, ratingAfter202, saidText202, undone202, webRated202, type Opinion202, type Said202 } from '@/utils/ownScore202';
import { RateOwn202, type Unsaved202 } from '@/components/OwnScore202';
import { movedBy202 } from '@/utils/movedBy202';
import { sayAgain202 } from '@/services/sayAgain202';
import { ownOpinion202, savedLine202 } from '@/utils/ownShow202';
import { AnonymousTest196 } from '@/components/AnonymousTest196';
import { CellarOrder203 } from '@/components/CellarOrder203';
import { drawn203, inOrder203, keepOrders203, readOrders203 } from '@/utils/cellarOrder203';
import { holdPlace203, leavePlace203, placeLeft203, showRated204 } from '@/utils/cellarPlace203';
import { keepSection212 } from '@/utils/cellarSection212';
import { yearAfter212 } from '@/utils/yearAfter212';
import { useCallback, useState, useEffect, useLayoutEffect, useMemo, useRef, type ReactNode } from "react";
import { confirm135 } from '@/utils/nativeConfirm135';
import { CellarOpenSoon191 } from '@/components/CellarOpenSoon191';
import { CellarTogether206, tasteAtHome207 } from '@/components/CellarTogether206';
import { ExportWines191 } from '@/components/ExportWines191';
import { ImportLink199, ImportWines199, openImport199 } from '@/components/ImportWines199';
import { mineRoute199, type Found199 } from '@/utils/mineSearch199';
import { MORE202, MoreWines199, STEP199 } from '@/components/MoreWines199';
import { allRows199 } from '@/utils/allRows199';
import { CellarTwin191 } from '@/components/CellarTwin191';
import { ManualFound213 } from '@/components/ManualFound213';
import { useManualSearch213 } from '@/hooks/useManualSearch213';
import { chosen213, found213, holds213, linked213, renamed213, yearOf213, type Pick213 } from '@/utils/manualSearch213';
import { rememberKind195 } from '@/utils/typeLeaning195';
import { detailsAt213 } from '@/utils/wineScene212';
import type { PublicGlobalRow103 } from '@/utils/nativeGlobalCatalogue103';
import { apart191, mergeLoses212, mergePatch191, sameName202, twinLine191, twinOf191, type Twin191 } from '@/utils/twinWines191';
import { Capacitor } from '@capacitor/core';
import { CellarWineAffinity } from '@/components/CellarWineAffinity';
import { NativeCellarToolbar98 } from '@/components/NativeCellarToolbar98';
import { NativeCellarSearch187 } from '@/components/NativeCellarSearch187';
import { CellarIdentity198 } from '@/components/CellarIdentity198';
import { drank207, dropOrder207 } from '@/utils/ordered207';
import { checkOwn198, draftFromStore198, ownDraft198, ownUpdate198, savedType198 } from '@/utils/ownIdentity198';
import { formatCountryName } from '@/utils/wineFormatters';
import { winerimRejected198 } from '@/utils/rejectedSheet198';
import { offline198 } from '@/utils/keptSession198';
import { cellarScore198 } from '@/utils/cellarScore198';
import { localAccount198 } from '@/utils/matchrimLocalOwner';
import { dropCellar198, dropScore202, isNoteGone198, keepCellar198, noteEmptyCellar202, noteGone198, readCellar198, wasEmptyCellar202 } from '@/utils/privateDraft198';
import { readingAge198 } from '@/utils/lastReading198';
import { CellarBottles198 } from '@/components/CellarBottles198';
import { CellarVintage187 } from '@/components/CellarVintage187';
import { Places216, type View216 } from '@/components/Places216';
import type { PlacedWine216 } from '@/utils/history216';
import { CellarEvolution164 } from '@/components/CellarEvolution164';
import { EVOLUTION_KEY164, readEvolution164, type Evolution164 } from '@/utils/evolution164';
import { CellarWhere163 } from '@/components/CellarWhere163';
import { NativeCellarItem98 } from '@/components/NativeCellarItem98';
import { deleteOwnWinePhoto133, moveOwnWinePhoto195, readOwnWinePhoto133 } from '@/utils/ownWinePhoto133';
import { forgetWine216 } from '@/utils/startOver216';
import { readNativeWineDraft98, takeSignedOutWineDraft134 } from '@/utils/nativeWineDraft98';
import { isSettling202, pendingLine196, savedLine201, settlePendingSave160 } from '@/utils/pendingSave160';
import { savePending160 } from '@/components/NativeSaveChoice142';
import { safeWineImageUrl98 } from '@/utils/wineImage98';
import { cellarAffinityView, identitySignature, makeCellarCatalogEvidence, readCellarInitialAffinity, readCellarSensoryEvidence, withCellarInitialAffinity, type CellarAffinityWine } from '@/utils/bodegaAffinity';
import { cellarDisplayAffinity110, isHighCellarAffinity110 } from '@/utils/cellarReferenceStyle110';
import { readCellarPublicReference107 } from '@/utils/cellarPublicReference107';
import { loadMatchrimScanProfile } from '@/services/matchrimScanProfile';
import { canRetryScanProfile, type ScanProfileSnapshot } from '@/utils/scanProfile';
import { findOriginalWinerimWineForLabel, findWinerimWineForLabel } from '@/services/winerimApi';
import { applyScanWineEvidence } from '@/utils/scanWineEvidence';
import { normalizeWineAttributesForInsight, type WineAttributeInput } from '@/utils/wineAffinityExplanation';
import { optionalScanNumber } from '../../supabase/functions/_shared/matchrim-scan-values';
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import AppNav from "@/components/AppNav";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { WineSearchBar } from "@/components/wine-import/WineSearchBar";
import { PurchaseInfoSelector } from "@/components/wine-import/PurchaseInfoSelector";
import { supabase } from "@/integrations/supabase/client";
import type { Json } from "@/integrations/supabase/types";
import { buildAuthRedirectPath } from "@/utils/navigation";
import { trackAppEvent } from "@/lib/analytics";
import { resolveMatchrimEdgeFunctionName } from '@/utils/matchrimEdgeRouting';
import { confirmsWineMutation } from '@/utils/matchrimWineMutation';
import { hasStoredMenuCatalogEvidence, menuLines213, readMenuPrice } from '@/utils/menuWineSave';
import { toast } from "sonner";
import { WinerimSheetLookup } from '@/components/WinerimSheetLookup';
import {
  Wine,
  Plus,
  Trash2,
  Loader2,
  Calendar,
  MapPin,
  Grape,
  ScanLine,
  Search,
  Heart,
  ThumbsUp,
  ThumbsDown,
  Meh,
  Filter,
  Star,
  Sparkles,
  CheckCircle,
  AlertCircle,
  Utensils, Undo2,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface UserWine {
  id: string;
  name: string;
  producer: string | null;
  vintage: number | null;
  region: string | null;
  country: string | null;
  grape_varieties: string[] | null;
  alcohol_content: number | null;
  tasting_notes: string | null;
  image_url: string | null;
  created_at: string;
  is_favorite: boolean;
  rating: 'love' | 'ok' | 'not_for_me' | null;
  personal_note: string | null;
  consumption_place: string | null;
  consumption_place_type: string | null;
  consumption_date: string | null;
  matchrim_affinity: number | null;
  sensory_attributes: any;
  use_for_profile_training: boolean;
  status: 'collection' | 'wishlist' | 'tasted';
  quantity: number | null;
  price: number | null;
  place_details: Json | null;
  menu_price_view?: ReturnType<typeof readMenuPrice>;
  /** 200 (iOS, only on screen): off with a flavour that nobody had verified, perhaps with the web's switch. */
  unverified200?: boolean;
}

interface LearningWine {
  id: string;
  name: string;
  rating: 'love' | 'ok' | 'not_for_me' | null;
  sensory_attributes: any;
  use_for_profile_training: boolean;
  grape_varieties: string[] | null;
  status: 'collection' | 'wishlist' | 'tasted';
  created_at: string;
  place_details: Json | null;
}

interface ExtractedWineData {
  nombre: string;
  productor: string | null;
  anada: number | null;
  region: string | null;
  pais: string | null;
  uvas: string[];
  alcohol: number | null;
  notas_cata: string | null;
  imagen_url?: string | null;
  matchrim_affinity?: number | null;
  raw_affinity?: number | null;
  affinity_confidence?: number | null;
  affinity_model?: string | null;
  sensory_attributes?: {
    potencia?: number;
    acidez?: number;
    dulzura?: number;
    taninos?: number;
    afrutado?: number;
  } | null;
  affinity_reason?: string | null;
  is_favorite?: boolean;
}

interface WineSuggestion {
  id?: string;
  name: string;
  producer: string | null;
  vintage?: number | null;
  region: string | null;
  country?: string | null;
  grape_varieties: string[] | null;
  alcohol_content?: number | null;
  tasting_notes?: string | null;
  tipo?: string | null;
  estilo?: string | null;
}

type ManualWineLookupStatus = 'idle' | 'loading' | 'done' | 'error';
type WineStatus = 'collection' | 'wishlist' | 'tasted';
type WineSection = WineStatus | 'favorites' | 'rejected';
type SectionCounts = Record<WineSection, number>;

interface WineSectionCountRow {
  id: string;
  status: WineStatus | null;
  rating: 'love' | 'ok' | 'not_for_me' | null;
  is_favorite: boolean | null;
}

// 200: with what tells a red from the white of the same house and name (twin197).
const COUNTED200 = 'id, status, rating, is_favorite, name, producer, vintage, quantity, created_at, consumption_date, grape_varieties, consumption_place, consumption_place_type, sensory_attributes, kind:place_details->>wine_type, sheet:place_details->>matchrim_taste_colour200, liked:place_details->>matchrim_liked202, score:place_details->matchrim_own_score202, said:place_details->>matchrim_said_day202, day:place_details->>matchrim_rating_at'; // 202: joining two of a wine keeps the number of either

const validWineSections: WineSection[] = ['collection', 'wishlist', 'tasted', 'favorites', 'rejected'];
const emptySectionCounts: SectionCounts = {
  collection: 0,
  wishlist: 0,
  tasted: 0,
  favorites: 0,
  rejected: 0,
};

const sectionFromRoute = (section?: string): WineSection => {
  if (section === 'no-repetir' || section === 'rejected') return 'rejected';
  return validWineSections.includes(section as WineSection) ? section as WineSection : 'collection';
};

const routeForWineSection = (section: WineSection) => {
  if (section === 'collection') return '/my-wines';
  if (section === 'rejected') return '/my-wines/no-repetir';
  return `/my-wines/${section}`;
};

const normalizeAttributeTo5 = (value: unknown) => {
  const numeric = optionalScanNumber(value);
  if (numeric === null) return null;
  const scaled = numeric > 10 ? numeric / 20 : numeric > 5 ? numeric / 2 : numeric;
  return Math.max(1, Math.min(5, Math.round(scaled)));
};

const normalizeSensoryAttributesTo5 = (attributes: unknown): WineAttributeInput | null => {
  if (!attributes || typeof attributes !== 'object' || Array.isArray(attributes)) return null;
  const attrs = attributes as Record<string, unknown>;
  if (attrs.scale !== undefined && attrs.scale !== 'winerim-0-5') return null;
  if (Capacitor.isNativePlatform() || attrs.scale === 'winerim-0-5') {
    const known = normalizeWineAttributesForInsight(attrs);
    return known ? { ...(attrs.scale === 'winerim-0-5' ? { scale: 'winerim-0-5' as const } : {}),
      potencia: known.potente, acidez: known.acidez, dulzura: known.dulce,
      taninos: known.tanico, afrutado: known.afrutado } : null;
  }
  const normalized = {
    potencia: normalizeAttributeTo5(attrs.potencia),
    acidez: normalizeAttributeTo5(attrs.acidez),
    dulzura: normalizeAttributeTo5(attrs.dulzura),
    taninos: normalizeAttributeTo5(attrs.taninos),
    afrutado: normalizeAttributeTo5(attrs.afrutado),
  };

  if (Object.values(normalized).some((value) => value === null)) return null;
  return normalized;
};

const normalizeAffinity = (value: unknown) => {
  const numeric = optionalScanNumber(value);
  if (numeric === null) return null;
  return Math.max(0, Math.min(100, Math.round(numeric)));
};

// 200: a wine kept from a menu shows its flavour when it is verified, whoever verified it: corrected with the library's sheet, it counted
// for the profile and its sheet did not show the switch to keep it out.
const provenMenu200 = (wine: CellarAffinityWine) => hasStoredMenuCatalogEvidence(wine.place_details) || (Capacitor.isNativePlatform() && Boolean(readCellarSensoryEvidence(wine, true)));
const normalizeUserWine = (wine: UserWine): UserWine => {
  const menuPrice = readMenuPrice(wine.place_details, wine.price, Capacitor.isNativePlatform());
  const catalog = !menuPrice || provenMenu200(wine);
  const trace = wine.place_details && typeof wine.place_details === 'object' && !Array.isArray(wine.place_details)
    ? wine.place_details.menu_wine_evidence : null;
  const calibrated = !menuPrice || (trace && typeof trace === 'object' && !Array.isArray(trace) && trace.affinity_calibrated === true);
  const sensory = catalog && (!Capacitor.isNativePlatform() || readCellarSensoryEvidence(wine, true))
    ? normalizeSensoryAttributesTo5(wine.sensory_attributes) : null;
  return {
    ...wine,
    price: menuPrice ? menuPrice.price : wine.price,
    menu_price_view: Capacitor.isNativePlatform() ? menuLines213(wine.place_details, wine.price) : menuPrice,
    matchrim_affinity: catalog && calibrated && (!menuPrice || sensory) ? normalizeAffinity(wine.matchrim_affinity) : null,
    sensory_attributes: sensory,
    use_for_profile_training: wine.use_for_profile_training && catalog && (!menuPrice || wine.rating !== null),
    ...(Capacitor.isNativePlatform() ? { unverified200: !sensory && (wine.unverified200 || Boolean(wine.rating && wine.sensory_attributes && !wine.use_for_profile_training)) } : {}),
  };
};

const getStoredAffinityTrace = (wine: UserWine) => {
  if (!wine.place_details || typeof wine.place_details !== 'object' || Array.isArray(wine.place_details)) return null;
  const details = wine.place_details as Record<string, Json | undefined>;
  if (details.matchrim_affinity_model !== 'confidence-v1') return null;
  const raw = Number(details.matchrim_affinity_raw);
  const confidence = Number(details.matchrim_affinity_confidence);
  if (!Number.isFinite(raw)) return null;
  return {
    raw: Math.round(raw),
    confidence: Number.isFinite(confidence) ? Math.round(confidence) : null,
  };
};

// 178 (first-time walk): «Con el nombre basta; el resto es opcional» stood over nine fields. On iOS the ones nobody
// knows by heart (region, country, grapes, alcohol, tasting notes) wait folded, open when they already hold something.
const MoreWineFields178 = ({ native, filled, children }: { native: boolean; filled: boolean; children: ReactNode }) => native
  ? <details data-testid="add-more178" open={filled || undefined} className="group border-y border-stone-200">
      <summary className="flex min-h-[44px] cursor-pointer items-center justify-between gap-2 text-sm font-medium text-stone-800">Más datos del vino (opcional)<ChevronDown className="h-5 w-5 shrink-0 text-stone-500 group-open:rotate-180" aria-hidden="true" /></summary>
      <div className="space-y-4 pb-4">{children}</div>
    </details>
  : <>{children}</>;

const MyWinesForOwner = () => {
  const isNative = Capacitor.isNativePlatform();
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { section } = useParams<{ section?: string }>();
  const isAddWineRoute = location.pathname === '/my-wines/add';
  const initialSection = sectionFromRoute(section);
  // 202 (iOS): what this phone has of the section is there from the first paint, not after a wheel; loadWines then asks for the fresh list.
  const [start202] = useState(() => { if (!isNative || !user) return null; const key = `${user.id}:${initialSection}`, seen = lastSeenWines174.get(key); if (seen) return { key, rows: seen, disk: null };
    const kept = readCellar198<UserWine>(user.id, initialSection); return kept && { key, rows: kept.rows, disk: { at: kept.at, total: kept.total } }; });
  const [wines, setWines] = useState<UserWine[]>(start202?.rows ?? []);
  // 197: the wine an answer of aiRIM named; only the first time its card is drawn.
  const openOwn197 = useRef((location.state as { openOwn197?: string } | null)?.openOwn197 ?? null);
  // 204: it was opened from the search of Inicio: closing it goes back to what was found, as with a wine of Winerim.
  const search204 = useRef(((state: { openOwn197?: string; search204?: string } | null) => state?.openOwn197 && state.search204 ? { id: state.openOwn197, query: state.search204 } : null)(location.state as { openOwn197?: string; search204?: string } | null));
  // 204: the wine they have just rated goes to another section; it is shown there, not left eighteen places down.
  const rated204 = useRef<{ id: string; section: WineSection } | null>(null);
  // 204: with something written in the search of this page, the whole list went on under the results as if it were part of them.
  const [searching204, setSearching204] = useState(false), [searchTurn204, setSearchTurn204] = useState(0);
  // The search is put away: the list they ask for was hidden under its results.
  const leaveSearch204 = () => setSearchTurn204(turn => turn + 1);
  const searchTyped204 = () => document.querySelector<HTMLInputElement>('[data-testid=cellar-search187] input')?.value ?? null; // null with the search put away
  const [learningWines, setLearningWines] = useState<LearningWine[]>([]);
  const [cellarProfile, setCellarProfile] = useState<ScanProfileSnapshot | null>(null);
  const cellarProfileController = useRef<AbortController | null>(null);
  // 134: reloads after rating/favourite/save keep the list and the previous profile on screen.
  const cellarProfileOwner = useRef<string | null>(null);
  const loadedSection134 = useRef<string | null>(start202?.key ?? null);
  const [statusFilter, setStatusFilter] = useState<WineSection>(initialSection);
  const [filterType, setFilterType] = useState<'all' | 'favorites' | 'high_affinity'>('all');
  // 197: a wine kept twice was only told in the tab that holds both; the other one may be in «Por probar» or «Probados».
  const [all197, setAll197] = useState<{ owner: string; rows: Twin191[] } | null>(null);
  // 202: one opinion for each wine: a bottle that is not rated shows what they said of the same wine in another of its entries, as the search and the camera do.
  // 205: until all of them have been read, and without a connection, the rated ones that are known (useRatedWines157).
  const rated205 = useRatedWines157(isNative);
  const ratedRows202 = useMemo(() => { const shown = new Set(wines.map(item => item.id)); return isNative ? [...wines, ...(all197 && all197.owner === user?.id ? all197.rows : rated205).filter(item => !shown.has(item.id ?? ''))].filter(item => item.rating) : []; }, [wines, all197, rated205, user?.id, isNative]);
  const elsewhere202 = (wine: UserWine) => wine.rating || !isNative ? null : ownOpinion202(ratedRows202, { name: wine.name, producer: wine.producer, vintage: wine.vintage, type: savedType198(wine.place_details) });
  // 202: worked out as it is drawn. Kept in a state of its own, every change drew the whole list twice, the first time with the old one.
  const scoring202 = isNative && filterType === 'high_affinity' ? cellarProfile : null;
  // 203 (iOS): the order of each tab. By their number, a bottle goes where the number seen on its card says, also if it was put on another bottle of that wine.
  const [orders203, setOrders203] = useState(() => isNative && user ? readOrders203(user.id) : {}), order203 = isNative ? orders203[statusFilter] ?? 'recent' : 'recent';
  const said203 = useMemo(() => order203 === 'score' ? (wine: UserWine) => ownOpinion202(ratedRows202, { name: wine.name, producer: wine.producer, vintage: wine.vintage, type: savedType198(wine.place_details) }) : null, [order203, ratedRows202]);
  const filteredWines = useMemo(() => {
    if (filterType === 'favorites') return wines.filter(w => w.is_favorite);
    if (filterType === 'high_affinity') return isNative ? wines.filter(w => isHighCellarAffinity110(w, scoring202)).sort((a, b) => (cellarDisplayAffinity110(b, scoring202) ?? 0) - (cellarDisplayAffinity110(a, scoring202) ?? 0))
      : wines.filter(w => w.matchrim_affinity !== null && w.matchrim_affinity >= 70).sort((a, b) => (b.matchrim_affinity ?? 0) - (a.matchrim_affinity ?? 0));
    const last = [...wines].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    return order203 === 'recent' ? last : inOrder203(last, order203, wine => wine.rating ? opinion202(wine) : said203!(wine));
  }, [wines, filterType, isNative, scoring202, order203, said203]);
  // 199: only so many cards are drawn at first; the wine to open is always among them. 202: and so is the one whose sheet was last open,
  // wherever a newer list puts it: out of the drawn ones, its sheet closed by itself and took the note being written with it.
  const sheet202 = useRef<string | null>(null);
  // 203: back from another screen, the list is where it was left; only with the list still in memory, which is all of it.
  const [back203] = useState(() => start202 && !start202.disk && !openOwn197.current ? placeLeft203(start202.key) : null), arrived203 = useRef(Boolean(back203));
  useLayoutEffect(() => { if (!back203) return; let stop: (() => void) | undefined, live = true; queueMicrotask(() => { if (live) stop = holdPlace203(back203); }); return () => { live = false; stop?.(); }; }, [back203]); // after the router, which goes to the top
  useLayoutEffect(() => () => { if (isNative && loadedSection134.current === `${user?.id}:${statusFilterRef198.current}`) leavePlace203(loadedSection134.current, shownRef203.current); }, []); // eslint-disable-line react-hooks/exhaustive-deps -- on leaving
  useLayoutEffect(() => { const left = isNative && user ? keepSection212(user.id, location.pathname) : undefined; return left && (() => left()); }, [isNative, user, location.pathname]);
  const here203 = useRef(location); // a tap on «Mis vinos» being already there goes up to the first one, as in the other apps of the phone
  // 204: and whoever comes to a list from the bar of the phone, from «Verlos» or going back finds the list, not what they had searched on top of it; one of their wines, opened from the search, keeps it.
  useEffect(() => { if (isNative && here203.current.key !== location.key && here203.current.pathname !== '/my-wines/add' && !here203.current.state && !location.state && !openOwn197.current && !isAddWineRoute) leaveSearch204();
    const before = here203.current; here203.current = location; if (!isNative || before.key === location.key || before.pathname !== location.pathname || before.state || location.state || isAddWineRoute) return;
    window.scrollTo({ top: 0, behavior: window.scrollY > 4000 ? 'instant' : 'smooth' }); }, [isNative, location, isAddWineRoute]);
  const [opened199, setOpened199] = useState<{ id: string; turn: number } | null>(null), [shown199, setShown199] = useState(back203?.shown ?? STEP199), more199 = useCallback(() => setShown199(count => count + MORE202), []), at202 = openOwn197.current ?? sheet202.current ?? rated204.current?.id ?? null, asked199 = at202 ? filteredWines.findIndex(wine => wine.id === at202) + 1 : 0;
  const shownRef203 = useRef(shown199); shownRef203.current = shown199;
  const [loading, setLoading] = useState(true);
  const waiting203 = isNative && Boolean(user) && loading && loadedSection134.current !== `${user?.id}:${statusFilter}`; // another tab on its way: its wheel instead of the cards, which are still those of the one before
  // The cards are drawn from here: only once its card is on screen, already open, is the errand done. 203: nor is it while another tab arrives.
  useEffect(() => { if (!waiting203 && openOwn197.current && filteredWines.some(wine => wine.id === openOwn197.current)) { openOwn197.current = null; if (location.state) navigate(location.pathname, { replace: true, state: null }); } }, [filteredWines, navigate, location.pathname, location.state, opened199, waiting203]);
  useLayoutEffect(() => { const wanted = rated204.current; if (!wanted || waiting203 || wanted.section !== statusFilter || loadedSection134.current !== `${user?.id}:${statusFilter}`) return;
    const at = filteredWines.findIndex(wine => wine.id === wanted.id); if (at < 0) { if (!loading && !disk198.current) rated204.current = null; return; }
    rated204.current = null; setShown199(count => Math.max(count, at + 1)); showRated204(wanted.id); }, [filteredWines, waiting203, loading, statusFilter, user?.id]);
  // 203 (iOS): with an order chosen, the whole list puts other wines where those of this phone were: for four tenths of a second a tap on it does nothing, as it was meant for the one that was there.
  const places203 = useRef<{ ids: string[]; order: string }>({ ids: [], order: order203 }), arriving203 = useRef(false), moved203 = useRef(-Infinity);
  useLayoutEffect(() => { if (!isNative) return; const before = places203.current, ids = filteredWines.slice(0, shown199).map(wine => wine.id); places203.current = { ids, order: order203 };
    if (arriving203.current && order203 !== 'recent' && before.order === order203 && movedFrom202(before.ids, ids) < Infinity) moved203.current = Date.now(); arriving203.current = false; }, [isNative, filteredWines, shown199, order203]);
  const [wineLoadFailed, setWineLoadFailed] = useState(false);
  // 198: the list on screen comes from this phone (nothing can be changed on it) until the server answers.
  const disk198 = useRef<{ at: number; total: number } | null>(start202?.disk ?? null), seenAt198 = useRef<number | null>(start202?.disk?.at ?? null);
  const wineLoadController = useRef<AbortController | null>(null);
  const said201 = useRef(0); // what has been saved on this screen: a list asked for before it does not bring the old one back
  const reading201 = useRef<AbortController | null>(null), again201 = useRef(false); // saved elsewhere while the list is on its way: it arrives first, and is read once more
  const coming202 = useRef<WineSection | null>(null); // the tab they are on their way to
  const settling202 = useRef(false), held202 = useRef(false), settleTurn202 = useRef(0); // a wine chosen before is being saved; an empty list that waits for it
  const countLoadController = useRef<AbortController | null>(null);
  const learningLoadController = useRef<AbortController | null>(null);
  const ownerLifetime = useRef({ active: false, generation: 0 });
  const pendingFavorites = useRef(new Set<string>());
  const [savingFavorites, setSavingFavorites] = useState<Set<string>>(new Set());
  const pendingWineActions = useRef(new Set<string>());
  const [savingWineActions, setSavingWineActions] = useState<Set<string>>(new Set());
  const wineLoadErrorRef = useRef<HTMLDivElement>(null);
  const currentOwner = useRef(user?.id);
  currentOwner.current = user?.id;
  useLayoutEffect(() => {
    const lifetime = ownerLifetime.current;
    lifetime.active = true;
    lifetime.generation += 1;
    return () => {
      lifetime.active = false;
      lifetime.generation += 1;
      wineLoadController.current?.abort();
      countLoadController.current?.abort();
      learningLoadController.current?.abort();
      cellarProfileController.current?.abort();
    };
  }, []);
  useEffect(() => {
    if (wineLoadFailed && !loading) wineLoadErrorRef.current?.scrollIntoView({ block: 'center', behavior: 'instant' });
  }, [wineLoadFailed, loading]);
  // 198: what is kept of a section is what is on screen, with the changes made on it (they came back with the old count).
  useEffect(() => { const key = loadedSection134.current; if (!isNative || !key || disk198.current || seenAt198.current === null) return;
    lastSeenWines174.set(key, wines); const cut = key.lastIndexOf(':'); keepCellar198(key.slice(0, cut), key.slice(cut + 1), wines); }, [wines, isNative]);
  const [late198, setLate198] = useState(false); // with a weak signal the kept list stayed up to half a minute without a word
  useEffect(() => { if (!isNative || !loading) { setLate198(false); return; } const timer = window.setTimeout(() => setLate198(true), 2500); return () => window.clearTimeout(timer); }, [isNative, loading]);
  const reload198 = useRef<() => void>(() => undefined), failed198 = useRef(false); failed198.current = wineLoadFailed;
  useEffect(() => { if (!isNative) return; const again = () => { if (failed198.current) reload198.current(); }; // the network is back
    window.addEventListener('online', again); return () => window.removeEventListener('online', again); }, [isNative]);
  useEffect(() => { if (!isNative) return; let timer: number | undefined;
    const undone = (event: Event) => { profileAgain200.current(); const section = (event as CustomEvent<WineSection>).detail; if (section !== statusFilterRef198.current && window.location.pathname !== '/my-wines/add' && searchTyped204() === null) { navigateToWineSection(section); return; }
      timer = window.setTimeout(() => reload198.current(), 0); };
    window.addEventListener(UNDONE198, undone); return () => { window.removeEventListener(UNDONE198, undone); window.clearTimeout(timer); }; }, [isNative]); // eslint-disable-line react-hooks/exhaustive-deps -- refs
  const profileAgain200 = useRef<() => void>(() => undefined);
  // 200: what was being saved when they left has ended, and they are back: the list may have been read before it.
  useEffect(() => { if (!isNative) return; const late = () => { if (reading201.current) again201.current = true; else reload198.current(); };
    window.addEventListener(LATE200, late); return () => window.removeEventListener(LATE200, late); }, [isNative]);
  useEffect(() => { if (!isNative) return; // 200: a rating found the wine's flavour in Winerim while its sheet was open
    const taught = (event: Event) => { const { id, patch } = (event as CustomEvent<{ id: string; patch: Taught200 }>).detail;
      setWines(rows => rows.map(row => row.id === id ? normalizeUserWine({ ...row, ...patch } as UserWine) : row)); profileAgain200.current(); };
    window.addEventListener(TAUGHT200, taught); return () => window.removeEventListener(TAUGHT200, taught); }, [isNative]);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const manualEditorBody = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isNative || !showAddDialog) return;
    let frame = 0;
    const revealFocusedField = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const body = manualEditorBody.current;
        const field = document.activeElement;
        if (!body || !(field instanceof HTMLElement) || !body.contains(field)) return;
        // WebKit does not always reveal the focused field after rotating with a keyboard.
        const bounds = body.getBoundingClientRect();
        const input = field.getBoundingClientRect();
        const inset = Math.min(8, Math.max(0, (bounds.height - input.height) / 2));
        if (input.bottom > bounds.bottom - inset) body.scrollTop += input.bottom - bounds.bottom + inset;
        else if (input.top < bounds.top + inset) body.scrollTop -= bounds.top + inset - input.top;
      });
    };
    // 213: the wines that come up under the name push down the field being written, but not the name itself. Whoever has already gone on, down to the buttons, stays there.
    let away = false, scrolled: HTMLElement | null = null;
    const looked = () => { const body = manualEditorBody.current, field = document.activeElement; if (!body || !field || !body.contains(field)) { away = false; return; } const bounds = body.getBoundingClientRect(), input = field.getBoundingClientRect(); away = input.bottom <= bounds.top || input.top >= bounds.bottom; };
    window.addEventListener('resize', revealFocusedField);
    window.addEventListener('focusin', revealFocusedField);
    window.addEventListener('focusin', looked);
    window.visualViewport?.addEventListener('resize', revealFocusedField);
    const observer = new ResizeObserver(revealFocusedField);
    const grown = new ResizeObserver(() => { if (!away && document.activeElement?.id !== 'name') revealFocusedField(); });
    const observeFrame = requestAnimationFrame(() => {
      if (manualEditorBody.current) observer.observe(manualEditorBody.current);
      if (manualEditorBody.current?.firstElementChild) { grown.observe(manualEditorBody.current.firstElementChild); manualEditorBody.current.addEventListener('scroll', looked, { passive: true }); scrolled = manualEditorBody.current; }
      revealFocusedField();
    });
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(observeFrame);
      observer.disconnect(); grown.disconnect();
      window.removeEventListener('resize', revealFocusedField);
      window.removeEventListener('focusin', revealFocusedField);
      window.removeEventListener('focusin', looked); scrolled?.removeEventListener('scroll', looked);
      window.visualViewport?.removeEventListener('resize', revealFocusedField);
    };
  }, [isNative, showAddDialog]);
  const [showPurchaseDialog, setShowPurchaseDialog] = useState(false);
  const [saving, setSaving] = useState(false);
  const form201 = useRef(newId201()), sending201 = useRef<string | null>(null);
  // Cancelling goes back to the list they came from.
  const back201 = useRef('/my-wines'); if (!isAddWineRoute) back201.current = location.pathname;
  const [extractedData, setExtractedData] = useState<ExtractedWineData | null>(null);
  const [extractedImageUrl, setExtractedImageUrl] = useState<string | null>(null);
  const [selectedWine, setSelectedWine] = useState<UserWine | null>(null);
  const statusFilterRef198 = useRef(statusFilter); statusFilterRef198.current = statusFilter;
  // 199: the wine they looked for is not in its list any more (another phone, a bottle drunk): it is said, instead of nothing.
  useEffect(() => { const asked = openOwn197.current; if (!isNative || !asked || loading || wineLoadFailed || disk198.current || routeForWineSection(statusFilter) !== location.pathname || loadedSection134.current !== `${user?.id}:${statusFilter}` || wines.some(wine => wine.id === asked)) return;
    openOwn197.current = null; if (location.state) navigate(location.pathname, { replace: true, state: null }); toast.info('Ese vino ya no está en esta lista.'); }, [loading, wineLoadFailed, wines, statusFilter, user?.id, navigate, location.pathname, location.state]); // eslint-disable-line react-hooks/exhaustive-deps
  // 204: without a connection, what the phone keeps may not have it (it keeps the last ones): it is said, and it does not open later by surprise.
  useEffect(() => { const asked = openOwn197.current; if (!isNative || !asked || loading || !wineLoadFailed || !disk198.current || sectionFromRoute(section) !== statusFilter || loadedSection134.current !== `${user?.id}:${statusFilter}` || wines.some(wine => wine.id === asked)) return;
    openOwn197.current = null; if (location.state) navigate(location.pathname, { replace: true, state: null }); toast.info(`${offline198() ? 'Sin conexión no' : 'Ahora no'} podemos abrir ese vino. Prueba dentro de un rato.`); }, [loading, wineLoadFailed, wines, statusFilter, section, user?.id, navigate, location.pathname, location.state, location.key]); // eslint-disable-line react-hooks/exhaustive-deps
  const opening204 = isNative && loading && !waiting203 && Boolean(openOwn197.current) && !wines.some(wine => wine.id === openOwn197.current); // from what the phone keeps, which does not have it: it is on its way
  const listed202 = useRef(false); // not on arriving: the wine they looked for may be further down, and is already open
  useEffect(() => { if (listed202.current) { setShown199(STEP199); sheet202.current = null; } listed202.current = true; }, [statusFilter, filterType, user?.id]);
  // 216: «Sitios», where the lists kept with their restaurant were: every place and everything uploaded. `?sitios=` opens it: from Escanear, from Inicio and on the way back from a list.
  const asked216 = isNative ? new URLSearchParams(location.search).get('sitios') : null, [menusOpen163, setMenusOpen163] = useState(Boolean(asked216)), [view216, setView216] = useState<View216>(asked216 === 'dia' ? 'dia' : 'sitio'), [adding216, setAdding216] = useState(asked216 === 'nuevo'), row216 = isNative ? new URLSearchParams(location.search).get('lectura') : null;
  useEffect(() => { if (!asked216) return; setMenusOpen163(true); setView216(asked216 === 'dia' ? 'dia' : 'sitio'); setAdding216(asked216 === 'nuevo'); }, [asked216, location.key]);
  const [manualWineSuggestions, setManualWineSuggestions] = useState<WineSuggestion[]>([]);
  const [manualWineLookupStatus, setManualWineLookupStatus] = useState<ManualWineLookupStatus>('idle');
  const [manualWineNameConfirmed, setManualWineNameConfirmed] = useState(false);
  const [manualWineSelectedFromResults, setManualWineSelectedFromResults] = useState(false);
  const [sectionCounts, setSectionCounts] = useState<SectionCounts>(emptySectionCounts);
  // What this tab shows is newer than that reading: a vintage just corrected is no longer the same wine.
  // 202: both lists by name, made once for each list and only when a sheet asks for it.
  const names202 = useMemo(() => { let made: { here: ReturnType<typeof sameName202<Twin191>>; rest: ReturnType<typeof sameName202<Twin191>>; read: Map<string, Twin191> } | null = null;
    return () => { if (made) return made; const here = wines as unknown as Twin191[], shown = new Set(here.map(item => item.id)), all = all197?.owner === user?.id ? all197?.rows ?? [] : [], read = new Map<string, Twin191>();
      for (const row of all) if (!read.has(row.id)) read.set(row.id, row);
      return made = { here: sameName202(here), rest: sameName202(all.filter(item => !shown.has(item.id))), read }; }; }, [wines, all197, user?.id]);
  const twin197 = (wine: Twin191): Twin191 | null => { const { here, rest, read } = names202();
    // 200: the list hides a flavour that nobody verified, and it may be what tells the red of a house from its white: joining them goes by it.
    const whole = (item: Twin191) => ({ ...item, sensory_attributes: item.sensory_attributes ?? read.get(item.id)?.sensory_attributes });
    const among = (rows: readonly Twin191[]) => { for (let left = rows; ;) { const twin = twinOf191<Twin191>(wine, left); if (!twin || !apart191(whole(wine), whole(twin))) return twin; left = left.filter(item => item !== twin); } };
    return among(here(wine)) ?? among(rest(wine)); };
  // 186 (owner's iPhone, no connection): the tabs said «En bodega, 0 · Probados, 0» over the wines the list still
  // showed, until the read gave up. A count is shown once it has been read; until then the tabs carry no number.
  const [countsRead186, setCountsRead186] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    producer: "",
    vintage: "",
    region: "",
    country: "",
    grape_varieties: "",
    alcohol_content: "",
    tasting_notes: "",
    personal_note: "",
    quantity: "1",
  });
  const [pick213, setPick213] = useState<Pick213 | null>(null), store213 = isNative && pick213 && holds213(formData, pick213) ? pick213 : null; // the wine of Winerim it still is
  const manualWineType206 = store213?.row.type ?? null; // the colour of Winerim's row, once touched: the white of a house is not the red at home

  const [purchaseData, setPurchaseData] = useState<any>(null);

  const navigateToWineSection = (nextSection: WineSection) => {
    openOwn197.current = null; search204.current = null; // 199: they are going somewhere else; the wine they looked for does not open there by surprise
    if (isNative) leaveSearch204();
    navigate(routeForWineSection(nextSection));
  };

  // 199: a wine of the person's found by its name. In the list on screen it opens where it is; if not, in its own section.
  const openMine199 = (wine: Found199) => { openOwn197.current = wine.id; if (!waiting203 && filteredWines.some(item => item.id === wine.id)) { setOpened199(now => ({ id: wine.id, turn: (now?.turn ?? 0) + 1 })); return; }
    setFilterType('all'); setMenusOpen163(false); navigate(mineRoute199(wine)); };
  // 216: a wine of a place opens in its own section.
  const openPlaced216 = (wine: PlacedWine216) => { setMenusOpen163(false); openMine199(wine as unknown as Found199); };

  const closeAddDialog = () => {
    setShowAddDialog(false);
    resetForm();
    // 191 (owner's iPhone): «Cancelar» on the form opened from the search left the person in Mis vinos; it goes back to that search.
    const search191 = (location.state as { search191?: unknown } | null)?.search191;
    if (isAddWineRoute) { if (isNative && typeof search191 === 'string') navigate('/', { state: { openSearch191: search191.slice(0, 120) } }); else navigate(isNative ? back201.current : '/my-wines'); }
  };

  const manualWineName = formData.name.trim();
  // 213 (iOS): Winerim is asked, not our old table; a name already looked for in Home, or a wine chosen here, is not looked for again.
  const search213 = useManualSearch213(isNative && showAddDialog && !store213 && !manualWineSelectedFromResults && !manualWineNameConfirmed ? manualWineName : null);
  const wines213 = useMemo(() => found213(search213.rows, manualWineName, formData.vintage), [search213.rows, manualWineName, formData.vintage]);
  const manualWineLookupNeedsConfirmation =
    !isNative &&
    showAddDialog &&
    manualWineName.length >= 3 &&
    (manualWineLookupStatus === 'done' || manualWineLookupStatus === 'error') &&
    manualWineSuggestions.length === 0 &&
    !manualWineNameConfirmed &&
    !manualWineSelectedFromResults;
  // Without a year written, any harvest of that wine is worth saying: «con el nombre basta», and with the name alone nothing was said.
  const had206 = (() => { if (!isNative || !showAddDialog || manualWineName.length < 3) return null; const { here, rest } = names202(), year = parseInt(formData.vintage) || null, typed: Twin191 = { id: '', name: manualWineName, producer: formData.producer.trim() || null, vintage: year, rating: null, status: 'wishlist', quantity: null, ...(manualWineType206 ? { place_details: { wine_type: manualWineType206 } } : {}) };
    // Nor is it another wine because Winerim's row, once touched, wrote down its own year, or because the one at home has none.
    return twin197(typed) ?? [...here(typed), ...rest(typed)].find(item => (!year || store213 !== null || !item.vintage) && twinOf191({ ...typed, vintage: item.vintage ?? null }, [item])) ?? null; })();
  const other206 = had206 !== null && (had206.vintage ?? null) !== (parseInt(formData.vintage) || null);
  const manualWineLookupPending = isNative ? search213.look === 'loading' && !had206 : showAddDialog && manualWineName.length >= 3 && manualWineLookupStatus === 'loading';
  const canContinueManualWine =
    manualWineName.length >= 2 &&
    !manualWineLookupPending &&
    !manualWineLookupNeedsConfirmation;
  const purchaseDialogMode: WineStatus = statusFilter === 'favorites' || statusFilter === 'rejected'
    ? 'wishlist'
    : statusFilter;

  useEffect(() => {
    if (isAddWineRoute) return;
    if (section && !validWineSections.includes(section as WineSection) && section !== 'no-repetir') {
      navigate('/my-wines', { replace: true });
      return;
    }

    const nextSection = sectionFromRoute(section);
    coming202.current = nextSection === statusFilter ? null : nextSection;
    setStatusFilter((current) => current === nextSection ? current : nextSection);
  }, [isAddWineRoute, section, navigate]); // eslint-disable-line react-hooks/exhaustive-deps -- only where the address takes them

	  useEffect(() => {
	    // 202: the address is already of the next tab and this list still of the one before: it is not asked for again on the way out.
	    if (isNative && coming202.current !== null) { if (coming202.current !== statusFilter) return; coming202.current = null; }
	    if (authLoading) return;

	    if (!user) {
	      navigate(buildAuthRedirectPath(isNative ? `${window.location.pathname}${window.location.search}` : "/my-wines"));
	      return;
	    }
	    // 160: a wine chosen before signing up (the sign-up path does not pass through the sign-in screen) is saved before the list loads.
	    // 202 (iOS): the list, the one kept on the phone too, waited for that save. Now it comes at once, and is read again once that save
	    // ends, badly too: it may have been saved and only the answer lost.
	    if (isNative) { const turn = settleTurn202.current += 1; settling202.current = isSettling202(user.id); void loadWines();
	      if (settling202.current) void settlePendingSave160(user.id, savePending160, user.email).then(done => { if (turn !== settleTurn202.current) return;
	        settling202.current = false; if (done) toast.success(savedLine201(done), { id: 'settled202' }); const waits = pendingLine196(user.id); if (waits) toast.error(waits, { id: 'waits202' });
	        void loadWines(); });
	    } else void settlePendingSave160(user.id, savePending160, user.email).then(done => { if (done) toast.success(savedLine201(done)); const waits = pendingLine196(user.id); if (waits) toast.error(waits); loadWines(); });
	    return () => {
        wineLoadController.current?.abort();
        countLoadController.current?.abort();
      };
	  }, [authLoading, user, navigate, statusFilter]);

	  useEffect(() => {
	    if (authLoading || !user) return;
	    loadLearningWines();
	    return () => { learningLoadController.current?.abort(); };
	  }, [authLoading, user]);

  useEffect(() => {
    if (isAddWineRoute) return;
    if (arrived203.current) { arrived203.current = false; return; }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [isAddWineRoute, statusFilter]);

  useEffect(() => {
    if (isNative) return; // 213: useManualSearch213
    if (!showAddDialog) {
      setManualWineSuggestions([]);
      setManualWineLookupStatus('idle');
      return;
    }

    const query = formData.name.trim();

    if (query.length < 3) {
      setManualWineSuggestions([]);
      setManualWineLookupStatus('idle');
      return;
    }

    let cancelled = false;
    setManualWineLookupStatus('loading');

    const timeout = window.setTimeout(async () => {
      try {
        const { data, error } = await supabase.functions.invoke('search-wines', {
          body: { query, limit: 6 },
        });

        if (cancelled) return;
        if (error) throw error;

        setManualWineSuggestions((data?.wines || []).filter((wine: WineSuggestion) => wine?.name));
        setManualWineLookupStatus('done');
      } catch (error) {
        if (cancelled) return;
        console.error('Error validating manual wine name:', error);
        setManualWineSuggestions([]);
        setManualWineLookupStatus('error');
      }
    }, 450);

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
    };
  }, [formData.name, showAddDialog, isNative]);

  const loadCellarProfile = async () => {
    const ownerId = user?.id;
    if (!isNative || !ownerId || !ownerLifetime.current.active) return;
    cellarProfileController.current?.abort();
    const controller = new AbortController();
    cellarProfileController.current = controller;
    if (cellarProfileOwner.current !== ownerId) setCellarProfile(null);
    try {
      const snapshot = await loadMatchrimScanProfile(ownerId, controller.signal);
      if (!controller.signal.aborted && ownerLifetime.current.active && currentOwner.current === ownerId
        && cellarProfileController.current === controller) { cellarProfileOwner.current = ownerId; setCellarProfile(snapshot); }
    } catch (error) {
      if (!controller.signal.aborted) console.error('Error loading cellar profile:', error);
    }
  };

  const loadSectionCounts = async () => {
    if (!user || !ownerLifetime.current.active) return;
    const generation = ownerLifetime.current.generation;
    countLoadController.current?.abort();
    const controller = new AbortController();
    countLoadController.current = controller;
    const isCurrent = () => ownerLifetime.current.active && ownerLifetime.current.generation === generation
      && countLoadController.current === controller && !controller.signal.aborted;

    try {
      const { data, error } = await supabase
        .from("user_wines")
        .select((isNative ? COUNTED200 : "id, status, rating, is_favorite") as "id")
        .eq("user_id", user.id)
        .abortSignal(controller.signal);

      if (!isCurrent()) return;
      if (error) throw error;

      let rows = ((data as unknown as WineSectionCountRow[]) || []);
      // 199: the server answers a thousand lines at most, and a bigger cellar was counted short.
      if (isNative && rows.length === 1000) { rows = await allRows199<WineSectionCountRow>((from, to) => supabase.from('user_wines').select(COUNTED200 as 'id').eq('user_id', user.id).order('id').range(from, to).abortSignal(controller.signal)); if (!isCurrent()) return; }
      setSectionCounts({
        collection: rows.filter((wine) => wine.status === 'collection').length,
        wishlist: rows.filter((wine) => wine.status === 'wishlist').length,
        tasted: rows.filter((wine) => wine.status === 'tasted' || Boolean(wine.rating)).length,
        favorites: rows.filter((wine) => Boolean(wine.is_favorite)).length,
        rejected: rows.filter((wine) => wine.rating === 'not_for_me').length,
      });
      setCountsRead186(true);
      if (isNative) setAll197({ owner: user.id, rows: (rows as unknown as Array<Twin191 & { kind?: string | null; sheet?: string | null } & Parameters<typeof marks202>[0]>).map(({ kind, sheet, liked, score, said, day, ...row }) => ({ ...row, place_details: { wine_type: kind, [COLOUR200]: sheet, ...marks202({ liked, score, said, day }) } })) });
    } catch (error) {
      if (!isCurrent()) return;
      console.error("Error loading wine section counts:", error);
    }
  };

	  // 172: on the owner's iPhone over 4G the first read of the list ran out of its 10 s and showed the error; pressing
	  // «Reintentar» worked. The list now tries a second time by itself, with 20 s, before saying it could not load.
	  const loadWines = async (attempt = 0) => {
	    const ownerId = user?.id;
      if (!ownerId || !ownerLifetime.current.active) return;
      // 200: the list of the tab there is now: whoever rates a wine and changes tab before the answer was left with the list of the other one.
      const section200 = isNative ? statusFilterRef198.current : statusFilter;
      const generation = ownerLifetime.current.generation;
      wineLoadController.current?.abort();
      // Counts belong to the latest list refresh, even while that list is pending.
      countLoadController.current?.abort();
      const controller = new AbortController();
      wineLoadController.current = controller; again201.current = false; held202.current = false;
      let timedOut = false; const before201 = said201.current;
      const deadline = window.setTimeout(() => { timedOut = true; controller.abort(); }, attempt === 0 ? 10000 : 20000);
      const isCurrent = () => ownerLifetime.current.active && ownerLifetime.current.generation === generation
        && currentOwner.current === ownerId && wineLoadController.current === controller
        && (!controller.signal.aborted || timedOut);
      // 174 (speed audit): coming back to this tab showed the loading screen until the server answered, every time.
      // What this account last saw in this section (this session, in memory) is shown at once while the fresh list arrives.
      const sectionKey174 = `${ownerId}:${section200}`, seen174 = isNative ? lastSeenWines174.get(sectionKey174) : undefined;
      if (seen174 && loadedSection134.current !== sectionKey174) { setWines(seen174); loadedSection134.current = sectionKey174; disk198.current = null; seenAt198.current = null; }
      // 198: the first opening of the day waited for the server, and in a basement it ended in «No hemos podido cargar».
      const kept198 = isNative && !seen174 && loadedSection134.current !== sectionKey174 ? readCellar198<UserWine>(ownerId, section200) : null;
      if (kept198) { setWines(kept198.rows); loadedSection134.current = sectionKey174; disk198.current = { at: kept198.at, total: kept198.total }; seenAt198.current = kept198.at; }
	    setLoading(true);
      setWineLoadFailed(false);
      // 198: without network there is nothing to wait for (the library spends half a minute on the session alone).
      if (isNative && offline198()) { window.clearTimeout(deadline); setWineLoadFailed(true); setLoading(false); return; }
      // 141: on iOS the section counts waited for the whole list to arrive before being asked for; they are
      // an independent read, so both now travel together (the list aborted the previous count just above).
      if (isNative) void loadSectionCounts();
      reading201.current = controller;
	    try {
      const section199 = () => {
	      let query = supabase.from("user_wines").select("*").eq("user_id", ownerId);
      
      // Filter based on status
      if (section200 === 'favorites') {
        query = query.eq("is_favorite", true);
      } else if (section200 === 'rejected') {
        query = query.eq("rating", "not_for_me");
      } else if (section200 === 'collection') {
        query = query.eq("status", "collection");
      } else if (section200 === 'wishlist') {
        query = query.eq("status", "wishlist");
      } else if (section200 === 'tasted') {
        // A tasted declaration remains visible without inventing a rating.
        query = query.or('status.eq.tasted,rating.not.is.null');
      }
      return query; };
      const query = section199();
      const { data, error } = await query.order("created_at", { ascending: false }).abortSignal(controller.signal);

      if (!isCurrent()) return;
      if (error) throw error;
      if (isNative && said201.current !== before201) { window.clearTimeout(deadline); void loadWines(attempt); return; }
      let fresh174 = ((data as UserWine[]) || []).map(normalizeUserWine);
      // 202: whoever has just made an account has a wine on its way here: until it is known where it went, «Tu bodega empieza con la primera botella» is not said.
      if (isNative && settling202.current && fresh174.length === 0 && loadedSection134.current !== sectionKey174) { held202.current = true; return; }
      // 199: nor does a longer list shrink to its first thousand while the rest is asked for: the wine open in it would close.
      const whole199 = !(isNative && fresh174.length === 1000), same199 = loadedSection134.current === `${ownerId}:${section200}`;
      arriving203.current = same199; setWines(now => whole199 || !same199 || now.length <= 1000 ? fresh174 : now); disk198.current = null;
      // 199: the server answers a thousand lines at most. The first ones are on screen already; now, all of them.
      if (!whole199) { loadedSection134.current = `${ownerId}:${section200}`; fresh174 = (await allRows199<UserWine>((from, to) => section199().order('created_at', { ascending: false }).order('id').range(from, to).abortSignal(controller.signal))).map(normalizeUserWine); if (!isCurrent()) return;
        if (said201.current !== before201) { window.clearTimeout(deadline); void loadWines(attempt); return; } arriving203.current = true; setWines(fresh174); }
      if (isNative) seenAt198.current = Date.now();
      if (isNative) { lastSeenWines174.set(sectionKey174, fresh174); if (lastSeenWines174.size > 12) lastSeenWines174.delete(lastSeenWines174.keys().next().value as string); }
      loadedSection134.current = `${ownerId}:${section200}`;
      if (!isNative) void loadSectionCounts();
    } catch (error) {
      if (!isCurrent()) return;
      console.error("Error loading wines:", error);
      if (attempt === 0 && !(isNative && offline198())) { window.clearTimeout(deadline); void loadWines(1); return; }
      setWineLoadFailed(true);
    } finally {
        window.clearTimeout(deadline);
	      if (isCurrent() && !held202.current) setLoading(false);
        if (reading201.current === controller) { reading201.current = null; if (again201.current && isCurrent()) void loadWines(); }
	    }
	  };

	  reload198.current = () => { void loadWines(); };
	  profileAgain200.current = () => { void loadCellarProfile(); };

	  const loadLearningWines = async () => {
	    if (!user || !ownerLifetime.current.active) return;
      // 141: iOS never shows the learning panel this query feeds, yet every visit downloaded all rated wines
      // (with their JSON) and only then asked for the taste profile. On iOS the profile is now asked for at once.
      if (isNative) { void loadCellarProfile(); return; }
      const generation = ownerLifetime.current.generation;
      learningLoadController.current?.abort();
      const controller = new AbortController();
      learningLoadController.current = controller;
      const isCurrent = () => ownerLifetime.current.active && ownerLifetime.current.generation === generation
        && learningLoadController.current === controller && !controller.signal.aborted;

	    try {
	      const { data, error } = await supabase
	        .from("user_wines")
	        .select("id, name, producer, vintage, region, country, rating, sensory_attributes, use_for_profile_training, grape_varieties, status, created_at, updated_at, place_details")
	        .eq("user_id", user.id)
	        .not("rating", "is", null)
	        .order("created_at", { ascending: false })
          .abortSignal(controller.signal);

	      if (!isCurrent()) return;
	      if (error) throw error;
	      setLearningWines(((data as LearningWine[]) || []).map((wine) => ({
	        ...wine,
	        sensory_attributes: (isNative && !readCellarSensoryEvidence(wine, true)) || (readMenuPrice(wine.place_details, null) && !provenMenu200(wine))
            ? null : normalizeSensoryAttributesTo5(wine.sensory_attributes),
	        use_for_profile_training: wine.use_for_profile_training && (!readMenuPrice(wine.place_details, null)
            || provenMenu200(wine)),
	      })));
	    } catch (error) {
        if (!isCurrent()) return;
	      console.error("Error loading learning wines:", error);
	    } finally {
        if (isCurrent()) void loadCellarProfile();
	    }
	  };

	  const handleExtractComplete = (wine: ExtractedWineData) => {
	    if (wine.is_favorite) navigateToWineSection('favorites');
	    setExtractedData(wine); setPick213(null);
    setExtractedImageUrl(wine.imagen_url || null);
    setFormData({
      name: wine.nombre || "",
      producer: wine.productor || "",
      vintage: wine.anada?.toString() || "",
      region: wine.region || "",
      country: wine.pais || "",
      grape_varieties: wine.uvas?.join(", ") || "",
      alcohol_content: wine.alcohol?.toString() || "",
      tasting_notes: wine.notas_cata || "",
      personal_note: "",
      quantity: "1",
    });
    setManualWineNameConfirmed(true);
    setManualWineSelectedFromResults(true);
    setShowAddDialog(true);
  };

  const handleSearchWineSelect = (wine: any) => {
    setFormData({
      name: wine.name,
      producer: wine.producer || "",
      vintage: wine.vintage?.toString() || "",
      region: wine.region || "",
      country: wine.country || "",
      grape_varieties: wine.grape_varieties?.join(", ") || "",
      alcohol_content: wine.alcohol_content != null ? String(wine.alcohol_content) : "",
      tasting_notes: wine.tasting_notes || "",
      personal_note: "",
      quantity: "1",
    });
    setShowPurchaseDialog(true);
  };

  const updateManualWineName = (value: string) => {
    if (isNative) { const next = renamed213(formData, value, pick213); setFormData(next.form); setPick213(next.pick); }
    else setFormData((current) => ({ ...current, name: value }));
    setManualWineNameConfirmed(false);
    setManualWineSelectedFromResults(false);
  };
  // 213: what Winerim says of the wine chosen, over what is written; with another name or winery it is no longer that wine.
  const choose213 = (row: PublicGlobalRow103) => { const next = chosen213(formData, pick213, row, search213.rows); setPick213(next.pick); setFormData(next.form); };

  const handleManualSuggestionSelect = (wine: WineSuggestion) => {
    setFormData((current) => ({
      ...current,
      name: wine.name || current.name,
      producer: wine.producer || "",
      vintage: wine.vintage?.toString() || "",
      region: wine.region || "",
      country: wine.country || "",
      grape_varieties: wine.grape_varieties?.join(", ") || "",
      alcohol_content: wine.alcohol_content != null ? String(wine.alcohol_content) : current.alcohol_content,
      tasting_notes: wine.tasting_notes || current.tasting_notes,
    }));
    setManualWineNameConfirmed(true);
    setManualWineSelectedFromResults(true);
    setManualWineSuggestions([]);
    setManualWineLookupStatus('done');
  };

  const startManualWineSave = (targetStatus: WineStatus) => {
    if (!canContinueManualWine) {
      if (manualWineLookupPending) {
        toast.info("Espera un momento: estoy verificando el nombre del vino");
      } else if (manualWineLookupNeedsConfirmation) {
        toast.error("Confirma que has revisado el nombre del vino antes de continuar");
      } else {
        toast.error("Escribe el nombre del vino");
      }
      return;
    }

    setStatusFilter(targetStatus);
    setShowPurchaseDialog(true);
    setShowAddDialog(false);
  };

  const handlePurchaseInfoConfirm = async (data: any) => {
    if (!formData.name || !user) {
      toast.error("El nombre del vino es obligatorio");
      return;
    }

    // Validate restaurant is selected
    // 162: on the iPhone the name of the place is optional (NativeWherePanel162 says so).
    if (!isNative && data?.location_type === 'restaurant' && !data?.place_name) {
      toast.error("Debes seleccionar un restaurante");
      return;
    }

    const mine201 = form201.current;
    if (isNative) { if (sending201.current === mine201) return; sending201.current = mine201; }
    setSaving(true);
    const ownerId = user.id;
    const generation = ownerLifetime.current.generation;
    const isCurrent = () => ownerLifetime.current.active && currentOwner.current === ownerId
      && ownerLifetime.current.generation === generation;
    try {
      const saveStatus: WineStatus = statusFilter === 'favorites' || statusFilter === 'rejected'
        ? 'wishlist'
        : statusFilter;
      const sensoryAttributes = isNative ? null : normalizeSensoryAttributesTo5(extractedData?.sensory_attributes || null);
      const manualSource = manualWineSelectedFromResults
        ? 'manual_search_result'
        : manualWineNameConfirmed
          ? 'manual_user_verified'
          : 'manual';
      const linked = isNative && store213 && !extractedData ? linked213(store213.row, store213.rows, formData.vintage) : null;
      const wineData = {
        ...(isNative ? { id: mine201 } : {}),
        user_id: ownerId,
        name: formData.name,
        producer: formData.producer || null,
        vintage: formData.vintage ? parseInt(formData.vintage) : null,
        region: formData.region || null,
        country: (linked && formData.country === formatCountryName(linked.country ?? undefined) ? linked.country : formData.country) || null,
        grape_varieties: formData.grape_varieties
          ? formData.grape_varieties.split(",").map(g => g.trim()).filter(Boolean)
          : null,
        alcohol_content: formData.alcohol_content ? parseFloat(formData.alcohol_content) : null,
        tasting_notes: formData.tasting_notes || null,
        personal_note: formData.personal_note || null,
        image_url: extractedImageUrl || (linked?.photo && /^https:\/\/app\.winerim\.com\//.test(linked.photo) ? linked.photo : null),
        matchrim_affinity: isNative ? null : normalizeAffinity(extractedData?.matchrim_affinity) ?? null,
        sensory_attributes: sensoryAttributes as Json,
        status: saveStatus,
        quantity: saveStatus === 'collection' ? parseInt(formData.quantity) || 1 : null,
        is_favorite: statusFilter === 'favorites' ? true : undefined,
        use_for_profile_training: !linked && saveStatus === 'tasted',
        consumption_place: data?.place_name || null,
        consumption_place_type: data?.location_type || null,
        consumption_date: data?.purchase_date || null,
        price: data?.price || null,
        place_details: extractedData
          ? ({
              source: "label_scanner",
              affinity_reason: extractedData.affinity_reason || null,
              matchrim_affinity_raw: extractedData.raw_affinity ?? null,
              matchrim_affinity_confidence: extractedData.affinity_confidence ?? null,
              matchrim_affinity_model: extractedData.affinity_model ?? null,
            } as Json)
          // 213: chosen in Winerim, it is saved as from the search of Home.
          : linked ? ({ source: 'winerim_store', store_id: linked.id, store_slug: linked.slugname, ...(linked.type ? { wine_type: linked.type.slice(0, 40) } : {}) } as Json)
          : ({
              source: manualSource,
              name_verified_by_user: manualWineNameConfirmed,
            } as Json),
      };

      let { data: insertedWine, error } = await supabase
        .from("user_wines")
        .insert([wineData])
        .select()
        .single();
      if (isNative && error?.code === '23505') ({ data: insertedWine, error } = await supabase.from('user_wines').update(wineData).eq('id', mine201).eq('user_id', ownerId).select().single());

      if (isNative && error) throw error;
      if (!isCurrent()) { if (localAccount198() === ownerId) tellLate201(); return; }
      if (error) throw error;

      if (linked) rememberKind195(wineData, linked.type);
      // Calculate affinity in background
      if (isNative && insertedWine) {
        void resolveCellarWine(normalizeUserWine(insertedWine as UserWine), 'saved', 'wine');
      } else if (insertedWine && (saveStatus === 'collection' || saveStatus === 'tasted') && !extractedData?.matchrim_affinity) {
        supabase.functions
          .invoke(resolveMatchrimEdgeFunctionName("calculate-wine-affinity", import.meta.env.VITE_MATCHRIM_EDGE_RELEASE), {
            body: { wine_id: insertedWine.id }
          })
          .then(({ data: affinityData }) => {
            const affinity = normalizeAffinity(affinityData?.affinity);
            const sensoryAttributes = normalizeSensoryAttributesTo5(affinityData?.sensory_attributes || null);

            if (affinity !== null) {
              setWines((prev) =>
                prev.map((w) =>
                  w.id === insertedWine.id
                    ? {
                        ...w,
                        matchrim_affinity: affinity,
                        sensory_attributes: sensoryAttributes || w.sensory_attributes,
                      }
                    : w
                )
              );
            }
          });
      }

      if (!isCurrent()) return;
      toast.success(isNative && form201.current !== mine201 ? `«${wineData.name}» añadido` : "Vino añadido exitosamente");
      trackAppEvent("wine_saved", {
        userId: user.id,
        metadata: {
          source: extractedData ? "label_scanner" : "manual",
          status: saveStatus,
          wine_name: formData.name,
          has_affinity: Boolean(extractedData?.matchrim_affinity),
        },
      });
      if (isNative && form201.current !== mine201) { loadWines(); loadLearningWines(); return; }
      setShowPurchaseDialog(false);
	      setShowAddDialog(false);
	      resetForm();
	      loadWines();
	      loadLearningWines();
      if (isAddWineRoute) navigateToWineSection(saveStatus);
	    } catch (error) {
      if (!isCurrent() && !(isNative && localAccount198() === ownerId)) return;
      console.error("Error saving wine:", error);
      // 201: with the form closed or the screen left, by its name; and if only the answer may have been lost, nobody is told to add it again.
      if (isNative && (!isCurrent() || form201.current !== mine201)) { toast.error(labelInsertErrorResult(error as { code?: string }).status === 'rejected' ? `No se ha guardado «${formData.name}». Vuelve a añadirlo.` : `No sabemos si se ha guardado «${formData.name}». Míralo en Mis vinos.`); tellLate201(); }
      else toast.error(isNative && offline198() ? 'No tienes conexión. Lo que has escrito sigue aquí: guárdalo cuando vuelva.' : "Error al guardar el vino");
    } finally {
      if (sending201.current === mine201) sending201.current = null;
      if (isCurrent() && (!isNative || form201.current === mine201)) setSaving(false);
    }
  };

  // 198: over the copy of the phone nothing is written: it could undo something newer.
  const onDisk198 = () => { if (!disk198.current) return false;
    toast.info(offline198() ? 'Sin conexión: ahora no se puede cambiar.' : 'Estamos actualizando tus vinos. Prueba en un momento.'); return true; };
  // 201: deleted meanwhile somewhere else, it said that it could not be confirmed, and to try again.
  const gone201 = (error: unknown, here: boolean) => { if (!isNative || !here || (error as { code?: string } | null)?.code !== 'PGRST116') return false;
    toast.info('Este vino ya no está en tu lista.'); ratedWinesChanged168(); void loadWines(); return true; };
  const handleToggleFavorite = async (wineId: string, currentFavorite: boolean) => {
    const ownerId = user?.id;
    if (!ownerId || !ownerLifetime.current.active || pendingFavorites.current.has(wineId) || onDisk198()) return;
    const generation = ownerLifetime.current.generation;
    const isCurrent = () => ownerLifetime.current.active && ownerLifetime.current.generation === generation
      && currentOwner.current === ownerId;
    pendingFavorites.current.add(wineId);
    setSavingFavorites(new Set(pendingFavorites.current));
    try {
      const query = supabase
        .from("user_wines")
        .update({ is_favorite: !currentFavorite })
        .eq("id", wineId)
        .eq("user_id", ownerId);
      const { data, error } = isNative
        ? await query.select('id, user_id, is_favorite').single()
        : await query.select('id').single();

      if (!isCurrent() && !(isNative && error)) return;
      if (error) throw error;
      if (isNative) {
        if (!confirmsWineMutation(data, wineId, { user_id: ownerId, is_favorite: !currentFavorite })) {
          throw new Error('Favorite update not confirmed');
        }
      } else if (!data?.id) throw new Error('Favorite update not confirmed');

      toast.success(currentFavorite ? "Eliminado de Favoritos" : "Añadido a Mis vinos > Favoritos");
      loadWines();
    } catch (error) {
      if (!isNative && !isCurrent()) return;
      console.error("Error toggling favorite:", error);
      // 200: whoever has left is only told if it is not as they asked: perhaps just the answer was lost, or they have done it again since.
      if (isNative && !isCurrent()) { const now = await readSoon200(() => supabase.from("user_wines").select("is_favorite").eq("id", wineId).eq("user_id", ownerId).limit(1).retry(false)); if (!now.error && now.data?.[0]?.is_favorite === !currentFavorite) return; }
      if (gone201(error, isCurrent())) return;
      notSaved200({ ownerId, isCurrent }, wineId, "Error al actualizar favorito", "No se ha podido cambiar en Favoritos");
    } finally {
      pendingFavorites.current.delete(wineId);
      if (isCurrent()) setSavingFavorites(new Set(pendingFavorites.current));
    }
  };

  const beginWineAction = (wineId: string, hold = true) => {
    const ownerId = user?.id;
    if (!ownerId || !ownerLifetime.current.active || (hold && pendingWineActions.current.has(wineId))) return null;
    // 198: what is on screen may be of yesterday: writing over it could undo a change made somewhere else.
    if (onDisk198()) return null;
    const generation = ownerLifetime.current.generation;
    const isCurrent = () => ownerLifetime.current.active && ownerLifetime.current.generation === generation
      && currentOwner.current === ownerId;
    if (hold) {
      if (isNative) { told202.current = null; toast.dismiss(`undo198-${lastUndo198}`); } // what the notice would undo is no longer the last thing done
      pendingWineActions.current.add(wineId);
      setSavingWineActions(new Set(pendingWineActions.current));
    }
    return {
      ownerId,
      isCurrent,
      finish: (listed201 = false) => { // listed201: the list was asked for after saving, and already brings the change
        if (!listed201) said201.current += 1;
        if (!hold) return;
        pendingWineActions.current.delete(wineId);
        if (isCurrent()) setSavingWineActions(new Set(pendingWineActions.current));
        else if (isNative) window.dispatchEvent(new Event(LATE200));
      },
    };
  };

  // 200: what could not be saved is said also to whoever has already left the screen, with the name of the wine, unless they have signed
  // out or somebody else has signed in meanwhile: the phone knows it, also with a session that cannot be renewed without network.
  // `left`: what was being saved, where the screen no longer says it. The web says it as before.
  const notSaved200 = (action: { ownerId: string; isCurrent: () => boolean }, wineId: string, message: string, left = message) => {
    if (action.isCurrent()) { toast.error(message); return; }
    if (!isNative || localAccount198() !== action.ownerId) return;
    const name = wines.find(item => item.id === wineId)?.name; toast.error(name ? `${name}: ${left.charAt(0).toLowerCase()}${left.slice(1)}` : left); };

  const resolveCellarWine = async (wine: UserWine, phase: 'saved' | 'first_verified' = 'first_verified', quiet198: false | 'wine' | 'year' = false) => {
    if (winerimRejected198(wine)) { toast.info('Has quitado los datos de Winerim de este vino. Corrige el nombre o la bodega y lo buscamos otra vez.'); return; }
    // 200: after a correction the sheet is looked for behind, without holding the buttons of the wine: what the person says meanwhile stays.
    const action = beginWineAction(wine.id, !quiet198);
    if (!action) return;
    // 200: what they ask for with the button goes on when they leave the screen, as a rating does. The rest is only looked for while they are here.
    const asked = isNative && (phase === 'saved' || !quiet198 && phase === 'first_verified'), goesOn = () => action.isCurrent() || (asked && localAccount198() === action.ownerId);
    try {
      // 136: a bottle whose sheet is already verified shows its affinity; saving it must not search the
      // catalogue again (a miss, e.g. no producer, said "afinidad pendiente" next to the score on screen).
      const savedDetails = wine.place_details && typeof wine.place_details === 'object' && !Array.isArray(wine.place_details)
        ? wine.place_details as Record<string, Json> : null;
      const verified = isNative && savedDetails?.bodega_sensory_evidence ? readCellarSensoryEvidence(wine, true) : null;
      // The lookup still runs for a verified bottle (it may add the catalogue photo); a miss no longer blocks it.
      const match = await findWinerimWineForLabel({ name: wine.name, producer: wine.producer,
        vintage: wine.vintage, region: wine.region }).catch(error => { if (!verified) throw error; return null; });
      if (!goesOn()) return;
      let catalog = match?.wine;
      if (!Capacitor.isNativePlatform() && !catalog?.tastingAttributes) catalog = await findOriginalWinerimWineForLabel({
        name: wine.name, producer: wine.producer, vintage: wine.vintage, region: wine.region, country: wine.country,
      });
      if (!goesOn()) return;
      const grounded = applyScanWineEvidence({ id: wine.id, name: wine.name, producer: wine.producer,
        vintage: wine.vintage, region: wine.region, country: wine.country, grapes: wine.grape_varieties ?? [],
        alcohol: wine.alcohol_content, source: 'inference', confidence: 1, evidence: [],
        uncertaintyReasons: [], inferredFields: [], sensoryAttributes: null }, null, catalog);
      const attributes = verified ?? (grounded.sensorySource === 'catalog'
        ? isNative ? grounded.sensoryAttributes : normalizeSensoryAttributesTo5(grounded.sensoryAttributes)
        : null);
      const otherColour = (row: UserWine) => isNative && !verified && Boolean(catalog) && clearlyOther200((row.place_details as Record<string, Json> | null)?.wine_type,
        { place_details: { [COLOUR200]: catalog?.verifiedOriginalSheet?.type }, sensory_attributes: attributes, grape_varieties: catalog?.grapes });
      // 200: a house may give the same name to its red and its white: the sheet of the library says which it is and, if it does not, its grapes and its tannins.
      const evidence = verified ? savedDetails?.bodega_sensory_evidence ?? null
        : catalog?.id && attributes && !otherColour(wine) ? makeCellarCatalogEvidence(wine, catalog.id, attributes) : null;
      if (!evidence || !attributes) {
        if (!quiet198 && action.isCurrent()) toast.info('Vino guardado. No encontramos una ficha sensorial completa y verificable; afinidad pendiente.');
        return;
      }
      const sheetColour = isNative && !verified ? colour200(catalog?.verifiedOriginalSheet?.type) : null;
      const controller = new AbortController();
      const snapshot = await loadMatchrimScanProfile(action.ownerId, controller.signal);
      // 200: correcting a wine never takes away the photo that the person took of it, nor leaves in it the bottle of another year.
      const photo = isNative && quiet198 !== 'year' && !(quiet198 && await readOwnWinePhoto133(wine.id)) ? safeWineImageUrl98(catalog?.photo) : null;
      if (!goesOn()) return;
      // Their test could not be read: writing now would take away the affinity there was, and tell them to do a test they have done.
      if (asked && verified && canRetryScanProfile(snapshot)) throw new Error('Taste profile not read');
      // 200: written on the row as it is now, not on the copy of the screen: what the person said meanwhile (the switch, how the wine
      // moved in the glass, on another phone or on the web) stays. If it is another wine by then, nothing is written.
      const enrich = (now: UserWine) => {
        if (identitySignature(now) !== identitySignature(wine) || winerimRejected198(now) || otherColour(now)) throw new Error('Wine changed meanwhile');
        // A rating given before its flavour was known was only waiting for it; left unused, it read as if the person had kept it out.
        // If it was off with a flavour nobody had verified, perhaps the person had: it does not start counting by itself, and Perfil offers it.
        const doubt = isNative && Boolean(now.rating) && !now.use_for_profile_training && !keptOut200(now) && (onRequest200(now) || Boolean(now.unverified200));
        const waiting = isNative && Boolean(now.rating) && !doubt && !keptOut200(now);
        const existing = waiting ? counted200(now, 'corrected').place_details as Record<string, Json>
          : doubt && !brought200(now) ? { ...settled200(now) as Record<string, Json>, [ONREQUEST200]: true }
            : now.place_details && typeof now.place_details === 'object' && !Array.isArray(now.place_details) ? now.place_details : {};
        // One kept from a menu says in its own trace where its flavour comes from (as in taught200): without it the web hid the flavour.
        const menu = isNative ? (existing as Record<string, Json>).menu_wine_evidence : null, from = (evidence as { canonical_id?: string } | null)?.canonical_id ?? null;
        const enriched = { ...now, sensory_attributes: attributes, place_details: { ...existing, bodega_sensory_evidence: evidence,
          // 201: the colour of the sheet stays with its flavour, as the camera and the catalogue leave it: corrected later, it goes with it.
          ...(sheetColour ? { [COLOUR200]: sheetColour } : {}),
          ...(menu && typeof menu === 'object' && !Array.isArray(menu) && from ? { menu_wine_evidence: { ...menu, version: 1, canonical_id: from, sensory_source: 'catalog', identity_confirmed: true } } : {}) } };
        // The first affinity of the right year is still there for whoever corrects it by mistake and comes back.
        const first = quiet198 && ((existing as Record<string, Json>).matchrim_affinity_initial || (existing as Record<string, Json>).matchrim_affinity_initial_v3);
        return { sensory_attributes: attributes as Json, place_details: first ? enriched.place_details as Json : withCellarInitialAffinity(enriched, snapshot, phase),
          matchrim_affinity: cellarAffinityView(enriched, snapshot, isNative).current, use_for_profile_training: Boolean(now.rating && (now.use_for_profile_training || waiting)),
          ...(photo && !now.image_url ? { image_url: photo } : {}) };
      };
      const { data, error, patch: update, row } = await saveOnRow200(action.ownerId, wine, enrich,
        `id, sensory_attributes, place_details, matchrim_affinity, use_for_profile_training${isNative ? ', image_url' : ''}`, normalizeUserWine), affinity = update.matchrim_affinity;
      if (!goesOn()) return;
      if (error || !data) throw error ?? new Error('Wine not found');
      const persisted = { ...row, sensory_attributes: data.sensory_attributes, place_details: data.place_details };
      if (!confirmsWineMutation(data, wine.id, { matchrim_affinity: affinity, use_for_profile_training: update.use_for_profile_training,
        ...('image_url' in update ? { image_url: update.image_url } : {}) })
        || !readCellarSensoryEvidence(persisted, isNative)
        || JSON.stringify(readCellarInitialAffinity(persisted)) !== JSON.stringify(readCellarInitialAffinity({ ...row, sensory_attributes: attributes, place_details: update.place_details }))) {
        throw new Error('Catalog enrichment not confirmed');
      }
      if (!action.isCurrent()) { if (isNative && quiet198) window.dispatchEvent(new Event(LATE200)); return; }
      if (isNative && update.use_for_profile_training) void loadCellarProfile(); else setCellarProfile(snapshot); // read before this wine counted
      setWines(previous => previous.map(item => item.id === wine.id ? normalizeUserWine({ ...item, ...(row === wine ? {} : row), ...update }) : item));
      toast.success(affinity === null ? 'Ficha sensorial verificada. Completa tu test para calcular afinidad.'
        : `${isNative && phase === 'saved' ? `${wine.name}: afinidad inicial` : `Afinidad ${phase === 'saved' ? 'inicial' : 'actual'}:`} ${(isNative ? cellarScore198({ ...row, ...update } as unknown as UserWine, snapshot) : null) ?? affinity}%`); // 200: the number of its sheet
    } catch (error) {
      if (action.isCurrent()) {
        console.error('Error verifying cellar sensory record:', error);
        if (!quiet198) toast.error(error instanceof Error && error.message === 'Taste profile not read' ? 'No hemos podido leer tus gustos. La afinidad que tenías sigue igual; comprueba la conexión y vuelve a intentarlo.' : 'El vino sigue guardado. No se pudo verificar su ficha; puedes reintentarlo.');
      } else if (asked && !quiet198) notSaved200(action, wine.id, 'No se ha podido guardar la afinidad de hoy');
    } finally {
      action.finish();
    }
  };

  // 198: a thumb brushed in the list took the wine to Probados and there was no way back. The notice itself undoes it,
  // also from another screen; the row is read again first, so that only what that tap changed goes back.
  const undo198 = (ownerId: string, before: UserWine, still: (row: UserWine) => boolean, back: (row: UserWine) => Record<string, unknown>) => ({ id: `undo198-${++lastUndo198}`, duration: 9000, action: { label: 'Deshacer', onClick: () => { void (async () => { let since = false;
    try {
      const { data: row, error: unread } = await readSoon200(() => supabase.from("user_wines").select("*").eq("id", before.id).eq("user_id", ownerId).single().retry(false));
      if (unread || !row) throw unread ?? new Error('Wine not read');
      // 200: tried again, it may have gone back already: only the answer was lost.
      const { data, error } = row.status === before.status && row.rating === before.rating ? { data: { id: before.id }, error: null } : await saveOnRow200(ownerId, row as unknown as UserWine, now => { if (!still(now)) { since = true; throw new Error('Changed since'); } return back(now); }, 'id');
      if (error || data?.id !== before.id) throw error ?? new Error('Undo not confirmed');
      ratedWinesChanged168(); lastSeenWines174.clear(); if (localAccount198() !== ownerId) return; toast.success(before.status === 'wishlist' ? 'Vuelve a estar en Por probar' : 'Vuelve a estar en casa');
      window.dispatchEvent(new CustomEvent(UNDONE198, { detail: before.status === 'collection' ? 'collection' : 'wishlist' }));
    } catch (error) { if (localAccount198() !== ownerId) return; if (since) { toast.info('Has cambiado este vino después: se queda como está.'); return; } console.error('Error undoing:', error);
      // 200: the notice closes when it is touched, and with it went the only way back.
      toast.error('No se ha podido deshacer. Comprueba la conexión.', undo198(ownerId, before, still, back)); }
  })(); } } });
  const deleteAsk198 = (wine: UserWine | undefined) => { if (!wine) return '¿Eliminar este vino?';
    const own = ownScore202(wine), lost = [wine.rating && (own === null ? 'tu valoración' : `tu nota de ${own}`), wine.personal_note && 'tus apuntes', wine.status === 'collection' && (wine.quantity ?? 0) > 0 && 'tus botellas', (wine.consumption_place || wine.price) && 'el sitio y el precio'].filter(Boolean) as string[];
    return `¿Eliminar «${wine.name}${yearAfter212(wine.name, wine.vintage)}»?${lost.length ? ` ${lost.length > 1 || /^(tus|el sitio)/.test(lost[0]) ? 'Se borran' : 'Se borra'} también ${lost.length > 1 ? `${lost.slice(0, -1).join(', ')} y ${lost.at(-1)}` : lost[0]}.` : ''} No se puede deshacer.`; };

  // 134: on iOS a bottle in "En bodega" could never be used up; it stayed "N botellas" forever.
  // One tap takes one bottle; the last one moves the wine to Probados (rating stays the person's call).
  const handleDrinkBottle134 = async (wine: UserWine) => {
    if (!isNative || wine.status !== 'collection') return;
    const action = beginWineAction(wine.id);
    if (!action) return;
    try {
      // 198: the count on screen may be of another section, read before: the one taken away is from what there is.
      // 200: also for whoever leaves the screen at once; and if it cannot be read nothing is written over it.
      const { data: now, error: unread } = await readSoon200(() => supabase.from('user_wines').select('id, quantity').eq('id', wine.id).eq('user_id', action.ownerId).single().retry(false));
      if (unread || now?.id !== wine.id) throw unread ?? new Error('Bottles not read');
      const remaining = Math.max(0, (now.quantity ?? 1) - 1);
      const update = remaining > 0 ? { quantity: remaining } : { quantity: 0, status: 'tasted' as const };
      const { data, error } = await supabase.from('user_wines').update(update).eq('id', wine.id)
        .eq('user_id', action.ownerId).select('id, quantity, status').single();
      if (error) throw error;
      if (!confirmsWineMutation(data, wine.id, update)) throw new Error('Bottle update not confirmed');
      const drunk207 = drank207(action.ownerId, wine, tasteAtHome207(wine)); // 207: Inicio asks how it was, unless they say it here
      if (!action.isCurrent()) return;
      if (remaining > 0) toast.success(`Quedan ${remaining} ${remaining === 1 ? 'botella' : 'botellas'}`);
      else toast.success('Última botella: el vino pasa a Probados', undo198(action.ownerId, wine, row => row.status === 'tasted' && row.quantity === 0, () => { if (drunk207) dropOrder207(action.ownerId, drunk207); return { quantity: 1, status: 'collection' }; }));
      loadWines();
    } catch (error) {
      console.error('Error updating bottles:', error);
      notSaved200(action, wine.id, 'No sabemos si se han guardado las botellas. Comprueba la conexión y vuelve a mirarlo.');
    } finally {
      action.finish();
    }
  };

  // 163: where, price and day of a wine already saved (see CellarWhere163).
  const handleWhere163 = async (wineId: string, where: { place_name?: string; price?: number; purchase_date?: string; location_type?: string }) => {
    const action = beginWineAction(wineId);
    if (!action) return false;
    try {
      const update = { consumption_place: where.place_name?.slice(0, 240) || null, consumption_place_type: where.location_type || null,
        consumption_date: where.purchase_date || null, price: where.price ?? null };
      const held212 = isNative ? wines.find(item => item.id === wineId) : undefined, own212 = (row: UserWine) => { const place_details = detailsAt213(row, update) as Json | null; return place_details ? { ...update, place_details } : update; };
      const { data, error } = held212 && 'place_details' in own212(held212) ? await saveOnRow200(action.ownerId, held212, own212, 'id')
        : await supabase.from("user_wines").update(update).eq("id", wineId).eq("user_id", action.ownerId).select('id').single();
      if (error || data?.id !== wineId) throw error ?? new Error('Where update not confirmed');
      if (!action.isCurrent()) return false;
      setWines(current => current.map(item => { if (item.id !== wineId) return item; const next = { ...item, ...(isNative ? own212(item) : update) }; return isNative ? { ...next, menu_price_view: menuLines213(next.place_details, next.price) } : next; }));
      toast.success(where.location_type || where.place_name || (isNative && (where.price != null || where.purchase_date)) ? 'Guardado' : 'Quitado');
      return true;
    } catch (error) {
      console.error("Error saving where:", error);
      notSaved200(action, wineId, 'No se ha podido guardar. Comprueba la conexión.');
      return false;
    } finally { action.finish(); }
  };

  // 198: anything read wrong of a saved wine is corrected (see CellarIdentity198); read again first, the list may be old.
  // 200: once read it is saved, also for whoever has already left the screen (`kept` says so).
  const saveOwn198 = async (wineId: string, make: (row: UserWine) => Record<string, unknown>, said: string, kept?: () => void) => {
    const action = beginWineAction(wineId); if (!action) return false;
    try {
      const { data: read, error: unread } = await readSoon200(() => supabase.from("user_wines").select("*").eq("id", wineId).eq("user_id", action.ownerId).single().retry(false));
      if (unread || !read) throw unread ?? new Error('Wine not read');
      const { data, error, patch } = await saveOnRow200(action.ownerId, read as unknown as UserWine, make, 'id');
      if (error || data?.id !== wineId) throw error ?? new Error('Wine update not confirmed');
      ratedWinesChanged168(); kept?.();
      if (!action.isCurrent()) return false;
      setWines(current => current.map(item => item.id === wineId ? { ...item, ...patch } as UserWine : item));
      void loadSectionCounts(); void loadLearningWines(); toast.success(said); return true;
    } catch (error) { console.error("Error saving wine data:", error); if (gone201(error, action.isCurrent())) return false; notSaved200(action, wineId, 'No se ha podido guardar. Comprueba la conexión.'); return false; }
    finally { action.finish(); }
  };

  // 200: a correction of which wine it is, or of its year, takes the wrong flavour away (ownUpdate198). The right one is looked for at
  // once, without a word if there is none: its own verified sheet and, for a rated wine, Winerim's catalogue.
  const correct200 = async (wineId: string, make: (row: UserWine) => ReturnType<typeof ownUpdate198>, said: string, chosen = false) => {
    const kindSaid = (own: unknown) => colour200((own as { wine_type?: unknown } | null)?.wine_type);
    let next: UserWine | null = null, sheet: false | 'wine' | 'year' = false, saved = false; const owner = currentOwner.current;
    const done = await saveOwn198(wineId, row => { const update = make(row);
      // With only its colour corrected, that sheet would be the one it had.
      sheet = chosen || ('sensory_attributes' in update && (['name', 'producer'] as const).some(key => row[key] !== update[key])) ? 'wine' : row.vintage !== update.vintage && ('sensory_attributes' in update || !row.sensory_attributes) ? 'year'
        // 201: its sheet may have been refused only because the colour was wrong: with the right one it is looked for again.
        : !row.sensory_attributes && !update.sensory_attributes && kindSaid(row.place_details) !== kindSaid(update.place_details) ? 'year' : false;
      next = { ...row, ...update } as UserWine; return { ...update }; }, said, () => { saved = true; });
    const wine = next as UserWine | null;
    if (saved && wine) void (done && sheet && !winerimRejected198(wine) ? resolveCellarWine(normalizeUserWine(wine), 'first_verified', sheet) : Promise.resolve())
      .then(() => { if (owner && wine.rating) void teachFromRating200(owner, wineId, 'corrected'); });
    return saved; // also for whoever has already left: the form does not keep it as half done
  };

  // 187: the person corrects the vintage of a saved wine (see CellarVintage187). The rating and the saved Winerim
  // reference stay; the sheet then looks for Winerim's row of the corrected vintage (savedWinerimRow186).
  const handleVintage187 = (wineId: string, vintage: number | null) => correct200(wineId, row => { const { name, producer, region, country, grape_varieties } = row;
    return ownUpdate198(row, { name, producer, vintage, region, country, grape_varieties }, ownDraft198(row).type, null); }, vintage ? `Añada cambiada a ${vintage}` : 'Añada quitada');

  // 191: the same wine saved twice: the open entry stays, with what the other one knew, and only then the other is removed.
  const handleMerge191 = async (wine: UserWine) => {
    const twin = twin197(wine as unknown as Twin191); if (!twin) return;
    const action = beginWineAction(wine.id); if (!action) return;
    try {
      // 196: what is written comes from the rows as they are saved: the list hides what it cannot read and may be old.
      const read = async () => { const { data: rows, error: unread } = await readSoon200(() => supabase.from("user_wines").select("*").eq("user_id", action.ownerId).in("id", [wine.id, twin.id]).retry(false));
        const mine = rows?.find(row => row.id === wine.id) as Twin191 | undefined, other = rows?.find(row => row.id === twin.id) as Twin191 | undefined;
        if (unread || !mine || !other) throw unread ?? new Error('Merge rows not read');
        const patch = mergePatch191(mine, other), total = patch.quantity ?? 0;
        return { mine, other, patch, asked: `Se queda esta: ${twinLine191({ ...mine, rating: patch.rating ?? mine.rating, place_details: patch.place_details ?? mine.place_details })}. Se borra la otra: ${twinLine191(other)}.${total > (mine.quantity ?? 0) ? ` Pasarás a tener ${total} ${total === 1 ? 'botella' : 'botellas'}.` : ''}${mergeLoses212(mine, other, { ...mine, ...patch })} No se puede deshacer.` }; };
      const seen = await read();
      // 197: read again just before joining them: if one was corrected meanwhile (here or on another phone) they are two wines.
      if (!twinOf191(seen.mine, [seen.other])) { toast.info('Ya no son el mismo vino: no hemos tocado nada.'); ratedWinesChanged168(); void loadWines(); return; }
      if (!(await confirm135(seen.asked, { ok: 'Dejar solo esta', destructive: true })) || !action.isCurrent()) return;
      // 200: and once more after the question: the flavour of a wine just rated may have arrived while they thought about it, or another
      // phone written in either. From the server: the phone answers by itself what it read less than half a minute ago.
      ratedWinesChanged168();
      const { mine, other, patch, asked } = await read();
      if (asked !== seen.asked || !twinOf191(mine, [other])) { toast.info('Han cambiado mientras lo mirabas: no hemos tocado nada. Míralos otra vez.'); void loadWines(); return; }
      // The photo is copied first: if it cannot be, nothing else has changed.
      if (isNative && !(await moveOwnWinePhoto195(twin.id, wine.id))) throw new Error('Merge photo not kept');
      if (Object.keys(patch).length) {
        const { data, error } = await supabase.from("user_wines").update(patch as never).eq("id", wine.id).eq("user_id", action.ownerId).select('id').single();
        // 200: perhaps only the answer was lost: with the bottles already added up it goes on, or trying again would add them twice.
        if (error || data?.id !== wine.id) { ratedWinesChanged168(); const now = patch.quantity === undefined ? null : await read().catch(() => null);
          if (!now || now.mine.quantity !== patch.quantity || now.mine.status !== (patch.status ?? mine.status)) throw error ?? new Error('Merge update not confirmed'); }
      }
      const removed = await supabase.from("user_wines").delete().eq("id", twin.id).eq("user_id", action.ownerId).select('id').single();
      // 200: the same if the answer lost is this one: with the other entry gone they are joined, and giving the bottles back would lose them.
      // 201: the one that stays is asked for too: an answer without it was given to nobody (signed out meanwhile), and says nothing of the other.
      const look = async () => { const { data: rows, error: unseen } = await readSoon200(() => supabase.from("user_wines").select("id").in("id", [wine.id, twin.id]).eq("user_id", action.ownerId).limit(2).retry(false));
        return { data: rows?.filter(row => row.id === twin.id) ?? null, error: unseen ?? (rows?.some(row => row.id === wine.id) ? null : new Error('Merge rows not seen')) }; };
      let there = removed.error || !confirmsWineMutation(removed.data, twin.id) ? await look() : null;
      if (there?.error) there = await look();
      // Somebody else is in, or nobody: nothing can be known of this account, and nothing is said of it nor taken from the phone.
      if (there && isNative && localAccount198() !== action.ownerId) return;
      if (there && (there.error || there.data?.length)) {
        // Both are still there: the bottles go back, or trying again would add them twice. Without knowing it they stay added up: there may be only this one left.
        // 212: and so does the rest: with the place of the other one, a wine that went back to «Por probar» said it was seen where it was drunk.
        if (there.data?.length && Object.keys(patch).length) await supabase.from("user_wines").update(Object.fromEntries(Object.keys(patch).map(key => [key, mine[key as keyof Twin191] ?? null])) as never).eq("id", wine.id).eq("user_id", action.ownerId);
        throw removed.error ?? new Error('Merge deletion not confirmed');
      }
      ratedWinesChanged168();
      if (isNative && (patch.rating || mine.rating)) void teachFromRating200(action.ownerId, wine.id, 'corrected'); // 200: the one that stays asks for its flavour
      toast.success('Listo: queda uno solo');
      void deleteOwnWinePhoto133(twin.id);
    } catch (error) {
      if (!isNative && !action.isCurrent()) return;
      console.error("Error merging wines:", error);
      notSaved200(action, wine.id, 'No se ha podido completar. Comprueba la conexión y mira cómo han quedado los dos.', 'No se han podido juntar los dos guardados. Mira cómo han quedado.');
    } finally { action.finish(); if (action.isCurrent()) { void loadWines(); void loadLearningWines(); } }
  };

  // 200: what has just been saved, on the copy there is now on screen: a flavour may have reached it while the server answered.
  const showSaved200 = <P extends object>(before: UserWine, row: UserWine, make: (row: UserWine) => P) => setWines(current => current.map(item => {
    if (item.id !== row.id) return item; const now = row === before ? item : { ...item, ...row }; return { ...now, ...make(now) }; }));
  // 164: which way the wine moved in the glass (see evolution164). Merged into place_details; the rating is untouched.
  const handleEvolution164 = async (wineId: string, next: Evolution164 | null) => {
    const action = beginWineAction(wineId);
    if (!action) return;
    try {
      const wine = wines.find(item => item.id === wineId);
      if (!wine) throw new Error('Wine unavailable');
      const moved = ({ place_details: own }: UserWine) => ({ place_details: { ...(own && typeof own === 'object' && !Array.isArray(own) ? own : {}), [EVOLUTION_KEY164]: next } as Json });
      const { data, error, row } = await saveOnRow200(action.ownerId, wine, moved, 'id, place_details', normalizeUserWine);
      const saved = !error && data?.id === wineId && readEvolution164(data.place_details) === next;
      if (!saved) throw error ?? new Error('Evolution update not confirmed');
      ratedWinesChanged168();
      if (!action.isCurrent()) return;
      showSaved200(wine, row, moved);
    } catch (error) {
      console.error("Error saving evolution:", error);
      notSaved200(action, wineId, 'No se ha podido guardar. Comprueba la conexión.');
    } finally { action.finish(); }
  };

  const handleToggleProfileTraining = async (wineId: string, nextValue: boolean) => {
    if (!ownerLifetime.current.active) return;
    const wine = wines.find((item) => item.id === wineId);

    if (!wine?.rating) {
      toast.error("Puntúa el vino antes de usarlo para afinar tu perfil");
      return;
    }

    // 200: its flavour may have gone this very moment (its year has just been corrected): keeping it out is said just the same.
    if (!normalizeSensoryAttributesTo5(wine.sensory_attributes) && (nextValue || !isNative)) {
      toast.error(isNative ? "Todavía no sabemos a qué sabe este vino, y no puede afinar tu perfil" : "Este vino no tiene atributos sensoriales suficientes para entrenar el perfil");
      return;
    }

    const action = beginWineAction(wineId);
    if (!action) return;
    try {
      const trainingPolicy = nextValue ? 'included' : 'excluded';
      const switched = (now: UserWine): { use_for_profile_training: boolean; place_details?: Json } => isNative ? switched200(now, nextValue) : { use_for_profile_training: nextValue };
      const { data, error, patch, row } = await saveOnRow200(action.ownerId, wine, switched, 'id, use_for_profile_training, place_details', normalizeUserWine);
      const saved = !error && confirmsWineMutation(data, wineId, { use_for_profile_training: nextValue })
        && (!isNative || (data?.place_details as Record<string, Json> | null)?.matchrim_training_policy === trainingPolicy);

      if (isNative && !saved) throw error ?? new Error('Training update not confirmed');
      if (!action.isCurrent()) { if (isNative) tellTaught200(wineId, { sensory_attributes: row.sensory_attributes, ...patch } as Taught200, 'first'); return; }
      if (error) throw error;
      if (!saved) throw new Error('Training update not confirmed');

      showSaved200(wine, row, switched);

	      toast.success(nextValue ? "Este vino volverá a afinar tu perfil" : "Este vino ya no entrena tu perfil");
	      loadLearningWines();
	    } catch (error) {
      if (!isNative && !action.isCurrent()) return;
      console.error("Error toggling profile training:", error);
      notSaved200(action, wineId, isNative ? "No sabemos si se ha guardado. Comprueba la conexión y vuelve a mirarlo." : "No se pudo confirmar el cambio de entrenamiento del perfil");
    } finally {
      action.finish();
    }
  };

  // 201: whether they are still where they answered: the list, or that same sheet. A slow answer took them out of the one they had opened since.
  // 204: nor out of what they have begun to search since.
  const here201 = () => { const from = window.location.pathname, sheet = document.querySelector('[role=dialog]'), typed = searchTyped204();
    return () => { const now = document.querySelector('[role=dialog]'), typing = searchTyped204(); return window.location.pathname === from && (!now || now === sheet) && (typing === null || typing === typed); }; };
  // 202: the notice of a rating waits a while in case the tastes move with it: at once if the wine's flavour was known, or when Winerim says it.
  const told202 = useRef<{ from: typeof cellarProfile; until: number; of: Parameters<typeof movedBy202> extends [unknown, ...infer Rest] ? Rest : never; say: (moved: string) => void } | null>(null);
  const watch202 = (line: string, ...of: NonNullable<typeof told202.current>['of']) => (options: { id?: string; duration?: number; action?: { label: string; onClick: () => void } }) => { const { action } = options;
    const whole = { ...options, id: options.id ?? `undo198-${++lastUndo198}`, ...(action ? { action: { ...action, onClick: () => { told202.current = null; action.onClick(); } } } : {}) };
    // With the largest text those two sentences covered the screen, with «Deshacer» or without it: what has been done is told on its own.
    if (document.documentElement.classList.contains('matchrim-accessibility-text')) { told202.current = null; return whole; }
    told202.current = { from: cellarProfile, until: Date.now() + 25_000, of, say: moved => { toast.success(`${line} ${moved}`, { duration: 9000, ...whole }); } }; return whole; };
  useEffect(() => { const waiting = told202.current; if (!waiting || cellarProfile === waiting.from || cellarProfile?.status !== 'ready') return;
    const moved = Date.now() < waiting.until ? movedBy202(cellarProfile, ...waiting.of) : null; if (moved) { told202.current = null; waiting.say(moved); } }, [cellarProfile]);
  // 202: a notice whose button is about their number, with the wine as that rating `left` it. It works from any tab and from any screen, as «Deshacer» does.
  const number202 = (ownerId: string, wineId: string, label: string, said: Unsaved202, left: Opinion202, day?: string) => ({ id: `undo198-${++lastUndo198}`, duration: 9000, action: { label, onClick: () => { void sayAgain202(ownerId, wineId, said, left, day).then(done => {
    if (!done) return;
    if (done === 'since') { toast.info('Has cambiado este vino después: se queda como está.'); return; }
    if (done === 'failed') { toast.error(`${label === 'Deshacer' ? 'No se ha podido deshacer' : `No se ha podido guardar tu ${said.score}`}. Comprueba la conexión.`, number202(ownerId, wineId, label, said, left, day)); return; }
    const line = savedLine202(said, null, null); lastSeenWines174.clear(); toast.success(line, watch202(line, wineId, done.was, done.at)({})); tellLate201(); }); } } });
  // 202: one of the states, the person's own number, or null to take it all away.
  const handleRating = async (wineId: string, said: Said202, unsaved: Unsaved202 | null = null) => {
    const action = beginWineAction(wineId); let listed201 = false;
    if (!action) return;
    try {
      const onScreen = wines.find(w => w.id === wineId), at = new Date().toISOString(), still201 = here201();
      if (!onScreen) throw new Error('Wine unavailable for rating');
      let rating = ratingAfter202(onScreen, said);
      const known = (wine: UserWine) => isNative ? flavour200(wine) : Boolean(normalizeSensoryAttributesTo5(wine.sensory_attributes));
      const update = (wine: UserWine) => {
        const updateData: {
          rating: typeof rating;
          use_for_profile_training: boolean;
          status?: 'tasted';
          consumption_date?: string;
          quantity?: number;
          place_details?: Json;
        } = { rating, ...(isNative ? rated202(wine, said, at) : { use_for_profile_training: rating !== null && (!readMenuPrice(wine.place_details, wine.price) || known(wine)), ...(webRated202(wine, rating) ? { place_details: webRated202(wine, rating) as Json } : {}) }) };

        if (rating && wine.status === 'wishlist') {
          updateData.status = 'tasted';
          if (!isNative) updateData.consumption_date = at;
        }

        // If rating from collection, optionally decrement quantity
        if (!isNative && rating && wine.status === 'collection' && !wine.rating && wine.quantity && wine.quantity > 0) {
          updateData.quantity = wine.quantity - 1;
          if (wine.quantity === 1) {
            updateData.status = 'tasted';
            updateData.consumption_date = at;
          }
        }
        return updateData;
      };

      const { data, error, patch: updateData, row: wine } = await saveOnRow200(action.ownerId, onScreen, update,
        'id, rating, use_for_profile_training, status, quantity, consumption_date, place_details', normalizeUserWine);
      if (isNative) rating = updateData.rating; // 202: taking their number away from a wine that another phone has rated since leaves what that one said
      const { place_details: ratingDetails, ...scalarUpdate } = updateData, hasSensoryAttributes = known(wine);
      // 200: here it was in «Por probar». The row may have left it already: this same rating arrived and its answer did not (then the notice
      // undoes it all), or it was moved somewhere else (then only the rating is new).
      const left = isNative && Boolean(rating) && onScreen.status === 'wishlist' && wine.status !== 'wishlist', home = left && wine.status === 'collection';
      const repeated = left && !home && wine.rating === rating, before = repeated ? onScreen : wine;
      const saved = !error && confirmsWineMutation(data, wineId, scalarUpdate)
        && (!ratingDetails || (data?.place_details as Record<string, Json> | null)?.matchrim_rating_at === (ratingDetails as Record<string, Json>).matchrim_rating_at);
      // 200: what follows belongs to the rating, not to this screen: whoever has already left still has the wine's flavour asked for.
      if (isNative && saved) {
        ratedWinesChanged168(); dropScore202(action.ownerId, wineId); // 202: a number left unsaved before this is no longer waiting
        if (rating && !hasSensoryAttributes) void teachFromRating200(action.ownerId, wineId, 'first');
        else if (!action.isCurrent()) tellTaught200(wineId, { sensory_attributes: wine.sensory_attributes, use_for_profile_training: updateData.use_for_profile_training, place_details: ratingDetails ?? null }, 'first');
      }

      if (isNative && !saved) throw error ?? new Error('Rating update not confirmed');
      if (!action.isCurrent()) return;
      if (error) throw error;
      if (!saved) throw new Error('Rating update not confirmed');
      if (!isNative) ratedWinesChanged168();

      // 152: on iPhone the notice said «stock sin cambios. Faltan atributos sensoriales para afinar tu perfil»: it now says what happened, nothing else.
      const message = home ? 'Valoraci\u00f3n guardada. Este vino est\u00e1 en tu bodega'
        : repeated ? 'Vino movido a Probados'
        : isNative && wine.status === 'collection' ? 'Valoraci\u00f3n guardada'
        : wine?.status === 'collection' && !wine.rating
        ? `Vino puntuado${wine.quantity && wine.quantity > 1 ? ` (quedan ${wine.quantity - 1} botellas)` : ' y movido a Ya Probados'}`
        : rating && wine.status === 'wishlist'
          ? (isNative ? 'Vino movido a Probados' : 'Vino movido a Ya Probados')
          : "Valoración guardada";
      
      // 202: it says what was understood and, if their number went with it, that too. If their tastes move because of this, the same notice says so (told202).
      const left202 = opinion202({ rating, place_details: ratingDetails }), lost202 = isNative && !repeated ? lostScore202(wine, said) : null, line202 = isNative ? savedLine202(said, left202.state, lost202,
        home ? 'Este vino est\u00e1 en tu bodega.' : repeated || (rating && wine.status === 'wishlist') ? 'Vino movido a Probados.' : null, unsaved?.score) : null;
      const notice202 = line202 && (rating || lost202 !== null) ? watch202(line202, wineId, before, String((ratingDetails as Record<string, Json> | undefined)?.matchrim_rating_at)) : undefined, back202 = opinion202(wine).score, day = (wine.place_details as Record<string, Json> | null)?.matchrim_rating_at;
      toast.success(rating && !hasSensoryAttributes && !isNative
        ? `${message}. Faltan atributos sensoriales para afinar tu perfil.`
        : line202 ?? message, notice202?.(isNative && (updateData.status === 'tasted' || repeated) ? undo198(action.ownerId, before, row => row.status === 'tasted' && row.rating === rating, row => {
          const { matchrim_rating_at: _now, matchrim_training_policy: _policy, ...details } = (row.place_details && typeof row.place_details === 'object' && !Array.isArray(row.place_details) ? row.place_details : {}) as Record<string, Json>;
          const { matchrim_rating_at: day, matchrim_training_policy: policy } = (before.place_details ?? {}) as Record<string, Json | undefined>;
          return { rating: before.rating, status: before.status, use_for_profile_training: before.use_for_profile_training, // the day it was drunk is not the rating's here: one noted meanwhile stays
            place_details: undone202({ ...details, ...(day !== undefined ? { matchrim_rating_at: day } : {}), ...(policy !== undefined ? { matchrim_training_policy: policy } : {}) }, before) as Json }; }) : lost202 !== null && back202 ? number202(action.ownerId, wineId, 'Deshacer', { score: back202.value, estimate: back202.estimate }, left202, typeof day === 'string' ? day : undefined)
        : unsaved ? number202(action.ownerId, wineId, `Guardar ${unsaved.score}`, unsaved, left202) : {}));
      trackAppEvent("wine_rating_added", {
        userId: action.ownerId,
        metadata: {
          wine_id: wineId,
          rating,
          previous_status: wine?.status || null,
          has_sensory_attributes: hasSensoryAttributes,
        },
      });
      if (hasSensoryAttributes) {
        trackAppEvent("profile_learning_updated", {
          userId: action.ownerId,
          metadata: {
            wine_id: wineId,
            rating,
          },
        });
      }

      if ((updateData.status === 'tasted' || (left && !home)) && (!isNative || still201())) {
        const section204: WineSection = rating === 'not_for_me' ? 'rejected' : 'tasted';
        navigateToWineSection(section204);
        if (isNative && section204 !== statusFilterRef198.current) rated204.current = { id: wineId, section: section204 };
      }

      if (!isNative) supabase.functions
        .invoke(resolveMatchrimEdgeFunctionName("calculate-wine-affinity", import.meta.env.VITE_MATCHRIM_EDGE_RELEASE), {
          body: { wine_id: wineId }
        })
        .then(({ error }) => {
          if (action.isCurrent() && error) {
            console.error("Error recalculating affinity after rating:", error);
          }
        });

	      listed201 = true; await loadWines();
	      if (!action.isCurrent()) return;
	      await loadLearningWines();
    } catch (error) {
      if (!isNative && !action.isCurrent()) return;
      console.error("Error rating wine:", error);
      if (gone201(error, action.isCurrent())) return;
      notSaved200(action, wineId, isNative ? "No sabemos si se ha guardado tu valoración. Comprueba la conexión y vuelve a mirarlo." : "No se pudo confirmar la valoración", saidText202(said) ? `No sabemos si se ha guardado «${saidText202(said)}». Vuelve a mirarlo.` : undefined);
    } finally {
      action.finish(listed201);
    }
  };

  const handleDeleteWine = async (id: string) => {
    const action = beginWineAction(id);
    if (!action) return;
    if (!(await confirm135(isNative ? deleteAsk198(wines.find(wine => wine.id === id)) : "¿Estás seguro de eliminar este vino?", { ok: 'Eliminar', destructive: true }))) {
      action.finish();
      return;
    }

    try {
      const { data, error } = await supabase.from("user_wines").delete().eq("id", id)
        .eq("user_id", action.ownerId).select('id').single();

      if (!action.isCurrent() && !(isNative && error)) return;
      if (error) throw error;
      if (!confirmsWineMutation(data, id)) throw new Error('Wine deletion not confirmed');
      ratedWinesChanged168();

	      toast.success("Vino eliminado");
	      if (isNative) { void deleteOwnWinePhoto133(id); forgetWine216(action.ownerId, id); dropCellar198(action.ownerId); noteGone198(action.ownerId, id); }
	      loadWines();
	      loadLearningWines();
	    } catch (error) {
      if (!isNative && !action.isCurrent()) return;
      console.error("Error deleting wine:", error);
      if (isNative && !action.isCurrent() && isNoteGone198(id)) return; // deleted since, with a second try
      if (gone201(error, action.isCurrent())) return;
      notSaved200(action, id, isNative ? "No sabemos si se ha eliminado. Comprueba la conexión y vuelve a mirarlo." : "No se pudo confirmar la eliminación del vino", "No sabemos si se ha eliminado. Vuelve a mirarlo.");
    } finally {
      action.finish();
    }
  };

  const resetForm = () => {
    if (isNative) { form201.current = newId201(); setSaving(false); }
    setFormData({
      name: "",
      producer: "",
      vintage: "",
      region: "",
      country: "",
      grape_varieties: "",
      alcohol_content: "",
      tasting_notes: "",
      personal_note: "",
      quantity: "1",
    });
    setExtractedData(null);
    setExtractedImageUrl(null);
    setPurchaseData(null);
    setManualWineSuggestions([]);
    setManualWineLookupStatus('idle');
    setManualWineNameConfirmed(false);
    setManualWineSelectedFromResults(false);
    setPick213(null);
  };

  useEffect(() => {
    if (!isAddWineRoute || showAddDialog || showPurchaseDialog) return;
    resetForm();
    const draft = isNative ? readNativeWineDraft98(location.state, user?.id) ?? takeSignedOutWineDraft134(user?.id) : null;
    if (draft) {
      setFormData(current => ({ ...current, name: draft.name, producer: draft.producer || '', vintage: draft.vintage?.toString() || '' }));
      setManualWineNameConfirmed(Boolean(draft.producer)); // 213: with the name alone, Winerim is asked here: in Home it may have failed, or found only other years
    }
    setShowAddDialog(true);
  }, [isAddWineRoute, showAddDialog, showPurchaseDialog, isNative, location.state, user?.id]);

  const getAffinityColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

	  const getRatingIcon = (rating: string | null) => {
	    switch (rating) {
	      case 'love': return <ThumbsUp className="h-4 w-4 text-green-600" />;
	      case 'not_for_me': return <ThumbsDown className="h-4 w-4 text-red-600" />;
	      case 'ok': return <Meh className="h-4 w-4 text-yellow-600" />;
	      default: return null;
	    }
	  };

	  const buildWinePrompt = (wine: UserWine) => [
	    wine.name,
	    wine.producer,
	    wine.vintage,
	    wine.region,
	    wine.country,
	    wine.grape_varieties?.join(', '),
	  ].filter(Boolean).join(' · ');

	  const askAiRimAboutWine = (wine: UserWine, intent: 'fit' | 'similar' | 'dish') => {
	    const winePrompt = encodeURIComponent(buildWinePrompt(wine));
	    const functionName = intent === 'dish' ? 'dish-for-wine' : intent === 'similar' ? 'similar-wine' : 'wine-fit';
	    navigate(`/inteligencia-liquida?function=${functionName}&wine=${winePrompt}`);
	  };

	  const learningStats = useMemo(() => {
	    const keys = ['potencia', 'acidez', 'dulzura', 'taninos', 'afrutado'] as const;
	    type SensoryKey = typeof keys[number];
	    type TrainableWine = { wine: LearningWine; attrs: Record<SensoryKey, number> };

	    const rated = learningWines.filter((wine) => wine.rating);
	    const trainable = rated
	      .map((wine) => {
	        const attrs = normalizeSensoryAttributesTo5(wine.sensory_attributes);
	        return wine.use_for_profile_training && attrs
	          ? { wine, attrs: attrs as Record<SensoryKey, number> }
	          : null;
	      })
	      .filter((item): item is TrainableWine => Boolean(item));
	    const loved = rated.filter((wine) => wine.rating === 'love');
	    const rejected = rated.filter((wine) => wine.rating === 'not_for_me');

	    const grapeCounts = new Map<string, number>();
	    loved.forEach((wine) => {
	      wine.grape_varieties?.forEach((grape) => {
	        const key = grape.trim();
	        if (!key) return;
	        grapeCounts.set(key, (grapeCounts.get(key) ?? 0) + 1);
	      });
	    });

	    const topGrapes = Array.from(grapeCounts.entries())
	      .sort((a, b) => b[1] - a[1])
	      .slice(0, 3)
	      .map(([grape]) => grape);

	    const totals = keys.reduce((acc, key) => ({ ...acc, [key]: 0 }), {} as Record<SensoryKey, number>);
	    trainable.forEach(({ attrs }) => {
	      keys.forEach((key) => {
	        totals[key] += attrs[key];
	      });
	    });

	    const dominant = trainable.length
	      ? keys
	          .map((key) => ({
	            key,
	            label: key === 'dulzura' ? 'dulzor' : key,
	            value: Math.round((totals[key] / trainable.length) * 10) / 10,
	          }))
	          .sort((a, b) => b.value - a.value)
	          .slice(0, 2)
	      : [];

	    const nextStep = trainable.length === 0
	      ? 'Puntúa un vino con atributos para que Matchrim empiece a aprender.'
	      : trainable.length < 3
	        ? 'Puntúa al menos 3 vinos más para que el patrón deje de depender de una sola botella.'
	        : 'Sigue puntuando vinos de cartas reales: ahí es donde tus recomendaciones mejoran más.';

	    return {
	      ratedCount: rated.length,
	      trainingCount: trainable.length,
	      lovedCount: loved.length,
	      rejectedCount: rejected.length,
	      confidence: Math.min(100, Math.round((trainable.length / 12) * 100)),
	      topGrapes,
	      dominant,
	      nextStep,
	    };
	  }, [learningWines]);

	  const trainingReadyCount = learningStats.trainingCount;
	  const ratedCount = learningStats.ratedCount;
  const activeSectionCopy = {
    collection: {
      title: 'Mi Bodega',
      kicker: 'Vinos que tienes ahora',
      detail: isNative ? 'Botellas que tienes en casa o localizadas. Valorar un vino no descuenta botellas: inventario y valoración son datos distintos.'
        : 'Aquí viven las botellas que tienes en casa o localizadas. Al puntuarlas, si se terminan, pasan a Ya Probados.',
      action: 'Añadir vino',
      icon: Wine,
      onAction: () => navigate('/my-wines/add'),
    },
    wishlist: {
      title: 'Quiero Probar',
      kicker: 'Candidatos para pedir o comprar',
      detail: 'Aquí van los vinos que te interesan desde cartas, etiquetas o búsquedas. Cuando los puntúas, pasan a Ya Probados.',
      action: 'Escanear carta',
      icon: Heart,
      onAction: () => navigate('/escanear/carta-vinos'),
    },
    tasted: {
      title: 'Ya Probados',
      kicker: 'Historial que enseña a Matchrim',
      detail: isNative ? 'Tus valoraciones pueden ajustar el perfil si hay una ficha sensorial verificada y permites usarlas. Tu código público no cambia.'
        : 'Cada valoración aporta señal. Los vinos con atributos 1-5 afinan tus recomendaciones sin cambiar tu código público.',
      action: 'Puntuar pendientes',
      icon: Star,
      onAction: () => navigateToWineSection('wishlist'),
    },
    favorites: {
      title: 'Favoritos',
      kicker: 'Marca transversal',
      detail: 'Favorito no mueve el vino: solo lo destaca. El vino sigue en Mi Bodega, Quiero Probar o Ya Probados y también aparece aquí.',
      action: 'Ver Quiero Probar',
      icon: Heart,
      onAction: () => navigateToWineSection('wishlist'),
    },
    rejected: {
      title: 'No repetir',
      kicker: 'Señales negativas',
      detail: isNative ? 'Vinos que prefieres no repetir. Solo ajustan el perfil cuando hay una ficha sensorial verificada y permites usar esa valoración.'
        : 'Los vinos marcados como “No va” ayudan a alejar estilos, uvas y estructuras que no te compensan.',
      action: 'Ver Ya Probados',
      icon: ThumbsDown,
      onAction: () => navigateToWineSection('tasted'),
    },
  } satisfies Record<WineSection, {
    title: string;
    kicker: string;
    detail: string;
    action: string;
    icon: typeof Wine;
    onAction: () => void;
  }>;
  const ActiveSectionIcon = activeSectionCopy[statusFilter].icon;
  const sectionCards = [
    {
      section: 'collection' as const,
      label: 'Mi Bodega',
      helper: 'Tengo',
      icon: Wine,
      count: sectionCounts.collection,
    },
    {
      section: 'wishlist' as const,
      label: 'Quiero Probar',
      helper: 'Pendientes',
      icon: Heart,
      count: sectionCounts.wishlist,
    },
    {
      section: 'tasted' as const,
      label: 'Ya Probados',
      helper: 'Valorados',
      icon: Star,
      count: sectionCounts.tasted,
    },
    {
      section: 'favorites' as const,
      label: 'Favoritos',
      helper: 'Marcados',
      icon: Heart,
      count: sectionCounts.favorites,
    },
    {
      section: 'rejected' as const,
      label: 'No repetir',
      helper: 'Evitar',
      icon: ThumbsDown,
      count: sectionCounts.rejected,
    },
  ];

	  if (authLoading || !user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20">
        <AppNav />
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  // 141: the three rating buttons are the same element on the web card and in the iOS sheet, which now places
  // them right under the verdict; one definition keeps the writes (handleRating) identical in both.
  // 202 (iOS): the four states and the person's own number, in a piece of their own (OwnScore202); the web keeps its three.
  const ratingControls141 = (wine: UserWine) => isNative ? <>
                          {!wine.rating && <p className="pb-3 text-sm font-semibold text-slate-900">{elsewhere202(wine)?.state ? 'Ya valoraste este vino en otra botella' : wine.status === 'tasted' ? 'Dinos qué te pareció' : '¿Lo has probado? Dinos qué te pareció'}<span className="mt-1 block text-xs font-normal leading-5 text-slate-600">{elsewhere202(wine)?.state ? 'Si esta te ha parecido distinta, dilo aquí.' : 'Cada valoración afina lo que te recomendamos.'}</span></p>}
                          {(wine.status === 'tasted' || wine.status === 'collection' || wine.status === 'wishlist') && <RateOwn202 own={opinion202(wine)} busy={savingWineActions.has(wine.id)} dark={!wine.rating} draft={{ owner: user?.id ?? null, id: wine.id }} onSay={(said, unsaved) => { void handleRating(wine.id, said, unsaved); }} />}
                          {wine.rating && <Button variant="ghost" className="min-h-11 px-0 text-slate-600" disabled={savingWineActions.has(wine.id)} aria-busy={savingWineActions.has(wine.id)} onClick={() => handleRating(wine.id, null)}>Quitar valoración</Button>}
  </> : <>
                          {wine.rating && (
                            <Button variant="ghost" className="min-h-11 text-slate-600" disabled={savingWineActions.has(wine.id)} aria-busy={savingWineActions.has(wine.id)} onClick={() => handleRating(wine.id, null)}>
                              Quitar valoración
                            </Button>
                          )}
                          {(wine.status === 'tasted' || wine.status === 'collection' || wine.status === 'wishlist') && (
                            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,6.5rem),1fr))] gap-2 pt-2">
                              <Button
                                variant={wine.rating === 'love' ? 'default' : 'outline'}
                                size="sm"
                                className="h-auto min-h-11 min-w-0 whitespace-normal px-2 text-xs leading-tight sm:text-sm"
                                onClick={() => handleRating(wine.id, 'love')}
                                aria-pressed={wine.rating === 'love'}
                                disabled={savingWineActions.has(wine.id)}
                                aria-busy={savingWineActions.has(wine.id)}
                              >
                                <ThumbsUp className="mr-1 shrink-0 h-3.5 w-3.5" />
                                Me encanta
                              </Button>
                              <Button
                                variant={wine.rating === 'ok' ? 'default' : 'outline'}
                                size="sm"
                                className="h-auto min-h-11 min-w-0 whitespace-normal px-2 text-xs leading-tight sm:text-sm"
                                onClick={() => handleRating(wine.id, 'ok')}
                                aria-pressed={wine.rating === 'ok'}
                                disabled={savingWineActions.has(wine.id)}
                                aria-busy={savingWineActions.has(wine.id)}
                              >
                                <Meh className="mr-1 shrink-0 h-3.5 w-3.5" />
                                Correcto
                              </Button>
                              <Button
                                variant={wine.rating === 'not_for_me' ? 'default' : 'outline'}
                                size="sm"
                                className="h-auto min-h-11 min-w-0 whitespace-normal px-2 text-xs leading-tight sm:text-sm"
                                onClick={() => handleRating(wine.id, 'not_for_me')}
                                aria-pressed={wine.rating === 'not_for_me'}
                                disabled={savingWineActions.has(wine.id)}
                                aria-busy={savingWineActions.has(wine.id)}
                              >
                                <ThumbsDown className="mr-1 shrink-0 h-3.5 w-3.5" />
                                No va
                              </Button>
                            </div>
                          )}
  </>;

  // 141: on iPhone the saved-wine sheet repeated the web card (affinity "por calcular", loose chips, five buttons).
  // These are the pieces the iOS sheet arranges itself; every action calls the same handler as the web card.
  const nativeSheet141 = (wine: UserWine) => ({
    verified: <CellarWineAffinity wine={wine} snapshot={cellarProfile} resolving={savingWineActions.has(wine.id)}
      onResolve={() => { void resolveCellarWine(wine); }} onRetryProfile={() => { void loadCellarProfile(); }} />,
    // «Me he bebido una botella» is the everyday action of a wine kept at home: it stays in view, not under «Más opciones».
    rate: <div className="space-y-3">
      {wine.status === 'collection' && (wine.quantity ?? 1) > 0 && <Button type="button" variant="outline" className="h-auto min-h-11 w-full justify-center gap-2 whitespace-normal py-2"
        disabled={savingWineActions.has(wine.id)} aria-busy={savingWineActions.has(wine.id)} onClick={() => void handleDrinkBottle134(wine)}>
        <Wine className="h-4 w-4 shrink-0" aria-hidden="true" />Me he bebido una botella</Button>}
      {isNative && wine.status === 'collection' && <CellarBottles198 name={wine.name} count={wine.quantity ?? 1} busy={savingWineActions.has(wine.id)} onSave={quantity => saveOwn198(wine.id, () => ({ quantity }), `Tienes ${quantity} ${quantity === 1 ? 'botella' : 'botellas'}`)} />}
      <div className="space-y-1">{ratingControls141(wine)}</div>
      {isNative && wine.rating && <CellarEvolution164 value={readEvolution164(wine.place_details)} busy={savingWineActions.has(wine.id)} onChange={next => void handleEvolution164(wine.id, next)} />}
      {isNative && (wine.status === 'tasted' || wine.status === 'collection' || wine.status === 'wishlist') && <CellarWhere163 mode={wine.status} place={wine.consumption_place}
        kind={wine.consumption_place_type} price={wine.price} date={wine.consumption_date} busy={savingWineActions.has(wine.id)} onSave={where => handleWhere163(wine.id, where)} />}
    </div>,
    twin: (() => { const twin = twin197(wine as unknown as Twin191);
      return twin && <CellarTwin191 wine={wine} twin={twin} busy={savingWineActions.has(wine.id)} onMerge={() => void handleMerge191(wine)} />; })(),
    extra: wine.menu_price_view?.lines.length ? <div role="group" aria-label={`Precio de carta de ${wine.name}`} className="space-y-1 text-xs leading-5 text-stone-600">
      {wine.menu_price_view.lines.map((line, index) => <p key={index} className="break-words">{line}</p>)}</div> : null,
    fix: <CellarIdentity198 wine={wine} busy={savingWineActions.has(wine.id)} onSave={({ identity, type, store, touched }) => correct200(wine.id, row => { const now = checkOwn198(row, { ...ownDraft198(row), ...touched }); return now.ok === true ? ownUpdate198(row, now.identity, now.type, store) : ownUpdate198(row, identity, type, store); }, 'Datos corregidos', Boolean(store))} />,
    busy198: savingWineActions.has(wine.id),
    // 200: if its flavour went with a correction of the year, it is asked for again.
    onWinerim198: off => { const owner = currentOwner.current; void saveOwn198(wine.id, row => rejected200(row, off), off ? 'Datos quitados' : 'Datos de vuelta',
      () => { if (!off && owner && wine.rating) void teachFromRating200(owner, wine.id, 'corrected'); }); },
    more: <div className="grid gap-2 pb-2">
      <Button type="button" variant="outline" className="h-auto min-h-11 justify-start gap-2 whitespace-normal py-2" onClick={() => askAiRimAboutWine(wine, 'dish')}>
        <Utensils className="h-4 w-4 shrink-0" aria-hidden="true" />{'Qu\u00e9 comer con este vino'}</Button>
      <Button type="button" variant="outline" className="h-auto min-h-11 justify-start gap-2 whitespace-normal py-2" onClick={() => askAiRimAboutWine(wine, 'similar')}>
        <ScanLine className="h-4 w-4 shrink-0" aria-hidden="true" />Buscar parecido</Button>
      {wine.rating && Boolean(wine.sensory_attributes) && <label htmlFor={`cellar-training-${wine.id}`} className="flex min-h-11 items-center justify-between gap-3 rounded-md border border-stone-200 px-3 py-2 text-sm">
        <span className="min-w-0">Usar esta valoración para afinar mi perfil</span>
        <Switch id={`cellar-training-${wine.id}`} checked={Boolean(wine.use_for_profile_training)} onCheckedChange={(checked) => handleToggleProfileTraining(wine.id, checked)}
          aria-label={`Usar ${wine.name} para entrenar perfil`} disabled={savingWineActions.has(wine.id)} aria-busy={savingWineActions.has(wine.id)} /></label>}
      <CellarVintage187 name={wine.name} vintage={wine.vintage} busy={savingWineActions.has(wine.id)} onSave={vintage => handleVintage187(wine.id, vintage)} />
      <Button type="button" variant="outline" className="h-auto min-h-11 justify-start gap-2 whitespace-normal py-2" aria-label={wine.is_favorite ? `Quitar ${wine.name} de favoritos` : `Guardar ${wine.name} en favoritos`}
        disabled={savingFavorites.has(wine.id)} aria-busy={savingFavorites.has(wine.id)} onClick={() => handleToggleFavorite(wine.id, wine.is_favorite)}>
        <Heart className={`h-4 w-4 shrink-0 ${wine.is_favorite ? 'fill-red-500 text-red-500' : ''}`} aria-hidden="true" />{wine.is_favorite ? 'Quitar favorito' : 'Añadir favorito'}</Button>
      {/* 198: a wine in Probados by mistake, once without a rating, had no way back to «Por probar». */}
      {isNative && wine.status === 'tasted' && !wine.rating && <Button type="button" variant="outline" className="h-auto min-h-11 justify-start gap-2 whitespace-normal py-2" data-testid="cellar-untasted198"
        disabled={savingWineActions.has(wine.id)} onClick={() => { const still201 = here201(); void saveOwn198(wine.id, () => ({ status: 'wishlist', consumption_date: null }), 'Pasado a Por probar').then(done => { if (done) { if (still201()) navigateToWineSection('wishlist'); else reload198.current(); } }); }}>
        <Undo2 className="h-4 w-4 shrink-0" aria-hidden="true" />Aún no lo he probado</Button>}
      <Button type="button" variant="outline" className="h-auto min-h-11 justify-start gap-2 whitespace-normal py-2 text-red-800" aria-label={`Eliminar ${wine.name}`}
        disabled={savingWineActions.has(wine.id)} aria-busy={savingWineActions.has(wine.id)} onClick={() => handleDeleteWine(wine.id)}>
        <Trash2 className="h-4 w-4 shrink-0" aria-hidden="true" />Eliminar de mis vinos</Button>
    </div>,
  });

  const fromDisk198 = isNative && wineLoadFailed && wines.length > 0 && loadedSection134.current === `${user?.id}:${statusFilter}`;
  // 203 (iOS): going to a tab not seen yet took the whole screen away, tabs and search too, and what they were looking for was gone when they
  // closed the wine they had found there. Only the list waits.
  if (loading && !waiting203 && !(isNative && loadedSection134.current === `${user?.id}:${statusFilter}`)) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20">
        <AppNav />
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20">
      <AppNav />

      <main className="matchrim-native-page-top matchrim-native-page-x mx-auto max-w-7xl pb-8 [overflow-wrap:anywhere]">
        {!isNative && <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Mis Vinos</h1>
          <p className="text-muted-foreground">
            Tu bodega, tus pendientes y las señales que hacen que Matchrim aprenda.
          </p>
        </div>}

        <div className="space-y-6">
          {isNative && <NativeCellarToolbar98 searchTurn204={searchTurn204} section={statusFilter} counts={sectionCounts} countsUnknown={wineLoadFailed || !countsRead186}
            onSectionChange={section => { setMenusOpen163(false); navigateToWineSection(section); setFilterType('all'); }}
            onScanLabel={() => navigate('/escanear/etiqueta')}
            onScanMenu={() => navigate('/escanear/carta-vinos')}
            onAddManually={() => navigate('/my-wines/add')}
            menusOpen={menusOpen163} onMenus={() => { setMenusOpen163(open => !open); setAdding216(false); }}
            onImport={user ? () => openImport199(user.id) : undefined}
            search={<NativeCellarSearch187 ownerId={user?.id ?? null} profile={cellarProfile?.profile ?? null} onChanged={() => void loadWines()} onOpenMine199={openMine199} onSearching204={setSearching204} onLeave204={leaveSearch204} />} />}
          {/* 203: whoever makes the account by saving their first wine lands here, and the wine had no figure until they were asked in Inicio. */}
          {isNative && user && cellarProfile?.status === 'missing' && <AnonymousTest196 onDone={() => void loadCellarProfile()} />}
          {isNative && user && <ImportWines199 key={`import-${user.id}`} ownerId={user.id} onChanged={() => reload198.current()} />}
          {isNative && user && menusOpen163 && <Places216 key={`places-${user.id}`} ownerId={user.id} view={view216} onView={setView216} first={row216} adding={adding216} onAdding={setAdding216} onWine={openPlaced216} />}
          {!isNative && <>
          <Card className="border-red-100 bg-white">
            <CardHeader className="p-4 sm:p-6">
              <CardTitle className="flex flex-wrap items-center gap-2">
                <Plus className="h-5 w-5 text-red-900" />
                Añadir o encontrar vinos
              </CardTitle>
              <CardDescription>
                Elige una acción. Favoritos es una vista transversal: un vino puede seguir en Bodega, Quiero Probar o Ya Probados y aparecer también en Favoritos.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))] gap-3 p-4 pt-0 sm:p-6 sm:pt-0">
              <Button
                type="button"
                variant="outline"
                className="matchrim-pressable h-auto min-h-11 min-w-0 justify-start gap-3 whitespace-normal p-4 text-left"
                onClick={() => navigate('/escanear/etiqueta')}
              >
                <ScanLine className="h-5 w-5 shrink-0 text-red-900" />
                <span className="min-w-0 break-words">
                  <span className="block font-semibold">Escanear etiqueta</span>
                  <span className="block text-xs font-normal text-muted-foreground">Identificar y guardar</span>
                </span>
              </Button>
              <Button
                type="button"
                variant="outline"
                className="matchrim-pressable h-auto min-h-11 min-w-0 justify-start gap-3 whitespace-normal p-4 text-left"
                onClick={() => navigate('/escanear/carta-vinos')}
              >
                <Search className="h-5 w-5 shrink-0 text-red-900" />
                <span className="min-w-0 break-words">
                  <span className="block font-semibold">Escanear carta</span>
                  <span className="block text-xs font-normal text-muted-foreground">Encontrar candidatos</span>
                </span>
              </Button>
              <Button
                type="button"
                variant="outline"
                className="matchrim-pressable h-auto min-h-11 min-w-0 justify-start gap-3 whitespace-normal p-4 text-left"
                onClick={() => navigate('/my-wines/add')}
              >
                <Plus className="h-5 w-5 shrink-0 text-red-900" />
                  <span className="min-w-0 break-words">
                    <span className="block font-semibold">Añadir manualmente</span>
                    <span className="block text-xs font-normal text-muted-foreground">Buscar, validar o completar</span>
                  </span>
                </Button>
              <div className="min-w-0 rounded-lg border border-stone-200 bg-stone-50 p-2 sm:p-4 [&_input]:pl-8 [&_input]:pr-8">
                <div className="mb-3 flex flex-wrap items-center gap-2 text-sm font-semibold">
                  <Search className="h-4 w-4 shrink-0 text-red-900" />
                  Buscar catálogo
                </div>
                <WineSearchBar onSelectWine={handleSearchWineSelect} />
              </div>
            </CardContent>
          </Card>

          <Card className="border-red-100 bg-white">
            <CardContent className="p-4 sm:p-5">
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
                <div className="min-w-0 rounded-lg border border-red-100 bg-red-50/70 p-4 sm:p-5">
                  <div className="flex flex-wrap items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-white text-red-900 shadow-sm">
                      <ActiveSectionIcon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-[1_1_10rem]">
                      <p className="text-xs font-semibold uppercase text-red-900/70">
                        {activeSectionCopy[statusFilter].kicker}
                      </p>
                      <h2 className="mt-1 text-2xl font-bold leading-tight text-red-950">
                        {activeSectionCopy[statusFilter].title}
                      </h2>
                      <p className="mt-2 max-w-2xl text-sm leading-6 text-red-950/75">
                        {activeSectionCopy[statusFilter].detail}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                    <Button
                      type="button"
                      className="matchrim-pressable h-auto min-h-11 min-w-0 flex-wrap gap-2 whitespace-normal bg-red-800 hover:bg-red-900"
                      onClick={activeSectionCopy[statusFilter].onAction}
                    >
                      <ActiveSectionIcon className="h-4 w-4" />
                      {activeSectionCopy[statusFilter].action}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      className="matchrim-pressable h-auto min-h-11 min-w-0 flex-wrap gap-2 whitespace-normal bg-white"
                      onClick={() => navigate('/escanear')}
                    >
                      <ScanLine className="h-4 w-4" />
                      Escanear algo
                    </Button>
                  </div>
                </div>

                <div className="grid min-w-0 grid-cols-1 gap-2 sm:grid-cols-5 lg:grid-cols-1">
                  {sectionCards.map((item) => {
                    const SectionIcon = item.icon;
                    const isActive = item.section === statusFilter;

                    return (
                      <button
                        key={item.section}
                        type="button"
                        onClick={() => navigateToWineSection(item.section)}
                        className={`matchrim-pressable flex min-h-16 min-w-0 flex-wrap items-center gap-3 rounded-lg border px-3 py-3 text-left transition-colors ${
                          isActive
                            ? 'border-red-900 bg-red-950 text-white shadow-sm'
                            : 'border-stone-200 bg-white text-foreground hover:border-red-200 hover:bg-red-50/50'
                        }`}
                      >
                        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md ${
                          isActive ? 'bg-white/15 text-white' : 'bg-red-50 text-red-900'
                        }`}>
                          <SectionIcon className="h-4 w-4" />
                        </span>
                        <span className="min-w-0 flex-[1_1_8rem]">
                          <span className="block text-sm font-semibold">{item.label}</span>
                          <span className={`block text-xs ${
                            isActive ? 'text-white/70' : 'text-muted-foreground'
                          }`}>
                            {item.helper}
                          </span>
                        </span>
                        <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                          isActive ? 'bg-white text-red-950' : 'bg-stone-100 text-stone-700'
                        }`}>
                          {item.count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </CardContent>
          </Card>

		            <Card className="overflow-hidden border-red-100 bg-white">
	              <CardHeader className="border-b bg-red-950 p-4 text-white sm:p-6">
	                <CardTitle className="flex flex-wrap items-center gap-2">
	                  <Sparkles className="h-5 w-5" />
	                  Así aprende tu Matchrim
	                </CardTitle>
	                <CardDescription className="text-white/75">
	                  Tus valoraciones afinan el perfil: “me encanta” acerca tus recomendaciones a ese vino, “no va” las aleja y “correcto” pesa menos.
	                </CardDescription>
	              </CardHeader>
	              <CardContent className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))] gap-3 p-4">
	                <div className="rounded-lg border bg-muted/30 p-4">
	                  <p className="text-xs font-semibold uppercase text-muted-foreground">Señales útiles</p>
	                  <div className="mt-2 flex flex-wrap items-end gap-2">
	                    <span className="text-3xl font-bold">{learningStats.trainingCount}</span>
	                    <span className="pb-1 text-sm text-muted-foreground">entrenando</span>
	                  </div>
	                  <p className="mt-2 text-xs text-muted-foreground">
	                    {learningStats.ratedCount} vino{learningStats.ratedCount !== 1 ? 's' : ''} puntuado{learningStats.ratedCount !== 1 ? 's' : ''}.
	                  </p>
	                </div>

	                <div className="rounded-lg border bg-muted/30 p-4">
	                  <p className="text-xs font-semibold uppercase text-muted-foreground">Preferencias claras</p>
	                  <div className="mt-2 flex flex-wrap gap-1.5">
	                    {learningStats.topGrapes.length > 0 ? (
	                      learningStats.topGrapes.map((grape) => (
	                        <Badge key={grape} variant="outline">{grape}</Badge>
	                      ))
	                    ) : (
	                      <span className="text-sm text-muted-foreground">Aún sin uvas dominantes</span>
	                    )}
	                  </div>
	                  <p className="mt-2 text-xs text-muted-foreground">
	                    {learningStats.lovedCount} “me encanta” y {learningStats.rejectedCount} “no va”.
	                  </p>
	                </div>

	                <div className="rounded-lg border bg-muted/30 p-4">
	                  <p className="text-xs font-semibold uppercase text-muted-foreground">{isNative ? 'Perfil actual' : 'Perfil que aparece'}</p>
	                  <div className="mt-2 space-y-1">
	                    {isNative ? (cellarProfile?.profile ? (
                        Object.entries({ Potencia: cellarProfile.profile.potente, Acidez: cellarProfile.profile.acidez,
                          Dulzor: cellarProfile.profile.dulce, Tanino: cellarProfile.profile.tanico, Fruta: cellarProfile.profile.afrutado })
                          .map(([label, value]) => <div key={label} className="flex items-center justify-between gap-2 text-sm">
                            <span className="text-muted-foreground">{label}</span><span className="font-semibold">{value}/5</span>
                          </div>)
                      ) : <p className="text-sm text-muted-foreground">{cellarProfile?.note || 'Cargando tu perfil.'}</p>) : learningStats.dominant.length > 0 ? (
	                      learningStats.dominant.map((item) => (
	                        <div key={item.key} className="flex items-center justify-between gap-2 text-sm">
	                          <span className="capitalize text-muted-foreground">{item.label}</span>
	                          <span className="font-semibold">{item.value}/5</span>
	                        </div>
	                      ))
	                    ) : (
	                      <p className="text-sm text-muted-foreground">Necesito vinos con atributos 1-5.</p>
	                    )}
	                  </div>
                      {isNative ? (cellarProfile?.confidence != null && <>
                        <Progress value={cellarProfile.confidence} role="meter" aria-label="Respaldo heurístico del aprendizaje" className="mt-3 h-2" />
                        <p className="mt-2 text-xs text-muted-foreground">{'Respaldo heur\u00edstico, no precisi\u00f3n medida con usuarios.'}</p>
                      </>) : <Progress value={learningStats.confidence} role="meter" aria-label="Confianza del aprendizaje de gustos" className="mt-3 h-2" />}
	                </div>

	                <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
	                  <p className="text-xs font-semibold uppercase text-amber-900">Siguiente paso</p>
	                  <p className="mt-2 text-sm leading-5 text-amber-950">{learningStats.nextStep}</p>
	                  <Button
	                    variant="outline"
	                    size="sm"
	                    className="mt-3 h-auto min-h-11 max-w-full gap-2 whitespace-normal border-amber-300 bg-white py-2 text-amber-950"
	                    onClick={() => navigateToWineSection('wishlist')}
	                  >
	                    <Heart className="h-4 w-4 shrink-0" />
	                    Puntuar pendientes
	                  </Button>
	                </div>
	              </CardContent>
	            </Card>
          </>}

	            <Tabs
	              value={statusFilter}
	              onValueChange={(v) => {
                navigateToWineSection(v as WineSection);
                setFilterType('all');
              }}
            >
              {!isNative && <TabsList className="grid h-auto w-full grid-cols-[repeat(auto-fit,minmax(min(100%,8rem),1fr))]">
                <TabsTrigger value="collection" className="min-h-14 min-w-0 gap-1 whitespace-normal px-1 sm:gap-2 sm:px-3">
                  <Wine className="h-4 w-4" />
                  <div className="flex min-w-0 flex-col items-start">
                    <span>Mi Bodega</span>
                    <span className="hidden text-[10px] text-muted-foreground font-normal sm:block">Vinos que tengo</span>
                  </div>
                </TabsTrigger>
                <TabsTrigger value="wishlist" className="min-h-14 min-w-0 gap-1 whitespace-normal px-1 sm:gap-2 sm:px-3">
                  <Heart className="h-4 w-4" />
                  <div className="flex min-w-0 flex-col items-start">
                    <span>Quiero Probar</span>
                    <span className="hidden text-[10px] text-muted-foreground font-normal sm:block">Lista de deseos</span>
                  </div>
                </TabsTrigger>
                <TabsTrigger value="tasted" className="min-h-14 min-w-0 gap-1 whitespace-normal px-1 sm:gap-2 sm:px-3">
                  <Star className="h-4 w-4" />
                  <div className="flex min-w-0 flex-col items-start">
                    <span>Ya Probados</span>
                    <span className="hidden text-[10px] text-muted-foreground font-normal sm:block">Puntúa y entrena</span>
                  </div>
                </TabsTrigger>
                <TabsTrigger value="favorites" className="min-h-14 min-w-0 gap-1 whitespace-normal px-1 sm:gap-2 sm:px-3">
                  <Heart className="h-4 w-4 fill-current" />
                  <div className="flex min-w-0 flex-col items-start">
                    <span>Favoritos</span>
                    <span className="hidden text-[10px] text-muted-foreground font-normal sm:block">Tus marcados</span>
                  </div>
                </TabsTrigger>
                <TabsTrigger value="rejected" className="min-h-14 min-w-0 gap-1 whitespace-normal px-1 sm:gap-2 sm:px-3">
                  <ThumbsDown className="h-4 w-4" />
                  <div className="flex min-w-0 flex-col items-start">
                    <span>No repetir</span>
                    <span className="hidden text-[10px] text-muted-foreground font-normal sm:block">Señal negativa</span>
                  </div>
                </TabsTrigger>
              </TabsList>}

              {opening204 && <div role="status" className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" aria-hidden="true" /><span className="sr-only">Abriendo tu vino</span></div>}
              {/* 197: under the restaurants' lists the wines of the tab before them were still there. */}
              <div className={isNative ? 'mt-2 space-y-3' : 'mt-6 space-y-6'} hidden={isNative && (menusOpen163 || (searching204 && !(openOwn197.current && (waiting203 || (wineLoadFailed && !fromDisk198)))))}>
                {statusFilter === 'tasted' && !isNative && (
                  <Card className="border-green-200 bg-green-50/80">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-green-950">
                        <Sparkles className="h-5 w-5" />
                        Tu perfil aprende con tus valoraciones
                      </CardTitle>
                      <CardDescription className="text-green-900">
                        {trainingReadyCount > 0
                          ? `${trainingReadyCount} vino${trainingReadyCount !== 1 ? 's' : ''} con atributos está${trainingReadyCount !== 1 ? 'n' : ''} afinando tus recomendaciones Matchrim.`
                          : ratedCount > 0
                            ? 'Tienes vinos puntuados, pero todavía faltan atributos sensoriales para entrenar el perfil.'
                            : 'Puntúa vinos guardados desde cartas Winerim para que tus recomendaciones sean más precisas.'}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex flex-wrap gap-2">
                        <Badge className="bg-green-700 hover:bg-green-700">
                          {trainingReadyCount} entrenando
                        </Badge>
                        <Badge variant="outline">
                          {ratedCount} puntuado{ratedCount !== 1 ? 's' : ''}
                        </Badge>
                      </div>
                      <Button
                        variant="outline"
                        className="gap-2 bg-white"
                        onClick={() => navigate('/profile')}
                      >
                        <Sparkles className="h-4 w-4" />
                        Ver perfil afinado
                      </Button>
                    </CardContent>
                  </Card>
                )}

                {/* Filters. 144 (iOS): the menu held one filter, «Alta afinidad», whose count ignored the wines whose verdict is a
                    store estimate (it said 0 beside a 93/100); the pills above already filter by place, so it is not shown there. */}
                <div className={isNative ? 'hidden' : 'flex items-center gap-2'}>
                  {!isNative && <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="sm" className="min-h-11 gap-2">
                        <Filter className="h-4 w-4" />
                        Filtros
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem onClick={() => setFilterType('all')}>
                        Todos ({wines.length})
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setFilterType('high_affinity')}>
                        <Star className="h-4 w-4 mr-2" />
                        Alta Afinidad ({wines.filter(w => (w.matchrim_affinity ?? -1) >= 70).length})
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>}

                  {filterType !== 'all' && (
                    <Badge variant="secondary">
                      {filterType === 'high_affinity' && '⭐ Alta Afinidad'}
                    </Badge>
                  )}
                </div>

                {/* Wine Collection Grid */}
                {late198 && loading && !wineLoadFailed && disk198.current && wines.length > 0 && <p role="status" className="mb-3 text-sm leading-6 text-slate-700" data-testid="cellar-late198">Actualizando tus vinos… De momento ves lo último que cargamos{seenAt198.current ? `, ${readingAge198(seenAt198.current)}` : ''}.</p>}
                {fromDisk198 && <p role="status" className="mb-3 text-sm leading-6 text-slate-700" data-testid="cellar-offline198">{offline198() ? 'Sin conexión.' : 'No hemos podido actualizar tus vinos.'} Te enseñamos lo último que cargamos{seenAt198.current ? `, ${readingAge198(seenAt198.current)}` : ''}{disk198.current && disk198.current.total > wines.length ? ` (${wines.length} de ${disk198.current.total})` : ''}. <button type="button" className="min-h-[44px] font-semibold text-red-900" onClick={() => void loadWines()}>Actualizar</button></p>}
                {waiting203 ? <div role="status" className={openOwn197.current ? 'fixed inset-0 z-40 flex items-center justify-center bg-stone-50/70' : 'flex justify-center py-16'} data-testid="cellar-waiting203"><Loader2 className="h-8 w-8 animate-spin text-primary" aria-hidden="true" /><span className="sr-only">Cargando tus vinos</span></div>
                : wineLoadFailed && !fromDisk198 ? (
                  <div ref={wineLoadErrorRef} role="alert" className="space-y-3 border-y border-amber-200 py-6">
                    <h2 className="font-semibold text-slate-950">No hemos podido cargar tus vinos</h2>
                    <p className="text-sm text-slate-600">Tus datos no se han borrado. Comprueba la conexión y vuelve a intentarlo.</p>
                    <Button variant="outline" className="min-h-11" onClick={() => void loadWines()}>Reintentar</Button>
                  </div>
                ) : isNative && filteredWines.length === 0 && wines.length > 0 && filterType !== 'all' ? (
                  // 134: an active filter with no matches is not an empty cellar.
                  <div role="status" className="space-y-3 border-y border-slate-200 py-6">
                    <h2 className="font-semibold text-slate-950">Ningún vino de esta sección tiene alta afinidad</h2>
                    <p className="text-sm text-slate-600">La afinidad alta empieza en 70/100 y solo se calcula con datos de sabor de Winerim.</p>
                    <Button variant="outline" className="min-h-11" onClick={() => setFilterType('all')}>Ver todos</Button>
                  </div>
                ) : filteredWines.length === 0 ? (
                  <Card>
                    <CardContent className="flex flex-col items-center px-5 py-12 text-center">
                      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-md bg-red-50 text-red-900">
                        {statusFilter === 'wishlist' || statusFilter === 'favorites' ? (
                          <Heart className="h-7 w-7" />
                        ) : statusFilter === 'tasted' ? (
                          <Star className="h-7 w-7" />
                        ) : statusFilter === 'rejected' ? (
                          <ThumbsDown className="h-7 w-7" />
                        ) : (
                          <Wine className="h-7 w-7" />
                        )}
                      </div>
                      <h3 className="text-lg font-semibold text-foreground">
                        {statusFilter === 'collection' && 'Tu bodega empieza con la primera botella'}
                        {statusFilter === 'wishlist' && (isNative ? 'Aquí van los vinos que quieres probar' : 'Guarda aquí los vinos que te recomienda Winerim')}
                        {statusFilter === 'tasted' && (isNative ? 'Aquí van los vinos que ya has probado' : 'Puntúa vinos para que Matchrim aprenda contigo')}
                        {statusFilter === 'favorites' && 'Tus favoritos aparecerán aquí'}
                        {statusFilter === 'rejected' && 'Aquí van los vinos que no quieres repetir'}
                      </h3>
                      <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
                        {statusFilter === 'collection' && 'Escanea una etiqueta, busca un vino o añádelo manualmente para recordar qué tienes en casa.'}
                        {statusFilter === 'wishlist' && (isNative ? 'Cuando uno te apetezca, en Inicio, en una carta o al buscarlo, guárdalo para probarlo y lo verás aquí.' : 'Cuando filtres una carta o escanees un restaurante sin Winerim, podrás guardar candidatos para probarlos después.')}
                        {statusFilter === 'tasted' && (isNative ? 'Di qué te pareció cada uno y te recomendaremos mejor los siguientes.' : 'Los vinos puntuados con atributos sensoriales afinan tus recomendaciones futuras sin cambiar tu código público.')}
                        {statusFilter === 'favorites' && (isNative ? 'Abre cualquiera de tus vinos, toca «Más opciones» y luego «Añadir favorito».' : 'Toca el corazón de cualquier vino en Bodega, Quiero Probar o Ya Probados para verlo en esta sección.')}
                        {statusFilter === 'rejected' && (isNative ? 'Cuando digas «No me gustó» de un vino, lo verás aquí y te recomendaremos menos como ese.' : 'Cuando marques “No va”, Matchrim aprende qué estilos, uvas o estructuras alejar de tus recomendaciones.')}
                      </p>
                      <div className="mt-5 flex w-full max-w-sm flex-col gap-2 sm:flex-row sm:justify-center">
                        {statusFilter === 'wishlist' ? (
                          <Button onClick={() => navigate('/escanear/carta-vinos')} className="gap-2 bg-red-800 hover:bg-red-900">
                            <ScanLine className="h-4 w-4" />
                            {isNative ? 'Leer una carta de vinos' : 'Usar mi código'}
                          </Button>
                        ) : statusFilter === 'favorites' ? (
                          <Button onClick={() => navigateToWineSection('wishlist')} className="gap-2 bg-red-800 hover:bg-red-900">
                            <Heart className="h-4 w-4" />
                            {isNative ? 'Ver Por probar' : 'Ver Quiero Probar'}
                          </Button>
                        ) : statusFilter === 'tasted' ? (
                          <Button onClick={() => navigateToWineSection('wishlist')} className="gap-2 bg-red-800 hover:bg-red-900">
                            <Heart className="h-4 w-4" />
                            {isNative ? 'Ver Por probar' : 'Ver Quiero Probar'}
                          </Button>
                        ) : statusFilter === 'rejected' ? (
                          <Button onClick={() => navigateToWineSection('tasted')} className="gap-2 bg-red-800 hover:bg-red-900">
                            <Star className="h-4 w-4" />
                            {isNative ? 'Ver Probados' : 'Ver Ya Probados'}
                          </Button>
                        ) : (
                          <Button
                            onClick={() => navigate('/my-wines/add')}
                            className="gap-2 bg-red-800 hover:bg-red-900"
                          >
                            <Plus className="h-4 w-4" />
                            Añadir vino
                          </Button>
                        )}
                        <Button
                          variant="outline"
                          onClick={() => navigate(isNative ? '/escanear/etiqueta' : '/escanear/carta-vinos')}
                          className="gap-2"
                        >
                          <ScanLine className="h-4 w-4" />
                          {isNative ? 'Escanear una botella' : 'Escanear carta'}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ) : (
                  // 143: on iOS the wines are cards with their own border, so they sit closer together than the web cards.
                  <>
                  {isNative && statusFilter === 'collection' && filterType === 'all' && <div className="mb-3 grid grid-cols-2 gap-2 [&>section+*]:col-span-full [html.matchrim-accessibility-text_&]:grid-cols-1"><CellarOpenSoon191 key={user?.id} wines={filteredWines.filter(wine => (wine.quantity ?? 1) > 0)} onOpen={wine => openMine199(wine as unknown as Found199)} />
                    <Link to="/restaurante" state={{ place198: 'home' }} data-testid="dinner198" className="flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-stone-300 bg-white px-3 py-2 text-sm font-semibold text-stone-900 only:col-span-full"><Utensils aria-hidden="true" className="shrink-0" style={{ width: 18, height: 18 }} />¿Qué abro con la comida?</Link>
                    {user && <CellarTogether206 key={`with-${user.id}`} owner={user.id} wines={filteredWines.filter(wine => (wine.quantity ?? 1) > 0)} snapshot={cellarProfile} said={wine => { const own = opinion202(wine); return own.state ? own : elsewhere202(wine as unknown as UserWine); }} onOpen={wine => openMine199(wine as unknown as Found199)} />}</div>}
                  {isNative && user && filteredWines.length >= 5 && <CellarOrder203 order={order203} rated={statusFilter !== 'wishlist'} onOrder={order => { const next = { ...orders203, [statusFilter]: order }; setOrders203(next); keepOrders203(user.id, next); setShown199(STEP199); sheet202.current = null; }} />}
                  <div className={isNative ? 'grid grid-cols-1 gap-3' : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'}
                    onClickCapture={isNative ? event => { if (Date.now() - moved203.current < 400 && event.currentTarget.contains(event.target as Node)) { event.preventDefault(); event.stopPropagation(); } } : undefined}
                    style={isNative ? { gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 20rem), 1fr))' } : undefined}>
                    {(isNative ? drawn203(filteredWines, shown199, asked199) : filteredWines).map((wine, index) => (
                      <NativeCellarItem98 key={opened199?.id === wine.id ? `${wine.id}-${opened199.turn}` : wine.id} native={isNative} wine={wine} elsewhere202={elsewhere202(wine)} snapshot={cellarProfile} resolveImage={index < 4} sheet={isNative ? () => { sheet202.current = wine.id; return nativeSheet141(wine); } : undefined} startOpen197={isNative && wine.id === openOwn197.current}
                        onClosed204={isNative ? () => { const back = search204.current; search204.current = null; if (back?.id === wine.id) navigate('/', { state: { openSearch191: back.query } }); } : undefined}
                        onRate={isNative ? rating => { void handleRating(wine.id, rating); } : undefined} rateBusy={savingWineActions.has(wine.id)} onNote196={note => { said201.current += 1; setWines(current => current.map(item => item.id === wine.id ? { ...item, personal_note: note } : item)); }}>
                      {/* 141: this card is the web view. On iOS NativeCellarItem98 shows its own sheet built from `sheet`
                          and does not render it, so the isNative branches left inside are no longer reached (202: nor is it built there). */}
                      {!isNative && <Card key={wine.id} className="relative group">
                        {/* Wine Image */}
                        {wine.image_url && (
                          <div className={isNative ? 'mx-auto mt-[12px] h-[144px] w-[88px] overflow-hidden bg-white' : 'w-full h-48 overflow-hidden rounded-t-lg bg-muted'}>
                            <img 
                              src={wine.image_url} 
                              alt={wine.name}
                              className="w-full h-full object-contain"
                              onError={(e) => {
                                e.currentTarget.style.display = 'none';
                              }}
                            />
                          </div>
                        )}
                        
                        <CardHeader className="p-4 sm:p-6">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div className="min-w-0 flex-[1_1_8rem]">
                              <CardTitle className="flex flex-wrap items-center gap-2 text-lg">
                                {wine.name}
                                {getRatingIcon(wine.rating)}
                              </CardTitle>
                              {wine.producer && (
                                <CardDescription>{wine.producer}</CardDescription>
                              )}
                            </div>
                            <div className="flex flex-wrap gap-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-11 w-11 shrink-0"
                                aria-label={wine.is_favorite ? `Quitar ${wine.name} de favoritos` : `Guardar ${wine.name} en favoritos`}
                                disabled={savingFavorites.has(wine.id)}
                                aria-busy={savingFavorites.has(wine.id)}
                                onClick={() => handleToggleFavorite(wine.id, wine.is_favorite)}
                              >
                                <Heart className={`h-4 w-4 ${wine.is_favorite ? 'fill-red-500 text-red-500' : ''}`} />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-11 w-11 shrink-0"
                                aria-label={`Eliminar ${wine.name}`}
                                disabled={savingWineActions.has(wine.id)}
                                aria-busy={savingWineActions.has(wine.id)}
                                onClick={() => handleDeleteWine(wine.id)}
                              >
                                <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-3 p-4 pt-0 sm:p-6 sm:pt-0">
                          {wine.menu_price_view && (
                            <div role="group" aria-label={`Precio de carta de ${wine.name}`} className="space-y-1 border-l-2 border-slate-200 pl-3 text-sm">
                              {wine.menu_price_view.lines.map((line, index) => (
                                <p key={index} className="break-words text-slate-600">{line}</p>
                              ))}
                            </div>
                          )}
                          {wine.status === 'tasted' && !wine.rating && (
                            <p className="text-sm text-slate-600">Pendiente de valoración</p>
                          )}
                          {/* Quantity for collection items */}
                          {wine.status === 'collection' && wine.quantity !== null && (
                            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                              <span className="text-muted-foreground">Stock en bodega</span>
                              <Badge variant={wine.quantity > 0 ? 'default' : 'secondary'}>
                                {wine.quantity} {wine.quantity === 1 ? 'botella' : 'botellas'}
                              </Badge>
                            </div>
                          )}

                          {/* Affinity Score */}
                          {isNative && <CellarWineAffinity wine={wine} snapshot={cellarProfile}
                            resolving={savingWineActions.has(wine.id)} onResolve={() => { void resolveCellarWine(wine); }}
                            onRetryProfile={() => { void loadCellarProfile(); }} />}
                          {!isNative && wine.matchrim_affinity !== null && (
                            <div className="space-y-1.5">
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Afinidad Matchrim</span>
                                <span className={`font-bold ${getAffinityColor(wine.matchrim_affinity)}`}>
                                  {wine.matchrim_affinity}%
                                </span>
                              </div>
                              <Progress value={wine.matchrim_affinity} role="meter" aria-label={`Afinidad orientativa de ${wine.name}`} className="h-2" />
                              <span className="text-xs text-slate-500">Afinidad orientativa</span>
                              {getStoredAffinityTrace(wine) && (
                                <span className="block text-xs text-slate-500">
                                  Score sensorial {getStoredAffinityTrace(wine)!.raw}%
                                  {getStoredAffinityTrace(wine)!.confidence === null
                                    ? ''
                                    : ` · confianza del perfil ${getStoredAffinityTrace(wine)!.confidence}%`}
                                </span>
                              )}
                            </div>
                          )}

                          {/* Wine Details */}
                          <div className="flex flex-wrap gap-1.5 text-sm">
                            {statusFilter === 'favorites' && (
                              <Badge className="bg-red-50 text-red-900 hover:bg-red-50">
                                {wine.status === 'collection' && (isNative ? 'En bodega' : 'Mi Bodega')}
                                {wine.status === 'wishlist' && (isNative ? 'Por probar' : 'Quiero Probar')}
                                {wine.status === 'tasted' && (isNative ? 'Probado' : 'Ya Probado')}
                              </Badge>
                            )}
                            {statusFilter === 'rejected' && (
                              <Badge className="bg-red-50 text-red-900 hover:bg-red-50">
                                No repetir
                              </Badge>
                            )}
                            {wine.vintage && <Badge variant="outline">{wine.vintage}</Badge>}
                            {wine.region && <Badge variant="outline">{wine.region}</Badge>}
                            {wine.country && <Badge variant="outline">{wine.country}</Badge>}
                            {wine.alcohol_content && (
                              <Badge variant="secondary">{wine.alcohol_content}% {isNative ? 'vol.' : 'ABV'}</Badge>
                            )}
                          </div>

                          {wine.grape_varieties && wine.grape_varieties.length > 0 && (
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Grape className="h-4 w-4" />
                              <span className="truncate">{wine.grape_varieties.join(", ")}</span>
                            </div>
                          )}

                          {/* Location */}
                          {wine.consumption_place && (
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <MapPin className="h-4 w-4" />
                              <span className="truncate">{wine.consumption_place}</span>
                            </div>
                          )}

                          {/* Date */}
                          {wine.consumption_date && (
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <Calendar className="h-3 w-3" />
                              <span>{dayText199(wine.consumption_date, {})}</span>
                            </div>
                          )}

                          {/* Personal Note */}
	                          {wine.personal_note && (
	                            <p className="text-sm text-muted-foreground italic line-clamp-2 border-l-2 border-primary pl-2">
	                              {wine.personal_note}
	                            </p>
	                          )}

	                          {(!isNative || !readCellarPublicReference107(wine)) && <WinerimSheetLookup identity={{ name: wine.name, producer: wine.producer, vintage: wine.vintage, region: wine.region, country: wine.country }} />}
	                          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,10rem),1fr))] gap-2 pt-2">
	                            <Button
	                              type="button"
	                              variant="outline"
	                              size="sm"
	                              className="h-auto min-h-11 min-w-0 gap-2 whitespace-normal py-2"
	                              onClick={() => askAiRimAboutWine(wine, 'fit')}
	                            >
	                              <Sparkles className="h-4 w-4 shrink-0" />
	                              ¿Por qué encaja?
	                            </Button>
	                            <Button
	                              type="button"
	                              variant="outline"
	                              size="sm"
	                              className="h-auto min-h-11 min-w-0 gap-2 whitespace-normal py-2"
	                              onClick={() => askAiRimAboutWine(wine, 'similar')}
	                            >
	                              <ScanLine className="h-4 w-4 shrink-0" />
	                              Buscar parecido
	                            </Button>
                              {isNative && <Button type="button" variant="outline" size="sm"
                                className="h-auto min-h-11 min-w-0 gap-2 whitespace-normal py-2"
                                onClick={() => askAiRimAboutWine(wine, 'dish')}>
                                <Utensils className="h-4 w-4 shrink-0" />{'Qu\u00e9 comer con este vino'}
                              </Button>}
	                          </div>

	                          {wine.rating && (
	                            <div className="rounded-lg border bg-muted/30 p-3">
                              <div className="flex items-center justify-between gap-3">
                                <div className="min-w-0">
                                  <div className="flex items-center gap-2 text-sm font-medium">
                                    <Sparkles className="h-4 w-4 text-primary" />
                                    Entrena mi perfil
                                  </div>
                                  <p className="mt-1 text-xs text-muted-foreground">
                                    {wine.sensory_attributes
                                      ? 'Puedes excluir esta valoración si fue una botella atípica.'
                                      : 'Faltan atributos sensoriales para que esta valoración ajuste tu código.'}
                                  </p>
                                </div>
                                {wine.sensory_attributes ? (
                                  isNative ? <label htmlFor={`cellar-training-${wine.id}`} className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center">
                                    <Switch
                                      id={`cellar-training-${wine.id}`}
                                      checked={Boolean(wine.use_for_profile_training)}
                                      onCheckedChange={(checked) => handleToggleProfileTraining(wine.id, checked)}
                                      aria-label={`Usar ${wine.name} para entrenar perfil`}
                                      disabled={savingWineActions.has(wine.id)}
                                      aria-busy={savingWineActions.has(wine.id)}
                                    />
                                  </label> :
                                  <Switch
                                    checked={Boolean(wine.use_for_profile_training)}
                                    onCheckedChange={(checked) => handleToggleProfileTraining(wine.id, checked)}
                                    aria-label={`Usar ${wine.name} para entrenar perfil`}
                                    disabled={savingWineActions.has(wine.id)}
                                    aria-busy={savingWineActions.has(wine.id)}
                                  />
                                ) : (
                                  <Badge variant="outline">Sin atributos</Badge>
                                )}
                              </div>
                            </div>
                          )}

                          {isNative && wine.status === 'collection' && (wine.quantity ?? 1) > 0 && (
                            <Button variant="outline" className="min-h-11 w-full" disabled={savingWineActions.has(wine.id)} aria-busy={savingWineActions.has(wine.id)} onClick={() => void handleDrinkBottle134(wine)}>
                              <Wine className="mr-2 h-4 w-4" aria-hidden="true" />Me he bebido una botella
                            </Button>
                          )}

                          {ratingControls141(wine)}
                        </CardContent>
                      </Card>}
                      </NativeCellarItem98>
                    ))}
                  </div>
                  {isNative && filteredWines.length > shown199 && <MoreWines199 left={filteredWines.length - shown199} onMore={more199} />}
                  </>
                )}
              </div>
            </Tabs>
            {isNative && !waiting203 && <details className="min-w-0 border-y border-stone-200 py-2" data-testid="native-cellar-learning97">
              <summary aria-label="Tu perfil de gustos" className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 py-3 text-sm font-medium text-stone-700 [&::-webkit-details-marker]:hidden"><span aria-hidden="true">Tu perfil de gustos</span><span aria-hidden="true" className="text-lg leading-none text-stone-500">›</span></summary>
              <p className="text-sm leading-6 text-stone-600">{cellarProfile?.note || 'Cargando tu perfil.'}</p>
              <Button type="button" variant="outline" className="mt-3 min-h-11" onClick={() => navigate('/profile')}>Ver mi perfil</Button>
            </details>}
            {isNative && user && !waiting203 && <ImportLink199 ownerId={user.id} />}
            {isNative && user && !waiting203 && <ExportWines191 key={user.id} ownerId={user.id} />}
        </div>

        {/* Purchase Info Dialog */}
        <Dialog open={showPurchaseDialog} onOpenChange={(open) => {
          // 134: closing this sheet with X on /my-wines/add reset the form the person had typed;
          // it now returns to that form with its data.
          if (!open && isNative && isAddWineRoute) setShowAddDialog(true);
          setShowPurchaseDialog(open);
        }}>
          <DialogContent className={isNative
            ? 'matchrim-native-cellar-dialog left-0 top-0 h-[100dvh] max-h-[100dvh] w-screen min-w-0 max-w-none translate-x-0 translate-y-0 grid-cols-[minmax(0,1fr)] overflow-x-hidden overflow-y-auto rounded-none pb-[calc(1.5rem+var(--matchrim-safe-bottom))] pt-[calc(1.5rem+var(--matchrim-safe-top))] [overflow-wrap:anywhere] [&>button:last-child]:fixed [&>button:last-child]:top-[calc(1rem+var(--matchrim-safe-top))] [&>button:last-child]:flex [&>button:last-child]:h-11 [&>button:last-child]:w-11 [&>button:last-child]:items-center [&>button:last-child]:justify-center [&>button:last-child]:bg-background'
            : 'h-[100dvh] max-h-[100dvh] w-screen max-w-none overflow-y-auto rounded-none sm:h-auto sm:max-h-[90vh] sm:max-w-2xl sm:rounded-lg'}>
            <DialogHeader className="sr-only">
              <DialogTitle>Detalles del vino</DialogTitle>
              <DialogDescription>
                Completa dónde encontraste, compraste o tomaste este vino.
              </DialogDescription>
            </DialogHeader>
            <PurchaseInfoSelector
              mode={purchaseDialogMode}
              onConfirm={handlePurchaseInfoConfirm}
              busy={isNative && saving}
              onSkip={isNative ? () => void handlePurchaseInfoConfirm(null) : undefined}
              onCancel={() => {
                setShowPurchaseDialog(false);
                // 204: «Cancelar» threw away the wine that had just been typed; it goes back to it, as the X does.
                if (isNative && isAddWineRoute) { setShowAddDialog(true); return; }
                if (isAddWineRoute) navigate(isNative ? back201.current : '/my-wines');
                resetForm();
              }}
            />
          </DialogContent>
        </Dialog>

        {/* Add/Edit Wine Dialog */}
        <Dialog open={showAddDialog} onOpenChange={(open) => {
          if (open) {
            setShowAddDialog(true);
            return;
          }
          closeAddDialog();
        }}>
          <DialogContent style={isNative ? { transform: 'none', animation: 'none' } : undefined}
            onOpenAutoFocus={isNative ? event => event.preventDefault() : undefined} className={isNative
            ? 'matchrim-native-cellar-dialog left-0 top-0 flex h-[100dvh] max-h-[100dvh] w-screen min-w-0 max-w-none translate-x-0 translate-y-0 flex-col gap-[16px] overflow-hidden rounded-none px-[16px] pb-[calc(16px+var(--matchrim-safe-bottom))] pt-[calc(16px+var(--matchrim-safe-top))] [overflow-wrap:anywhere] [&>button:last-child]:fixed [&>button:last-child]:right-[calc(12px+var(--matchrim-safe-right))] [&>button:last-child]:top-[calc(12px+var(--matchrim-safe-top))] [&>button:last-child]:flex [&>button:last-child]:h-[44px] [&>button:last-child]:w-[44px] [&>button:last-child]:items-center [&>button:last-child]:justify-center [&>button:last-child]:bg-background [&>button:last-child_svg]:h-[20px] [&>button:last-child_svg]:w-[20px]'
            : 'h-[100dvh] max-h-[100dvh] w-screen max-w-none overflow-y-auto rounded-none sm:h-auto sm:max-h-[90vh] sm:max-w-2xl sm:rounded-lg'}>
            <DialogHeader className={isNative ? 'matchrim-native-cellar-editor-heading shrink-0 pr-[56px]' : undefined}>
              <DialogTitle>
                {extractedData ? (isNative ? "Revisa y guarda el vino" : "Verificar y Guardar Vino") : (isNative ? "Añadir un vino a mano" : "Añadir Vino")}
              </DialogTitle>
              <DialogDescription>
                {extractedData
                  ? "Revisa los datos extraídos y modifica si es necesario"
                  : (isNative ? "Con el nombre basta; el resto es opcional." : "Completa la información del vino")}
              </DialogDescription>
            </DialogHeader>

            <div ref={isNative ? manualEditorBody : undefined} className={isNative ? 'matchrim-native-cellar-editor-body mx-[-3px] min-h-0 min-w-0 flex-1 space-y-[16px] overflow-y-auto overscroll-contain px-[3px] py-[8px]' : 'space-y-4 py-4'}>
              <div className="grid gap-4">
                <div>
                  <Label htmlFor="name">{isNative ? "Nombre del vino" : "Nombre del Vino *"}</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => updateManualWineName(e.target.value)}
                    placeholder="Ej: Viña Albali Reserva"
                  />
                  {isNative ? <ManualFound213 look={search213.look} wines={wines213} year={yearOf213(manualWineName, formData.vintage)} chosen={store213 !== null} onChoose={choose213} /> : manualWineName.length >= 3 && (
                    <div className="mt-2 rounded-lg border bg-muted/20 p-3">
                      {manualWineLookupStatus === 'loading' ? (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Buscando coincidencias...
                        </div>
                      ) : manualWineSelectedFromResults ? (
                        <div className="flex items-center gap-2 text-sm text-green-700">
                          <CheckCircle className="h-4 w-4" />
                          Validado desde resultados
                        </div>
                      ) : manualWineSuggestions.length > 0 ? (
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-sm font-medium">
                            <Search className="h-4 w-4 text-primary" />
                            Coincidencias encontradas
                          </div>
                          <div className="grid gap-2">
                            {manualWineSuggestions.map((wine, index) => (
                              <button
                                key={`${wine.name}-${wine.producer || 'producer'}-${index}`}
                                type="button"
                                onClick={() => handleManualSuggestionSelect(wine)}
                                className="rounded-md border bg-background p-3 text-left transition-colors hover:bg-accent"
                              >
                                <div className="flex items-start justify-between gap-3">
                                  <div className="min-w-0">
                                    <p className="truncate text-sm font-semibold">{wine.name}</p>
                                    {wine.producer && (
                                      <p className="truncate text-xs text-muted-foreground">{wine.producer}</p>
                                    )}
                                    <div className="mt-1 flex flex-wrap gap-1">
                                      {wine.vintage && <Badge variant="outline">{wine.vintage}</Badge>}
                                      {wine.region && <Badge variant="outline">{wine.region}</Badge>}
                                      {wine.tipo && <Badge variant="secondary">{wine.tipo}</Badge>}
                                    </div>
                                  </div>
                                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      ) : manualWineLookupStatus === 'done' || manualWineLookupStatus === 'error' ? (
                        <div className="space-y-3">
                          <div className="flex items-start gap-2 text-sm">
                            {manualWineNameConfirmed ? (
                              <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                            ) : (
                              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                            )}
                            <div>
                              <p className="font-medium">
                                {manualWineLookupStatus === 'error'
                                  ? 'No he podido verificarlo ahora'
                                  : 'No encuentro coincidencias claras'}
                              </p>
                              <p className="text-muted-foreground">
                                Revisa nombre, bodega y añada. Si el vino está bien escrito, confírmalo para guardarlo manualmente.
                              </p>
                            </div>
                          </div>
                          <Button
                            type="button"
                            variant={manualWineNameConfirmed ? "secondary" : "outline"}
                            size="sm"
                            className="gap-2"
                            onClick={() => {
                              setManualWineNameConfirmed(true);
                              setManualWineSelectedFromResults(false);
                            }}
                          >
                            <CheckCircle className="h-4 w-4" />
                            {manualWineNameConfirmed ? 'Nombre confirmado' : 'He revisado el nombre'}
                          </Button>
                        </div>
                      ) : null}
                    </div>
                  )}
                </div>

                <div className={isNative ? 'grid min-w-0 grid-cols-[repeat(auto-fit,minmax(min(100%,12rem),1fr))] gap-4' : 'grid grid-cols-2 gap-4'}>
                  <div>
                    <Label htmlFor="producer">{isNative ? "Bodega" : "Bodega/Productor"}</Label>
                    <Input
                      id="producer"
                      value={formData.producer}
                      onChange={(e) => setFormData({ ...formData, producer: e.target.value })}
                      placeholder="Ej: Félix Solís"
                    />
                  </div>
                  <div>
                    <Label htmlFor="vintage">Añada</Label>
                    <Input
                      id="vintage"
                      type="number"
                      value={formData.vintage}
                      onChange={(e) => setFormData({ ...formData, vintage: e.target.value })}
                      placeholder="Ej: 2019"
                    />
                  </div>
                </div>

                {/* 206: written by hand, a wine that is already in the list was added again, and nobody said so. */}
                {!saving && had206 && <div role="status" className="min-w-0 rounded-2xl bg-amber-50 p-4 text-sm leading-6 text-amber-950 [html.matchrim-accessibility-text_&]:p-[12px]" data-testid="add-had206">
                  <p><span className="font-semibold">Ya lo tienes en Mis vinos{!other206 ? '' : had206.vintage ? `, de ${had206.vintage}` : ', sin añada'}:</span> {twinLine191(had206)}.</p>
                  <button type="button" className="min-h-[44px] text-left font-semibold text-red-900 underline underline-offset-4" onClick={() => { const mine = had206 as unknown as Found199; setShowAddDialog(false); resetForm(); if (isAddWineRoute) navigate(back201.current, { replace: true }); openMine199(mine); }}>Abrir el que tengo</button>
                  <p>{other206 ? 'Si es otro vino, o de otra añada, guárdalo aquí abajo.' : 'Si es otro vino, guárdalo aquí abajo.'}</p></div>}
                <MoreWineFields178 native={isNative} filled={Boolean(formData.region || formData.country || formData.grape_varieties || formData.alcohol_content || formData.tasting_notes)}>
                <div className={isNative ? 'grid min-w-0 grid-cols-[repeat(auto-fit,minmax(min(100%,12rem),1fr))] gap-4' : 'grid grid-cols-2 gap-4'}>
                  <div>
                    <Label htmlFor="region">Región</Label>
                    <Input
                      id="region"
                      value={formData.region}
                      onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                      placeholder="Ej: Valdepeñas"
                    />
                  </div>
                  <div>
                    <Label htmlFor="country">País</Label>
                    <Input
                      id="country"
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      placeholder="Ej: España"
                    />
                  </div>
                </div>

                <div className={isNative ? 'grid min-w-0 grid-cols-[repeat(auto-fit,minmax(min(100%,12rem),1fr))] gap-4' : 'grid grid-cols-2 gap-4'}>
                  <div>
                    <Label htmlFor="grapes">{isNative ? "Uvas" : "Uvas (separadas por comas)"}</Label>
                    <Input
                      id="grapes"
                      value={formData.grape_varieties}
                      onChange={(e) => setFormData({ ...formData, grape_varieties: e.target.value })}
                      placeholder={isNative ? "Tempranillo, garnacha" : "Ej: Tempranillo, Garnacha"}
                    />
                  </div>
                  <div>
                    <Label htmlFor="alcohol">{isNative ? "Alcohol (%)" : "Grado Alcohólico (%)"}</Label>
                    <Input
                      id="alcohol"
                      type="number"
                      step="0.1"
                      value={formData.alcohol_content}
                      onChange={(e) => setFormData({ ...formData, alcohol_content: e.target.value })}
                      placeholder="Ej: 14.5"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="notes">{isNative ? "A qué sabe" : "Notas de Cata"}</Label>
                  <Textarea
                    id="notes"
                    value={formData.tasting_notes}
                    onChange={(e) => setFormData({ ...formData, tasting_notes: e.target.value })}
                    placeholder="Describe los aromas, sabores..."
                    rows={3}
                  />
                </div>
                </MoreWineFields178>

                <div>
                  <Label htmlFor="personal">{isNative ? "Mis apuntes" : "Nota Personal"}</Label>
                  <Textarea
                    id="personal"
                    value={formData.personal_note}
                    onChange={(e) => setFormData({ ...formData, personal_note: e.target.value })}
                    placeholder="¿Con qué lo tomaste? ¿Qué te pareció?"
                    rows={2}
                  />
                </div>

                {/* Quantity field only for collection */}
                {(purchaseDialogMode === 'collection' || (isNative && isAddWineRoute)) && (
                  <div>
                    <Label htmlFor="quantity">{isNative ? "Botellas que tienes" : "Cantidad en Bodega"}</Label>
                    <Input
                      id="quantity"
                      type="number"
                      min="0"
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      placeholder="Número de botellas"
                    />
                  </div>
                )}
              </div>

              <div className={isNative ? 'grid min-w-0 gap-2 pt-4' : 'flex justify-end gap-2 pt-4'}>
                <Button
                  type="button"
                  variant="outline"
	                  onClick={() => {
	                    closeAddDialog();
	                  }}
                  disabled={saving}
                >
                  Cancelar
                </Button>
                
                {/* 204: the three buttons were off with no word of why: what was missing is above, out of sight. */}
                {isNative && !saving && !canContinueManualWine && <div className="min-w-0 space-y-2 text-sm leading-5 text-stone-700" data-testid="add-missing204">
                  <p>{manualWineName.length < 2 ? 'Escribe el nombre del vino para poder guardarlo.' : 'Buscando el vino en Winerim…'}</p>
                </div>}
                {/* Status Selection Buttons */}
                <div className={isNative ? 'grid min-w-0 grid-cols-[repeat(auto-fit,minmax(min(100%,6rem),1fr))] gap-2 [&_button]:h-auto [&_button]:min-h-11 [&_button]:whitespace-normal [&_button]:px-2' : 'flex gap-2'}>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => startManualWineSave('collection')}
                    disabled={saving || !canContinueManualWine}
                  >
                    {isNative ? 'Lo tengo en casa' : 'Mi Bodega'}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => startManualWineSave('wishlist')}
                    disabled={saving || !canContinueManualWine}
                  >
                    {isNative ? 'Quiero probarlo' : 'Quiero Probar'}
                  </Button>
                  <Button
                    type="button"
                    onClick={() => startManualWineSave('tasted')}
                    disabled={saving || !canContinueManualWine}
                  >
                    {isNative ? 'Ya lo he probado' : 'Ya Probado'}
                  </Button>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
};

// A new account gets a fresh view and lifetime, including an A -> B -> A return.
// 174: the last list each account saw in each section, kept in memory for this session only (see loadWines).
const lastSeenWines174 = new Map<string, UserWine[]>();
const UNDONE198 = 'matchrim:cellar-undone198';
let lastUndo198 = 0; // each notice has its own id: one being closed must not take the next with it
/** 202: «En bodega» read before anybody asks for it, only when there is nothing of it on this phone (WarmCellar202). It is the question of
 *  loadWines with its two conditions the other way round, on purpose: with the same address readCache174 joins them, and if this one hangs
 *  on a bad network the screen hung with it. It is left as the list kept on the phone, with its time: the screen shows it as such, and asks
 *  the server again like any other day. Past a thousand wines the server cuts the answer: then all of them, or the total would be wrong. */
// eslint-disable-next-line react-refresh/only-export-components -- it needs the reading of a wine that this page does
export const warmCellar202 = async (owner: string): Promise<void> => {
  const known = () => localAccount198() !== owner || lastSeenWines174.has(`${owner}:collection`) || readCellar198(owner, 'collection') !== null;
  if (!Capacitor.isNativePlatform() || offline198() || known() || wasEmptyCellar202(owner)) return;
  let changed = false; const written = () => { changed = true; }; window.addEventListener(WRITTEN199, written);
  const ask = () => supabase.from('user_wines').select('*').eq('status', 'collection').eq('user_id', owner).order('created_at', { ascending: false });
  try { const { data, error } = await ask(); if (error || !data || changed || known()) return; // something was saved meanwhile, or they are already in
    const rows = data.length === 1000 ? await allRows199<UserWine>((from, to) => ask().order('id').range(from, to)) : data as unknown as UserWine[];
    if (changed || known()) return;
    if (rows.length) keepCellar198(owner, 'collection', rows.map(normalizeUserWine)); else noteEmptyCellar202(owner);
  } finally { window.removeEventListener(WRITTEN199, written); } };

const MyWines = () => {
  const { user } = useAuth();
  return <MyWinesForOwner key={user?.id ?? 'anonymous'} />;
};

export default MyWines;
