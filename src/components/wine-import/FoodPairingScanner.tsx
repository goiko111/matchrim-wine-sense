import { offline198 } from '@/utils/keptSession198';
import { tellLate201, turn201, wineLine201 } from '@/utils/turn201';
import { readSoon200 } from '@/services/teach200';
import { localAccount198 } from '@/utils/matchrimLocalOwner';
import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Capacitor } from "@capacitor/core";
import {
  BookOpen,
  BookmarkPlus,
  Camera,
  CheckCircle,
  ChefHat,
  FileUp,
  Heart,
  Loader2,
  RotateCcw,
  ScanLine,
  Sparkles,
  Utensils,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { card150 } from '@/components/Relief150';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { supabase } from "@/integrations/supabase/client";
import type { Json } from "@/integrations/supabase/types";
import { useAuth } from "@/contexts/AuthContext";
import { trackAppEvent } from "@/lib/analytics";
import { buildAuthRedirectPath } from "@/utils/navigation";
import { convertPdfFirstPageToImageFile } from "@/utils/pdfToImage";
import { NATIVE_IMAGE_PREPARATION_LIMITS, prepareImageForAnalysis } from "@/utils/imageAnalysis";
import { renderRestaurantPage } from '@/utils/restaurantDocuments91';
import { confirmsNativeFoodSave95, nativeFoodScanFailure, runNativeFoodRead95 } from '@/utils/foodScanRecovery95';
import { labelInsertErrorResult } from '@/utils/labelScanSave';
import { readMatchrimLocalProfile } from "@/utils/matchrimLocalProfile";
import { NATIVE_MATCHRIM_LEARNING_MODEL } from '@/utils/matchrimLearningPlatform';
import { FoodScanResponseError, parseFoodScanResponse, type FoodScanResult, type FoodDishResult, type FoodWineRecommendation } from "@/utils/foodScanResponse";
import { invokeEdgeFunction } from '@/utils/invokeEdgeFunction';
import { scanFoodMenu89 } from '@/utils/foodMenuScan89';
import { foodRowPolicy90, foodPairingContext90 } from '@/utils/foodRowPolicy90';
import { LastReadingCard198 } from "@/components/LastReading198";
import { useNoteReading216 } from '@/hooks/useNoteReading216';
import { keepReading198, readingAge198, readReading198 } from "@/utils/lastReading198";
import { readRestaurantCarry, restaurantCarryIsForeign, restaurantCarryState, restaurantScanPath, unsupportedRestaurantClaim } from "@/utils/restaurantPairingContext";
import { openCamera133 } from '@/utils/nativeCamera133';
import { savedIn212 } from '@/utils/cellarSection212';

type FoodScanMode = "menu" | "dish";

interface FoodPairingScannerProps {
  initialMode?: FoodScanMode;
  restaurantName?: string;
  lockMode?: boolean;
}

const processingSteps: Record<FoodScanMode, string[]> = {
  menu: ["Leyendo el menú...", "Detectando platos...", "Sugiriendo vinos para cada plato..."],
  dish: ["Analizando el plato...", "Leyendo textura e intensidad...", "Buscando vinos que encajen contigo..."],
};

export const FoodPairingScanner = (props: FoodPairingScannerProps) => {
  const { user, loading: authLoading } = useAuth();
  const location = useLocation();
  const routeOwner = useRef<{ key: string; owner: string | null } | null>(null);
  if (!authLoading && (!routeOwner.current || routeOwner.current.key !== location.key)) {
    routeOwner.current = { key: location.key, owner: user?.id ?? null };
  }
  return <FoodPairingScannerSession key={JSON.stringify([user?.id ?? 'anonymous', authLoading, props.initialMode, props.restaurantName, location.key])} {...props} seedFromRoute={!authLoading && routeOwner.current?.owner === (user?.id ?? null) && !restaurantCarryIsForeign(location.state, user?.id ?? null)} />;
};

const FoodPairingScannerSession = ({ initialMode = "menu", restaurantName, lockMode = false, seedFromRoute }: FoodPairingScannerProps & { seedFromRoute: boolean }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const isNative = Capacitor.isNativePlatform();
  const carriedContext = readRestaurantCarry(seedFromRoute ? location.state : null, user?.id ?? null);
  const [selectedWine, setSelectedWine] = useState(isNative && seedFromRoute ? new URLSearchParams(location.search).get('wine') ?? '' : '');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);
  const saveErrorRef = useRef<HTMLParagraphElement>(null);
  const [mode, setMode] = useState<FoodScanMode>(initialMode);
  const [loading, setLoading] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [nativePhase, setNativePhase] = useState<'preparing' | 'reading'>('preparing');
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const retainedInput = useRef<{ file: File; source: 'camera' | 'file' } | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [scanError, setScanError] = useState<string | null>(null);
  const [result, setResult] = useState<FoodScanResult | null>(null);
  // 176 (owner, on his iPhone): the photo of a skewer with peppers was read as «acompañamiento rojo» and there was no
  // way to say «son pimientos». On iOS each dish can be corrected in words. The ideas shown were made for what was
  // read, so after a correction they give way to asking again, in words, for the corrected dish.
  const [corrected176, setCorrected176] = useState<Record<number, string>>({});
  const [editing176, setEditing176] = useState<{ index: number; draft: string } | null>(null);
  // 178: a line of the menu that is not a dish (a heading, a note) could not be taken off the list.
  const [removed178, setRemoved178] = useState<Set<number>>(new Set());
  // 179: after a correction the wine ideas are asked again for the dish as the person wrote it, on the same screen.
  // A server that does not know `dishCorrection` (or any failure) leaves the two buttons of the 176.
  const [redone179, setRedone179] = useState<Record<number, { text: string; loading: boolean; recs?: FoodWineRecommendation[] }>>({});
  const redoRun179 = useRef(0);
  // 198: going to aiRIM or to the wine list for a dish and coming back lost the reading and what had been corrected on it.
  type Kept198 = { result: FoodScanResult; corrected: Record<number, string>; removed: number[]; redone: Record<number, { text: string; recs?: FoodWineRecommendation[] }>; saved: string[]; rows: [string, string][] };
  const back198 = useRef<Kept198 | null>(null), readAt198 = useRef<number | null>(null), reopenedAt198 = useRef<number | null>(null), kind198 = mode === 'dish' ? 'dish' as const : 'food-menu' as const;
  useEffect(() => { const kept = back198.current; back198.current = null; readAt198.current = kept ? reopenedAt198.current : null; redoRun179.current += 1; setEditing176(null);
    setCorrected176(kept?.corrected ?? {}); setRemoved178(new Set(kept?.removed ?? []));
    setRedone179(Object.fromEntries(Object.entries(kept?.redone ?? {}).map(([index, item]) => [index, { ...item, loading: false }]))); }, [result]);
  const redoIdeas179 = (index: number, text: string) => {
    const run = redoRun179.current;
    setRedone179(current => ({ ...current, [index]: { text, loading: true } }));
    const still = (current: Record<number, { text: string; loading: boolean }>) => redoRun179.current === run && current[index]?.text === text;
    invokeEdgeFunction<unknown>('scan-food-pairing', { mode: 'dish', dishCorrection: text, restaurantName,
      matchrimProfile: readMatchrimLocalProfile(), matchrimLearningModel: NATIVE_MATCHRIM_LEARNING_MODEL })
      .then(parseFoodScanResponse)
      .then(response => {
        const dish = response.dishes[0];
        // Only an answer about the dish the person named counts; anything else is treated as a failure.
        const recs = response.dishes.length === 1 && dish.nombre.replace(/["«»`]/g, "'") === text.replace(/["«»`]/g, "'") && foodRowPolicy90(dish).pairingAllowed ? dish.recomendaciones : undefined;
        setRedone179(current => still(current) ? { ...current, [index]: { text, loading: false, recs: recs?.length ? recs : undefined } } : current);
      })
      .catch(() => setRedone179(current => still(current) ? { ...current, [index]: { text, loading: false } } : current));
  };
  const [savingKey, setSavingKey] = useState<string | null>(null);
  const [savedKeys, setSavedKeys] = useState<Set<string>>(new Set());
  const [saveError, setSaveError] = useState<{ rowKey: string; message: string } | null>(null);
  const [unconfirmedRows, setUnconfirmedRows] = useState<Set<string>>(new Set());
  const unconfirmedRowsRef = useRef(new Set<string>());
  const savedRows = useRef(new Map<string, string>());
  const savingRef = useRef(false);
  const mountedRef = useRef(true);
  // 216: what was read goes to the history, with its photo and the names as the person left them.
  const dishes216 = (result?.dishes ?? []).flatMap((dish, index) => removed178.has(index) ? [] : [corrected176[index] ?? dish.nombre]);
  const noted216 = useNoteReading216(user?.id ?? null, !dishes216.length ? null : { what: mode === 'dish' ? 'plato' : 'platos', title: mode === 'dish' ? dishes216.slice(0, 2).join(' y ') : restaurantName ?? '', count: dishes216.length, mark: dishes216.join('\n'), lines: () => dishes216.map(nombre => ({ nombre })), pages: [preview] }, 300);
  useEffect(() => { if (!isNative || !result?.dishes?.length || back198.current) return;
    keepReading198(kind198, user?.id ?? null, { result, corrected: corrected176, removed: [...removed178], redone: Object.fromEntries(Object.entries(redone179).filter(([, item]) => !item.loading && item.recs).map(([index, { text, recs }]) => [index, { text, recs }])),
      saved: [...savedKeys], rows: [...savedRows.current] } satisfies Kept198, readAt198.current ??= Date.now());
    noted216.as(`f${readAt198.current!.toString(36)}`, readAt198.current === reopenedAt198.current);
  }, [isNative, kind198, user?.id, result, corrected176, removed178, redone179, savedKeys, noted216]);
  const last198 = useMemo(() => isNative && !result ? readReading198<Kept198>(kind198, user?.id ?? null, data => { const kept = data as Kept198 | null;
    return Boolean(kept?.result && Array.isArray(kept.result.dishes) && kept.result.dishes.length && kept.corrected && Array.isArray(kept.removed) && kept.redone && Array.isArray(kept.saved) && Array.isArray(kept.rows)); }) : null, [isNative, result, kind198, user?.id]);
  const reopen198 = () => { if (!last198 || savingRef.current) return; const kept = last198.data; setPreview(null); retainedInput.current = null; // 216: the photo that could not be read is not of this one
    back198.current = kept; reopenedAt198.current = last198.at; savedRows.current = new Map(kept.rows); setSavedKeys(new Set(kept.saved)); setScanError(null); setResult(kept.result); };
  const scanController = useRef<AbortController | null>(null);
  const resetFileInputs = () => {
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
  };

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      scanController.current?.abort();
      retainedInput.current = null;
    };
  }, []);

  useEffect(() => {
    if (!loading) {
      setStepIndex(0);
      return;
    }

    if (isNative) return;

    const timer = window.setInterval(() => {
      setStepIndex((current) => (current + 1) % processingSteps[mode].length);
    }, 1800);

    return () => window.clearInterval(timer);
  }, [loading, mode, isNative]);

  useEffect(() => {
    if (!isNative || !loading) return;
    const started = Date.now();
    setElapsedSeconds(0);
    const timer = window.setInterval(() => setElapsedSeconds(Math.floor((Date.now() - started) / 1000)), 1000);
    return () => window.clearInterval(timer);
  }, [isNative, loading]);

  useEffect(() => {
    if (!result || loading) return;

    window.setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
  }, [result, loading]);

  useEffect(() => {
    if (scanError && !loading) errorRef.current?.scrollIntoView({ block: "center", behavior: "instant" });
  }, [scanError, loading]);

  useEffect(() => {
    if (saveError) saveErrorRef.current?.scrollIntoView({ block: "center", behavior: "instant" });
  }, [saveError]);

  const selectMode = (nextMode: FoodScanMode) => {
    if (savingRef.current) return;
    scanController.current?.abort();
    retainedInput.current = null;
    setLoading(false);
    setScanError(null);
    setMode(nextMode);
    setResult(null);
    setPreview(null);
    setSavedKeys(new Set());
    setSaveError(null);
    unconfirmedRowsRef.current.clear();
    setUnconfirmedRows(new Set());
    savedRows.current.clear();
    resetFileInputs();
    trackAppEvent("scan_option_selected", {
      userId: user?.id,
      metadata: { option: nextMode === "menu" ? "food_menu" : "dish_photo" },
    });
  };

  const handleFileSelect = async (
    event: React.ChangeEvent<HTMLInputElement>,
    source: "camera" | "file"
  ) => {
    const file = event.target.files?.[0];
    const input = event.currentTarget;
    if (!file || savingRef.current) return;

    const isImage = file.type.startsWith("image/");
    const isPdf = file.type === "application/pdf";

    if (!isImage && !isPdf) {
      toast.error(mode === "menu" ? "Selecciona una imagen o PDF válido" : "Selecciona una imagen válida");
      if (event.target) event.target.value = "";
      return;
    }

    if (isPdf && mode !== "menu") {
      toast.error("Para un plato concreto necesito una imagen, no un PDF");
      if (event.target) event.target.value = "";
      return;
    }

    await processSelectedFile(file, source, input);
  };

  const processSelectedFile = async (file: File, source: 'camera' | 'file', input?: HTMLInputElement) => {
    if (isNative) {
      retainedInput.current = { file, source };
      setNativePhase('preparing');
      setPreview(null);
    }
    setLoading(true);
    setScanError(null);
    setResult(null);
    setSavedKeys(new Set());
    setSaveError(null);
    unconfirmedRowsRef.current.clear();
    setUnconfirmedRows(new Set());
    savedRows.current.clear();
    scanController.current?.abort();
    const controller = new AbortController();
    scanController.current = controller;

    try {
      const isPdf = file.type === 'application/pdf';
      const imageFile = isPdf
        ? isNative ? await renderRestaurantPage(file, 1, controller.signal) : await convertPdfFirstPageToImageFile(file, "menu-page.jpg")
        : file;
      if (controller.signal.aborted) return;
      const { dataUrl: image, width, height } = await prepareImageForAnalysis(imageFile, 2400, controller.signal, isNative ? NATIVE_IMAGE_PREPARATION_LIMITS : undefined);
      if (controller.signal.aborted) return;
      setPreview(image);
      trackAppEvent("food_scan_started", {
        userId: user?.id,
        metadata: {
          mode,
          restaurant_name: restaurantName || null,
          source,
          file_type: isPdf ? "pdf" : "image",
        },
      });

      const context = { restaurantName, matchrimProfile: readMatchrimLocalProfile(),
        ...(isNative ? { matchrimLearningModel: NATIVE_MATCHRIM_LEARNING_MODEL } : {}) };
      if (isNative) setNativePhase('reading');
      const read = (signal: AbortSignal) => mode === 'menu'
        ? scanFoodMenu89({ image, width, height, signal, context,
          invoke: (body, signal) => invokeEdgeFunction<unknown>('scan-food-pairing', body, signal) })
        : invokeEdgeFunction<unknown>('scan-food-pairing', { image, mode, ...context }, signal).then(parseFoodScanResponse);
      const scanResult = isNative ? await runNativeFoodRead95(read, controller.signal) : await read(controller.signal);

      if (controller.signal.aborted || !mountedRef.current || scanController.current !== controller) return;

      setResult(scanResult);
      trackAppEvent("food_scan_completed", {
        userId: user?.id,
        metadata: {
          mode,
          dish_count: scanResult?.dishes?.length || 0,
          has_profile: Boolean(scanResult?.has_profile),
        },
      });

      if (scanResult?.dishes?.length) {
        // 178: on iOS «Plato analizado» covered the «Resultado» title it announced; the result itself says it.
        if (mode === "menu") toast.success(`${scanResult.dishes.length} lecturas para revisar`);
        else if (!isNative) toast.success("Plato analizado");
      } else {
        toast.info("No he podido detectar platos claros. Prueba con una foto más cercana.");
      }
    } catch (error) {
      if (controller.signal.aborted || isNative && (!mountedRef.current || scanController.current !== controller)) return;
      if (error instanceof FoodScanResponseError) console.warn("Invalid food scan response");
      else console.error("Error scanning food pairing:", error);
      const message = isNative ? nativeFoodScanFailure(error) : error instanceof Error ? error.message : "No se pudo analizar la imagen";
      setScanError(message);
      trackAppEvent("food_scan_failed", {
        userId: user?.id,
        metadata: { mode, error: message },
      });
    } finally {
      if (!controller.signal.aborted && (!isNative || mountedRef.current && scanController.current === controller)) {
        setLoading(false);
        if (input) input.value = "";
      }
    }
  };

  const saveRecommendation = async (
    dish: FoodDishResult,
    recommendation: FoodWineRecommendation,
    dishIndex: number,
    recommendationIndex: number,
    favorite = false
  ) => {
    if (!foodRowPolicy90(dish).pairingAllowed) return;
    if (!user) {
      navigate(buildAuthRedirectPath("/my-wines"));
      return;
    }

    const rowKey = `${dishIndex}-${recommendationIndex}`;
    const saveKey = `${favorite ? "favorite" : "wishlist"}-${rowKey}`;
    if (savingRef.current || savedKeys.has(saveKey)) return;
    if (isNative && offline198()) { setSaveError({ rowKey, message: unconfirmedRowsRef.current.has(rowKey) ? 'No hay conexión: todavía no podemos comprobar si se ha guardado. Prueba otra vez en un momento.' : 'Todavía no se ha guardado: no hay conexión. Prueba otra vez en un momento.' }); return; }
    savingRef.current = true;
    let ended201: () => void = () => undefined;
    setSaveError(null);
    setSavingKey(saveKey);
    const markUnconfirmed = () => {
      if (!mountedRef.current) { if (isNative && localAccount198() === user.id) toast.error(`No sabemos si se ha guardado «${recommendation.nombre}». Míralo en Mis vinos.`); return; }
      unconfirmedRowsRef.current.add(rowKey);
      setUnconfirmedRows(new Set(unconfirmedRowsRef.current));
      setSaveError({ rowKey, message: isNative ? 'No sabemos si se ha guardado. Toca otra vez y lo comprobamos.' : 'Guardado sin confirmar. Revisa Bodega antes de repetirlo.' });
    };

    try {
      let existingId = savedRows.current.get(rowKey);
      if (isNative && !existingId) { // 201: whether an earlier try got there
        ended201 = await turn201(wineLine201(user.id, recommendation.nombre));
        if (localAccount198() !== user.id) return;
        const { data: mine, error: unread } = await readSoon200(() => supabase.from('user_wines').select('id,is_favorite,place_details').eq('user_id', user.id).eq('name', recommendation.nombre).eq('status', 'wishlist').limit(200).retry(false));
        if (unread) { if (mountedRef.current) setSaveError({ rowKey, message: unconfirmedRowsRef.current.has(rowKey) ? 'No hay conexión: todavía no podemos comprobar si se ha guardado. Prueba otra vez en un momento.' : 'Todavía no se ha guardado: no hay conexión. Prueba otra vez en un momento.' }); else if (localAccount198() === user.id) toast.error(unconfirmedRowsRef.current.has(rowKey) ? `No sabemos si se ha guardado «${recommendation.nombre}». Míralo en Mis vinos.` : `No se ha guardado «${recommendation.nombre}»: no hay conexión.`); return; }
        const had = (mine ?? []).find(row => { const from = row.place_details as Record<string, Json> | null; return from?.source === 'food_pairing_scanner' && from.dish_name === dish.nombre; });
        if (had) { savedRows.current.set(rowKey, had.id); existingId = had.id; if (!favorite || had.is_favorite) { unconfirmedRowsRef.current.delete(rowKey); setUnconfirmedRows(new Set(unconfirmedRowsRef.current)); setSavedKeys(current => new Set(current).add(`wishlist-${rowKey}`).add(saveKey)); savedIn212(user.id, 'wishlist'); toast.info('Ya la tenías en Por probar'); return; } }
      }
      // A favourite is a flag on the same saved idea, not a second wine.
      const mutation = existingId
        ? supabase.from("user_wines").update({ is_favorite: true }).eq('id', existingId).eq('user_id', user.id)
        : supabase
        .from("user_wines")
        .insert({
          user_id: user.id,
          name: recommendation.nombre,
          producer: null,
          vintage: null,
          region: null,
          country: null,
          grape_varieties: recommendation.uvas?.length ? recommendation.uvas : null,
          tasting_notes: recommendation.razon,
          status: "wishlist",
          is_favorite: favorite,
          matchrim_affinity: recommendation.match,
          sensory_attributes: null,
          use_for_profile_training: false,
          consumption_place: restaurantName || null,
          consumption_place_type: restaurantName ? "restaurant" : null,
          place_details: {
            source: "food_pairing_scanner",
            scan_mode: mode,
            dish_name: dish.nombre,
            dish_category: dish.categoria,
            dish_match: dish.match,
            evidence: 'unverified_style_suggestion',
          } as Json,
        });
      const { data, error } = await (isNative
        ? mutation.select('id,user_id,name,status,is_favorite,use_for_profile_training,sensory_attributes,matchrim_affinity')
        : mutation.select('id')).single();

      if (error) {
        if (isNative && labelInsertErrorResult(error).status !== 'rejected') { markUnconfirmed(); return; }
        throw error;
      }
      if (isNative && !confirmsNativeFoodSave95(data, {
        ownerId: user.id, name: recommendation.nombre, favorite, id: existingId,
      })) { markUnconfirmed(); return; }
      if (!data?.id) throw new Error('Saved recommendation not confirmed');
      if (isNative && localAccount198() === user.id) savedIn212(user.id, 'wishlist');
      if (!mountedRef.current) return;
      savedRows.current.set(rowKey, data.id);

      setSavedKeys((current) => new Set(current).add(`wishlist-${rowKey}`).add(saveKey));
      trackAppEvent("wine_saved", {
        userId: user.id,
        metadata: {
          source: "food_pairing_scanner",
          mode,
          dish_name: dish.nombre,
          wine_name: recommendation.nombre,
          match: recommendation.match,
        },
      });
      toast.success(
        favorite
          ? `${recommendation.nombre} guardado en ${isNative ? 'Por probar' : 'Quiero Probar'} y Favoritos`
          : `${recommendation.nombre} guardado en ${isNative ? 'Por probar' : 'Quiero Probar'}`
      );
    } catch (error) {
      if (!mountedRef.current) { markUnconfirmed(); return; }
      if (isNative && labelInsertErrorResult(error as { code?: string }).status !== 'rejected') { markUnconfirmed(); return; }
      console.error("Error saving food recommendation:", error);
      setSaveError({ rowKey, message: "No se pudo guardar la recomendación" });
    } finally {
      savingRef.current = false; ended201();
      if (mountedRef.current) setSavingKey(null); else if (localAccount198() === user.id) tellLate201();
    }
  };

  const clearScan = () => {
    if (savingRef.current) return;
    scanController.current?.abort();
    retainedInput.current = null;
    setLoading(false);
    setScanError(null);
    setPreview(null);
    setResult(null);
    setSavedKeys(new Set());
    setSaveError(null);
    unconfirmedRowsRef.current.clear();
    setUnconfirmedRows(new Set());
    savedRows.current.clear();
    resetFileInputs();
  };

  const cancelNativeScan = () => {
    scanController.current?.abort();
    setLoading(false);
    setScanError(`Lo hemos dejado a medias. ${retainedInput.current?.file.type === 'application/pdf' ? 'El PDF' : 'La foto'} sigue aquí por si quieres volver a intentarlo.`);
    resetFileInputs();
  };

  const contextWithMenu = () => ({
    ...carriedContext,
    restaurantName: restaurantName || carriedContext.restaurantName,
    // 176: what travels to aiRIM and to the wine list is the dish as the person corrected it.
    foodMenu: result ? foodPairingContext90(result.dishes.map((dish, index) => corrected176[index] ? { ...dish, nombre: corrected176[index], source_text: corrected176[index] } : dish).filter((_, index) => !removed178.has(index))) : carriedContext.foodMenu,
  });

  const findBottle = (dishName?: string) => {
    const context = contextWithMenu();
    navigate(restaurantScanPath('wine-menu', { dish: dishName }, context), {
      state: restaurantCarryState(user?.id ?? null, context),
    });
  };

  const askWithMenu = () => {
    if (!selectedWine.trim() || !result?.dishes.some((dish) => foodRowPolicy90(dish).pairingAllowed)) return;
    const query = new URLSearchParams({ function: 'dish-for-wine', wine: selectedWine.trim() });
    navigate(`/inteligencia-liquida?${query}`, {
      state: restaurantCarryState(user?.id ?? null, contextWithMenu()),
    });
  };

  const currentStep = processingSteps[mode][stepIndex];
  const nativeFileActionClass = 'min-h-[44px] w-full min-w-0 justify-start gap-[12px] whitespace-normal px-[12px] py-[10px] text-left [overflow-wrap:normal] [&_svg]:shrink-0';

  return (
    <div className={`space-y-5${isNative ? ' [&_button]:h-auto [&_button]:min-h-11 [&_button]:whitespace-normal' : ''}`}>
      {isNative && mode === 'menu' && (
        <div className="space-y-2 border-b border-stone-200 pb-4 [overflow-wrap:anywhere]">
          <label htmlFor="restaurant-menu-wine" className="text-sm font-semibold text-slate-800">¿Ya has elegido el vino? <span className="font-normal text-slate-500">(opcional)</span></label>
          <Input id="restaurant-menu-wine" placeholder="Ej.: Viña Ardanza Reserva" aria-describedby="restaurant-menu-wine-help174" value={selectedWine} maxLength={300} disabled={loading || Boolean(savingKey)} onChange={(event) => setSelectedWine(event.target.value)} />
          <p id="restaurant-menu-wine-help174" className="text-xs leading-5 text-slate-500">Si lo escribes, te decimos qué platos del menú van mejor con él.</p>
          {carriedContext.restaurantName && <p className="text-sm text-slate-600">Restaurante: {carriedContext.restaurantName}</p>}
          {carriedContext.budget && <p className="text-sm text-slate-600">Límite solicitado: {carriedContext.budget} {carriedContext.currency}; {carriedContext.service === 'glass' ? 'copa' : carriedContext.service === 'bottle' ? 'botella' : 'formato sin indicar'}. Precio y servicio sin confirmar.</p>}
        </div>
      )}
      {last198 && !loading && <LastReadingCard198 title={mode === 'dish' ? `Volver a «${last198.data.corrected[0] ?? last198.data.result.dishes[0].nombre}»` : 'Volver al menú que leíste'}
        detail={`${mode === 'dish' ? 'Lo leíste' : `${last198.data.result.dishes.length - last198.data.removed.length === 1 ? '1 plato' : `${last198.data.result.dishes.length - last198.data.removed.length} platos`}, leídos`} ${readingAge198(last198.at)}, con lo que hayas corregido.`} onOpen={reopen198} />}
      {!lockMode && (
        <div className="grid grid-cols-2 gap-2 rounded-lg border border-stone-200 bg-white p-1">
          <Button
            type="button"
            variant={mode === "menu" ? "default" : "ghost"}
            className={mode === "menu" ? "bg-red-900 hover:bg-red-950" : "text-slate-700"}
            onClick={() => selectMode("menu")}
            disabled={Boolean(savingKey)}
          >
            <BookOpen className="mr-2 h-4 w-4" />
            Menú
          </Button>
          <Button
            type="button"
            variant={mode === "dish" ? "default" : "ghost"}
            className={mode === "dish" ? "bg-red-900 hover:bg-red-950" : "text-slate-700"}
            onClick={() => selectMode("dish")}
            disabled={Boolean(savingKey)}
          >
            <ChefHat className="mr-2 h-4 w-4" />
            Plato
          </Button>
        </div>
      )}

      <div className={isNative ? `min-w-0 p-4 [html.matchrim-accessibility-text_&]:p-[12px] ${card150}` : "rounded-lg border border-stone-200 bg-white p-4 shadow-sm"}>
        <div className="mb-4 flex items-start gap-3 [html.matchrim-accessibility-text_&]:flex-wrap [html.matchrim-accessibility-text_&]:gap-[8px]">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-red-50 text-red-900 [html.matchrim-accessibility-text_&]:h-[44px] [html.matchrim-accessibility-text_&]:w-[44px] [html.matchrim-accessibility-text_&]:[&>svg]:h-[22px] [html.matchrim-accessibility-text_&]:[&>svg]:w-[22px]">
            {mode === "menu" ? <BookOpen className="h-5 w-5" /> : <Utensils className="h-5 w-5" />}
          </div>
          <div className="min-w-0 [html.matchrim-accessibility-text_&]:basis-full">
            <h3 className="font-semibold text-slate-950">
              {mode === "menu" ? (isNative ? "Vino para cada plato del menú" : "Escaneo del menú") : (isNative ? "Vino para este plato" : "Foto del plato")}
            </h3>
            <p className="text-sm leading-6 text-slate-500">
              {mode === "menu"
              ? (isNative ? "Leemos los platos y te decimos qué tipo de vino va con cada uno. Si has hecho el test, contamos con tus gustos." : "Detecta platos y propone vinos para cada uno según tu Matchrim.")
                : (isNative ? "Haz una foto al plato y te decimos qué tipo de vino le va. Si has hecho el test, contamos con tus gustos." : "Analiza el plato que tienes delante y busca vinos que encajen contigo.")}
            </p>
          </div>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept={mode === "menu" ? "image/*,application/pdf" : "image/*,.jpg,.jpeg,.png,.webp,.heic,.heif"}
          onChange={(event) => handleFileSelect(event, "file")}
          className="hidden"
          disabled={loading || Boolean(savingKey)}
        />
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={(event) => handleFileSelect(event, "camera")}
          className="hidden"
          disabled={loading || Boolean(savingKey)}
        />
        {preview ? (
          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-lg bg-stone-950">
              <img
                src={preview}
                alt="Vista previa"
                className={`${result && !loading ? "max-h-44" : "max-h-[58vh]"} w-full object-contain opacity-95`}
              />
              {!loading && (
                <Button
                  type="button"
                  variant="destructive"
                  size="icon"
                  aria-label="Elegir otra imagen"
                  title="Elegir otra imagen"
                  className="absolute right-3 top-3 h-11 w-11 rounded-md"
                  onClick={clearScan}
                  disabled={Boolean(savingKey)}
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>

            {loading && (
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
                <div className="mb-3 flex items-center gap-3 text-amber-950">
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span className="font-medium" role={isNative ? 'status' : undefined}>{isNative ? 'Leyendo el contenido y preparando propuestas...' : currentStep}</span>
                </div>
                {isNative ? <p className="text-sm text-amber-900">{elapsedSeconds} s · Puedes cancelar el análisis.</p>
                  : <Progress value={((stepIndex + 1) / processingSteps[mode].length) * 100} aria-label="Progreso del análisis de comida" className="h-2" />}
              </div>
            )}
          </div>
        ) : (
          <div className={isNative ? 'min-w-0 border-t border-stone-100 pt-[16px] text-center' : "rounded-lg border-2 border-dashed border-red-100 bg-red-50/40 p-6 text-center"}>
            <Camera className="mx-auto h-12 w-12 text-red-900/50" />
            <p className="mt-3 font-semibold text-slate-950">
              {mode === "menu" ? "Haz una foto del menú" : "Haz una foto del plato"}
            </p>
            <p className="mx-auto mt-1 max-w-sm text-sm leading-6 text-slate-500">
              {mode === "menu"
                ? (isNative ? "Haz una foto al menú, o sube una imagen o un PDF que ya tengas." : "Haz una foto o sube una imagen/PDF claro del menú. Subir archivo permite elegir biblioteca o archivo.")
                : (isNative ? "Haz la foto ahora o sube una que ya tengas." : "Haz una foto o sube una imagen guardada desde biblioteca o archivo.")}
            </p>
            <div className={isNative ? 'mt-[16px] grid min-w-0 grid-cols-1 gap-[8px]' : "mt-5 grid gap-2 sm:grid-cols-2"}>
              <Button
                type="button"
                className={isNative ? `${nativeFileActionClass} bg-red-900 hover:bg-red-950` : "gap-2 bg-red-900 hover:bg-red-950"}
                disabled={loading}
                onClick={() => void openCamera133(cameraInputRef.current)}
              >
                <Camera className="h-4 w-4" />
                Hacer foto
              </Button>
              <Button
                type="button"
                variant="outline"
                className={isNative ? nativeFileActionClass : "gap-2"}
                disabled={loading}
                onClick={() => fileInputRef.current?.click()}
              >
                <FileUp className="h-4 w-4" />
                Subir archivo
              </Button>
            </div>
          </div>
        )}
      </div>

      {isNative && loading && (
        <div className="space-y-3">
          {!preview && <p role="status" className="text-sm text-slate-600">{nativePhase === 'preparing' ? 'Preparando el archivo...' : 'Leyendo el contenido...'} · {elapsedSeconds} s</p>}
          <Button type="button" variant="outline" className="min-h-11 w-full gap-2" onClick={cancelNativeScan}><X className="h-4 w-4" />Cancelar análisis de comida</Button>
        </div>
      )}

      {scanError && (
        <div ref={errorRef} role="alert" className={isNative ? 'min-w-0 rounded-2xl bg-red-50 p-4 text-sm leading-6 text-red-900 [html.matchrim-accessibility-text_&]:p-[12px]' : "rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-900"}>
          <p>{scanError}</p>
          {isNative && retainedInput.current && <Button type="button" variant="outline" className={`${nativeFileActionClass} mt-[12px]`} disabled={loading} onClick={() => {
            const input = retainedInput.current;
            if (input) void processSelectedFile(input.file, input.source);
          }}><RotateCcw className="h-4 w-4" />Reintentar este archivo</Button>}
          <Button type="button" variant="outline" className={isNative ? `${nativeFileActionClass} mt-[12px]` : "mt-3 min-h-11 gap-2"} onClick={() => fileInputRef.current?.click()}>
            <FileUp className="h-4 w-4" />
            Seleccionar otra foto
          </Button>
        </div>
      )}

      {result && (
        <div ref={resultRef} className="scroll-mt-24 space-y-4">
          {isNative && retainedInput.current?.file.type === 'application/pdf' && <p className="text-sm text-slate-600">PDF: analizada solo la primera página.</p>}
          {isNative && mode === 'menu' && selectedWine.trim() && result.dishes.some((dish) => foodRowPolicy90(dish).pairingAllowed) && (
            <Button type="button" className="min-h-11 w-full gap-2 whitespace-normal bg-red-900 hover:bg-red-950" onClick={askWithMenu}>
              <Sparkles className="h-4 w-4 shrink-0" />Elegir plato de este menú para mi vino
            </Button>
          )}
          <div className={isNative ? `min-w-0 p-4 [html.matchrim-accessibility-text_&]:p-[12px] [overflow-wrap:anywhere] ${card150}` : "rounded-lg border border-stone-200 bg-white p-4"}>
            <div className={isNative ? 'flex min-w-0 flex-col items-start gap-[8px]' : "flex items-start gap-3"}>
              <Sparkles className={isNative ? 'h-5 w-5 shrink-0 text-red-900' : "mt-0.5 h-5 w-5 text-red-900"} />
              <div className={isNative ? 'min-w-0 w-full' : undefined}>
                <h3 className="font-semibold text-slate-950">Resultado</h3>
                {/* 176 (the 175 on the owner's iPhone): the result spoke like a log — «1 lecturas devueltas», «El detector
                    estima 1 platos visibles; ha devuelto 1», «Hipótesis de maridaje del modelo». On iOS it says the same
                    in plain words, and says once (not on every card) that these are kinds of wine, not bottles. */}
                <p className="mt-1 text-sm leading-6 text-slate-600" data-testid="food-summary176">{isNative ? (result.dishes.length === 0 ? (mode === 'dish' ? 'No hemos visto un plato en esta foto. Prueba con otra, más cerca y con buena luz.' : 'No hemos visto platos en esta foto. Si es el menú, prueba con otra foto más cerca y con buena luz.')
                  : mode === 'dish' && result.dishes.length === 1 ? 'Esto es lo que vemos en tu foto.'
                  : `Hemos leído ${result.dishes.length - removed178.size} ${result.dishes.length - removed178.size === 1 ? 'plato' : 'platos'}. Comprueba con el menú que estén todos.`) : result.summary}</p>
                {!isNative && <p className="mt-2 text-sm text-amber-800">Tus gustos en vino no determinan tus preferencias de comida.</p>}
                {isNative && result.coverage?.estimated_visible_dishes != null && result.coverage.estimated_visible_dishes > result.dishes.length && (
                  <p className="mt-2 text-sm text-stone-600">Parece que hay {result.coverage.estimated_visible_dishes} platos y hemos leído {result.dishes.length}.</p>
                )}
                {!isNative && result.coverage?.estimated_visible_dishes != null && (
                  <p className="mt-2 text-sm text-stone-600">El detector estima {result.coverage.estimated_visible_dishes} platos visibles; ha devuelto {result.dishes.length}.</p>
                )}
                {/* 179 (the 178 on the owner's iPhone): a photo that was not a menu said «Hemos leído 0 platos. Comprueba con el menú que estén todos». */}
                {result.coverage?.truncated && !(isNative && result.dishes.length === 0) && <p className="mt-2 font-medium text-amber-800">{isNative ? 'Puede que falte algún plato: no hemos podido leer todo el menú.' : 'Lectura parcial o sin verificar; revisa la carta original.'}</p>}
              </div>
            </div>
          </div>

          {isNative && result.dishes.length === 0 ? <Button type="button" className="min-h-[44px] w-full bg-red-900 hover:bg-red-950" data-testid="food-none179" onClick={clearScan}>Elegir otra foto</Button>
          : <div className={isNative ? 'min-w-0 rounded-2xl bg-amber-50 p-4 text-sm leading-6 text-amber-950 [html.matchrim-accessibility-text_&]:p-[12px] [overflow-wrap:anywhere]' : "rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950"}>
{isNative ? <>
              <p className="font-semibold">Ideas de vino para acompañar, sin nota para ti</p>
              <p className="mt-1">Son tipos de vino que suelen ir bien con el plato, no botellas concretas; por eso no llevan tu nota. Para saber qué botella pedir aquí, fotografía la carta de vinos.</p>
              <p className="mt-1">No tenemos en cuenta alergias ni dietas.</p>
            </> : <>
                        <p className="font-semibold">Maridajes orientativos, sin puntuación personal</p>
            <p className="mt-1">
              Faltan una botella identificada y sus datos sensoriales para calcular afinidad. No se han evaluado tus gustos de comida, alergias ni restricciones dietéticas.
            </p>
            <p className="mt-1">
              Si no hemos escaneado una carta de vinos concreta, estas tarjetas son ideas de estilo, uva o región. Para convertirlas en una botella real del restaurante, escanea su carta de vinos.
            </p>
            </>}
          </div>}

          {result.dishes.map((readDish, dishIndex) => {
            const fixed176 = isNative ? corrected176[dishIndex] : undefined;
            const redo179 = fixed176 && redone179[dishIndex]?.text === fixed176 ? redone179[dishIndex] : undefined;
            const dish = fixed176 && redo179?.recs ? { ...readDish, nombre: fixed176, source_text: fixed176, recomendaciones: redo179.recs } : readDish;
            const policy = foodRowPolicy90(dish);
            const dishName = fixed176 ?? dish.nombre;
            if (isNative && removed178.has(dishIndex)) return null;
            return (
            <div key={`${readDish.nombre}-${dishIndex}`} data-testid={`food-row-${dishIndex}`} className={isNative ? `min-w-0 px-4 pb-2 [html.matchrim-accessibility-text_&]:px-[12px] [overflow-wrap:break-word] ${card150}` : "overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm [overflow-wrap:anywhere]"}>
              <div className={isNative ? 'flex min-w-0 items-start gap-[12px] border-b border-stone-100 py-[12px]' : "flex items-start justify-between gap-4 border-b border-stone-100 p-4"}>
                <div className="min-w-0">
                  <Badge variant="outline" className="mb-2 border-red-100 text-red-900">
                    {isNative && dish.categoria ? dish.categoria.charAt(0).toUpperCase() + dish.categoria.slice(1) : dish.categoria}
                  </Badge>
                  <h3 className="text-lg font-bold leading-tight text-slate-950" data-testid={`food-name176-${dishIndex}`}>{dishName}</h3>
                  {isNative && (editing176?.index === dishIndex ? (
                    <form className="mt-2 space-y-2" data-testid="food-fix-form176" onSubmit={(event) => {
                      event.preventDefault();
                      const text = editing176.draft.trim().replace(/\s+/g, ' ').slice(0, 160);
                      if (text && text.toLowerCase() !== readDish.nombre.trim().toLowerCase()) {
                        setCorrected176(current => ({ ...current, [dishIndex]: text }));
                        if (redone179[dishIndex]?.text !== text) redoIdeas179(dishIndex, text);
                      } else setCorrected176(current => { const next = { ...current }; delete next[dishIndex]; return next; });
                      setEditing176(null);
                    }}>
                      <label htmlFor={`food-fix176-${dishIndex}`} className="block text-sm font-medium text-slate-800">Escribe qué es el plato</label>
                      <Input id={`food-fix176-${dishIndex}`} autoFocus value={editing176.draft} maxLength={160} enterKeyHint="done"
                        onChange={(event) => setEditing176({ index: dishIndex, draft: event.target.value })} className="min-h-[44px] bg-white text-base" />
                      <div className="grid grid-cols-2 gap-2">
                        <Button type="submit" className="min-h-[44px] bg-red-900 hover:bg-red-950">Guardar</Button>
                        <Button type="button" variant="outline" className="min-h-[44px] bg-white" onClick={() => setEditing176(null)}>Cancelar</Button>
                      </div>
                      {result.dishes.length - removed178.size > 1 && <button type="button" data-testid={`food-remove178-${dishIndex}`} className="min-h-[44px] text-left text-sm font-medium text-red-900 underline underline-offset-2"
                        onClick={() => { setRemoved178(current => new Set(current).add(dishIndex)); setEditing176(null); }}>No es un plato. Quitar de la lista</button>}
                    </form>
                  ) : (
                    <button type="button" data-testid={`food-fix176-${dishIndex}`} className="mt-1 min-h-[44px] text-left text-sm font-medium text-red-900 underline underline-offset-2"
                      onClick={() => setEditing176({ index: dishIndex, draft: dishName })}>{fixed176 ? 'Corregido por ti. Cambiar' : '¿No es esto? Corregir'}</button>
                  ))}
                  {/* 178: «Disponibilidad sin confirmar» under every dish of a menu said nothing; on iOS only a real warning shows. */}
                  {!(isNative && (mode === 'dish' || policy.status === 'unknown')) && <p data-testid="food-availability" className="mt-2 text-sm font-medium text-amber-900">{policy.label}</p>}
                  {dish.source_text && !(isNative && dish.source_text.trim().toLowerCase() === dish.nombre.trim().toLowerCase()) && <p className="mt-2 text-sm leading-6 text-slate-600">Lectura: {dish.source_text}</p>}
                </div>
              </div>

              {fixed176 && redo179?.loading ? (
                <p className="min-w-0 py-[16px] text-sm leading-6 text-slate-700" role="status" data-testid="food-redo179">Buscando vino para tu plato…</p>
              ) : fixed176 && !redo179?.recs ? (
                <div className="min-w-0 space-y-[12px] py-[16px]" data-testid="food-fixed176">
                  <p className="text-sm leading-6 text-slate-700">Las ideas de vino eran para lo que habíamos leído. Pídelas de nuevo para el plato como lo has escrito.</p>
                  <Button type="button" className="min-h-[44px] w-full min-w-0 gap-[12px] whitespace-normal bg-red-900 px-[12px] py-[10px] hover:bg-red-950 [&_svg]:shrink-0"
                    onClick={() => navigate(`/inteligencia-liquida?function=wine-for-dish&dish=${encodeURIComponent(fixed176)}&auto=1`, { state: restaurantCarryState(user?.id ?? null, contextWithMenu()) })}>
                    <Sparkles className="h-4 w-4" />Ver vino para este plato
                  </Button>
                  <Button type="button" variant="outline" className="min-h-[44px] w-full min-w-0 gap-[12px] whitespace-normal bg-white px-[12px] py-[10px] [&_svg]:shrink-0" onClick={() => findBottle(fixed176)}>
                    <ScanLine className="h-4 w-4" />Buscar una botella para este plato en la carta de vinos
                  </Button>
                </div>
              ) : policy.pairingAllowed ? <div className={isNative ? 'min-w-0 space-y-[16px] py-[16px]' : "space-y-3 p-4"}>
                <div className="flex items-center gap-2 font-semibold text-slate-900">
                  <WineIcon />
                  Ideas de vino para este plato
                </div>

                {dish.recomendaciones.map((recommendation, recommendationIndex) => {
                  const saveKey = `wishlist-${dishIndex}-${recommendationIndex}`;
                  const favoriteSaveKey = `favorite-${dishIndex}-${recommendationIndex}`;
                  const isSaved = savedKeys.has(saveKey);
                  const isFavoriteSaved = savedKeys.has(favoriteSaveKey);
                  if (isNative && unsupportedRestaurantClaim([recommendation.nombre, recommendation.tipo, ...(recommendation.uvas ?? [])].join('\n'))) {
                    return <p key={saveKey} className="text-sm text-amber-900">El modelo devolvió una idea con datos no verificables. No la he mostrado.</p>;
                  }

                  return (
                    <div
                      key={saveKey}
                      className={isNative ? 'min-w-0 border-b border-stone-100 pb-[16px] last:border-0' : "rounded-lg border border-stone-100 bg-stone-50 p-3"}
                    >
                      <div className="flex items-start justify-between gap-3">
	                        <div className="min-w-0">
	                          <div className="mb-1 flex flex-wrap items-center gap-2">
	                            <Badge variant="outline" className="border-amber-200 bg-white text-amber-950">
	                              Idea de vino
	                            </Badge>
	                          </div>
	                          <h4 className="font-semibold text-slate-950">{recommendation.nombre}</h4>
	                          <div className="mt-2 flex flex-wrap gap-2">
	                            <Badge className="bg-red-900 text-white hover:bg-red-900">{recommendation.tipo}</Badge>
                            {(recommendation.uvas || []).slice(0, 2).map((grape) => (
                              <Badge key={grape} variant="outline">{grape}</Badge>
                            ))}
                          </div>
                        </div>
                      </div>

	                      <p className="mt-3 text-xs font-semibold text-stone-600">{isNative ? 'Por qué puede ir bien' : 'Hipótesis de maridaje del modelo'}</p>
	                      <p className="mt-1 text-sm leading-6 text-slate-600">{isNative && (unsupportedRestaurantClaim(recommendation.razon) || /\d/.test(recommendation.razon)) ? 'Idea de estilo pendiente de contrastar con la carta de vinos.' : recommendation.razon}</p>
	                      {!isNative && <p className="mt-2 rounded-md border border-stone-200 bg-white p-2 text-xs leading-5 text-slate-500">
	                        Esto todavía no es una botella concreta: úsalo como dirección de búsqueda o escanea la carta de vinos para elegir el vino real del restaurante.
	                      </p>}

	                      <div className={isNative ? 'mt-[12px] grid min-w-0 grid-cols-1 gap-[8px]' : "mt-3 grid gap-2 sm:grid-cols-3"}>
                        <Button
                          type="button"
                          variant={isSaved ? "secondary" : "outline"}
                          className={isNative ? 'min-h-[44px] w-full min-w-0 justify-start gap-[12px] whitespace-normal px-[12px] py-[10px] text-left [overflow-wrap:normal] [&_svg]:shrink-0' : "gap-2"}
                          disabled={isSaved || Boolean(savingKey)}
                          onClick={() => saveRecommendation(dish, recommendation, dishIndex, recommendationIndex)}
                        >
                          {isSaved ? (
                            <CheckCircle className="h-4 w-4 text-green-700" />
                          ) : savingKey === saveKey ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <BookmarkPlus className="h-4 w-4" />
                          )}
                          {isSaved ? (isNative ? "En Por probar" : "En Quiero Probar") : (isNative ? "Guardar en Por probar" : "Guardar en Quiero Probar")}
                        </Button>
                        <Button
                          type="button"
                          variant={isFavoriteSaved ? "secondary" : "outline"}
                          className={isNative ? 'min-h-[44px] w-full min-w-0 justify-start gap-[12px] whitespace-normal px-[12px] py-[10px] text-left [overflow-wrap:normal] [&_svg]:shrink-0' : "gap-2"}
                          disabled={isFavoriteSaved || Boolean(savingKey)}
                          onClick={() => saveRecommendation(dish, recommendation, dishIndex, recommendationIndex, true)}
                        >
                          {isFavoriteSaved ? (
                            <CheckCircle className="h-4 w-4 text-green-700" />
                          ) : savingKey === favoriteSaveKey ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Heart className="h-4 w-4" />
                          )}
                          {isFavoriteSaved ? "Favorito" : "Guardar como favorito"}
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          className={isNative ? 'min-h-[44px] w-full min-w-0 justify-start gap-[12px] whitespace-normal px-[12px] py-[10px] text-left [overflow-wrap:normal] [&_svg]:shrink-0' : "gap-2"}
                          onClick={() => navigate(`/inteligencia-liquida?function=pairing-check&wine=${encodeURIComponent(recommendation.nombre)}&dish=${encodeURIComponent(dish.nombre)}`, isNative ? { state: restaurantCarryState(user?.id ?? null, contextWithMenu()) } : undefined)}
                        >
                          <Sparkles className="h-4 w-4" />
                          Preguntar a aiRIM
                        </Button>
                      </div>
                      {saveError?.rowKey === `${dishIndex}-${recommendationIndex}` && (
                        <div className="mt-2 space-y-2">
                          <p ref={saveErrorRef} role="alert" className="text-sm text-red-800">{saveError.message}</p>
                          {isNative && unconfirmedRows.has(`${dishIndex}-${recommendationIndex}`) && <Button type="button" variant="outline" className="min-h-[44px] w-full min-w-0 whitespace-normal px-[12px] py-[10px] [overflow-wrap:normal]" onClick={() => navigate('/my-wines')}>Revisar Bodega</Button>}
                        </div>
                      )}
                    </div>
                  );
                })}
                <Button
                  type="button"
                  className={isNative ? 'min-h-[44px] w-full min-w-0 gap-[12px] whitespace-normal bg-red-900 px-[12px] py-[10px] hover:bg-red-950 [&_svg]:shrink-0' : "w-full gap-2 bg-red-900 hover:bg-red-950"}
	                  onClick={() => isNative ? findBottle(dish.nombre) : navigate(`/escanear/carta-vinos?dish=${encodeURIComponent(dish.nombre)}`)}
	                >
	                  <ScanLine className="h-4 w-4" />
	                  {isNative ? 'Buscar una botella así en la carta de vinos' : 'Encontrar botella real en la carta'}
	                </Button>
              </div> : <p className="p-4 text-sm leading-6 text-stone-700">Esta lectura no se usa para elegir un maridaje hasta confirmar el plato y su disponibilidad.</p>}
            </div>
            );
          })}

          {!(isNative && (result.dishes.length === 0 || result.dishes.filter((dish) => foodRowPolicy90(dish).pairingAllowed).length === 1)) && <Button
            type="button"
            variant="outline"
            className={isNative ? 'min-h-[44px] w-full min-w-0 gap-[12px] whitespace-normal bg-white px-[12px] py-[10px] [&_svg]:shrink-0' : "w-full gap-2 bg-white"}
            onClick={() => {
              const firstIndex178 = result.dishes.findIndex((dish, index) => foodRowPolicy90(dish).pairingAllowed && !(isNative && removed178.has(index)));
              // 178: the button under a menu carried the dish as the model read it, even after the person corrected it.
              const firstDishName = firstIndex178 < 0 ? undefined : (isNative && corrected176[firstIndex178]) || result.dishes[firstIndex178].nombre;
              if (isNative) { findBottle(firstDishName); return; }
              const query = firstDishName ? `?dish=${encodeURIComponent(firstDishName)}` : "";
              navigate(`/escanear/carta-vinos${query}`);
            }}
          >
	            <ScanLine className="h-4 w-4" />
	            {isNative ? 'Fotografiar la carta de vinos y elegir botella' : 'Escanear carta de vinos y elegir botella real'}
	          </Button>}
        </div>
      )}
    </div>
  );
};

const WineIcon = () => (
  <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-red-50 text-red-900">
    <BookOpen className="h-4 w-4" />
  </span>
);

export default FoodPairingScanner;
