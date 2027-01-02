import { newId201 } from '@/utils/newId201';
import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react';
import { addToReading216 } from '@/utils/readings216';
import { useNoteReading216 } from '@/hooks/useNoteReading216';
import { confirm135 } from '@/utils/nativeConfirm135';
import { formatScanPrice } from '@/utils/scanMoney';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Camera, Check, ChefHat, ChevronDown, ExternalLink, FilePlus2, Link2, Loader2, Pencil, Plus, RefreshCw, ScanLine, Trash2, Wine, X } from 'lucide-react';
import { Capacitor } from '@capacitor/core';
import MobileBottomNav from '@/components/MobileBottomNav';
import { ScanPrivacyGate } from '@/components/ScanPrivacyGate';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/contexts/AuthContext';
import { invokeEdgeFunction } from '@/utils/invokeEdgeFunction';
import { prepareImageForAnalysis } from '@/utils/imageAnalysis';
import { inspectRestaurantFile, renderRestaurantPage, importRestaurantUrl91 } from '@/utils/restaurantDocuments91';
import { pageNotes182, pairReason182, tidyRestaurantName182 } from '@/utils/restaurantDisplay182';
import { parseRestaurantRead91, restaurantRowPolicy91, RESTAURANT_MAX_ROWS181 } from '../../supabase/functions/_shared/matchrim-restaurant91';
import { planRestaurantRanking91, runRestaurantRanking91 } from '@/utils/restaurantRanking91';
import {
  activeRestaurantRows91, addRestaurantDocument91, completeRestaurantPage91, createRestaurantSession91, discardRestaurantRow91, editRestaurantRow91, restoreRestaurantRows198,
  lateName216, menuId216, menuRows216, nameRestaurant216, readRestaurantSession91, removeRestaurantDocument91, resetInterruptedRestaurant91, restaurantCoverage91, restaurantRowAsRead179, restaurantRowHasUserFacts179,
  restaurantRowForRequest91, restaurantRowOrigins91,
  writeRestaurantSession91, type MenuKind91, type RestaurantDocument91, type RestaurantSession91, type SourcedRestaurantRow91,
} from '@/utils/restaurantSession91';
import { isVerifiedWinerimSheetForIdentity, lookupWinerimOriginalSheet, validateWinerimOriginalSensory, type WinerimOriginalSheet as OriginalSheet } from '@/utils/winerimOriginalSheet';
import { WinerimOriginalSheet } from '@/components/WinerimOriginalSheet';
import { loadMatchrimScanProfile } from '@/services/matchrimScanProfile';
import { calculateLocalMatchrimAffinity } from '@/utils/wineAffinityExplanation';
import { AffinityExplanation } from '@/components/AffinityExplanation';
import { card150, title150 } from '@/components/Relief150';
import { NativeAffinitySummary } from '@/components/NativeAffinitySummary';
import { savedKind195 } from '@/utils/typeLeaning195';
import { buildConsumerAffinity } from '@/utils/consumerAffinity95';
import { findStoreEstimate138 } from '@/utils/storeEstimate138';
import { useRatedWines157 } from '@/hooks/useRatedWines157';
import { order202, ownOpinion202, ownText202, ownTone202 } from '@/utils/ownShow202';
import { storeAffinity139 } from '@/utils/storeListing139';
import type { ScanProfileSnapshot } from '@/utils/scanProfile';
import { openCamera133 } from '@/utils/nativeCamera133';
import { HomeDinner198 } from '@/components/HomeDinner198';
import { askedPlace198, keepPlace198, type Place198 } from '@/utils/homeWines198';
import { layTable210, readTable210, served210, tableFit210, type Table210, taste210 } from '@/utils/listToTable210';

const actionClass = 'h-auto min-h-[44px] min-w-0 flex-wrap whitespace-normal [overflow-wrap:anywhere] gap-[8px] px-[12px] py-[8px]';
const iconClass = 'h-[44px] w-[44px] min-w-[44px] shrink-0';
const labels = { food: 'Comida', wine: 'Vinos', pairs: 'Combinaciones' } as const;
// 137: what the person sees; `labels` stays for aria names and progress messages.
const tabTitles137 = { food: '1 · Platos', wine: '2 · Vinos', pairs: '3 · Maridajes' } as const;
type Tab = keyof typeof labels;
const message = (error: unknown) => {
  if (!(error instanceof Error)) return 'No se pudo completar la operación.';
  // 198: the iPhone's own «Load failed» was shown as it came.
  if (/^(?:load failed|failed to fetch|network|the (?:network|internet|request)|a server with|could not connect)/i.test(error.message.trim())) return 'No se ha podido conectar. Comprueba tu conexión y vuelve a intentarlo: lo que ya está leído se conserva.';
  const friendly: Record<string, string> = {
    unauthorized: 'Tu sesión ha caducado. Inicia sesión para continuar.',
    invalid_request: 'Revisa las lecturas y las opciones antes de volver a analizar.',
    invalid_model_response: 'La IA no devolvió una lectura fiable. Revisa la página y vuelve a intentarlo.',
    rate_limited: 'Se ha alcanzado el límite de solicitudes. Inténtalo más tarde.',
    provider_error: 'El análisis no está disponible ahora. Las páginas ya leídas se conservan.',
    analysis_timeout: 'El análisis agotó su tiempo. Puedes volver a intentarlo.',
    public_egress_unverified: 'La importación por URL aún no está habilitada. Puedes añadir el PDF o las imágenes.',
    // 183: the iPhone showed the server's own «La URL no devuelve HTML, PDF o una imagen compatible».
    unsupported_content_type: 'Ese enlace no lleva a un PDF, una foto ni una página web. Abre el enlace en el navegador, guarda el archivo y súbelo con «Foto o PDF guardado».',
    content_type_mismatch: 'Ese enlace no devuelve el archivo que anuncia. Abre el enlace en el navegador, guarda el archivo y súbelo con «Foto o PDF guardado».',
  };
  if (error.message.includes('MATCHRIM_RESTAURANT_PUBLIC_EGRESS_VERIFIED')) return friendly.public_egress_unverified;
  // 180: the server's own message is unaccented and technical; the code tells us which of ours to show.
  const coded = error as Error & { errorCode?: string | null; code?: unknown };
  const code = coded.errorCode ?? (typeof coded.code === 'string' ? coded.code : undefined);
  if (code && friendly[code]) return friendly[code];
  // 182: a site that refuses the download — the old server text said only «(HTTP 404). Sube el archivo directamente.»
  const refused = /importar este recurso \(HTTP (\d{3})\)/.exec(error.message);
  if (refused) return `${['404', '410'].includes(refused[1]) ? 'Esa web dice que el archivo no está en ese enlace' : 'Esa web no nos deja descargar la carta'} (HTTP ${refused[1]}). Abre el enlace en el navegador, guarda el PDF y súbelo con «Foto o PDF guardado».`;
  return friendly[error.message] ?? error.message;
};
const stopped = (signal: AbortSignal) => { if (signal.aborted) throw new DOMException('Cancelado', 'AbortError'); };
const digestText = async (text: string) => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))))
  .map(value => value.toString(16).padStart(2, '0')).join('');

const nativeRestaurantAffinity95 = (
  row: Pick<SourcedRestaurantRow91, 'kind' | 'name' | 'producer' | 'vintage'> | null | undefined,
  sheet: OriginalSheet | null, profile: ScanProfileSnapshot['profile'],
) => {
  const linked = Boolean(row?.kind === 'wine' && isVerifiedWinerimSheetForIdentity(row, sheet));
  const sensory = linked ? validateWinerimOriginalSensory(sheet?.sensoryAttributes) : null;
  const attributes = sensory ? { scale: 'winerim-0-5' as const, ...sensory } : null;
  return buildConsumerAffinity({ catalogIdentityLinked: linked, sensorySource: sensory ? 'catalog' : 'inference',
    attributes, profile, score: calculateLocalMatchrimAffinity(profile, attributes) });
};

