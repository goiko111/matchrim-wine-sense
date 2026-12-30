import type { ReactNode } from 'react';
import { NativeWinePhoto98 } from '@/components/NativeWinePhoto98';
import type { Chip210, Facts210 } from '@/utils/menuSummary210';

/** Over the wines of a list: how many there are of each thing, and one touch to see only those. */
export const MenuChips210 = ({ chips, on, onFlip }: { chips: readonly Chip210[]; on: (chip: Chip210) => boolean; onFlip: (chip: Chip210, on: boolean) => void }) => chips.length === 0 ? null
  : <div role="group" aria-label="Qué hay en la carta" className="mt-3 flex min-w-0 flex-wrap gap-2" data-testid="menu-chips210">
    {chips.map(chip => { const pressed = on(chip); return <button key={`${chip.key}-${chip.value}`} type="button" aria-pressed={pressed} data-chip210={chip.key === 'type' ? chip.value : chip.key} onClick={() => onFlip(chip, pressed)}
      className={`matchrim-pressable inline-flex min-h-[44px] max-w-full items-baseline gap-[5px] rounded-full border px-[14px] py-[10px] text-left text-sm leading-5 ${pressed ? 'border-red-900 bg-red-900 text-white' : 'border-stone-300 bg-white text-stone-800'}`}>
      <span className="font-bold tabular-nums">{chip.count}</span><span className="min-w-0 font-medium">{chip.label}</span></button>; })}
  </div>;

/** At the top of a wine's sheet: its bottle and what it is, to be found with the eye. The price was two screens below. */
export const WineFacts210 = ({ photo, type, name, facts, price, tag, children }: { photo: string | null; type?: string | null; name: string; facts: Facts210; price: string; tag?: ReactNode; children?: ReactNode }) =>
  <section aria-label="Datos del vino" className="mb-3 min-w-0" data-testid="wine-facts210">
    <div className="flex min-w-0 items-start gap-4 [html.matchrim-accessibility-text_&]:flex-col">
      <NativeWinePhoto98 src={photo} name={name} type={type} className="h-[144px] w-[88px] !rounded-xl [&_span_span]:hidden" />
      <dl className="min-w-0 flex-1 space-y-2">{[...facts, ...(price ? [{ label: 'En la carta', value: price }] : [])].map(({ label, value }) => <div key={label} className="min-w-0">
        <dt className="text-xs leading-4 text-stone-600">{label}</dt>
        <dd className="m-0 break-words text-[15px] font-semibold leading-5 text-stone-950 [html.matchrim-accessibility-text_&]:text-base [html.matchrim-accessibility-text_&]:leading-tight">{value}{label === 'En la carta' && tag}</dd></div>)}</dl>
    </div>{children}
  </section>;
