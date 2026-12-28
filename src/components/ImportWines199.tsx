import { newId201 } from '@/utils/newId201';
import { useEffect, useMemo, useRef } from 'react';
import { FileUp, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ratedWinesChanged168 } from '@/hooks/useRatedWines157';
import { countImport199, keepImport199, lastImport199, loadMine199, saveImport199, undoImport199 } from '@/services/saveImport199';
import { STATES202 } from '@/utils/ownScore202';
import { import199, setImport199, useImport199, type Fail199, type Loose199 } from '@/utils/importState199';
import { columns199, drafts199, fresh199, merge199, MOST199, readFiles199, row199, scale199, winesIn199, type Draft199, type Field199, type Mine199, type Where199 } from '@/utils/importWines199';

const rating202 = (wine: Draft199) => { const own = wine.own ?? { state: wine.rating, score: null }, label = STATES202.find(({ state }) => state === own.state)?.label; return own.score ? `${label}, ${own.score.value}` : label; };
const SCALE = { 5: ['4 estrellas', '3 y media', '3'], 10: ['un 8', 'un 7', 'un 6'], 20: ['16 puntos', '14', '12'], 100: ['90 puntos', '85', '80'] } as const;
const ASKED: ReadonlyArray<[Field199, string]> = [['name', 'Vino'], ['producer', 'Bodega'], ['vintage', 'Añada'], ['rating', 'Mi valoración'], ['note', 'Mis apuntes'], ['quantity', 'Botellas en casa'], ['region', 'Zona']];
const FAILED: Record<Fail199, string> = { empty: 'Ese archivo no trae una lista de vinos.', excel: 'Es un archivo de Excel o de Numbers. Ábrelo, expórtalo como CSV y elige ese.', zip: 'No hemos podido abrir ese .zip. Tócalo en Archivos para descomprimirlo y elige el archivo de dentro.', big: 'Ese archivo es demasiado grande para ser una lista de vinos.',
  net: 'Hace falta conexión para ver qué vinos tienes ya. No se ha cambiado nada.' };
const some = (count: number, one = 'vino', many = 'vinos') => `${count.toLocaleString('es-ES')} ${count === 1 ? one : many}`;
const picker = 'block min-h-[48px] w-full min-w-0 rounded-xl border border-stone-300 bg-white px-3 text-base text-stone-900 [html.matchrim-accessibility-text_&]:px-[8px] [html.matchrim-accessibility-text_&]:text-[13px]';
const main = 'min-h-[48px] w-full rounded-full bg-red-900 px-4 py-2 text-base font-semibold text-white', other = 'min-h-[48px] w-full rounded-full border border-stone-300 bg-white px-4 py-2 text-base font-semibold text-stone-800', quiet = 'min-h-[44px] text-left text-sm font-semibold text-stone-600 underline underline-offset-2';

export const openImport199 = (ownerId: string) => { const { step } = import199(ownerId); setImport199(ownerId, { open: true, ...(step.at === 'undone' || step.at === 'none' || step.at === 'failed' ? { step: { at: 'idle' } } : {}) }); window.scrollTo(0, 0); };
/** At the foot of Mis vinos, for whoever looks for it there; also in «+». */
export const ImportLink199 = ({ ownerId }: { ownerId: string }) => <div className="mt-6 border-t border-stone-200 pt-3"><button type="button" data-testid="import-link199" onClick={() => openImport199(ownerId)}
  className="flex min-h-[44px] w-full items-center gap-2 text-left text-sm font-semibold text-red-900"><FileUp aria-hidden="true" className="shrink-0" style={{ width: 18, height: 18 }} />Traer mis vinos de Vivino, de otra app o de una hoja</button></div>;