const RestaurantSession = ({ owner, table210 = null, onFresh210 }: { owner: string; /** 210: the wine list just read in the scanner. */ table210?: Table210 | null; onFresh210?: () => void }) => {
  const { user } = useAuth();
  const native = Capacitor.isNativePlatform();
  const [state, setState] = useState<RestaurantSession91>(createRestaurantSession91);
  const stateRef = useRef(state);
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState<Tab>('food');
  const [busy, setBusy] = useState<string | null>(null);
  const [progress, setProgress] = useState('');
  // 204: a reading ended below the screen: the page that could not be read, or the dishes that came out of it.
  const [read204, setRead204] = useState(0), readTitle204 = useRef<HTMLDivElement>(null);
  useEffect(() => { if (!read204) return; const failed = document.querySelector('[data-testid="restaurant-page-errors180"]');
    if (failed) failed.scrollIntoView({ block: 'center', behavior: 'smooth' }); else readTitle204.current?.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, [read204]);
  const [error, setError] = useState('');
  const [storageError, setStorageError] = useState('');
  const [savingDraft, setSavingDraft] = useState(false);
  const [url, setUrl] = useState('');
  const [links, setLinks] = useState<Array<{ url: string; label: string }>>([]);
  const [selectedFoodState, setSelectedFood] = useState('');
  const [selectedWineState, setSelectedWine] = useState('');
  const [manualWine, setManualWine] = useState(''), [dish198, setDish198] = useState('');
  const [budget, setBudget] = useState('');
  const [service, setService] = useState<'any' | 'glass' | 'bottle'>('any');
  const [currency, setCurrency] = useState('EUR');
  const [editing, setEditing] = useState<SourcedRestaurantRow91 | null>(null);
  const [priceDraft179, setPriceDraft179] = useState('');
  const editingId179 = editing?.id;
  useEffect(() => { setPriceDraft179(editing?.price != null ? String(editing.price).replace('.', ',') : ''); // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editingId179]);
  const [preview, setPreview] = useState<{ name: string; image?: string; text?: string } | null>(null);
  const [sheet, setSheet] = useState<OriginalSheet | null>(null);
  const [profile, setProfile] = useState<ScanProfileSnapshot | null>(null);
  // 181: the answer to «¿Me gustará?» when there is no sheet goes next to the wine, not at the top of a long list.
  const [sheetNote181, setSheetNote181] = useState<{ id: string; text: string } | null>(null);
  const [personal138, setPersonal138] = useState<Record<string, 'loading' | (ReturnType<typeof buildConsumerAffinity> & { estimated?: boolean })>>({});
  const [sheetRow, setSheetRow] = useState('');
  const request = useRef<AbortController | null>(null);
  const mounted = useRef(true), shots216 = useRef<Record<MenuKind91, Map<string, { of: string; photo: string }>>>({ food: new Map(), wine: new Map() }), restored216 = useRef<string[]>([]);
  const persist = useRef<Promise<void>>(Promise.resolve());
  const fileInput = useRef<HTMLInputElement>(null);
  const cameraInput = useRef<HTMLInputElement>(null);
  const pairsList = useRef<HTMLOListElement>(null);
  // 183: on the iPhone the focused <ol> was exposed to accessibility as one element, without its cards. The focus
  // after a new comparison goes to a short heading in front of the list instead.
  const pairsFocus183 = useRef<HTMLHeadingElement>(null);
  const mutate = (change: (current: RestaurantSession91) => RestaurantSession91) => {
    const next = change(stateRef.current);
    setSavingDraft(true);
    stateRef.current = next;
    setState(next);
  };
  const unread196 = useRef(false);
  useEffect(() => {
    mounted.current = true;
    unread196.current = false;
    readRestaurantSession91(owner).catch(() => new Promise<void>(done => setTimeout(done, 400)).then(() => readRestaurantSession91(owner))).then(saved => {
      if (!mounted.current) return;
      if (saved) { const kept = native ? saved : { ...saved, pairs: [], pairWarnings: [] }; stateRef.current = kept; restored216.current = [menuId216(kept, 'food'), menuId216(kept, 'wine')]; setState(kept); if (kept.pairs.length) setTab('pairs'); }
    }).catch(() => { unread196.current = true; if (mounted.current) setStorageError('El borrador local no está disponible. Conserva las cartas hasta terminar.'); })
      .finally(() => { if (mounted.current) setReady(true); });
    return () => { mounted.current = false; request.current?.abort(); };
  }, [owner]);
  useEffect(() => {
    if (!ready) return;
    // 196: a draft that could not be read is not replaced by the empty screen that followed.
    // 210: nor by the wine list that comes from the scanner, which is not lost: it is there.
    if (unread196.current && state.documents.length === 0 && state.rows.every(row => row.list210)) { setSavingDraft(false); return; }
    // Store each file once and serialize lightweight metadata immediately; a
    // debounce would lose a just-added document on an immediate reopen.
    persist.current = persist.current.catch(() => {}).then(() => writeRestaurantSession91(owner, state))
      .then(() => { unread196.current = false; if (mounted.current && stateRef.current === state) { setStorageError(''); setSavingDraft(false); } })
      .catch(() => { if (mounted.current) { setStorageError('No se pudo guardar el borrador local.'); setSavingDraft(false); } });
  }, [owner, ready, state]);
  // 210: the wines read in the scanner are put on the table once what was kept here is known, so that nothing of another meal is mixed or lost without saying it.
  const laid210 = useRef(false);
  useEffect(() => {
    if (!ready || !native || !table210 || laid210.current) return; laid210.current = true;
    void (async () => {
      const fit = tableFit210(stateRef.current, table210), dishes = stateRef.current.rows.filter(row => row.kind === 'food').length;
      const keep = fit === 'kept' || fit === 'ready' ? true : fit === 'dishes' ? await confirm135(stateRef.current.documents.length ? `Tenías aquí una carta de platos de antes, con ${dishes} ${dishes === 1 ? 'plato' : 'platos'}. ¿Es de esta comida?` : dishes === 1 ? 'Tenías aquí un plato de antes. ¿Es de esta comida?' : `Tenías aquí ${dishes} platos de antes. ¿Son de esta comida?`, { ok: 'Sí', cancel: stateRef.current.documents.length ? 'No, quitarla' : dishes === 1 ? 'No, quitarlo' : 'No, quitarlos' })
        : await confirm135('Tenías aquí las cartas de otra comida. ¿Las quitamos y seguimos con la que acabas de leer?', { ok: 'Quitarlas', cancel: 'Dejarlas' }) ? false : null;
      if (!mounted.current || keep === null) return;
      const next = layTable210(keep ? stateRef.current : createRestaurantSession91(), table210, newId201); if (next.revision === stateRef.current.revision) { if (next !== stateRef.current) mutate(() => next); if (!next.pairs.length) setTab('food'); return; }
      mutate(() => next); setTab(table210.dish ? 'pairs' : 'food'); setSelectedFood(''); setSelectedWine('');
    })();
  }, [ready, native, table210]);
  useEffect(() => {
    if (!savingDraft) return;
    const beforeUnload = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = ''; };
    window.addEventListener('beforeunload', beforeUnload);
    return () => window.removeEventListener('beforeunload', beforeUnload);
  }, [savingDraft]);
  const start = (name: string) => {
    if (request.current) return null;
    const controller = new AbortController();
    request.current = controller;
    setBusy(name); setError(''); setProgress('');
    return controller;
  };
  const finish = (controller: AbortController) => {
    if (!mounted.current || request.current !== controller) return;
    request.current = null; setBusy(null); setProgress('');
  };
  const check = (controller: AbortController) => {
    stopped(controller.signal);
    if (!mounted.current || request.current !== controller) throw new DOMException('Cancelado', 'AbortError');
  };
  const addFiles = async (files: File[], kind: MenuKind91, readAfter = false) => {
    const controller = start('Preparando archivos');
    if (!controller) return;
    const errors: string[] = [];
    try {
      for (const [index, file] of files.entries()) {
        check(controller); setProgress(`${index + 1} de ${files.length}: ${file.name}`);
        try {
          const info = await inspectRestaurantFile(file, controller.signal);
          check(controller);
          mutate(current => addRestaurantDocument91(current, { id: newId201(), ...(native ? { at216: Date.now() } : {}), kind, file,
            name: file.name, digest: info.digest, pageCount: info.pageCount }));
        } catch (failure) { check(controller); errors.push(`${file.name}: ${message(failure)}`); }
      }
      setError(errors.join('\n'));
    } catch (failure) { if (!controller.signal.aborted) setError(message(failure)); }
    finally { finish(controller); }
    // 137: a photo is read straight away; "Leer la carta" was a second tap nobody expected. PDFs keep the page review first.
    if (readAfter && user && mounted.current && !controller.signal.aborted && !errors.length) void analyze(kind);
  };
  const onFiles = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []); event.target.value = '';
    if (files.length && tab !== 'pairs') void addFiles(files, tab, files.every(file => file.type.startsWith('image/')));
  };
  const importUrl = async (link = url) => {
    if (!user) { setError('Inicia sesión para importar enlaces y analizar cartas.'); return; }
    const kind = tab === 'wine' ? 'wine' : 'food';
    const controller = start('Importando enlace'); if (!controller) return;
    try {
      const result = await importRestaurantUrl91(link, (body, signal) => invokeEdgeFunction('restaurant-import91', body, signal), controller.signal);
      check(controller);
      if (result.kind === 'file') {
        const info = await inspectRestaurantFile(result.file, controller.signal); check(controller);
        mutate(current => addRestaurantDocument91(current, { id: newId201(), ...(native ? { at216: Date.now() } : {}), kind, file: result.file,
          name: result.file.name, digest: info.digest, pageCount: info.pageCount, sourceUrl: result.sourceUrl }));
      } else {
        const digest = await digestText(result.text); check(controller);
        if (result.text.trim()) mutate(current => addRestaurantDocument91(current, { id: newId201(), ...(native ? { at216: Date.now() } : {}), kind,
          name: new URL(result.sourceUrl).hostname, digest, pageCount: 1, text: result.text, sourceUrl: result.sourceUrl }));
        setLinks(result.links);
        if (!result.text.trim() && !result.links.length) throw new Error('El enlace no contiene una carta legible. Añade un PDF o capturas.');
      }
      setUrl('');
    } catch (failure) { if (!controller.signal.aborted) setError(message(failure)); }
    finally { finish(controller); }
  };
  const analyze = async (kind: MenuKind91) => {
    if (!user) { setError('Inicia sesión para analizar las cartas.'); return; }
    const controller = start(native ? kind === 'food' ? 'Leyendo la carta de platos' : 'Leyendo la carta de vinos' : `Leyendo ${labels[kind].toLowerCase()}`); if (!controller) return;
    const from204 = window.scrollY; // 204: what comes out is shown, unless the person has gone elsewhere meanwhile.
    const snapshot = stateRef.current;
    const docs = new Map(snapshot.documents.map(doc => [doc.id, doc]));
    const pages = snapshot.pages.filter(page => page.enabled && docs.get(page.documentId)?.kind === kind && page.status !== 'read');
    if (pages.length > 4 && !(await confirm135(`Vas a enviar ${pages.length} páginas a la IA, una a una. Puedes cancelar y continuar después. ¿Analizar todas las seleccionadas?`, { ok: 'Analizar' }))) { finish(controller); return; }
    const left216 = new Map<number, string[]>();
    try {
      for (const [index, page] of pages.entries()) {
        check(controller);
        const doc = docs.get(page.documentId)!, before216 = stateRef.current.rows.some(row => row.pageIds.includes(page.id));
        setProgress(native ? pages.length > 1 ? `Página ${index + 1} de ${pages.length}` : 'Suele tardar unos segundos.' : `Página ${index + 1} de ${pages.length} · ${doc.name} · ${page.number}/${doc.pageCount}`);
        mutate(current => ({ ...current, pages: current.pages.map(item => item.id === page.id ? { ...item, status: 'reading', error: undefined } : item) }));
        const timeout = new AbortController();
        const abort = () => timeout.abort(); controller.signal.addEventListener('abort', abort, { once: true });
        const timer = setTimeout(abort, 100_000);
        try {
          let input: { image?: string; text?: string };
          if (doc.text !== undefined) input = { text: doc.text };
          else {
            if (!doc.file) throw new Error('Falta el archivo original. Elimínalo y vuelve a añadirlo.');
            const rendered = await renderRestaurantPage(doc.file, page.number, timeout.signal);
            const prepared = await prepareImageForAnalysis(rendered, 2400, timeout.signal);
            input = { image: prepared.dataUrl }; if (native) shots216.current[kind].set(page.id, { of: menuId216(snapshot, kind, doc.turn216 ?? 0), photo: prepared.dataUrl });
          }
          check(controller);
          const raw = await invokeEdgeFunction<unknown>('restaurant-workspace91', { operation: 'read', kind, pageId: page.id, clientRules180: true, rowLimit181: true, ...input }, timeout.signal);
          check(controller); stopped(timeout.signal);
          const parsed = parseRestaurantRead91(raw, kind, page.id, RESTAURANT_MAX_ROWS181);
          mutate(current => completeRestaurantPage91(current, page.id, parsed.rows, parsed.partial, parsed.warnings));
          if (native && !before216 && (doc.turn216 ?? 0) !== (snapshot.turns216?.[kind] ?? 0)) left216.set(doc.turn216 ?? 0, [...(left216.get(doc.turn216 ?? 0) ?? []), page.id]);
        } catch (failure) {
          check(controller);
          // 198: a page that had been read and could not be read again keeps its lines (they disappeared with the error).
          const kept = stateRef.current.rows.some(row => row.pageIds.includes(page.id));
          mutate(current => ({ ...current, pages: current.pages.map(item => item.id === page.id
            ? kept ? { ...item, status: 'read', error: 'No se ha podido volver a leer esta página. Se queda la lectura anterior.' } : { ...item, status: 'error', partial: true, error: timeout.signal.aborted ? 'Tiempo agotado. Reintenta esta página.' : message(failure) } : item) }));
        } finally { clearTimeout(timer); controller.signal.removeEventListener('abort', abort); }
      }
    } catch (failure) { if (!controller.signal.aborted) setError(message(failure)); }
    finally {
      // 216: pages of a menu from before, that had not been read then: they are of that one in the history, with the day they were added.
      for (const [turn, ids] of left216) { const now = stateRef.current, rows = menuRows216(now, kind, turn, new Set(ids)), at = now.documents.filter(item => item.kind === kind && (item.turn216 ?? 0) === turn).map(item => item.at216 ?? Date.now()); if (!rows.length) continue;
        void addToReading216(owner, { id: menuId216(now, kind, turn), what: kind === 'food' ? 'platos' : 'carta', title: '', count: rows.length, lines: rows.map(line216) }, ids.flatMap(id => shots216.current[kind].get(id)?.photo ?? []), Math.min(Date.now(), ...at)); }
      if (mounted.current) mutate(resetInterruptedRestaurant91);
      finish(controller);
      if (native && mounted.current && pages.length && !controller.signal.aborted && Math.abs(window.scrollY - from204) < 60) setRead204(turn => turn + 1);
    }
  };
  const activeRows = activeRestaurantRows91(state);
  const foods = activeRows.filter(row => row.kind === 'food');
  // 216: each of the two lists goes to the history as it is read. The one that came from the scanner is there already.
  const eaten216 = useMemo(() => native ? menuRows216(state, 'food') : [], [native, state]), drunk216 = useMemo(() => native ? menuRows216(state, 'wine') : [], [native, state]), mark216 = (rows: typeof foods) => rows.map(row => [row.name, row.producer, row.vintage, row.price].join('|')).join('\n');
  const line216 = (row: typeof foods[number]) => ({ nombre: row.name, productor: row.producer ?? null, anada: row.vintage ?? null, ...(row.currency ? { moneda: row.currency } : {}), ...(typeof row.price === 'number' ? row.service === 'glass' ? { precios: { copa: row.price } } : { precio: row.price } : {}) });
  // The menu of another restaurant in the same draft is another reading: nothing of the first one is written over.
  const noting216 = (kind: MenuKind91, what: 'platos' | 'carta', rows: typeof foods) => { const id = menuId216(state, kind);
    return { id, now: !rows.length ? null : { what, title: state.restaurant, late: lateName216(state, kind), count: rows.length, mark: mark216(rows), lines: () => rows.map(line216), pages: [...shots216.current[kind].values()].flatMap(shot => shot.of === id ? [shot.photo] : []), which: id, coming: busy !== null } }; };
  const food216 = noting216('food', 'platos', eaten216), wine216 = noting216('wine', 'carta', drunk216), notedFood216 = useNoteReading216(owner, food216.now, 300), notedWine216 = useNoteReading216(owner, wine216.now, 300);
  useEffect(() => { notedFood216.as(food216.id, true, restored216.current.includes(food216.id)); }, [food216.id, notedFood216]);
  useEffect(() => { notedWine216.as(wine216.id, true, restored216.current.includes(wine216.id)); }, [wine216.id, notedWine216]);
  const wines = activeRows.filter(row => row.kind === 'wine').map(row => served210(row, service));
  // 210: the wine list is in and only the dishes are missing.
  const list210 = native && wines.some(row => row.list210), asking210 = list210 && tab === 'food';
  // 134: a dish or wine that left the menus (discarded, page unticked, re-read) is no longer selected.
  const selectedFood = foods.some(row => row.id === selectedFoodState) ? selectedFoodState : '';
  const selectedWine = wines.some(row => row.id === selectedWineState) ? selectedWineState : '';
  const compare = async () => {
    if (!user) { setError('Inicia sesión para combinar las cartas.'); return; }
    if (budget && (!/^\d+(?:[.,]\d{1,2})?$/.test(budget) || Number(budget.replace(',', '.')) <= 0)) {
      setError('Indica un presupuesto positivo con hasta dos decimales.'); return;
    }
    let batches: ReturnType<typeof planRestaurantRanking91>;
    // 179: if the server does not accept yet what the person typed (price, format, «hoy sí lo tienen»), the cartas are
    // compared once more as they were read, and the person is told so.
    const userFacts179 = [...foods, ...wines].some(restaurantRowHasUserFacts179);
    const plan179 = (asRead: boolean) => planRestaurantRanking91(foods.map(asRead ? restaurantRowAsRead179 : restaurantRowForRequest91), wines.map(asRead ? restaurantRowAsRead179 : restaurantRowForRequest91), { selectedFoodId: selectedFood || (native && foods.length === 1 && !selectedWine ? foods[0].id : undefined), // 198: one dish: up to five wines for it, not two
        selectedWineId: selectedWine || undefined, service,
        ...(budget ? { budget: { amount: Number(budget.replace(',', '.')), currency, service } } : {}),
      });
    try {
      batches = plan179(false);
    } catch (failure) { setError(message(failure)); return; }
    if (batches.length > 1 && !(await confirm135(native ? `Son muchos vinos${foods.length > 120 ? ' y platos' : ''} para mirarlos de una vez: lo haremos en ${batches.length} partes y tardará más. ¿Continuar?` : `La carta requiere ${batches.length} bloques de IA. Se analizarán todos, uno a uno. ¿Continuar?`, { ok: 'Continuar' }))) return;
    const controller = start('Contrastando combinaciones'); if (!controller) return;
    const revision = stateRef.current.revision;
    mutate(current => ({ ...current, pairs: [], pairWarnings: [] }));
    try {
      const run179 = (plan: typeof batches) => runRestaurantRanking91(plan, controller.signal,
        (body, signal) => invokeEdgeFunction('restaurant-workspace91', body, signal),
        (completed, total) => setProgress(`Bloque ${Math.min(completed + 1, total)} de ${total}`));
      let parsed: Awaited<ReturnType<typeof run179>>;
      try { parsed = await run179(batches); } catch (failure) {
        if (!userFacts179 || controller.signal.aborted || !(failure instanceof Error) || failure.message !== 'invalid_request') throw failure;
        const asRead = await run179(plan179(true));
        parsed = { ...asRead, warnings: ['Todavía no hemos podido usar el precio o la disponibilidad que has corregido. Esta comparación usa lo que pone la carta.', ...asRead.warnings] };
      }
      check(controller);
      if (stateRef.current.revision !== revision) throw new Error('Las cartas han cambiado. Vuelve a combinar.');
      mutate(current => ({ ...current, pairs: parsed.pairs, pairWarnings: parsed.warnings }));
      // 136: at large text the results rendered below the fold and looked like nothing happened.
      if (parsed.pairs.length) requestAnimationFrame(() => { pairsList.current?.scrollIntoView({ block: 'start', behavior: 'smooth' }); pairsFocus183.current?.focus({ preventScroll: true }); });
      if (!parsed.pairs.length) setError('No hemos encontrado ninguna pareja que recomendar con estas cartas. Prueba con un plato concreto o revisa que los vinos estén bien leídos.');
    } catch (failure) {
      if (mounted.current) setError(controller.signal.aborted ? 'Análisis cancelado o tiempo agotado. Puedes intentarlo de nuevo.' : message(failure));
    } finally { finish(controller); }
  };
  // 198: whoever already knows what to order writes it; the list of wines is the only one to photograph.
  const addDish198 = () => { const name = dish198.replace(/\s+/g, ' ').trim(); if (!name) return; setDish198('');
    mutate(current => current.rows.some(row => row.kind === 'food' && row.name.toLowerCase() === name.toLowerCase()) ? current : { ...current, revision: current.revision + 1, pairs: [], pairWarnings: [], rows: [...current.rows,
      { id: `manual-${newId201()}`, kind: 'food', name, sourceText: name, pageIds: [], reviewed: false, manual: true, availability: 'unknown' }] }); };
  const addManualWine = () => {
    const name = manualWine.trim(); if (!name) return;
    const id = `manual-${newId201()}`;
    mutate(current => ({ ...current, revision: current.revision + 1, pairs: [], pairWarnings: [], rows: [...current.rows,
      { id, kind: 'wine', name, sourceText: name, pageIds: [], reviewed: true, manual: true, availability: 'unknown' },
    ] }));
    setSelectedWine(id); setManualWine('');
  };
  const inspectWine = async (row: SourcedRestaurantRow91) => {
    const controller = start('Contrastando ficha Winerim'); if (!controller) return;
    setSheet(null); setProfile(null); setSheetRow(row.id); setSheetNote181(null);
    try {
      const found = await lookupWinerimOriginalSheet({ name: row.name, producer: row.producer, vintage: row.vintage }, controller.signal);
      check(controller);
      if (found.status !== 'verified') {
        if (native) { let mine = personal138[row.id];
          if ((!mine || mine === 'loading') && taste210(row)) { const known = await loadMatchrimScanProfile(user?.id ?? null, controller.signal).catch(() => null); check(controller); mine = { ...storeAffinity139(known?.profile ?? null, taste210(row)!), estimated: true }; }
          // An estimate shown on the pair must not turn into «no lo sabemos» one tap later.
          setSheetNote181({ id: row.id, text: mine && mine !== 'loading' && mine.state === 'ready'
            ? `Para ti: ${mine.title.toLowerCase()} · ≈${mine.score}/100 (estimación). Es una estimación por vinos parecidos: no tenemos la ficha completa de este para darte más detalle.`
            : 'No tenemos la ficha de este vino en Winerim, así que no podemos decirte si te gustará. Si el nombre está mal leído, corrígelo con el lápiz y vuelve a probar.' }); }
        else setError('No hay una ficha original inequívoca para esta bodega, vino y añada. Afinidad pendiente.');
        return;
      }
      const snapshot = await loadMatchrimScanProfile(user?.id ?? null, controller.signal); check(controller);
      const currentRow = activeRestaurantRows91(stateRef.current).find(item => item.id === row.id && item.kind === 'wine');
      if (native && (!currentRow || !isVerifiedWinerimSheetForIdentity(currentRow, found.sheet))) {
        setError('La lectura ha cambiado. Revisa el vino y vuelve a contrastar su ficha.'); return;
      }
      setSheet(found.sheet); setProfile(snapshot);
    } catch (failure) { if (!controller.signal.aborted) setError(message(failure)); }
    finally { finish(controller); }
  };
  const previewPage = async (documentId: string, number: number) => {
    const doc = state.documents.find(item => item.id === documentId); if (!doc) return;
    if (doc.text !== undefined) { setPreview({ name: doc.name, text: doc.text }); return; }
    const controller = start('Abriendo página'); if (!controller) return;
    try {
      if (!doc.file) throw new Error('Falta el archivo original.');
      const file = await renderRestaurantPage(doc.file, number, controller.signal);
      const image = await prepareImageForAnalysis(file, 2400, controller.signal); check(controller);
      setPreview({ name: `${doc.name} · página ${number}`, image: image.dataUrl });
    } catch (failure) { if (!controller.signal.aborted) setError(message(failure)); }
    finally { finish(controller); }
  };
  const invalidateSelection = () => mutate(current => ({ ...current, pairs: [], pairWarnings: [] }));
  const sourceLabel = (pageId: string) => {
    const page = state.pages.find(item => item.id === pageId);
    const doc = state.documents.find(item => item.id === page?.documentId);
    return page && doc ? `${doc.name} · página ${page.number}` : 'Origen no disponible';
  };
  const readingDetails = (row: SourcedRestaurantRow91) => <ul className="space-y-3">{restaurantRowOrigins91(row).map((origin, index) =>
    <li key={`${origin.pageId}:${origin.row.id}:${index}`} className="break-words text-xs text-slate-500">
      <p>{sourceLabel(origin.pageId)}</p><p className="mt-1 whitespace-pre-wrap">{origin.row.sourceText}</p>
      <p className="mt-1">{origin.row.price != null ? (native && origin.row.currency ? formatScanPrice(origin.row.price, origin.row.currency) : null) ?? `${origin.row.price} ${origin.row.currency || '(moneda sin confirmar)'}` : 'Precio sin confirmar'} · {origin.row.service === 'glass' ? 'Copa' : origin.row.service === 'bottle' ? 'Botella' : 'Formato sin confirmar'}</p>
      {origin.row.description && <p>{origin.row.description}</p>}
      {origin.row.notes?.map((note, noteIndex) => <p key={noteIndex}>{note}</p>)}
    </li>)}</ul>;
  // 138: a pairing said which wine suits the dish but not whether this person would like the wine. Each paired
  // wine with a Winerim sheet now also carries the personal verdict; nothing is sent beyond the public sheet lookup.
  // 182: the server now returns up to 12 pairings; with 10 the last two cards said «toca … para saberlo».
  const [tastes198, setTastes198] = useState<{ unread: boolean; turn: number }>({ unread: false, turn: 0 }); // not knowing them is not the same as not having been able to read them
  const pairedWineKey = native ? [...new Set(state.pairs.map(pair => pair.wineId))].slice(0, 12).join('|') : '';
  useEffect(() => {
    if (!pairedWineKey) { setPersonal138({}); return; }
    const controller = new AbortController();
    const rows = pairedWineKey.split('|').flatMap(id => activeRestaurantRows91(stateRef.current).filter(row => row.id === id && row.kind === 'wine'));
    setPersonal138(Object.fromEntries(rows.map(row => [row.id, 'loading' as const])));
    void (async () => {
      const snapshot = await loadMatchrimScanProfile(user?.id ?? null, controller.signal).catch(() => null);
      if (!controller.signal.aborted) setTastes198(current => ({ ...current, unread: !snapshot?.profile && snapshot?.status !== 'missing' && snapshot?.status !== 'invalid' }));
      // 202: four at a time; one after another, the twelfth wine waited for the eleven before it.
      const queue = [...rows];
      await Promise.all(Array.from({ length: 4 }, async () => { for (let row = queue.shift(); row; row = queue.shift()) {
        if (controller.signal.aborted) return;
        // 210: the list had already found it and given it a figure. Looked for again by its name alone, the answer could be «no tenemos la ficha».
        const taste = taste210(row); if (taste) { const mine = { ...storeAffinity139(snapshot?.profile ?? null, taste), estimated: true }; setPersonal138(current => ({ ...current, [row.id]: mine })); continue; }
        const found = await lookupWinerimOriginalSheet({ name: row.name, producer: row.producer, vintage: row.vintage }, controller.signal).catch(() => null);
        if (controller.signal.aborted) return;
        let result = nativeRestaurantAffinity95(row, found?.status === 'verified' ? found.sheet : null, snapshot?.profile ?? null), estimated = false;
        if (result.state === 'pending' && result.reason !== 'profile') {
          // Most everyday wines are only in Winerim's public store: use its data as a labelled estimate (see storeEstimate138).
          const estimate = await findStoreEstimate138(row, controller.signal).catch(() => null);
          if (controller.signal.aborted) return;
          if (estimate) { estimated = true; result = storeAffinity139(snapshot?.profile ?? null, estimate.attributes); }
        }
        const { id } = row, mine = { ...result, estimated };
        setPersonal138(current => ({ ...current, [id]: mine }));
      } }));
    })();
    return () => controller.abort();
  }, [pairedWineKey, user?.id, tastes198.turn]);
  // 184: what the person already said about a wine outranks our estimate: loved first, «no me gustó» last in its band.
  const rated184 = useRatedWines157(native);
  const own184 = (wineId: string) => { const wine = state.rows.find(row => row.id === wineId); return wine ? ownOpinion202(rated184, wine) ?? (wine.known210 ? ownOpinion202(rated184, { ...wine, name: wine.known210 }) : null) : null; };
  const scoreOf202 = (wineId: string) => { const value = personal138[wineId]; return value && value !== 'loading' && value.state === 'ready' ? value.score : null; };
  const personalScore138 = (wineId: string) => order202(own184(wineId), scoreOf202(wineId)); // 202: and their own number counts as it is
  const bandRank138 = (band: string) => band === 'strong' ? 0 : band === 'possible' ? 1 : 2;
  const orderedPairs138 = native ? state.pairs.map((pair, index) => ({ pair, index }))
    .sort((a, b) => bandRank138(a.pair.band) - bandRank138(b.pair.band) || personalScore138(b.pair.wineId) - personalScore138(a.pair.wineId) || a.index - b.index)
    .map(item => item.pair) : state.pairs;
  const attributes = !native && sheet?.sensoryAttributes ? { potencia: sheet.sensoryAttributes.power, acidez: sheet.sensoryAttributes.acidity,
    dulzura: sheet.sensoryAttributes.sweetness, taninos: sheet.sensoryAttributes.tannin, afrutado: sheet.sensoryAttributes.fruity } : null;
  const affinity = calculateLocalMatchrimAffinity(profile?.profile, attributes);
  if (!ready) return <p role="status" className="py-8">Recuperando cartas...</p>;
  const started200 = Boolean(state.restaurant.trim() || state.documents.length || state.pages.length || state.rows.length || state.pairs.length || links.length || url || manualWine || dish198 || budget || error
    || state.removed198?.length || service !== 'any' || currency !== 'EUR');
  const header210 = <div className={`restaurant91-header flex flex-wrap items-center justify-between gap-3 ${list210 ? 'mt-2 border-t pt-4' : 'border-b pb-4'} border-slate-200`}>
      <div className="min-w-0 flex-1"><label htmlFor="restaurant-name" className="text-xs font-semibold text-slate-500">Restaurante (opcional)</label>
        <Input id="restaurant-name" placeholder={native ? 'Su nombre' : 'Nombre del restaurante'} value={state.restaurant} maxLength={200} disabled={Boolean(busy)}
          onChange={event => { const name = event.target.value; mutate(current => native ? nameRestaurant216(current, name) : { ...current, restaurant: name }); }} className="mt-1 h-auto min-h-11" /></div>
      {/* 200: with nothing added yet there is nothing to start over from, and it was the first thing one read. */}
      {(!native || busy || started200) && <Button variant="ghost" className={actionClass} disabled={Boolean(busy)} onClick={async () => {
        if (!(await confirm135('¿Borrar las cartas, fotos y maridajes de este restaurante y empezar de cero?', { ok: 'Borrar', destructive: true }))) return;
        mutate(() => createRestaurantSession91()); setSelectedFood(''); setSelectedWine(''); setSheet(null); setLinks([]);
        // 134: a new restaurant starts without the previous budget, filters or error.
        setBudget(''); setCurrency('EUR'); setService('any'); setManualWine(''); setDish198(''); setUrl(''); setError(''); setSheetRow(''); setEditing(null);
        // 200: it stayed on the third step, empty and with its button off; starting over is adding the first menu.
        if (native) { setTab('food'); window.scrollTo({ top: 0 }); onFresh210?.(); }
      }}><Trash2 className="h-4 w-4 shrink-0" />Empezar de cero</Button>}
    </div>;
  const privacy210 = <p className="my-2 text-xs leading-normal text-slate-500">Las fotos se quedan en este dispositivo; para leerlas se envían a Matchrim y a su proveedor de IA.</p>;
  const uploads210 = tab !== 'pairs' && <>
        {list210 && <p className="mt-6 text-sm font-medium text-slate-950">{tab === 'wine' ? 'Añade otra página de la carta de vinos' : 'O añade la carta de platos'}</p>}
        <div className={list210 ? 'restaurant91-upload-actions mt-2 grid grid-cols-2 gap-2' : 'restaurant91-upload-actions grid grid-cols-2 gap-2'}>
          <Button className={`${actionClass} bg-red-900 text-white hover:bg-red-950`} disabled={Boolean(busy)} onClick={() => void openCamera133(cameraInput.current)}><Camera className="h-4 w-4 shrink-0" />Hacer foto</Button>
          <Button variant="outline" className={actionClass} disabled={Boolean(busy)} onClick={() => fileInput.current?.click()}><FilePlus2 className="h-4 w-4 shrink-0" />Foto o PDF guardado</Button>
        </div>
        <input ref={fileInput} type="file" multiple accept="image/*,.heic,.heif,application/pdf" onChange={onFiles} className="hidden" aria-label={`Archivos de ${labels[tab].toLowerCase()}`} disabled={Boolean(busy)} />
        <input ref={cameraInput} type="file" accept="image/*" capture="environment" onChange={onFiles} className="hidden" aria-label={`Foto de ${labels[tab].toLowerCase()}`} disabled={Boolean(busy)} />
        <form className="restaurant91-inline-form mt-4 flex flex-wrap items-end gap-2" onSubmit={event => { event.preventDefault(); void importUrl(); }}>
          <label className="min-w-0 flex-1 text-sm font-medium">¿La carta está en una web? Pega el enlace<Input type="url" required value={url} onChange={event => setUrl(event.target.value)} placeholder="https://..." maxLength={2048} disabled={Boolean(busy)} className="mt-1 h-auto min-h-11" /></label>
          <Button type="submit" variant="outline" className={actionClass} disabled={Boolean(busy) || !url.trim()}><Link2 className="h-4 w-4 shrink-0" />Añadir</Button>
        </form>
  </>;
  const dishForm210 = native && tab === 'food' && <form className="restaurant91-inline-form mt-3 flex flex-wrap items-end gap-2" data-testid="restaurant-dish198" onSubmit={event => { event.preventDefault(); addDish198(); }}>
          <label className="min-w-0 flex-1 text-sm font-medium">{asking210 ? foods.length ? 'Otro plato' : 'Escribe un plato' : '¿Ya sabes qué pedir? Escribe el plato'}<Input value={dish198} onChange={event => setDish198(event.target.value)} placeholder="Ej. Cordero asado" maxLength={200} autoComplete="off" enterKeyHint="done" disabled={Boolean(busy)} className="mt-1 h-auto min-h-11" /></label>
          <Button type="submit" variant="outline" className={actionClass} aria-label="Añadir plato" disabled={Boolean(busy) || !dish198.trim()}><Plus className="h-4 w-4 shrink-0" />Añadir</Button>
  </form>;
  return <>
    {!list210 && header210}
    {/* 156: «hay que explicar bien que esto es para el restaurante: saco la carta de platos, luego la de vinos…». Three numbered steps say it before anything is asked. */}
    {/* 178: once a menu is in, the three steps pushed the lists and «Siguiente» off the first screen; they are for the empty start only. */}
    {list210 && tab !== 'wine' && !state.pairs.length && <p className="my-3 rounded-2xl bg-white p-4 text-sm leading-6 text-stone-700 ring-1 ring-stone-200" data-testid="restaurant-list210"><span className="block text-base font-semibold text-stone-950">{wines.length === 1 ? 'Ya está el vino de la carta' : `Ya están los ${wines.length} vinos de la carta`}</span>{tab === 'pairs' ? 'Con lo que vais a comer, te decimos cuál pedir.' : foods.length ? 'Añade otro plato o mira ya qué vino pedir.' : 'Falta lo que vais a comer.'}</p>}
    {native && (foods.length || wines.length || state.documents.length) ? null : native ? <ol className={`my-3 space-y-3 p-4 [html.matchrim-accessibility-text_&]:p-[12px] ${card150}`} aria-label="Cómo funciona" data-testid="restaurant-steps156">
      {[['Fotografía la carta de platos', 'O pega el enlace si la carta está en una web.'], ['Fotografía la carta de vinos', 'Leemos los vinos y sus precios.'], ['Te decimos qué vino pedir', 'Con cada plato, y si ese vino encaja con tus gustos.']].map(([title, hint], index) =>
        <li key={title} className="flex items-start gap-3 [html.matchrim-accessibility-text_&]:gap-[8px]"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-900 text-sm font-bold text-white [html.matchrim-accessibility-text_&]:h-[32px] [html.matchrim-accessibility-text_&]:w-[32px] [html.matchrim-accessibility-text_&]:text-[18px]" aria-hidden="true">{index + 1}</span>
          <span className="min-w-0"><span className="block text-sm font-semibold text-stone-950">{title}</span><span className="block text-xs leading-5 text-stone-600">{hint}</span></span></li>)}
    </ol> : <p className="my-3 text-sm leading-6 text-slate-700">Haz una foto a la carta de platos y otra a la de vinos. Te decimos qué vino pedir con cada plato.</p>}
    {!list210 && privacy210}
    <p role="status" className="sr-only">{savingDraft ? 'Guardando borrador...' : 'Borrador guardado en este dispositivo.'}</p>
    {storageError && <p role="status" className="my-3 text-sm text-amber-800">{storageError}</p>}
    <Tabs value={tab} onValueChange={value => { setTab(value as Tab); setLinks([]); setUrl(''); setError(''); }}>
    <TabsList aria-label="Cartas y combinaciones" className={native ? 'grid h-auto grid-cols-3 gap-1 rounded-full bg-stone-200/70 p-1 [html.matchrim-accessibility-text_&]:grid-cols-1 [html.matchrim-accessibility-text_&]:rounded-2xl' : 'grid h-auto grid-cols-3 rounded-none border-b border-slate-200 bg-transparent p-0'}>
      {(Object.keys(labels) as Tab[]).map(id => <TabsTrigger key={id} value={id} disabled={Boolean(busy)}
        className={native ? 'min-h-[44px] min-w-0 flex-col whitespace-normal rounded-full px-[4px] py-[8px] text-sm font-semibold text-stone-600 transition-none data-[state=active]:bg-white data-[state=active]:text-stone-950 data-[state=active]:shadow-sm'
          : 'min-h-[48px] min-w-0 flex-col whitespace-normal rounded-none border-b-2 border-transparent px-[4px] py-[12px] text-sm font-semibold text-slate-500 transition-none data-[state=active]:border-red-900 data-[state=active]:bg-transparent data-[state=active]:text-red-900 data-[state=active]:shadow-none'}><span className="block min-w-0 max-w-full [overflow-wrap:anywhere]">{tabTitles137[id]}</span>{id !== 'pairs' && <span className="block min-w-0 max-w-full text-xs font-normal [overflow-wrap:anywhere]">{id === 'food' ? `${foods.length} ${foods.length === 1 ? 'plato' : 'platos'}` : `${wines.length} ${wines.length === 1 ? 'vino' : 'vinos'}`}</span>}</TabsTrigger>)}
    </TabsList>
    {error && <p role="alert" className="my-4 whitespace-pre-line break-words border-l-2 border-red-700 pl-3 text-sm text-red-800">{error}</p>}
    {busy && <div role="status" aria-live="polite" className="my-4 flex flex-wrap items-center gap-3 border-y border-slate-200 py-3">
      <Loader2 className="h-5 w-5 shrink-0 animate-spin" /><div className="min-w-0 flex-1"><p className="font-semibold">{busy}</p><p className="break-words text-sm text-slate-600">{progress}</p></div>
      <Button variant="outline" className={actionClass} onClick={() => request.current?.abort()}><X className="h-4 w-4" />Cancelar</Button>
    </div>}
    <TabsContent value={tab} className="mt-0 min-w-0 py-5">
      {tab !== 'pairs' ? <>
        {asking210 && dishForm210}
        {!list210 && uploads210}
        {!asking210 && dishForm210}
        {links.length > 0 && <ul className="mt-3 divide-y divide-slate-200">{links.map(link => <li key={link.url}><button type="button" className="min-h-11 w-full break-words py-2 text-left text-sm text-red-900 underline" disabled={Boolean(busy)} onClick={() => void importUrl(link.url)}>{link.label || link.url}</button></li>)}</ul>}
        {state.documents.some(doc => doc.kind === tab) && <div className="mt-6 flex flex-wrap items-center justify-between gap-3"><h2 className="text-base font-semibold">{tab === 'food' ? 'Carta de platos' : 'Carta de vinos'}</h2>
          {state.pages.some(page => page.enabled && page.status !== 'read' && state.documents.find(doc => doc.id === page.documentId)?.kind === tab) && <Button disabled={Boolean(busy)} className={`${actionClass} bg-slate-950`} onClick={() => void analyze(tab)}><ScanLine className="h-4 w-4 shrink-0" />Leer la carta</Button>}</div>}
        {!user && <Link to="/auth?redirect=/restaurante" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-red-900 underline">Entra con tu cuenta para leer la carta</Link>}
        {!state.documents.some(doc => doc.kind === tab) && !(native && tab === 'food' && foods.length) && !list210 && <p className="py-8 text-sm text-slate-500">{tab === 'food' ? 'Aún no has añadido la carta de platos.' : 'Aún no has añadido la carta de vinos.'}</p>}
        <ul className={native ? 'mt-3 space-y-2 empty:hidden' : 'mt-3 divide-y divide-slate-200 border-y border-slate-200'}>{state.documents.filter(doc => doc.kind === tab).map(doc => <li key={doc.id} className={native ? `${card150} px-4 py-3` : 'py-3'}>
          <div className="flex items-start justify-between gap-2"><div className="min-w-0"><h3 className="break-words text-sm font-semibold">{doc.name}</h3><p className="text-xs text-slate-500">{doc.pageCount} {doc.pageCount === 1 ? 'página' : 'páginas'}</p></div>
            <Button size="icon" variant="ghost" className={iconClass} title="Eliminar archivo" aria-label={`Eliminar ${doc.name}`} disabled={Boolean(busy)} onClick={async () => {
              // 183: one tap on the bin took the file and its 74 read wines (and the corrections made on them) with it.
              const lost = state.rows.length - removeRestaurantDocument91(state, doc.id).rows.length;
              const what = doc.kind === 'wine' ? (lost === 1 ? 'el vino leído' : `los ${lost} vinos leídos`) : (lost === 1 ? 'el plato leído' : `los ${lost} platos leídos`);
              if (lost > 0 && !(await confirm135(`¿Quitar «${doc.name}»? Se quitan también ${what} en ella y lo que hayas corregido.`, { ok: 'Quitar', destructive: true }))) return;
              notedFood216.id(); notedWine216.id(); mutate(current => removeRestaurantDocument91(current, doc.id)); // 216: with the last thing corrected, before it goes
            }}><Trash2 className="h-4 w-4" /></Button></div>
          <details className="peer mt-2"><summary className="flex min-h-11 cursor-pointer items-center gap-2 text-sm"><ChevronDown className="h-4 w-4" />Ver páginas</summary>
            <ul className="space-y-2">{state.pages.filter(page => page.documentId === doc.id).map(page => <li key={page.id} className="flex flex-wrap items-start gap-2 text-sm">
              <label className="flex min-h-11 min-w-0 flex-1 items-center gap-3 [html.matchrim-accessibility-text_&]:basis-full"><input type="checkbox" checked={page.enabled} disabled={Boolean(busy)} onChange={event => mutate(current => ({ ...current, revision: current.revision + 1, pairs: [], pairWarnings: [], pages: current.pages.map(item => item.id === page.id ? { ...item, enabled: event.target.checked } : item) }))} className="h-5 w-5 shrink-0" />
                <span>Página {page.number} · {page.status === 'read' ? page.partial ? 'Leída en parte' : 'Leída' : page.status === 'reading' ? 'Leyendo' : page.status === 'error' ? 'Error' : 'Pendiente'}</span></label>
              {page.status === 'read' && <Button size="icon" variant="ghost" className={iconClass} disabled={Boolean(busy)} aria-label={`Volver a analizar página ${page.number} de ${doc.name}`} title="Volver a analizar" onClick={() => mutate(current => ({ ...current, revision: current.revision + 1, pairs: [], pages: current.pages.map(item => item.id === page.id ? { ...item, status: 'queued' } : item) }))}><RefreshCw className="h-4 w-4" /></Button>}
              <Button variant="ghost" className={actionClass} disabled={Boolean(busy)} onClick={() => void previewPage(doc.id, page.number)}>Ver página {page.number}</Button>
              {page.error && <p className="w-full text-red-800">{page.error}</p>}{pageNotes182(page.warnings, doc.kind).map((warning, index) => <p key={index} className="w-full text-xs text-amber-800">{warning}</p>)}
            </li>)}</ul>
          </details>
          {(() => { const failed = state.pages.filter(page => page.documentId === doc.id && page.enabled && page.status === 'error');
            return failed.length > 0 && <p className="mt-2 text-sm text-red-800" data-testid="restaurant-page-errors180">
              {failed.length === 1 ? `La página ${failed[0].number} no se ha podido leer.` : `Las páginas ${failed.map(page => page.number).join(', ')} no se han podido leer.`} {failed[0].error ? `${failed[0].error.split(/(?<=\.)\s/)[0]} ` : ''}Pulsa «Leer la carta» para intentarlo otra vez.</p>; })()}
          {(() => { const notes = [...new Set(state.pages.filter(page => page.documentId === doc.id && page.enabled && page.status !== 'error').flatMap(page => pageNotes182(page.warnings, doc.kind)))].slice(0, 3);
            return notes.length > 0 && <div className="mt-2 space-y-1 text-sm text-amber-800 peer-open:hidden" data-testid="restaurant-page-warnings181">{notes.map((note, index) => <p key={index}>{note}</p>)}</div>; })()}
        </li>)}</ul>
        <div ref={readTitle204} className={(tab === 'food' ? foods : wines).length || state.documents.some(doc => doc.kind === tab) ? native ? 'mt-5 scroll-mt-[calc(var(--matchrim-safe-top)+12px)] border-b border-slate-200 pb-3' : 'mt-5 border-b border-slate-200 pb-3' : 'hidden'}><h2 className="text-base font-semibold">{tab === 'food' ? native && foods.every(row => row.manual) && foods.length ? 'Lo que vas a pedir' : 'Platos leídos' : 'Vinos leídos'}</h2>
          {(tab === 'food' ? foods : wines).some(row => !(native && row.kind === 'food' && row.manual)) && <p className="mt-1 text-sm text-slate-500">Si algún nombre está mal leído, corrígelo con el lápiz.</p>}
          {(restaurantCoverage91(state, tab).read < restaurantCoverage91(state, tab).total || restaurantCoverage91(state, tab).omitted > 0) && <p className="mt-1 text-sm text-slate-500">{restaurantCoverage91(state, tab).read} de {restaurantCoverage91(state, tab).total} páginas leídas{restaurantCoverage91(state, tab).omitted > 0 ? ` · ${restaurantCoverage91(state, tab).omitted} sin incluir` : ''}</p>}</div>
        {(tab === 'food' ? foods : wines).length > 0 && <Button className={`${actionClass} mt-4 w-full bg-red-900 text-white hover:bg-red-950`} disabled={Boolean(busy)} data-testid="restaurant-next137"
          onClick={() => { const toPairs = tab === 'wine' || asking210; setTab(toPairs ? 'pairs' : 'wine'); setLinks([]); setUrl(''); setError(''); window.scrollTo({ top: 0 });
            if (toPairs && foods.length && wines.length && !state.pairs.length) void compare(); }}>
          {asking210 ? 'Ver qué vino pedir' : tab === 'food' ? (wines.length ? 'Siguiente: revisar los vinos' : 'Siguiente: añadir la carta de vinos') : foods.length ? 'Siguiente: ver los maridajes' : 'Ver maridajes'}<ArrowRight className="h-4 w-4 shrink-0" /></Button>}
        {(() => { const off = (state.removed198 ?? []).filter(row => row.kind === tab).length;
          return off > 0 && <p className="mt-3 flex flex-wrap items-center gap-x-3 text-sm text-slate-600" data-testid="restaurant-removed198">{off === 1 ? 'Has quitado 1 línea.' : `Has quitado ${off} líneas.`}
            <button type="button" disabled={Boolean(busy)} className="min-h-11 font-semibold text-red-900 underline underline-offset-4 disabled:opacity-50" onClick={() => mutate(current => restoreRestaurantRows198(current, tab === 'food' ? 'food' : 'wine'))}>{off === 1 ? 'Devolverla' : 'Devolverlas'}</button></p>; })()}
        <ul className={native ? 'mt-3 space-y-2' : 'divide-y divide-slate-200'}>{(tab === 'food' ? foods : wines).map(row => <li key={row.id} id={`restaurant-row-${row.id}`} className={native ? `${card150} scroll-mt-24 p-4 [html.matchrim-accessibility-text_&]:p-[12px]` : 'py-4'}>
          <div className="flex items-start justify-between gap-2"><div className="min-w-0"><h3 className="break-words font-semibold">{tidyRestaurantName182(row.name)}</h3>
            {!(native && row.kind === 'food' && row.manual) && <p className="mt-1 text-sm text-slate-600">{[row.price != null ? (native && row.currency ? formatScanPrice(row.price, row.currency) : null) ?? `${row.price} ${row.currency || ''}`.trim() : null, row.service === 'glass' ? 'Copa' : row.service === 'bottle' ? 'Botella' : null, row.priceByUser ? 'precio puesto por ti' : null].filter(Boolean).join(' · ') || 'Precio no leído'}</p>}
            {(row.manual || row.reviewed) && !(row.list210 && !row.correction) && <p className="mt-1 text-xs text-slate-500">{row.manual && !row.list210 ? native && row.kind === 'food' ? 'Escrito por ti' : 'Vino añadido por ti · puede no estar en la carta' : 'Corregido por ti'}</p>}</div>
            <Button size="icon" variant="ghost" className={iconClass} aria-label={`Corregir ${row.name}`} title="Corregir lectura" disabled={Boolean(busy)} onClick={() => setEditing({ ...(activeRows.find(item => item.id === row.id) ?? row) })}><Pencil className="h-4 w-4" /></Button></div>
          {row.pageIds.length > 0 ? <details className="mt-1"><summary className="min-h-[44px] cursor-pointer py-[8px] text-xs text-slate-500">Ver el texto original de la carta</summary>{readingDetails(row)}</details>
            : !(native && row.kind === 'food') && !row.list210 && <p className="mt-2 break-words text-xs text-slate-500">{row.sourceText}</p>}
          {row.availability && row.availability !== 'unknown' && <p className="mt-1 text-sm text-amber-800">{row.availability === 'available' ? 'Tú dices que hoy lo tienen' : row.availability === 'unavailable' ? 'No disponible según la lectura' : row.availability === 'coming_soon' ? 'Próximamente · no entra en los maridajes' : 'Pregunta si está disponible'}</p>}
          <div className="mt-3 flex flex-wrap gap-2"><Button variant="outline" className={actionClass} disabled={Boolean(busy)} onClick={() => { if (row.kind === 'food') { setSelectedFood(row.id); setSelectedWine(''); } else { setSelectedWine(row.id); setSelectedFood(''); } setTab('pairs'); }}>
            {row.kind === 'food' ? <Wine className="h-4 w-4 shrink-0" /> : <ChefHat className="h-4 w-4 shrink-0" />}{row.kind === 'food' ? 'Vinos para este plato' : 'Platos para este vino'}</Button>
            {row.kind === 'wine' && <Button variant="ghost" className={actionClass} disabled={Boolean(busy)} onClick={() => void inspectWine(row)}><ExternalLink className="h-4 w-4 shrink-0" />¿Me gustará?</Button>}</div>
          {sheetNote181?.id === row.id && <p role="status" className="mt-3 rounded-xl bg-stone-100 px-3 py-2 text-sm text-stone-700 [html.matchrim-accessibility-text_&]:px-[10px]" data-testid="restaurant-sheet-note181">{sheetNote181.text}</p>}
          {sheetRow === row.id && sheet && (native ? <>
            <NativeAffinitySummary kind206={sheet.type ?? savedKind195({ name: row.name, producer: row.producer } as Parameters<typeof savedKind195>[0])} named207={row} own={own184(row.id)} result={nativeRestaurantAffinity95(row, sheet, profile?.profile ?? null)} />
            {isVerifiedWinerimSheetForIdentity(row, sheet) && <details className="mt-3 min-w-0 text-sm" data-testid="restaurant-original-details">
              <summary className="flex min-h-11 cursor-pointer items-center gap-2 font-semibold text-red-900"><ChevronDown className="h-4 w-4 shrink-0" />Ver la ficha del vino</summary>
              <WinerimOriginalSheet sheet={sheet} />
            </details>}
          </> : <><WinerimOriginalSheet sheet={sheet} />{affinity != null ? <><p className="mt-3 font-semibold">Afinidad contigo: {affinity}%</p><AffinityExplanation wineKey={`restaurant91:${row.id}:${sheet.id}`} attributes={attributes} profile={profile?.profile} score={affinity} sensorySource="catalog" catalogIdentityLinked /></> : <p className="mt-2 text-sm text-slate-500">Afinidad pendiente: faltan perfil o atributos sensoriales verificados.</p>}</>)}
        </li>)}</ul>
        {list210 && uploads210}
      </> : <>
        <Button className={`${actionClass} w-full bg-red-900 text-white hover:bg-red-950`} disabled={Boolean(busy) || !foods.length || !wines.length} onClick={() => void compare()}><ChefHat className="h-4 w-4 shrink-0" />{selectedFood && !selectedWine ? 'Elegir vinos para este plato' : selectedWine && !selectedFood ? 'Elegir platos para este vino' : 'Ver qué vino va con cada plato'}</Button>
        <details className={native ? `group mt-3 px-4 ${card150}` : 'mt-3 border-y border-slate-200'} open={Boolean(selectedFood || selectedWine || budget || service !== 'any')} data-testid="restaurant-filters137">
          <summary className={native ? 'flex min-h-11 cursor-pointer list-none items-center gap-2 py-3 text-sm font-medium leading-5 text-slate-700 [&::-webkit-details-marker]:hidden' : 'flex min-h-11 cursor-pointer items-center text-sm font-medium text-slate-700'}>{native ? <><span className="min-w-0 flex-1">Afinar: un plato concreto, precio máximo, copa o botella</span><ChevronDown aria-hidden="true" className="h-4 w-4 shrink-0 group-open:rotate-180" /></> : 'Afinar: un plato concreto, precio máximo, copa o botella'}</summary>
          <div className={native ? 'pb-4 pt-1' : 'pb-4'}>
        <div className="grid gap-4 sm:grid-cols-2"><label className="min-w-0 text-sm font-semibold">Plato<select aria-label="Plato" value={selectedFood} disabled={Boolean(busy)} onChange={event => { setSelectedFood(event.target.value); invalidateSelection(); }} className="mt-1 min-h-11 w-full min-w-0 rounded-md border border-slate-300 bg-white p-2 text-base"><option value="">Todos los platos</option>{foods.map(row => <option key={row.id} value={row.id}>{row.name}</option>)}</select></label>
          <label className="min-w-0 text-sm font-semibold">Vino<select aria-label="Vino" value={selectedWine} disabled={Boolean(busy)} onChange={event => { setSelectedWine(event.target.value); invalidateSelection(); }} className="mt-1 min-h-11 w-full min-w-0 rounded-md border border-slate-300 bg-white p-2 text-base"><option value="">Todos los vinos</option>{wines.map(row => <option key={row.id} value={row.id}>{row.name}{row.manual && !row.list210 ? ' (aportado por ti)' : ''}</option>)}</select></label></div>
        <form className="restaurant91-inline-form mt-4 flex flex-wrap items-end gap-2" onSubmit={event => { event.preventDefault(); addManualWine(); }}><label className="min-w-0 flex-1 text-sm">Quiero tomar otro vino<Input value={manualWine} onChange={event => setManualWine(event.target.value)} placeholder={native ? 'Ej. Roda I 2019' : 'Ej. Roda I · bodega y añada si las sabes'} maxLength={200} disabled={Boolean(busy)} className="mt-1 h-auto min-h-11" /></label><Button type="submit" variant="outline" disabled={Boolean(busy) || !manualWine.trim()} className={actionClass}><Wine className="h-4 w-4 shrink-0" />Añadir vino</Button></form>
        <div className="restaurant91-budget mt-4 grid grid-cols-2 gap-3"><label className="text-sm">Precio máximo del vino<Input value={budget} onChange={event => { setBudget(event.target.value); invalidateSelection(); }} inputMode="decimal" maxLength={12} placeholder="Sin límite" disabled={Boolean(busy)} className="mt-1 h-auto min-h-11" /></label>
          <label className="text-sm">Moneda<select aria-label="Moneda" value={currency} onChange={event => { setCurrency(event.target.value); invalidateSelection(); }} disabled={Boolean(busy)} className="mt-1 min-h-11 w-full rounded-md border border-slate-300 bg-white p-2">{['EUR', 'USD', 'GBP', 'CHF', 'MXN', 'JPY'].map(code => <option key={code}>{code}</option>)}</select></label>
          <label className="text-sm">Copa o botella<select aria-label="Servicio" value={service} onChange={event => { setService(event.target.value as typeof service); invalidateSelection(); }} disabled={Boolean(busy)} className="mt-1 min-h-11 w-full rounded-md border border-slate-300 bg-white p-2"><option value="any">Sin preferencia</option><option value="glass">Copa</option><option value="bottle">Botella</option></select></label></div>
          </div>
        </details>
        {(!foods.length || !wines.length) && <p className="mt-3 text-sm text-slate-500">{foods.length ? 'Falta la carta de vinos: añádela en el paso 2.' : wines.length ? 'Falta la carta de platos: añádela en el paso 1.' : 'Primero añade la carta de platos (paso 1) y la de vinos (paso 2).'}</p>}
        {(restaurantCoverage91(state, 'food').partial || restaurantCoverage91(state, 'wine').partial) && <p className="mt-4 border-l-2 border-amber-500 pl-3 text-sm text-amber-900">Las cartas tienen páginas pendientes o lecturas parciales. Las combinaciones solo cubren lo leído, no toda la oferta.</p>}
        <p className="mt-4 text-sm text-slate-500">{native ? 'Maridajes orientativos hechos con IA. Bajo cada vino te decimos además si encaja con tus gustos, cuando tenemos su ficha. Confirma alergias, precio y disponibilidad con el restaurante.' : 'Maridajes orientativos hechos con IA: dicen qué va bien con el plato, no si el vino te gustará a ti (para eso, toca «¿Me gustará este vino?»). Confirma alergias, precio y disponibilidad con el restaurante.'}</p>
        {state.pairWarnings.map((warning, index) => <p key={index} className="mt-2 text-sm text-amber-800">{warning}</p>)}
        <h3 ref={pairsFocus183} tabIndex={-1} className="sr-only" data-testid="restaurant-pairs-heading183">{orderedPairs138.length === 0 ? 'Aún no hay maridajes' : `${orderedPairs138.length === 1 ? '1 maridaje' : `${orderedPairs138.length} maridajes`}, del mejor al más justo`}</h3>
        {/* 184: someone who has not done the taste test read «haz el test» on every card with no way to reach it. */}
        {native && orderedPairs138.some(pair => { const mine = personal138[pair.wineId]; return Boolean(mine) && mine !== 'loading' && mine.state === 'pending' && mine.reason === 'profile'; })
          && <div className={`mb-3 p-4 text-sm leading-6 text-stone-700 ${card150}`} data-testid="restaurant-test184">{!tastes198.unread ? <><p>Aún no conocemos tus gustos, así que por ahora solo te decimos qué vino va con cada plato. Con el test te diremos además cuál te gustará más a ti. Tus cartas se quedan guardadas.</p>
            <Link to="/matchrim" className="mt-3 inline-flex min-h-11 items-center rounded-full bg-red-900 px-4 text-sm font-semibold text-white">Hacer el test · 2 min</Link></> : <><p>No hemos podido cargar tus gustos, así que por ahora solo te decimos qué vino va con cada plato.</p>
            <button type="button" className="mt-3 inline-flex min-h-11 items-center rounded-full bg-red-900 px-4 text-sm font-semibold text-white" onClick={() => setTastes198(current => ({ ...current, turn: current.turn + 1 }))}>Reintentar</button></>}</div>}
        <ol ref={pairsList} aria-label="Combinaciones" className={native ? 'mt-5 space-y-3' : 'mt-5 divide-y divide-slate-200 border-t border-slate-200'}>{orderedPairs138.map((pair, index) => {
          const food = foods.find(row => row.id === pair.foodId), wine = wines.find(row => row.id === pair.wineId);
          if (!food || !wine) return null;
          return <li key={`${pair.foodId}-${pair.wineId}`} className={native ? `${card150} p-4 [html.matchrim-accessibility-text_&]:p-[12px]` : 'py-5'}><p className={native ? `inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${pair.band === 'strong' ? 'bg-emerald-700 text-white' : pair.band === 'possible' ? 'bg-amber-100 text-amber-900' : 'bg-stone-200 text-stone-700'}` : 'text-xs font-semibold text-red-900'}>{index + 1} · {pair.band === 'strong' ? 'Muy buena pareja' : pair.band === 'possible' ? 'Buena opción' : 'Faltan datos para valorarlo'}</p><h2 className="mt-2 break-words text-lg font-semibold">{tidyRestaurantName182(food.name)}</h2><p className="mt-1 break-words font-medium text-slate-700">{wine.name}{wine.vintage && !wine.name.includes(wine.vintage) ? ` · ${wine.vintage}` : ''}</p>
            {native && (() => { const mine = personal138[wine.id], own = own184(wine.id);
              if (own) return <p className={`mt-3 rounded-xl px-3 py-2 text-sm font-semibold [html.matchrim-accessibility-text_&]:px-[10px] ${ownTone202(own.state)}`} data-testid="restaurant-personal138" data-own184={own.state}>Para ti: {ownText202(own, scoreOf202(wine.id))}.</p>;
              return <p className={`mt-3 rounded-xl px-3 py-2 text-sm [html.matchrim-accessibility-text_&]:px-[10px] ${mine && mine !== 'loading' && mine.state === 'ready' && mine.score >= 65 ? 'bg-emerald-50 font-semibold text-emerald-900' : 'bg-stone-100 text-stone-700'}`} data-testid="restaurant-personal138">
                {!mine ? 'Para ti: toca «¿Me gustará este vino?» para saberlo.' : mine === 'loading' ? 'Para ti: mirando si encaja con tus gustos…'
                  : mine.state === 'ready' ? `Para ti: ${mine.title.toLowerCase()} · ≈${mine.score}/100${mine.estimated ? ' (estimación)' : ''}`
                    : mine.reason === 'profile' ? tastes198.unread ? 'Para ti: no hemos podido cargar tus gustos.' : 'Para ti: aún no conocemos tus gustos.'
                      : 'Para ti: no tenemos la ficha de este vino, así que no podemos saberlo.'}</p>; })()}
            {wine.manual && !wine.list210 && <p className="mt-2 text-xs text-slate-500">Vino añadido por ti; puede no estar en la carta.</p>}
            <h3 className="mt-4 text-sm font-semibold">Por qué van bien juntos</h3><ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-700">{pair.positives.map((text, i) => <li key={i}>{pairReason182(text, food.name, wine.name)}</li>)}</ul>
            {pair.frictions.length > 0 && <><h3 className="mt-3 text-sm font-semibold">A tener en cuenta</h3><ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-700">{pair.frictions.map((text, i) => <li key={i}>{text}</li>)}</ul></>}
            {(() => { // 198: «no sale de la carta» says nothing of a dish the person wrote; of a wine it does
              const missing = native && food.manual && (wine.list210 ? !wine.correction : !wine.manual && !wine.reviewed) ? pair.missing.filter(text => !/no salen? (?:tal cual )?de la carta/i.test(text)) : pair.missing;
              return missing.length > 0 && <p className="mt-3 text-sm text-amber-800">Falta confirmar: {missing.join(' · ')}</p>; })()}
            {!(native && food.manual && wine.list210) && <details className="mt-3"><summary className="min-h-11 cursor-pointer py-2 text-xs text-slate-500">Ver el texto original de la carta</summary>{!(native && food.manual) && <><p className="mb-2 text-sm font-semibold">Comida</p>{readingDetails(food)}</>}{!wine.list210 && <><p className="mb-2 mt-3 text-sm font-semibold">Vino</p>{wine.manual ? <p className="break-words text-sm text-slate-600">{wine.sourceText}</p> : readingDetails(wine)}</>}</details>}
            {(() => { const mine = native ? personal138[wine.id] : undefined; const known = mine && mine !== 'loading' ? mine : null;
              // 181: when we already know there is no sheet (or no test) the line above says it; the button led nowhere.
              if (known && known.state !== 'ready') return null;
              return <Button variant="outline" className={`${actionClass} mt-3`} disabled={Boolean(busy)} onClick={() => { setTab('wine'); void inspectWine(wine);
                requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById(`restaurant-row-${wine.id}`)?.scrollIntoView({ block: 'start' }))); }}><ExternalLink className="h-4 w-4 shrink-0" />{own184(wine.id) ? 'Ver la ficha del vino' : known ? 'Ver por qué encaja contigo' : '¿Me gustará este vino?'}</Button>; })()}
          </li>;
        })}</ol>
      </>}
    </TabsContent>
    </Tabs>
    {list210 && <>{header210}{privacy210}</>}
    <Dialog open={Boolean(editing)} onOpenChange={open => { if (!open) setEditing(null); }}><DialogContent className="max-h-[85dvh] overflow-y-auto [overflow-wrap:anywhere] [html.matchrim-accessibility-text_&]:p-[16px] [&>button:last-child]:right-[4px] [&>button:last-child]:top-[4px] [&>button:last-child]:flex [&>button:last-child]:h-[44px] [&>button:last-child]:w-[44px] [&>button:last-child]:items-center [&>button:last-child]:justify-center [&>button:last-child]:rounded-full [&>button:last-child]:!bg-transparent"><DialogHeader className="pr-[36px]"><DialogTitle>Corregir lectura</DialogTitle><DialogDescription className="sr-only">Cambios en el borrador de este dispositivo. Las lecturas originales se conservan.</DialogDescription></DialogHeader>{editing && <form onSubmit={event => { event.preventDefault(); if (!editing.name.trim()) return; { const shown = activeRestaurantRows91(stateRef.current).find(row => row.id === editing.id);
        const priceChanged = editing.kind === 'wine' && (editing.price !== shown?.price || editing.currency !== shown?.currency || editing.service !== shown?.service);
        const price = editing.price !== undefined && Number.isFinite(editing.price) && editing.price > 0 && editing.price <= 100000 ? editing.price : undefined;
        // 210: saved as it was, a wine of the list is not «corregido por ti».
        if (!shown?.list210 || priceChanged || (['name', 'producer', 'vintage', 'description', 'availability'] as const).some(key => (editing[key] || '').trim() !== (shown[key] || '').trim()))
        mutate(current => editRestaurantRow91(current, editing.id, { name: editing.name.trim(), producer: editing.producer || undefined, vintage: editing.vintage || undefined, description: editing.description || undefined,
          // 179: price, currency and format only travel as «yours» when you changed them here.
          ...(priceChanged ? { price, currency: price !== undefined ? editing.currency || 'EUR' : undefined, service: price !== undefined ? editing.service ?? 'unknown' : editing.service } : {}),
          ...(editing.availability !== shown?.availability ? { availability: editing.availability } : {}) })); } if (sheetRow === editing.id) setSheet(null); setEditing(null); }} className="space-y-4">
      <label className="block text-sm">Nombre<Input value={editing.name} maxLength={200} required onChange={event => setEditing({ ...editing, name: event.target.value })} className="mt-1 h-auto min-h-11" /></label>
      {editing.kind === 'wine' && <><label className="block text-sm">Bodega<Input value={editing.producer ?? ''} maxLength={160} onChange={event => setEditing({ ...editing, producer: event.target.value })} className="mt-1 h-auto min-h-11" /></label><label className="block text-sm">Añada<Input value={editing.vintage ?? ''} maxLength={4} inputMode="numeric" pattern="(19|20)[0-9]{2}|" onChange={event => setEditing({ ...editing, vintage: event.target.value || undefined })} className="mt-1 h-auto min-h-11" /></label></>}
      <label className="block text-sm">Descripción aportada por ti<Input value={editing.description ?? ''} maxLength={1000} onChange={event => setEditing({ ...editing, description: event.target.value })} className="mt-1 h-auto min-h-11" /></label>
      {native && editing.kind === 'wine' && <div className="grid grid-cols-2 gap-3" data-testid="restaurant-price179">
        <label className="block text-sm">Precio<Input value={priceDraft179} inputMode="decimal" maxLength={9} placeholder="No lo pone" onChange={event => { const text = event.target.value; setPriceDraft179(text);
          const value = /^\d+(?:[.,]\d{1,2})?$/.test(text.trim()) ? Number(text.trim().replace(',', '.')) : undefined; setEditing({ ...editing, price: value }); }} className="mt-1 h-auto min-h-11" /></label>
        <label className="block text-sm">Moneda<select aria-label="Moneda del vino" value={editing.currency ?? 'EUR'} onChange={event => setEditing({ ...editing, currency: event.target.value })} className="mt-1 min-h-11 w-full rounded-md border border-slate-300 bg-white p-2">{[...new Set(['EUR', 'USD', 'GBP', 'CHF', 'MXN', 'JPY', editing.currency ?? 'EUR'])].map(code => <option key={code}>{code}</option>)}</select></label>
        <label className="col-span-2 block text-sm">Ese precio es de<select aria-label="Copa o botella de este vino" value={editing.service ?? 'unknown'} onChange={event => setEditing({ ...editing, service: event.target.value as NonNullable<SourcedRestaurantRow91['service']> })} className="mt-1 min-h-11 w-full rounded-md border border-slate-300 bg-white p-2"><option value="unknown">No lo pone</option><option value="glass">Copa</option><option value="bottle">Botella</option></select></label>
      </div>}
      {(() => { const read = restaurantRowPolicy91({ sourceText: editing.sourceText });
        return native && (!read.pairingAllowed || read.availability === 'conditional') && <label className="flex min-h-11 items-center gap-3 text-sm" data-testid="restaurant-available179">
          <input type="checkbox" className="h-5 w-5 shrink-0" checked={editing.availability === 'available'} onChange={event => setEditing({ ...editing, availability: event.target.checked ? 'available' : read.availability })} />
          <span>{read.availability === 'coming_soon' ? 'La carta dice «próximamente», pero hoy sí lo tienen' : read.availability === 'unavailable' ? 'La carta dice que no está, pero hoy sí lo tienen' : 'Hoy sí lo tienen'}</span></label>; })()}
      {!editing.list210 && <p className="text-sm text-slate-500">Lectura original conservada: {editing.sourceText}</p>}
      {editing.pageIds.length > 0 && <details><summary className="min-h-11 cursor-pointer py-2 text-sm">Todas las lecturas originales</summary>{readingDetails(editing)}</details>}
      <DialogFooter className="gap-2"><Button type="button" variant="outline" className={actionClass} onClick={() => { mutate(current => discardRestaurantRow91(current, editing.id)); setEditing(null); }}><Trash2 className="h-4 w-4" />Descartar</Button><Button type="submit" className={actionClass}><Check className="h-4 w-4" />Guardar corrección</Button></DialogFooter>
    </form>}</DialogContent></Dialog>
    <Dialog open={Boolean(preview)} onOpenChange={open => { if (!open) setPreview(null); }}><DialogContent onOpenAutoFocus={event => { event.preventDefault(); (event.target as HTMLElement | null)?.focus?.(); }} className={native ? 'max-h-[90dvh] overflow-y-auto [overflow-wrap:anywhere] p-[12px] [&>button:last-child]:right-[12px] [&>button:last-child]:top-[12px] [&>button:last-child]:grid [&>button:last-child]:h-[44px] [&>button:last-child]:w-[44px] [&>button:last-child]:place-items-center [&>button:last-child>svg]:h-[20px] [&>button:last-child>svg]:w-[20px]' : 'max-h-[90dvh] overflow-y-auto [overflow-wrap:anywhere]'}><DialogHeader className={native ? 'min-h-[44px] min-w-0 pr-[56px] text-left' : undefined}><DialogTitle>{preview?.name}</DialogTitle><DialogDescription className="sr-only">Página original del borrador, sin correcciones sobre el archivo.</DialogDescription></DialogHeader>{preview?.image && <img src={preview.image} alt="Página original seleccionada" className="h-auto w-full object-contain" />}{preview?.text && <pre className="whitespace-pre-wrap break-words text-sm">{preview.text}</pre>}</DialogContent></Dialog>
  </>;
};

