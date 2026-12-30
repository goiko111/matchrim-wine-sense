import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, ChevronRight, FileText, Link2, Loader2, QrCode, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { importRestaurantUrl91, inspectRestaurantFile, renderRestaurantPage } from '@/utils/restaurantDocuments91';
import { invokeEdgeFunction } from '@/utils/invokeEdgeFunction';
import { listLink210, type ListLink210 } from '@/utils/listLink210';
import { ListError210, readWinerimList210, type WinerimList210 } from '@/utils/winerimList210';
import { webLine210 } from '@/utils/webList210';
import type { MenuScanWine } from '@/utils/wineMenuScan';
import { parseRestaurantRead91, RESTAURANT_MAX_ROWS181 } from '../../supabase/functions/_shared/matchrim-restaurant91';

// 210: the list behind a QR or a link. Of a restaurant with Winerim it comes whole and exact; of the others, its PDF or its page is read as a photo is.
export const PDF_PAGES210 = 4, PDF_MOST210 = 24;
type Pdf210 = { file: File; pages: number };
type State210 = { busy: string | null; error: string; links: { url: string; label: string }[]; pdf: Pdf210 | null };
const NONE: State210 = { busy: null, error: '', links: [], pdf: null };
/** What is said of a PDF of the phone that cannot be opened. */
export const pdfSaid210 = (error: unknown): string => { const code = (error as { code?: unknown } | null)?.code;
  return `${code === 'file_size_limit' ? 'Ese PDF pesa más de 25 MB.' : code === 'pdf_page_limit' ? 'Ese PDF tiene más de 50 páginas.' : code === 'password_pdf' ? 'Ese PDF tiene contraseña.' : 'No se ha podido abrir ese PDF.'} Haz una captura de la página de los vinos y tráela con «Elegir de galería».`; };
const said = (error: unknown, host: string | null): string => {
  if (error instanceof ListError210) return error.code === 'not-found' ? 'No encontramos esa carta. Comprueba que el enlace está completo.' : error.code === 'empty' ? 'Esa carta no tiene ahora mismo ningún vino publicado.' : 'No se ha podido abrir la carta. Comprueba tu conexión y vuelve a intentarlo.';
  const code = String((error as { errorCode?: unknown; code?: unknown } | null)?.errorCode ?? (error as { code?: unknown } | null)?.code ?? ''), message = error instanceof Error ? error.message : '';
  if (code === 'unauthorized') return 'Tu sesión ha caducado. Inicia sesión y vuelve a intentarlo.';
  if (/^(?:load failed|failed to fetch|network|the (?:network|internet|request)|a server with|could not connect)/i.test(message)) return 'No se ha podido conectar. Comprueba tu conexión y vuelve a intentarlo.';
  if (code === 'rate_limited') return 'Se ha alcanzado el límite de lecturas. Inténtalo más tarde.';
  return `No se ha podido leer la carta desde ${host ?? 'esa web'}. Ábrela en el navegador, haz una captura de los vinos y tráela con «Elegir de galería».`;
};
const wineWords = /vino|wine|bodega|cava|sommelier|beb/i;

