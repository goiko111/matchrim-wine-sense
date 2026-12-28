import { labelFit157 } from '@/utils/labelFit157';
import { Bottle150, card150, TypeDot150 } from '@/components/Relief150';
import { useEffect, useRef, useState } from 'react';
import { BookOpen, Check, ChevronRight, RotateCcw, Search, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { WineCandidate } from '@/utils/multiWineScan';
import type { MatchrimProfileLike } from '@/utils/matchrimPassport';
import type { MasterInvoke195 } from '@/utils/nativeMasterReference195';
import type { LocalOCRResult106 } from '@/utils/nativeOCR106';
import { applyGlobalCatalogue103, createGlobalCatalogue103 } from '@/utils/nativeGlobalCatalogue103';
import { globalRecoveryQueries104 } from '@/utils/globalWineProposals104';
import { searchCandidates286, type Candidate286, type CandidateDecision286 } from '@/utils/candidateRecognition286';
import { resolveMasterCandidate259 } from '@/utils/nativeMasterLink259';
import { safeWineImageUrl98 } from '@/utils/wineImage98';
import { suggestLocalOCRFragments108 } from '@/utils/localOCRFragments108';
import { PilotFeedback130 } from '@/components/PilotFeedback130';
import { KeepUnlisted156 } from './KeepUnlisted156';
import { ScanWaiting139 } from '@/components/ScanWaiting139';
import { labelLines145, shortNames145 } from '@/utils/scanKind144';
import { thinLabel158 } from '@/utils/thinLabel158';
import { autoLink139, labelVintage139, SCAN_STEPS139 } from '@/utils/autoLink139';
import { isPendingLocalIdentity109 } from '@/utils/nativeSingleLabel109';
import { labelName156 } from '@/utils/labelName156';

type Props = {
  candidate: WineCandidate; contextKey: string; profile: MatchrimProfileLike | null; disabled: boolean;
  reading?: LocalOCRResult106; ownerId: string | null; invoke: MasterInvoke195;
  /** 158: starts a new photo; offered when the label read has too few words to name a wine. */
  onRescan?: () => void;
  onConfirmed: (candidate: WineCandidate, auto?: CandidateResume139) => void;
  /** 139 (iOS): a clear label links by itself; the list stays for everything else. */
  autoLink?: boolean;
  /** 139: «¿No es este? Cambiar» reopens the list that was already found, without searching or linking again. */
  resume?: CandidateResume139;
  /** 156: told when the person keeps a wine that is not in Winerim, so the scan can close. */
  onKept?: (place: 'wishlist' | 'tasted' | 'collection') => void;
  /** 157: the label picture, kept as the thumbnail of a wine saved from here. */
  labelPhoto?: string | null;
};
export type CandidateResume139 = { decision: CandidateDecision286; vintage: number | null };

// Recognition by candidates (286): the text read on this iPhone searches Winerim
// on its own, and the user picks the wine with one tap. Nothing is linked
// without that tap; a pick is verified against Winerim before it is applied.
// 139: with autoLink, the one candidate whose name and winery the label plainly shows (autoLink139) is applied
// through the very same choose() as the tap, so the verification and everything downstream are identical.
export const CandidateRecovery286 = ({ candidate, contextKey, profile, disabled, reading, ownerId, invoke, onConfirmed, autoLink = false, resume, onKept, labelPhoto, onRescan }: Props) => {
  const [busy, setBusy] = useState(false), [notice, setNotice] = useState(''), [unasked204, setUnasked204] = useState(false);
  const [decision, setDecision] = useState<CandidateDecision286 | null>(resume?.decision ?? null);
  const [vintage, setVintage] = useState<number | null>(resume ? resume.vintage : candidate.vintage);
  // 139: which step the wait is in (1 searching, 2 checking the sheet); linking hides the list while a clear label is applied.
  const [step, setStep] = useState(1), [linking, setLinking] = useState(false);
  const [typed, setTyped] = useState('');
  const prefill178 = useRef('');
  const pending = useRef<AbortController | null>(null);
  const heading = useRef<HTMLHeadingElement | null>(null);
  const current = useRef({ contextKey, disabled, onConfirmed });
  current.current = { contextKey, disabled, onConfirmed };
  useEffect(() => () => { pending.current?.abort(); pending.current = null; }, [contextKey]);
  useEffect(() => { if (disabled) pending.current?.abort(); }, [disabled]);
  useEffect(() => { if (decision && decision.mode !== 'none') heading.current?.focus(); }, [decision]);

  const start = () => {
    if (disabled || pending.current) return null;
    const controller = new AbortController(); pending.current = controller; setBusy(true); setNotice('');
    const active = () => pending.current === controller && !controller.signal.aborted
      && current.current.contextKey === contextKey && !current.current.disabled;
    return { controller, active, finish: () => { if (pending.current === controller) { pending.current = null; setBusy(false); } } };
  };
  const find = async (manualQuery?: string) => {
    const job = start(); if (!job) return;
    const { controller, active, finish } = job;
    if (!manualQuery) setDecision(null);
    setStep(1);
    setNotice(manualQuery ? 'Buscando en Winerim…' : 'Buscando tu vino en Winerim con el texto leído…');
    let auto: { picked: Candidate286; resume: CandidateResume139 } | null = null;
    try {
      const lines = labelLines145(reading?.lines ?? []);
      const read = lines.length ? lines.map(line => line.text) : candidate.evidence;
      const fragments = lines.length ? suggestLocalOCRFragments108(lines).alternatives.map(line => line.text) : [];
      const evidence = [...(manualQuery ? [manualQuery] : []), ...read, ...fragments].slice(0, 100);
      let year = candidate.vintage;
      if (lines.length) year = labelVintage139(lines);
      setVintage(year);
      if (!evidence.length) { setDecision({ mode: 'none' }); setNotice('No se lee texto en este recorte. Escribe el nombre o la bodega.'); return; }
      const fromLines = manualQuery ? [manualQuery] : globalRecoveryQueries104(candidate.name, evidence, false, year, lines.length ? lines : undefined);
      // 145: a three-letter name («Psi 2023») was never searched (queries need four letters), and the bottle was
      // looked up by whatever else the photo showed. A label line that is one such word, with or without its year,
      // is the wine's name: it is searched when the longer lines leave room.
      // The short name goes first, and a symbol read at the edge of a line («* Psi» for «Ψ Psi») is not part of a query.
      const tidy = (query: string) => query.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '').trim();
      // 160 (video of the 159): the sheet said «# Psi» and offered fifteen unrelated wines while Winerim has PSI: the
      // name the reading settled on is searched as a short name too, not only the lines of the phone's own reading.
      const short = [...new Set([...shortNames145(lines.map(line => line.text)), ...shortNames145([manualQuery ? '' : candidate.name])])].slice(0, 2);
      const literal = manualQuery ? fromLines : [...new Map([...short, ...fromLines.map(tidy)].filter(query => query.length >= 3).map(query => [query.toLowerCase(), query])).values()].slice(0, 2);
      const client = createGlobalCatalogue103();
      const found = await searchCandidates286(evidence, literal, year, query => client.searchProposals(query, controller.signal), lines);
      if (!active()) return;
      setDecision(found.decision); setUnasked204(found.decision.mode === 'none' && Boolean(found.unavailable));
      // 139: only the automatic search of a fresh reading may link; a typed search or a hand-corrected identity never does.
      const clear = autoLink ? autoLink139({ source: manualQuery ? 'typed-search' : candidate.source === 'manual' ? 'manual-correction' : 'fresh-read',
        text: read, candidates: found.ranked, vintage: year }) : null;
      if (clear) { auto = { picked: clear, resume: { decision: found.decision, vintage: year } }; setLinking(true); }
      setNotice(found.decision.mode !== 'none'
        // 146: with a wine on screen the notice only worried («Algunas búsquedas no se han completado» above the right wine).
        ? ''
        : found.unavailable ? 'No podemos conectar con Winerim, así que no sabemos si tiene este vino. Vuelve a intentarlo cuando tengas conexión.'
          // 178 (first-time walk): «candidatos con el texto leído» over an empty search box. The name as it was read now
          // waits in the box, so a misread name is corrected there and searched again.
          : 'No hemos encontrado este vino en Winerim. Si el nombre está mal leído, corrígelo aquí y busca.');
      if (found.decision.mode === 'none' && !found.unavailable && !manualQuery) {
        // 178: the box starts with what was read, so the person corrects a letter instead of typing it all. A reading with no name yet uses the tallest line of the label.
        const read178 = isPendingLocalIdentity109(candidate) ? labelName156(reading?.lines) : candidate.name;
        if (read178) setTyped(current => { if (current) return current; prefill178.current = read178.slice(0, 100); return prefill178.current; });
      }
    } catch { if (active()) setNotice('No se ha podido consultar Winerim. Puedes reintentar; tu vino no ha cambiado.'); }
    finally { finish(); }
    // 139: finish() released the search, so the tap's own path can run for the clear label.
    if (auto) { await choose(auto.picked, auto.resume); setLinking(false); }
  };
  const choose = async (picked: Candidate286, auto?: CandidateResume139) => {
    const job = start(); if (!job) return;
    const { controller, active, finish } = job;
    setStep(2);
    setNotice('Comprobando la ficha en Winerim…');
    try {
      // 139: the year state of this render is stale right after the search; the automatic path carries its own.
      const bottle = auto ? auto.vintage : vintage;
      const manual: WineCandidate = { ...candidate, name: picked.name, producer: picked.row.winery,
        vintage: picked.row.vintage == null ? bottle : Number(picked.row.vintage),
        region: null, country: null, grapes: [], alcohol: null, inferredFields: [],
        evidence: [auto ? 'Referencia enlazada por el texto leído en la etiqueta' : 'Referencia elegida por el usuario'],
        uncertaintyReasons: [], source: 'manual', canonicalId: null, originalSheet: null, globalRecord: null, masterRecord: null,
        sensoryAttributes: null, affinity: null };
      // Winerim's master reference carries the 0-5 taste values; the public store
      // sheet is the fallback without a session or when the master has no unique match.
      if (ownerId) {
        const master = await resolveMasterCandidate259(manual, invoke, controller.signal, 8000, profile);
        if (!active()) return;
        if (master.status === 'reference-ready') { setNotice(''); current.current.onConfirmed(master.candidate, auto); return; }
      }
      const result = await createGlobalCatalogue103().confirmSelection(manual, picked.row, controller.signal);
      if (!active()) return;
      if ('wine' in result) { setNotice(''); current.current.onConfirmed(applyGlobalCatalogue103(manual, profile, result.wine, true), auto); }
      else setNotice('No hemos podido verificar esa ficha. Tu vino no ha cambiado.');
    } catch { if (active()) setNotice('No se ha podido consultar Winerim. Tu vino no ha cambiado.'); }
    finally { finish(); }
  };
  const findLatest = useRef(find); findLatest.current = find;
  const autoStarted = useRef(false);
  useEffect(() => {
    // 139: a list reopened with «Cambiar» is already here; searching again would only repeat the wait.
    if (!disabled && !autoStarted.current && !resume) { autoStarted.current = true; void findLatest.current(); }
    return () => { autoStarted.current = false; };
  }, [disabled, contextKey, resume]);

  const card = (value: Candidate286, action: string) => {
    const photo = safeWineImageUrl98(value.row.photo);
    const tile = <span className="flex h-[104px] w-[72px] shrink-0 items-center justify-center overflow-hidden rounded-xl bg-stone-100">
      {photo ? <img src={photo} alt="" className="h-full w-full object-contain" referrerPolicy="no-referrer" loading="lazy" /> : <Bottle150 type={value.row.type} />}</span>;
    const words = <span className="min-w-0 flex-1 text-left">
      <span className="block text-[11px] font-semibold uppercase tracking-wide leading-5 text-stone-500">{value.row.winery}</span>
      <span className="block text-base font-semibold leading-6 text-stone-950">{value.name}</span>
      <span className="flex min-w-0 items-center gap-1.5 text-xs leading-5 text-stone-500"><TypeDot150 type={value.row.type} /><span className="min-w-0">{[value.row.type, value.row.region, value.row.vintage].filter(Boolean).join(' · ')}</span></span>
      {value.row.vintage != null && vintage !== null && vintage !== Number(value.row.vintage) && <span className="mt-1 block text-xs leading-5 text-stone-700">Elegirla cambiará tu añada a {value.row.vintage}.</span>}
    </span>;
    // 144: with several candidates the whole card is the button (one tap, as in the search results); the lone
    // candidate keeps its explicit «Sí, es este».
    if (action !== 'Sí, es este') return <li key={value.row.id} className="min-w-0 [overflow-wrap:anywhere]" data-testid="candidate286">
      <button type="button" disabled={disabled || busy} onClick={() => void choose(value)} aria-label={`Es este: ${value.name}, ${value.row.winery}`}
        className={`flex w-full min-w-0 items-center gap-3 p-3 text-left active:bg-stone-50 disabled:opacity-60 ${card150}`}>
        {tile}{words}<ChevronRight aria-hidden="true" className="h-5 w-5 shrink-0 text-stone-400" /></button>
    </li>;
    return <li key={value.row.id} className="min-w-0 space-y-3 rounded-2xl border border-stone-200 bg-white p-3 [overflow-wrap:anywhere]" data-testid="candidate286">
      <div className="flex min-w-0 items-center gap-3">{tile}{words}</div>
      <Button type="button" disabled={disabled || busy} onClick={() => void choose(value)} className="h-auto min-h-11 w-full gap-2 whitespace-normal bg-red-950 py-3 text-white">
        <Check aria-hidden="true" className="h-4 w-4 shrink-0" /> {action}
      </Button>
    </li>;
  };
  const found157 = linking ? [] : decision?.mode === 'one' ? [decision.first] : decision?.mode === 'choose' ? decision.shown : [];
  const rest157 = !linking && decision && decision.mode !== 'none' ? decision.more : [];
  // 157: of the wines found by the label's own text, only those the label really reads like are put forward
  // (labelFit157); the others wait folded. A search the person typed is shown as it came.
  const labelLines157 = reading?.lines.map(line => line.text) ?? [];
  const sift157 = decision?.mode === 'choose' && labelLines157.length > 0 && !typed.trim();
  const fits157 = (value: Candidate286) => labelFit157(labelLines157, value.name, value.row.winery);
  const shown = sift157 ? found157.filter(fits157) : found157;
  const more = sift157 ? [...found157.filter(value => !fits157(value)), ...rest157] : rest157;
  const none157 = sift157 && shown.length === 0 && !linking;
  // 158: only when a reading exists, the person has not typed a search, and no wine was put forward for it.
  const thin158 = Boolean(reading) && (!typed.trim() || typed === prefill178.current) && decision != null && decision.mode !== 'one' && shown.length === 0 && thinLabel158(labelLines157);
  // 150: while the search runs the sheet shows the wait and nothing else (it showed an empty search box and five
  // buttons under it), and the sheet's own title already asks «¿Cuál es tu vino?», so the list does not ask again.
  const searching150 = busy && !decision;
  return <section aria-label="¿Es alguno de estos?" className="min-w-0 space-y-3" data-testid="candidate-recovery286" data-busy150={busy || linking || undefined}>
    {/* 139: a bare spinner for up to a minute said nothing; the shared wait shows the real step. «Cancelar» stays visible. */}
    {busy && <div className="min-w-0 space-y-2">
      <ScanWaiting139 steps={SCAN_STEPS139} current={step} />
      <Button type="button" variant="outline" className="min-h-11 gap-2" onClick={() => {
        pending.current?.abort(); pending.current = null; setBusy(false); setLinking(false); setNotice('Búsqueda cancelada. Tu vino no ha cambiado.');
      }}><X aria-hidden="true" className="h-4 w-4" /> Cancelar</Button>
    </div>}
    {notice && !busy && <p role="status" className="text-sm leading-6 text-stone-700">{notice}</p>}
    {!busy && !linking && thin158 && <div className="min-w-0 rounded-2xl bg-amber-50 p-3" data-testid="back-label158">
      <p className="text-sm font-semibold leading-5 text-amber-950">Esta etiqueta tiene muy poco texto</p>
      <p className="mt-1 text-sm leading-5 text-amber-950/90">Prueba con la contraetiqueta, la de detrás: suele llevar el nombre del vino, la bodega y la zona.</p>
      {onRescan && <Button type="button" variant="outline" disabled={disabled} onClick={onRescan} className="mt-2 h-auto min-h-11 w-full gap-2 whitespace-normal border-amber-300 bg-white py-2 text-amber-950" data-testid="back-label-rescan158">
        <RotateCcw aria-hidden="true" className="h-4 w-4 shrink-0" /> Fotografiar la contraetiqueta</Button>}
    </div>}
    {!busy && none157 && more.length === 0 && <><p role="status" className="text-sm leading-6 text-stone-800" data-testid="candidate-none157">No vemos tu vino entre los de Winerim.</p>
      <KeepUnlisted156 reading={reading} open onSaved={onKept} labelPhoto={labelPhoto} /></>}
    {/* 166 (real iPhone): Winerim had put Remelluri Reserva forward, but it waited folded under «No vemos tu vino» and a
        form to keep the misread name. Wines Winerim does offer come first and open; keeping the label as read waits below. */}
    {!busy && none157 && more.length > 0 && <p role="status" className="text-sm font-semibold leading-6 text-stone-950" data-testid="candidate-maybe166">No estamos seguros de cuál es. ¿Es alguno de estos?</p>}
    {shown.length > 0 && <h3 ref={heading} tabIndex={-1} className={decision?.mode === 'choose' ? 'sr-only' : 'text-base font-semibold text-stone-950 outline-none'}>
      {decision?.mode === 'one' ? '¿Es este tu vino?' : '¿Es alguno de estos?'}</h3>}
    {shown.length > 0 && decision?.mode === 'choose' && <p className="sr-only">Toca el que coincide con tu botella.</p>}
    {shown.length > 0 && <ul className="min-w-0 space-y-2">{shown.map(value => card(value, decision?.mode === 'one' ? 'Sí, es este' : 'Es este'))}</ul>}
    {more.length > 0 && <details open={none157 || undefined} className="min-w-0 border-t border-stone-200 pt-2">
      <summary className="flex min-h-11 cursor-pointer items-center text-sm font-medium">
        {decision?.mode === 'one' ? `No es este: ver otros candidatos (${more.length})` : none157 ? `Ver vinos parecidos de Winerim (${more.length})` : `Ver más candidatos (${more.length})`}
      </summary>
      <ul className="min-w-0 space-y-2">{more.map(value => card(value, 'Es este'))}</ul>
    </details>}
    {!busy && none157 && more.length > 0 && <KeepUnlisted156 reading={reading} onSaved={onKept} labelPhoto={labelPhoto} />}
    {!searching150 && <form className="min-w-0 space-y-2 rounded-2xl bg-stone-100 p-3 [html.matchrim-accessibility-text_&]:p-[10px]" onSubmit={event => {
      event.preventDefault(); const query = typed.trim(); if (query.length >= 2) void find(query);
    }}>
      <label htmlFor="candidate-search286" className="text-sm font-medium text-stone-800">
        {shown.length ? '¿No está? Busca por nombre o bodega' : 'Busca por nombre o bodega'}</label>
      <div className="flex min-w-0 gap-2 [html.matchrim-accessibility-text_&]:flex-wrap">
        <Input id="candidate-search286" value={typed} maxLength={100} disabled={disabled}
          onChange={event => setTyped(event.target.value)} className="min-h-11 min-w-0 flex-1 bg-white [html.matchrim-accessibility-text_&]:basis-full" autoComplete="off" />
        <Button type="submit" variant="outline" disabled={disabled || busy || typed.trim().length < 2} className="min-h-11 gap-2 bg-white font-semibold text-red-900">
          <Search aria-hidden="true" className="h-4 w-4" /> Buscar
        </Button>
      </div>
    </form>}
    {!busy && decision?.mode === 'none' && <Button type="button" variant="outline" disabled={disabled} onClick={() => void find()}
      className="h-auto min-h-11 w-full gap-2 whitespace-normal py-3"><BookOpen aria-hidden="true" className="h-4 w-4 shrink-0" /> {unasked204 ? 'Volver a intentarlo' : 'Buscar otra vez con lo que pone la etiqueta'}</Button>}
    {!busy && !linking && decision && !none157 && <KeepUnlisted156 reading={reading} open={decision.mode === 'none' && !unasked204} unasked204={unasked204} onSaved={onKept} labelPhoto={labelPhoto} />}
    {!busy && !linking && decision && !unasked204 && <PilotFeedback130 label="Pedir a Winerim que añada este vino"
      context={{ where: 'candidatos', read: reading?.lines.map(line => line.text) ?? candidate.evidence,
        shown: [...shown, ...more].slice(0, 5).map(value => `${value.name} (${value.row.winery})`), searched: typed }} />}
  </section>;
};