/** 199: the wines the person keeps in Vivino, in CellarTracker, in a spreadsheet or in this app's own file. */
export const ImportWines199 = ({ ownerId, onChanged }: { ownerId: string; onChanged: () => void }) => {
  const navigate = useNavigate(), input = useRef<HTMLInputElement>(null), title = useRef<HTMLHeadingElement>(null), job = useImport199(ownerId), { step, tables, columns, mine, loose, going } = job, put = (change: Parameters<typeof setImport199>[1]) => setImport199(ownerId, change);
  const shown = job.open || !['idle', 'undone', 'none', 'failed'].includes(step.at);
  const was = useRef({ shown, at: step.at });
  useEffect(() => { const before = was.current; was.current = { shown, at: step.at };
    // Whoever started it may be on another screen by now: the list that is refreshed is the one being looked at.
    if ((before.at === 'saving' && ['saved', 'cut'].includes(step.at)) || (before.at === 'undoing' && ['undone', 'stuck'].includes(step.at))) onChanged();
    if (shown && !before.shown) title.current?.focus({ preventScroll: true });
    // With the largest text it opened under the tabs, out of sight: «no pasa nada». What ends by itself does not move the page.
    if (!shown || (before.shown && (before.at === step.at || before.at === 'saving'))) return;
    const top = title.current?.getBoundingClientRect().top ?? 0; if (top < 0 || top > window.innerHeight / 2) title.current?.scrollIntoView({ block: 'start' }); }, [shown, step.at]); // eslint-disable-line react-hooks/exhaustive-deps
  const all = useMemo(() => merge199(tables.map((table, index) => drafts199(table, columns[index]))), [tables, columns]);
  const read = useMemo(() => { const { fresh, had } = fresh199(all, mine), unsaid = fresh.filter(wine => !wine.where), put = loose || (all.some(wine => wine.where) ? 'skip' : 'wishlist');
    const list = fresh.flatMap((wine): Array<[Draft199, Where199]> => wine.where ? [[wine, wine.where]] : put === 'skip' ? [] : [[wine, put]]); return { had, unsaid, put, list: list.slice(0, MOST199), more: Math.max(0, list.length - MOST199) }; }, [all, mine, loose]);
  if (!shown) return null;
  const pick = async (files: File[]) => { if (!files.length) return; const mark = files.map(file => `${file.name}:${file.size}`).sort().join('|'), stale = () => import199(ownerId).files !== mark || import199(ownerId).step.at !== 'reading'; put({ step: { at: 'reading' }, loose: '', tables: [], columns: [], going: [], id: '', files: mark });
    const result = await readFiles199(files).catch(() => ({ ok: false as const, why: 'empty' as const })); if (stale()) return; if (result.ok === false) { put({ step: { at: 'failed', why: result.why } }); return; }
    const kept = winesIn199(result.tables); let have: Mine199[]; try { have = await loadMine199(ownerId); } catch { if (!stale()) put({ step: { at: 'failed', why: 'net' } }); return; } if (stale()) return; put({ tables: kept, columns: kept.map(columns199), mine: have, step: { at: 'seen' } }); };
  // Nobody knows how much of the last hundred arrived when it is cut: before going on, what is there is looked at.
  const missing = (list: Array<[Draft199, Where199]>, have: readonly Mine199[]) => { const left = new Set(fresh199(list.map(([wine]) => wine), have).fresh); return list.filter(([wine]) => left.has(wine)); };
  const save = async () => { const before = import199(ownerId); if (before.step.at !== 'seen' && before.step.at !== 'cut') return; // a double tap
    const first = before.step.at === 'seen', last = lastImport199(ownerId), id = first ? last && last.files === before.files.slice(0, 400) && !last.done ? last.id : newId201() : before.id; let whole = first ? read.list : before.going, list = whole;
    put({ step: { at: 'saving', done: 0, total: whole.length }, going: whole, id });
    // Looked at now, also the first time: one of them may have been saved meanwhile with the camera or on another device.
    try { const have = await loadMine199(ownerId); list = missing(whole, have); if (first) { put({ mine: have, going: list }); whole = list; } } catch { put({ step: first ? { at: 'cut', left: whole.length } : before.step }); return; }
    if (first && !list.length) { put({ step: { at: 'seen' } }); return; }
    keepImport199(ownerId, { id, files: before.files, done: false }); const start = whole.length - list.length, now = Date.now(); put({ step: { at: 'saving', done: start, total: whole.length } });
    const result = await saveImport199(list.map(([wine, where], index) => row199(wine, ownerId, where, new Date(now - index * 1000).toISOString(), id)), done => put({ step: { at: 'saving', done: start + done, total: whole.length } }));
    const have = result.cut ? await loadMine199(ownerId).catch(() => null) : null, left = result.cut ? have ? missing(whole, have).length : -1 : 0;
    if (!left) keepImport199(ownerId, { id, files: before.files, done: true }); put({ step: left ? { at: 'cut', left } : { at: 'saved', count: whole.length - result.had } }); ratedWinesChanged168(); };
  const undo = async () => { const id = import199(ownerId).id; put({ step: { at: 'undoing' } }); const done = await undoImport199(ownerId, id); if (done) keepImport199(ownerId, null); put({ step: { at: done ? 'undone' : 'stuck' }, ...(done ? { going: [], tables: [], columns: [], id: '' } : {}) }); ratedWinesChanged168(); };
  // At once or days later: how many there are is asked, and said, before taking them away with what was noted on them since.
  const look = async (id: string) => { put({ step: { at: 'looking' }, id }); const count = await countImport199(ownerId, id); if (count === 0) keepImport199(ownerId, null); put({ step: count === null ? { at: 'failed', why: 'net' } : count ? { at: 'sure', count } : { at: 'none' } }); };
  const choose = (table: number, field: Field199, value: string) => put({ loose: '', columns: columns.map((item, index) => index === table ? { ...item, [field]: value === '' ? undefined : [Number(value)] } : item) });
  const close = () => { put({ open: false, step: { at: 'idle' }, tables: [], columns: [], going: [] }); };
  const last = ['idle', 'failed'].includes(step.at) ? lastImport199(ownerId) : null, busy = ['reading', 'saving', 'undoing', 'looking'].includes(step.at);
  const known = tables.length > 0 && columns.some(item => item.name), scored = tables.flatMap((table, index) => columns[index].rating && read.list.some(([wine]) => wine.rating) ? [scale199(table, columns[index])] : [])[0];
  const tally = ([['tasted', 'probado', 'probados'], ['collection', 'en casa', 'en casa'], ['wishlist', 'por probar', 'por probar']] as const).flatMap(([where, one, many]) => { const count = read.list.filter(item => item[1] === where).length; return count ? [some(count, one, many)] : []; }).join(' · ');
  return <section className="space-y-3 rounded-2xl bg-white p-4 text-base leading-6 text-stone-800 shadow-sm [html.matchrim-accessibility-text_&]:p-[12px]" data-testid="import-wines199" aria-label="Traer mis vinos">
    <input ref={input} type="file" multiple className="sr-only" tabIndex={-1} aria-hidden="true" accept=".csv,.tsv,.txt,.zip,.xlsx,.xls,.numbers,text/csv,text/plain,application/zip" onChange={event => { const files = [...(event.target.files ?? [])]; event.target.value = ''; void pick(files); }} />
    <div className="flex items-start justify-between gap-2"><h2 ref={title} tabIndex={-1} className="min-w-0 scroll-mt-[calc(var(--matchrim-safe-top)+16px)] text-lg font-semibold leading-7 text-stone-950 outline-none">{step.at !== 'seen' ? 'Traer mis vinos' : !known ? 'No sabemos qué columna es el vino' : all.length ? `${some(all.length)} en ${tables.length > 1 ? `${tables.length} archivos` : 'tu archivo'}` : 'No hay ningún vino en ese archivo'}</h2>
      {!busy && step.at !== 'cut' && step.at !== 'stuck' && <button type="button" aria-label="Cerrar traer mis vinos" onClick={close} className="-mr-2 -mt-2 flex h-[44px] w-[44px] shrink-0 items-center justify-center text-stone-600"><X aria-hidden="true" style={{ width: 20, height: 20 }} /></button>}</div>
    {['idle', 'reading', 'failed', 'undone', 'none', 'looking'].includes(step.at) ? <>
      <p role="status">{step.at === 'reading' ? 'Leyendo tus vinos…' : step.at === 'looking' ? 'Mirando cuáles trajiste…' : step.at === 'failed' ? FAILED[step.why] : step.at === 'undone' ? 'Hecho: los vinos de ese archivo ya no están. Los que ya tenías siguen igual.' : step.at === 'none' ? 'De los que trajiste de un archivo ya no queda ninguno.' : 'De Vivino, de CellarTracker, de una hoja o del archivo que sacas de Matchrim. Primero ves lo que hemos entendido: no se guarda nada hasta que digas que sí.'}</p>
      <button type="button" className={`${main} disabled:opacity-60`} data-testid="import-pick199" disabled={busy} onClick={() => input.current?.click()}>{step.at === 'failed' ? 'Elegir otro archivo' : 'Elegir el archivo'}</button>
      <details className="text-sm leading-6 text-stone-700"><summary className="flex min-h-[44px] cursor-pointer items-center font-semibold text-stone-600 underline underline-offset-2">Cómo sacarlos de Vivino</summary>
        <ol className="mb-2 list-decimal space-y-1 pl-5"><li>En un ordenador, entra en vivino.com con tu cuenta.</li><li>Toca tu foto › Settings › Account Management › Start an export.</li><li>Te da un archivo .zip. Pásalo a este iPhone (correo, AirDrop o iCloud) y elígelo aquí tal cual.</li></ol>
        <p className="mb-2">De una hoja de cálculo vale cualquiera con una columna «Vino», guardada como CSV.</p></details>
      {last && <button type="button" className={quiet} data-testid="import-last199" onClick={() => void look(last.id)}>Quitar los vinos que trajiste de un archivo</button>}</>
    : step.at === 'seen' ? <>
      {read.more > 0 && <p>De una vez caben {MOST199.toLocaleString('es-ES')}. Los otros {read.more.toLocaleString('es-ES')} los puedes traer después con el mismo archivo.</p>}
      {read.had > 0 && <p>{read.had === all.length ? 'Ya los tienes todos en Mis vinos.' : read.had === 1 ? 'Uno ya lo tienes: se queda como está.' : `${read.had.toLocaleString('es-ES')} ya los tienes: se quedan como están.`}</p>}
      {read.unsaid.length > 0 && <label className="block space-y-1"><span className="block">{!all.some(wine => wine.where) ? 'El archivo no dice si los has probado. ¿Dónde los ponemos?' : `${some(read.unsaid.length, 'vino está', 'vinos están')} sin valorar. ¿Qué hacemos con ${read.unsaid.length === 1 ? 'él' : 'ellos'}?`}</span>
        <select className={picker} value={read.put} data-testid="import-loose199" onChange={event => put({ loose: event.target.value as Loose199 })}><option value="skip">No traerlos</option><option value="wishlist">Ponerlos en Por probar</option><option value="tasted">Ponerlos en Probados</option><option value="collection">Los tengo en casa</option></select></label>}
      {read.list.length > 0 && <><p className="font-semibold text-stone-950" data-testid="import-tally199">{tally}</p>
        {scored && <p className="text-sm leading-6 text-stone-600">Tus valoraciones las pasamos a las de aquí: {SCALE[scored][0]} o más, «Me encantó»; desde {SCALE[scored][1]}, «Me gustó»; desde {SCALE[scored][2]}, «Correcto»; menos, «No me gustó». Luego puedes cambiarlas o ponerles tu número.</p>}
        <div><p className="text-sm font-semibold text-stone-600">Así los hemos leído</p><ul className="divide-y divide-stone-200" data-testid="import-sample199">{read.list.slice(0, 4).map(([wine], index) => <li key={index} className="py-2 [overflow-wrap:anywhere]"><span className="font-semibold text-stone-950">{wine.name}</span>
          <span className="block text-sm leading-5 text-stone-600">{[wine.producer, wine.vintage, wine.region, rating202(wine), wine.quantity && some(wine.quantity, 'botella', 'botellas'), wine.note && 'con apuntes'].filter(Boolean).join(' · ')}</span></li>)}</ul></div></>}
      <details open={!known || undefined}><summary className="flex min-h-[44px] cursor-pointer items-center text-sm font-semibold text-stone-700 underline underline-offset-2">¿Algo está donde no toca? Cámbialo</summary>
        {tables.map((table, at) => <fieldset key={at} className="mb-3 grid grid-cols-1 gap-2 sm:grid-cols-2"><legend className="text-sm font-semibold text-stone-600 [overflow-wrap:anywhere]">{tables.length > 1 ? table.file : 'Columnas del archivo'}</legend>
          {ASKED.map(([field, label]) => <label key={field} className="block min-w-0 text-sm text-stone-700">{label}<select className={picker} value={columns[at][field]?.[0] ?? ''} onChange={event => choose(at, field, event.target.value)}><option value="">Ninguna</option>{table.headers.map((head, index) => <option key={index} value={index}>{head || `Columna ${index + 1}`}</option>)}</select></label>)}</fieldset>)}</details>
      <div className="grid gap-2">{read.list.length > 0 && <button type="button" className={main} data-testid="import-save199" onClick={() => void save()}>Traer: {some(read.list.length)}</button>}
        <button type="button" className={other} onClick={close}>{read.list.length ? 'No traer nada' : 'Cerrar'}</button></div></>
    : step.at === 'cut' ? <><p role="alert" className="font-semibold text-red-900">{step.left === going.length ? 'Se ha cortado antes de guardar ninguno.' : step.left > 0 ? `Se ha cortado: faltan ${some(step.left)} de ${going.length.toLocaleString('es-ES')}. Los demás ya están en Mis vinos.` : 'Se ha cortado y no sabemos cuántos han llegado. Al seguir lo miramos: ninguno se repite.'} Sigue cuando tengas conexión.</p>
      <div className="grid gap-2"><button type="button" className={main} data-testid="import-save199" onClick={() => void save()}>Seguir</button><button type="button" className={other} onClick={close}>Dejarlo así</button></div></>
    : step.at === 'saving' ? <><p role="status">Guardando… {step.done.toLocaleString('es-ES')} de {some(step.total)}</p><div aria-hidden="true" className="h-2 overflow-hidden rounded-full bg-stone-200"><div className="h-full bg-red-900" style={{ width: `${step.total ? Math.round(step.done / step.total * 100) : 0}%` }} /></div><p className="text-sm text-stone-600">Puedes seguir usando la app mientras tanto.</p></>
    : step.at === 'undoing' ? <p role="status">Quitando los vinos del archivo…</p>
    : step.at === 'sure' ? <><p>{step.count === 1 ? 'Se quita el vino que trajiste' : `Se quitan los ${step.count.toLocaleString('es-ES')} vinos que trajiste`} de un archivo, con lo que hayas apuntado en {step.count === 1 ? 'él' : 'ellos'} después. No se {step.count === 1 ? 'puede' : 'pueden'} recuperar.</p>
      <div className="grid gap-2"><button type="button" className={main} onClick={() => void undo()}>{step.count === 1 ? 'Quitarlo' : 'Quitarlos'}</button><button type="button" className={other} onClick={() => put({ step: { at: 'idle' } })}>{step.count === 1 ? 'Dejarlo' : 'Dejarlos'}</button></div></>
    : step.at === 'stuck' ? <><p role="alert">No hemos podido quitarlos. Comprueba la conexión.</p><button type="button" className={main} onClick={() => void undo()}>Volver a intentarlo</button><button type="button" className={other} onClick={close}>Dejarlos</button></>
    : step.at === 'saved' ? <><p role="status" className="font-semibold text-stone-950">Listo: {some(step.count, 'vino traído', 'vinos traídos')} a Mis vinos.</p>
      <div className="grid gap-2"><button type="button" className={main} onClick={() => { const first = (['tasted', 'collection', 'wishlist'] as const).find(where => going.some(item => item[1] === where)) ?? 'tasted'; close(); navigate(`/my-wines/${first}`); window.scrollTo(0, 0); }}>Verlos</button>
        <button type="button" className={other} data-testid="import-undo199" onClick={() => void look(import199(ownerId).id)}>Quitar los que acabo de traer</button></div></> : null}
  </section>;
};