// 198 (119): the same question is asked at home, with the bottles one has. Two places that never mix.
const PLACES198 = [['home', 'En casa'], ['restaurant', 'En un restaurante']] as const;
const Restaurant = () => {
  const { user, loading } = useAuth();
  const native = Capacitor.isNativePlatform(), location = useLocation(), navigate = useNavigate();
  const [place, setPlace] = useState<Place198>(() => native ? askedPlace198(location.state) : 'restaurant'), [opened, setOpened] = useState<Place198[]>([place]), home = place === 'home';
  useEffect(() => { if (native) keepPlace198(place); }, [native, place]);
  // Also in the history: opening the sheet of a wine and coming back lands on the same side.
  const go198 = (next: Place198) => { setPlace(next); setOpened(current => current.includes(next) ? current : [...current, next]); navigate(location.pathname, { replace: true, state: { ...location.state, place198: next } }); };
  const table210 = useMemo(() => native ? readTable210(location.state, user?.id ?? null) : null, [native, location.state, user?.id]);
  return <div className={`matchrim-restaurant91 matchrim-app-shell min-h-screen ${native ? 'bg-stone-50' : 'bg-white'} [overflow-wrap:anywhere] [&_svg]:!h-[20px] [&_svg]:!w-[20px]`}>
    <main className={`mx-auto w-full max-w-3xl pl-[calc(16px+var(--matchrim-safe-left))] pr-[calc(16px+var(--matchrim-safe-right))] pb-[calc(var(--matchrim-bottom-nav-height,6rem)+2rem)] ${native ? 'pt-[calc(var(--matchrim-safe-top)+1rem)]' : 'pt-6'}`}>
      {home ? <Link to="/my-wines/collection" aria-label="Volver a mis vinos" className="inline-flex min-h-11 items-center gap-2 text-sm text-slate-600"><ArrowLeft className="h-4 w-4" />Mis vinos</Link>
        : table210 ? <button type="button" onClick={() => navigate(-1)} className="inline-flex min-h-11 items-center gap-2 text-sm text-slate-600" data-testid="restaurant-back210"><ArrowLeft className="h-4 w-4" />Carta de vinos</button>
        : <Link to="/escanear" aria-label="Volver al escáner" className="inline-flex min-h-11 items-center gap-2 text-sm text-slate-600"><ArrowLeft className="h-4 w-4" />Escanear</Link>}
      <header className="mb-5 mt-2"><h1 className={native ? title150 : 'text-2xl font-bold text-slate-950'}>{native ? 'Comida y vino' : 'En el restaurante'}</h1>
        {native && <p className="mt-1 text-sm leading-5 text-stone-600">{home ? 'Te decimos qué botella de las tuyas abrir.' : table210 ? 'Di qué vais a comer y te decimos qué vino de la carta pedir.' : 'Añade la carta de platos y la de vinos y te decimos qué pedir.'}</p>}
        {native && !(table210 && !home) && <div role="group" aria-label="¿Dónde vas a comer?" data-testid="food-place198" className="mt-4 grid grid-cols-2 gap-1 rounded-full bg-stone-200/70 p-1 [html.matchrim-accessibility-text_&]:grid-cols-1 [html.matchrim-accessibility-text_&]:rounded-2xl">{PLACES198.map(([id, label]) =>
          <button key={id} type="button" aria-pressed={place === id} onClick={() => go198(id)} className={`min-h-[44px] min-w-0 rounded-full px-[8px] py-[8px] text-sm font-semibold ${place === id ? 'bg-white text-stone-950 shadow-sm' : 'text-stone-600'}`}>{label}</button>)}</div>}</header>
      <ScanPrivacyGate>{loading ? <p role="status">Cargando sesión...</p> : <>
        {opened.includes('home') && <div hidden={!home}><HomeDinner198 key={user?.id ?? 'anonymous'} /></div>}
        {/* Looking at the other side does not cut the reading of a list. */}
        {opened.includes('restaurant') && <div hidden={home}><RestaurantSession key={user?.id ?? 'anonymous'} owner={user?.id ?? 'anonymous'} table210={table210} onFresh210={() => { if (table210) navigate(location.pathname, { replace: true, state: { place198: 'restaurant' } }); }} /></div>}
      </>}</ScanPrivacyGate>
    </main><MobileBottomNav />
  </div>;
};
export default Restaurant;
