import { useEffect, useRef, useState } from 'react';
import { Loader2, LocateFixed, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PlaceField162 } from '@/components/PlaceField162';
import { bare216, metresWords216, nearAllowed216, nearPlaces216, nearWords216, openLocationSettings216, type NearStatus216 } from '@/utils/near216';
import { keepPlace216, KINDS216, proposedKind216, SOLD216, soldBy216, type Kind216, type Place216, type Sold216 } from '@/utils/places216';
import type { Found216, Place162 } from '@/utils/places162';

export type SaidSold216 = Sold216 | 'ambos' | null;
/** One touch to say it, another to take it back. */
export const Choices216 = <T extends string>({ label, options, value, onChange, testid }: { label: string; options: ReadonlyArray<readonly [T, string]>; value: T | null; onChange: (value: T | null) => void; testid: string }) =>
  <div role="group" aria-label={label} className="flex min-w-0 flex-wrap gap-2" data-testid={testid}>
    {options.map(([key, word]) => <button key={key} type="button" aria-pressed={value === key} onClick={() => onChange(value === key ? null : key)} data-choice216={key}
      className={`matchrim-pressable min-h-[44px] max-w-full rounded-full border px-[14px] py-[8px] text-left text-sm leading-5 ${value === key ? 'border-red-900 bg-red-900 font-semibold text-white' : 'border-stone-300 bg-white text-stone-800'}`}>{word}</button>)}
  </div>;
export const SOLD_OPTIONS216: ReadonlyArray<readonly [Sold216 | 'ambos', string]> = [...SOLD216, ['ambos', 'De las dos cosas']];

