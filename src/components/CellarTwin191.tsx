import { Button } from '@/components/ui/button';
import { twinLine191, type Twin191 } from '@/utils/twinWines191';

/** 191: the same wine saved twice, said in its sheet, with one way to leave a single entry. */
export const CellarTwin191 = ({ wine, twin, busy, onMerge }: { wine: Twin191; twin: Twin191; busy: boolean; onMerge: () => void }) => <section
  className="rounded-2xl border border-amber-300 bg-amber-50 p-4 [html.matchrim-accessibility-text_&]:p-[12px]" aria-label="Vino guardado dos veces" data-testid="cellar-twin191">
  <h4 className="text-base font-semibold text-stone-950">Lo tienes guardado dos veces</h4>
  <p className="mt-1 text-sm leading-6 text-stone-800">Esta: {twinLine191(wine)}.<br />La otra: {twinLine191(twin)}.</p>
  <Button type="button" variant="outline" className="mt-3 h-auto min-h-[44px] w-full whitespace-normal bg-white py-2" disabled={busy} aria-busy={busy} onClick={onMerge}>Dejar solo esta</Button>
</section>;