export const useListLink210 = ({ userId, onWinerim, onLines, onPages }: { userId: string | null; onWinerim: (list: WinerimList210) => void; onLines: (lines: MenuScanWine[], host: string, more: boolean) => void; /** Photos or pages, to be read as those of the camera. */ onPages: (files: File[]) => void }) => {
  const [state, setState] = useState<State210>(NONE), running = useRef<AbortController | null>(null), out = useRef({ onWinerim, onLines, onPages }); out.current = { onWinerim, onLines, onPages };
  const cancel = useCallback(() => { running.current?.abort(); running.current = null; setState(NONE); }, []);
  useEffect(() => () => { running.current?.abort(); }, []);
  useEffect(() => cancel(), [userId, cancel]);
  const run = async (busy: string, host: string | null, work: (signal: AbortSignal) => Promise<Partial<State210> | null>, words = said) => {
    running.current?.abort(); const mine = running.current = new AbortController(); setState({ ...NONE, busy });
    try { const next = await work(mine.signal); if (running.current === mine) setState({ ...NONE, ...next }); }
    catch (error) { if (running.current === mine) setState({ ...NONE, error: words(error, host) }); }
    finally { if (running.current === mine) running.current = null; }
  };
  const readText = async (text: string, host: string, signal: AbortSignal) => {
    setState(current => ({ ...current, busy: `Leyendo la carta de ${host}…` }));
    const pageId = 'web210', raw = await invokeEdgeFunction<unknown>('restaurant-workspace91', { operation: 'read', kind: 'wine', pageId, clientRules180: true, rowLimit181: true, text }, signal);
    if (signal.aborted) return null;
    const read = parseRestaurantRead91(raw, 'wine', pageId, RESTAURANT_MAX_ROWS181), lines = read.rows.flatMap(row => webLine210(row) ?? []);
    if (!lines.length) return { error: `En esa página de ${host} no vemos vinos. Busca en su web la carta de vinos y pega ese enlace.` };
    out.current.onLines(lines, host, read.partial); return null;
  };
  const open = (value: string | ListLink210, page = false) => {
    const link = typeof value === 'string' ? listLink210(value) : value;
    if (!link) { setState({ ...NONE, error: 'Ese enlace no lleva a la carta de un restaurante. Cópialo entero, como sale en su web.' }); return; }
    if (link.kind === 'winerim') { void run('Abriendo la carta…', null, async signal => { const list = await readWinerimList210(link.slug, signal); if (!signal.aborted) out.current.onWinerim(list); return null; }); return; }
    if (!userId) { setState({ ...NONE, error: 'Para leer la carta de esa web hay que iniciar sesión.' }); return; }
    void run(`Abriendo ${link.host}…`, link.host, async signal => {
      const result = await importRestaurantUrl91(link.url, (body, inner) => invokeEdgeFunction('restaurant-import91', body, inner), signal); if (signal.aborted) return null;
      if (result.kind === 'file') { const info = await inspectRestaurantFile(result.file, signal); if (signal.aborted) return null;
        if (info.pageCount > 1) return { pdf: { file: result.file, pages: info.pageCount } };
        const image = await renderRestaurantPage(result.file, 1, signal); if (!signal.aborted) out.current.onPages([image]); return null; }
      // A page with several lists behind it (food, wines, desserts) asks which one; the one with the wines goes first.
      const links = [...result.links].sort((a, b) => Number(wineWords.test(`${b.label} ${b.url}`)) - Number(wineWords.test(`${a.label} ${a.url}`))).slice(0, 8);
      if (!page && links.length) return { links: [...links, ...(result.text.trim().length > 200 ? [{ url: '', label: 'Los vinos están en esta misma página' }] : [])].map(item => ({ ...item, url: item.url || link.url })) };
      return result.text.trim() ? readText(result.text, link.host, signal) : { error: said(null, link.host) }; });
  };
  // 211: a PDF that comes from outside: its pages are chosen; with only one there is nothing to choose.
  const openFile = (load: (signal: AbortSignal) => Promise<File>) => void run('Abriendo el PDF…', null, async signal => {
    const file = await load(signal), { pageCount } = await inspectRestaurantFile(file, signal); if (signal.aborted) return null; if (pageCount > 1) return { pdf: { file, pages: pageCount } };
    const image = await renderRestaurantPage(file, 1, signal); if (!signal.aborted) out.current.onPages([image]); return null; }, pdfSaid210);
  return { ...state, open, openFile, cancel, showPdf: (pdf: Pdf210) => setState({ ...NONE, pdf }) };
};
export type ListLinkState210 = ReturnType<typeof useListLink210>;

