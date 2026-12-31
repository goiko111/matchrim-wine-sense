import { dayKey199 } from '@/utils/day199';
import { useState } from 'react';
import { Building2, Check, Globe, Home, MapPin, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { placeLabel162, type Place162 } from '@/utils/places162';
import { PlaceField162 } from '@/components/PlaceField162';
import { typedPrice213 } from '@/utils/typedPrice213';

// 162 (owner's video of the 159: «¿Dónde lo tomaste?» — «hay que rehacerla entera»: the restaurant by its real name
// and place, and the price). One question at a time, big targets, everything optional except the kind of place:
// 1) where, 2) which place (searched on Apple's maps as it is typed; what is typed is kept if nothing is picked),
// 3) what it cost, 4) when. The answer has the same shape the old form returned.
type Mode = 'collection' | 'wishlist' | 'tasted';
type Kind = 'store' | 'online' | 'restaurant' | 'home' | 'other';
export type WhereData162 = { type: 'purchase' | 'seen' | 'consumed'; place_name?: string; price?: number; purchase_date?: string; location_type?: Kind; place_id?: string };
const TITLE: Record<Mode, string> = { collection: '¿Dónde lo compraste?', wishlist: '¿Dónde lo viste?', tasted: '¿Dónde lo tomaste?' };
const KINDS: Record<Mode, ReadonlyArray<readonly [Kind, string, typeof Home]>> = {
  tasted: [['restaurant', 'En un restaurante o bar', Building2], ['home', 'En casa', Home], ['other', 'En otro sitio', MapPin]],
  collection: [['store', 'En una tienda', ShoppingBag], ['online', 'Por internet', Globe], ['restaurant', 'En un restaurante', Building2]],
  wishlist: [['restaurant', 'En un restaurante', Building2], ['store', 'En una tienda', ShoppingBag], ['online', 'En internet', Globe]],
};
// 204: a bottle from a shop goes on being from that shop once it is drunk: «Cambiar» opened with nothing chosen, no name, no price and no day. What the wine says is always one of the choices.
const KEPT204: Partial<Record<string, readonly [Kind, string, typeof Home]>> = { store: ['store', 'En una tienda', ShoppingBag], online: ['online', 'Por internet', Globe], restaurant: ['restaurant', 'En un restaurante o bar', Building2], home: ['home', 'En casa', Home], other: ['other', 'En otro sitio', MapPin] };
const today = () => { const now = new Date(); return new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().split('T')[0]; };

export const NativeWherePanel162 = ({ mode, initial, onConfirm, onCancel, onClear, onSkip, busy = false }: { mode: Mode; busy?: boolean; /** 204: a wine being added is saved also without saying where. */ onSkip?: () => void; /** 197: takes the place, the price and the day off the wine. */ onClear?: () => void;
  /** 196: what the wine already says; correcting only the place used to erase the price and the day. */
  initial?: { place: string | null; kind: string | null; price: number | null; date: string | null }; onConfirm: (data: WhereData162) => void; onCancel: () => void }) => {
  const kept204 = KEPT204[initial?.kind ?? ''] ?? null, kinds204 = kept204 && !KINDS[mode].some(([value]) => value === kept204[0]) ? [...KINDS[mode], kept204] : KINDS[mode];
  const was = kept204?.[0] ?? null, noted = Boolean(initial && (initial.place || initial.kind || (initial.price ?? 0) > 0));
  const [kind, setKind] = useState<Kind | null>(was);
  const [typed, setTyped] = useState(initial?.place ?? ''), [picked, setPicked] = useState<Place162 | null>(null);
  const [price, setPrice] = useState(typeof initial?.price === 'number' && initial.price > 0 ? (Number.isInteger(initial.price) ? String(initial.price) : initial.price.toFixed(2)).replace('.', ',') : ''), [date, setDate] = useState(() => initial?.date ? dayKey199(initial.date) ?? '' : noted ? '' : today());
  const searchable = kind === 'restaurant' || kind === 'store' || kind === 'other';
  const placeWord = kind === 'store' ? 'la tienda' : kind === 'other' ? 'el sitio' : 'el restaurante';
  const amount = typedPrice213(price), [wrong213, setWrong213] = useState(false);
  const confirm = () => { if (!kind && !noted) return; if (amount === undefined) { setWrong213(true); document.getElementById('where-price162')?.focus(); return; }
    onConfirm({ type: mode === 'collection' ? 'purchase' : mode === 'wishlist' ? 'seen' : 'consumed', location_type: kind ?? undefined,
      place_name: (searchable ? picked ? placeLabel162(picked) : typed.trim() : kind === was || !kind ? initial?.place : '') || undefined,
      place_id: picked && picked.lat !== null && picked.lng !== null ? `apple:${picked.lat.toFixed(5)},${picked.lng.toFixed(5)}` : undefined,
      price: amount ?? undefined, purchase_date: date || undefined }); };
  const field = 'min-h-12 w-full rounded-xl border border-stone-300 bg-white px-3 text-base text-stone-950';
  return <section className="mx-auto w-full min-w-0 max-w-md space-y-5 px-1 text-left" data-testid="where162">
    <h2 className="pr-12 text-2xl font-bold leading-8 text-stone-950 [html.matchrim-accessibility-text_&]:pr-[52px] [html.matchrim-accessibility-text_&]:text-[30px] [html.matchrim-accessibility-text_&]:leading-[36px]" style={{ WebkitTextSizeAdjust: '100%' }}>{TITLE[mode]}</h2>
    <div className="grid gap-2" role="radiogroup" aria-label={TITLE[mode]}>
      {kinds204.map(([value, label, Icon]) => <button key={value} type="button" role="radio" aria-checked={kind === value} data-testid={`where-kind162-${value}`}
        onClick={() => { setKind(value); setPicked(null); }}
        className={`flex min-h-14 items-center gap-3 rounded-2xl px-4 text-left text-base font-semibold [html.matchrim-accessibility-text_&]:gap-[10px] [html.matchrim-accessibility-text_&]:px-[14px] [html.matchrim-accessibility-text_&]:py-[8px] ${kind === value ? 'bg-red-900 text-white' : 'bg-stone-100 text-stone-900'}`}>
        <Icon className="h-5 w-5 shrink-0 [html.matchrim-accessibility-text_&]:h-[26px] [html.matchrim-accessibility-text_&]:w-[26px]" aria-hidden="true" /><span className="min-w-0 flex-1">{label}</span>{kind === value && <Check className="h-5 w-5 shrink-0 [html.matchrim-accessibility-text_&]:h-[24px] [html.matchrim-accessibility-text_&]:w-[24px]" aria-hidden="true" />}</button>)}
    </div>
    {kind && searchable && <div className="space-y-2">
      <label htmlFor="where-place162" className="block text-base font-semibold text-stone-950">¿Cómo se llama {placeWord}? <span className="font-normal text-stone-500">(opcional)</span></label>
      <PlaceField162 id="where-place162" placeholder={kind === 'store' ? 'Nombre y ciudad' : 'Nombre y ciudad, p. ej. Narru Donostia'} typed={typed} onTyped={setTyped} picked={picked} onPicked={setPicked} />
    </div>}
    {(kind || noted) && <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-3 [html.matchrim-accessibility-text_&]:grid-cols-1">
      <div className="min-w-0 space-y-2">
        <label htmlFor="where-price162" className="block text-base font-semibold text-stone-950">{mode === 'tasted' && (kind === 'restaurant' || kind === 'other') ? 'Precio en carta' : 'Precio'} <span className="font-normal text-stone-500">(€)</span></label>
        <input id="where-price162" type="text" inputMode="decimal" maxLength={10} value={price} onChange={event => { setPrice(event.target.value.replace(/[^\d.,]/g, '')); setWrong213(false); }} placeholder="Opcional" className={field} aria-invalid={wrong213} aria-describedby={wrong213 ? 'where-price213' : undefined} />
        {wrong213 && <p id="where-price213" role="alert" className="text-sm font-semibold leading-5 text-red-800">Ese precio no se entiende. Escríbelo así: 27,50</p>}
      </div>
      <div className="min-w-0 space-y-2">
        <label htmlFor="where-date162" className="block text-base font-semibold text-stone-950">{mode === 'collection' ? 'Cuándo' : mode === 'tasted' ? 'Cuándo' : 'Fecha'}</label>
        <input id="where-date162" type="date" value={date} max={today()} onChange={event => setDate(event.target.value)} className={`${field} min-w-0 max-w-full appearance-none [&::-webkit-date-and-time-value]:text-left`} />
      </div>
    </div>}
    <div className="grid gap-2 pt-1">
      {onSkip && !kind ? <Button type="button" disabled={busy} aria-busy={busy} onClick={onSkip} className="h-auto min-h-12 whitespace-normal rounded-full bg-red-900 py-2 text-base hover:bg-red-950" data-testid="where-skip204">{busy ? 'Guardando…' : 'Guardar sin decir dónde'}</Button>
        : <Button type="button" disabled={(!kind && !noted) || busy} aria-busy={busy} onClick={confirm} className="min-h-12 rounded-full bg-red-900 text-base hover:bg-red-950" data-testid="where-confirm162">{busy ? 'Guardando…' : 'Guardar'}</Button>}
      <Button type="button" variant="ghost" onClick={onCancel} className="min-h-12 rounded-full text-base">{onSkip ? 'Volver' : 'Cancelar'}</Button>
      {noted && onClear && <Button type="button" variant="ghost" onClick={onClear} className="h-auto min-h-12 whitespace-normal rounded-full py-2 text-base text-red-800" data-testid="where-clear197">Quitar el sitio, el precio y el día</Button>}
    </div>
  </section>;
};