/** Names a place: the ones around, if the person is there now; the map, as it is typed; or what is typed, as it is. And what kind of place it is, which the map knows only half the time. */
export const PlaceForm216 = ({ ownerId, id, known = null, typed: first = '', prices = false, sold: said = null, here = true, confirmWord = 'Guardar', keep, problem, onCancel, onDone }: { ownerId: string | null; id: string;
  /** The place it is now, to correct it. */ known?: (Place162 & { kind?: Kind216 | null }) | null; typed?: string; /** There are prices on what was read: it is asked how they are where there is doubt. */ prices?: boolean; sold?: SaidSold216;
  /** The person may be there now. */ here?: boolean; confirmWord?: string; /** Where it is kept: among their places, unless it is one of them being corrected. */ keep?: (place: Found216, kind: Kind216 | null | undefined) => Place216 | null; problem?: string | null; onCancel: () => void; onDone: (place: Place216, sold: SaidSold216) => void }) => {
  const [typed, setTyped] = useState(first), [picked, setPickedRaw] = useState<Found216 | null>(known), [kind, setKind] = useState<Kind216 | null | undefined>(known?.kind ?? undefined), [sold, setSold] = useState<SaidSold216>(said), [failed, setFailed] = useState(false);
  const [near, setNear] = useState<{ status: NearStatus216 | 'looking'; places: Found216[] } | null>(null), alive = useRef(true);
  const setPicked = (place: Place162 | null) => { setPickedRaw(place); if (kind === (known?.kind ?? undefined)) setKind(undefined); };
  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);
  const look = async (prompt: boolean) => { setNear({ status: 'looking', places: [] }); const found = await nearPlaces216(prompt); if (alive.current && found.status !== 'replaced') setNear(found); };
  // Once they have said yes, the places around are there without asking for them. The phone's own question only comes from their touch.
  useEffect(() => { if (!here || known || first) return; void nearAllowed216().then(yes => { if (yes && alive.current) void look(false); }); }, []); // eslint-disable-line react-hooks/exhaustive-deps -- once, on opening
  const place: Found216 | null = picked ?? (typed.trim().length >= 2 ? { name: typed.trim(), address: '', lat: null, lng: null } : null);
  const proposed = place ? proposedKind216(place) : null, shown = kind === undefined ? proposed : kind, asksSold = prices && Boolean(place) && soldBy216(shown) === null, words = near && near.status !== 'looking' ? nearWords216(near.status) : null;
  const confirm = () => { if (!place) return; const found: Found216 = { ...bare216(place), category: place.category }, kept = keep ? keep(found, kind) : keepPlace216(ownerId, found, kind); if (!kept) { setFailed(true); return; } onDone(kept, asksSold ? sold : null); };
  return <div className="min-w-0 space-y-4 text-left" data-testid="place-form216">
    {here && !picked && <div className="min-w-0 space-y-2">
      {near?.status !== 'ok' && <button type="button" disabled={near?.status === 'looking'} onClick={() => void look(true)} data-testid="place-near216"
        className="matchrim-pressable flex min-h-[56px] w-full min-w-0 items-center gap-3 rounded-2xl border border-red-900 bg-white px-[14px] py-[10px] text-left text-red-900 [html.matchrim-accessibility-text_&]:flex-wrap">
        {near?.status === 'looking' ? <Loader2 className="shrink-0 animate-spin" style={{ width: 22, height: 22 }} aria-hidden="true" /> : <LocateFixed className="shrink-0" style={{ width: 22, height: 22 }} aria-hidden="true" />}
        <span className="min-w-0 flex-1 text-base font-semibold leading-6">{near?.status === 'looking' ? 'Mirando qué hay cerca…' : 'Estoy aquí ahora'}{near?.status !== 'looking' && <span className="block text-sm font-normal leading-5 text-stone-600">Ver los bares, restaurantes y tiendas que tengo cerca</span>}</span></button>}
      {words && <div role="status" className="rounded-2xl bg-stone-100 px-[14px] py-[10px] text-sm leading-6 text-stone-800" data-testid="place-near-words216">{words.text}{words.settings && <button type="button" className="block min-h-[44px] font-semibold text-red-900 underline underline-offset-4" onClick={openLocationSettings216}>Abrir Ajustes</button>}</div>}
      {near?.status === 'ok' && <section aria-label="Sitios cerca de ti" data-testid="place-near-list216"><p className="mb-1 text-sm font-semibold leading-5 text-stone-800">Cerca de ti. Toca en cuál estás:</p>
        <ul className="divide-y divide-stone-100 overflow-hidden rounded-2xl bg-white ring-1 ring-stone-200">{near.places.map(one => <li key={`${one.name}|${one.address}|${one.metres}`}><button type="button" onClick={() => setPicked(one)} className="flex min-h-14 w-full items-start gap-3 px-3 py-2 text-left">
          <MapPin className="mt-1 shrink-0 text-red-900" style={{ width: 18, height: 18 }} aria-hidden="true" /><span className="min-w-0 flex-1 text-base font-semibold leading-5 text-stone-950 [overflow-wrap:anywhere]">{one.name}<span className="block text-sm font-normal leading-5 text-stone-600">{[metresWords216(one.metres), one.address].filter(Boolean).join(' · ')}</span></span></button></li>)}</ul></section>}
    </div>}
    <div className="min-w-0 space-y-2">
      {!picked && <label htmlFor={id} className="block text-base font-semibold leading-6 text-stone-950">{here ? near?.status === 'ok' ? 'Si no está en la lista, escribe su nombre' : 'O escribe su nombre' : '¿Cómo se llama?'}</label>}
      <PlaceField162 id={id} placeholder="Nombre y ciudad" typed={typed} onTyped={setTyped} picked={picked} onPicked={setPicked} />
    </div>
    {place && <div className="min-w-0 space-y-2"><p className="text-base font-semibold leading-6 text-stone-950">¿Qué tipo de sitio es? <span className="font-normal text-stone-500">(opcional)</span></p>
      <Choices216<Kind216> label="Tipo de sitio" options={KINDS216} value={shown ?? null} onChange={setKind} testid="place-kind216" /></div>}
    {asksSold && <div className="min-w-0 space-y-2"><p className="text-base font-semibold leading-6 text-stone-950">Los precios de la foto, ¿de qué son? <span className="font-normal text-stone-500">(opcional)</span></p>
      <Choices216<Sold216 | 'ambos'> label="De qué son los precios" options={SOLD_OPTIONS216} value={sold} onChange={setSold} testid="place-sold216" />
      <p className="text-sm leading-5 text-stone-600">El mismo vino no cuesta lo mismo en la mesa que en la tienda.</p></div>}
    {(failed || problem) && <p role="alert" className="text-sm leading-5 text-red-800">{problem ?? 'El iPhone no ha podido guardarlo. Prueba otra vez.'}</p>}
    <div className="grid grid-cols-2 gap-2 [html.matchrim-accessibility-text_&]:grid-cols-1">
      <Button type="button" variant="ghost" className="h-auto min-h-12 whitespace-normal rounded-full py-2 text-base" onClick={onCancel}>Ahora no</Button>
      <Button type="button" disabled={!place} className="h-auto min-h-12 whitespace-normal rounded-full bg-red-900 py-2 text-base hover:bg-red-950" data-testid="place-confirm216" onClick={confirm}>{confirmWord}</Button>
    </div>
  </div>; };