export const SaidLink210 = ({ link }: { link: ListLinkState210 }) => <>
  {link.busy && <div role="status" className="flex min-h-12 min-w-0 items-center gap-3 rounded-xl bg-stone-50 px-3 py-2 text-sm text-stone-800" data-testid="list-link-busy210"><Loader2 aria-hidden="true" className="h-5 w-5 shrink-0 animate-spin text-red-900" /><span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{link.busy}</span>
    <button type="button" className="min-h-11 shrink-0 text-sm font-semibold text-red-900 underline underline-offset-4" onClick={link.cancel}>Parar</button></div>}
  {link.error && <p role="alert" className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-sm leading-5 text-amber-950 [overflow-wrap:anywhere]" data-testid="list-link-error210">{link.error}</p>}
  {link.links.length > 0 && <div className="min-w-0" data-testid="list-link-choices210"><p className="text-sm font-semibold text-stone-950">¿Cuál es la carta de vinos?</p>
    <ul className="mt-1 divide-y divide-stone-100">{link.links.map((item, index) => <li key={`${item.url}${index}`}><button type="button" className="flex min-h-12 w-full min-w-0 items-center gap-2 py-2 text-left text-sm font-medium text-red-900" onClick={() => link.open(item.url, index === link.links.length - 1 && /misma página/.test(item.label))}>
      <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{item.label}</span><ChevronRight aria-hidden="true" className="h-4 w-4 shrink-0" /></button></li>)}</ul></div>}
</>;

/** Under the camera buttons: the link, for whoever has it. The QR itself is photographed with the same button as the list. */
export const ListLinkForm210 = ({ link, quiet = false }: { link: ListLinkState210; /** 211: what is being opened is said somewhere else. */ quiet?: boolean }) => {
  const [value, setValue] = useState('');
  return <div className="mt-4 min-w-0 space-y-3 border-t border-stone-200 pt-4" data-testid="list-link210">
    <div className="flex min-w-0 items-start gap-2"><QrCode aria-hidden="true" className="mt-[2px] h-5 w-5 shrink-0 text-red-900 [html.matchrim-accessibility-text_&]:hidden" /><p className="min-w-0 text-sm leading-5 text-stone-700"><span className="font-semibold text-stone-950">¿La carta está en un QR?</span> Hazle una foto y la abrimos. También puedes pegar su enlace:</p></div>
    <form className="flex min-w-0 gap-2 [html.matchrim-accessibility-text_&]:flex-col" onSubmit={event => { event.preventDefault(); (document.activeElement as HTMLElement | null)?.blur(); if (value.trim()) link.open(value); }}>
      <Input type="text" inputMode="url" autoCapitalize="none" autoCorrect="off" spellCheck={false} autoComplete="off" maxLength={2000} value={value} onChange={event => setValue(event.target.value)} aria-label="Enlace de la carta" placeholder="Pega el enlace" className="h-auto min-h-12 min-w-0 flex-1 bg-white text-base" data-testid="list-link-input210" />
      <Button type="submit" variant="outline" disabled={!value.trim() || Boolean(link.busy)} className="h-auto min-h-12 shrink-0 gap-2 whitespace-normal border-slate-300 bg-white text-slate-950" data-testid="list-link-open210"><Link2 aria-hidden="true" className="h-4 w-4 shrink-0" />Abrir</Button>
    </form>
    {!quiet && <SaidLink210 link={link} />}
  </div>;
};
/** Over the photo that has a QR. The photo can still be read: the QR may be of something else. */
export const PhotoCode210 = ({ code, link, quiet = false }: { code: ListLink210; link: ListLinkState210; quiet?: boolean }) => <div className="min-w-0 space-y-3 rounded-2xl bg-emerald-50 p-4 ring-1 ring-emerald-200" data-testid="menu-code210">
  <div role="status" className="flex min-w-0 items-start gap-3"><QrCode aria-hidden="true" className="mt-[2px] h-6 w-6 shrink-0 text-emerald-900 [html.matchrim-accessibility-text_&]:hidden" /><p className="min-w-0 text-sm leading-5 text-emerald-950"><span className="block text-base font-semibold">{code.kind === 'winerim' ? 'Este QR abre la carta entera' : 'Hay un QR en la foto'}</span>
    {code.kind === 'winerim' ? 'Con los vinos que publica el restaurante, sin leer la foto.' : <span className="[overflow-wrap:anywhere]">Lleva a {code.host}. Si es la carta, la abrimos desde ahí.</span>}</p></div>
  {(quiet || !link.busy) && <Button type="button" className="matchrim-pressable h-auto min-h-12 w-full gap-2 whitespace-normal bg-red-900 text-white hover:bg-red-800" onClick={() => link.open(code)} data-testid="menu-code-open210">Abrir la carta del QR</Button>}
  {!quiet && <SaidLink210 link={link} />}
</div>;

/** Which pages of a PDF have the wines: only the first one was read, without saying so. */
export const PdfPages210 = ({ pdf, onRead, onCancel }: { pdf: Pdf210; onRead: (files: File[]) => void; onCancel: () => void }) => {
  const shown = Math.min(pdf.pages, PDF_MOST210), few = pdf.pages <= PDF_PAGES210;
  const [views, setViews] = useState<Record<number, { file: File; url: string } | null>>({}), [picked, setPicked] = useState<number[]>(() => few ? Array.from({ length: shown }, (_, index) => index + 1) : []), urls = useRef<string[]>([]);
  useEffect(() => { const controller = new AbortController(), mine = urls.current;
    void (async () => { for (let page = 1; page <= shown && !controller.signal.aborted; page += 1) { const file = await renderRestaurantPage(pdf.file, page, controller.signal).catch(() => null); if (controller.signal.aborted) return;
      if (!file) setPicked(current => current.filter(item => item !== page)); // a page that cannot be drawn does not hold the others
      const url = file && URL.createObjectURL(file); if (url) mine.push(url); setViews(current => ({ ...current, [page]: file && url ? { file, url } : null })); } })();
    return () => { controller.abort(); mine.splice(0).forEach(url => URL.revokeObjectURL(url)); }; }, [pdf, shown]);
  const none = Array.from({ length: shown }, (_, index) => views[index + 1]).every(view => view === null), top = useRef<HTMLElement>(null);
  // With a list already on screen it opens above, out of sight.
  useEffect(() => { const timer = window.setTimeout(() => top.current?.scrollIntoView({ block: 'start' }), 60); return () => window.clearTimeout(timer); }, []);
  const ready = picked.length > 0 && picked.every(page => views[page]), full = picked.length >= PDF_PAGES210;
  return <section ref={top} className="min-w-0 scroll-mt-24 space-y-3 text-left" aria-labelledby="pdf-pages210" data-testid="pdf-pages210">
    <div className="flex min-w-0 items-start gap-3"><h2 id="pdf-pages210" className="min-w-0 flex-1 text-lg font-bold leading-6 text-slate-950">{few ? `El PDF tiene ${pdf.pages} páginas` : '¿En qué páginas están los vinos?'}</h2><button type="button" aria-label="Cerrar el PDF" className="-mr-2 -mt-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-stone-700" onClick={onCancel}><X aria-hidden="true" className="h-5 w-5" /></button></div>
    <p className="text-sm leading-5 text-slate-600">{few ? 'Quita las que no tengan vinos.' : `El PDF tiene ${pdf.pages}. Toca hasta ${PDF_PAGES210}, las de los vinos que te interesen.`}{pdf.pages > shown ? ` Aquí salen las ${shown} primeras.` : ''}</p>
    <ul className="grid min-w-0 grid-cols-3 gap-2 [html.matchrim-accessibility-text_&]:grid-cols-2">{Array.from({ length: shown }, (_, index) => index + 1).map(page => { const on = picked.includes(page), view = views[page];
      return <li key={page} className="min-w-0"><button type="button" aria-pressed={on} aria-label={`Página ${page}`} disabled={view === null || (!on && full)} data-page210={page} onClick={() => setPicked(current => on ? current.filter(item => item !== page) : [...current, page].sort((a, b) => a - b))}
        className={`relative flex aspect-[3/4] w-full min-w-0 items-center justify-center overflow-hidden rounded-xl bg-white disabled:opacity-50 ${on ? 'ring-[3px] ring-red-900' : 'ring-1 ring-stone-300'}`}>
        {view ? <img src={view.url} alt="" className="h-full w-full object-cover object-top" /> : view === null ? <span className="px-1 text-xs text-stone-600">No se puede ver</span> : <FileText aria-hidden="true" className="h-6 w-6 animate-pulse text-stone-400" />}
        <span aria-hidden="true" className={`absolute bottom-1 left-1 flex h-[26px] min-w-[26px] items-center justify-center rounded-full px-1 text-[13px] font-semibold ${on ? 'bg-red-900 text-white' : 'bg-white/90 text-stone-900 ring-1 ring-stone-300'}`}>{on ? <Check style={{ width: 16, height: 16 }} /> : page}</span></button></li>; })}</ul>
    {none && <p role="alert" className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-sm leading-5 text-amber-950" data-testid="pdf-none210">{pdfSaid210(null)}</p>}
    <Button type="button" disabled={!ready} className="matchrim-pressable h-auto min-h-12 w-full whitespace-normal bg-red-900 text-white hover:bg-red-800" data-testid="pdf-read210" onClick={() => onRead(picked.map(page => views[page]!.file))}>{picked.length === 0 ? 'Elige alguna página' : !ready ? 'Preparando las páginas…' : picked.length === 1 ? 'Leer esa página' : `Leer las ${picked.length} páginas`}</Button>
  </section>;
};
