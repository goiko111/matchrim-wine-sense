import { AlertCircle, CheckCircle, ChevronRight, Loader2 } from 'lucide-react';
import { NativeWinePhoto98 } from '@/components/NativeWinePhoto98';
import type { Look213 } from '@/utils/manualSearch213';
import type { PublicGlobalRow103 } from '@/utils/nativeGlobalCatalogue103';
import { wineTitle193 } from '@/utils/storeName192';
import { kindWord204 } from '@/utils/wineFormatters';

const SAID: Partial<Record<Look213, [string, string]>> = {
  late: ['Winerim está tardando', 'Puedes guardarlo ya. Si aparece, te lo enseñamos aquí.'],
  none: ['No lo encontramos en Winerim', 'Mira que el nombre esté bien escrito. Puedes guardarlo igual.'],
  error: ['No hemos podido buscarlo en Winerim', 'Puede ser la conexión. Puedes guardarlo igual.'] };
/** 213: under the name written by hand, the wines of Winerim it may be. Choosing one fills in the rest; saving never waits for it. */
export const ManualFound213 = ({ look, wines, year, chosen, onChoose }: { look: Look213; wines: readonly PublicGlobalRow103[]; year: string; chosen: boolean; onChoose: (wine: PublicGlobalRow103) => void }) => {
  if (!chosen && look === 'idle') return null;
  const said = SAID[look];
  return <div className="mt-2 min-w-0 rounded-2xl border border-stone-200 bg-stone-50 p-3 text-sm leading-6 text-stone-800 [html.matchrim-accessibility-text_&]:p-[10px]" role={chosen || look !== 'found' ? 'status' : undefined} data-testid="manual-found213">
    {chosen ? <p className="flex items-start gap-2"><CheckCircle className="mt-1 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" /><span className="min-w-0">Datos de Winerim. {year ? 'Mira que la añada sea la de tu botella.' : 'Si sabes la añada, escríbela.'}</span></p>
      : look === 'loading' ? <p className="flex items-center gap-2"><Loader2 className="h-4 w-4 shrink-0 animate-spin motion-reduce:animate-none" aria-hidden="true" />Buscando el vino en Winerim…</p>
        : said ? <div className="flex items-start gap-2"><AlertCircle className="mt-1 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" /><p className="min-w-0"><span className="block font-semibold text-stone-950">{said[0]}</span>{said[1]}</p></div>
          : <><p className="font-semibold text-stone-950">¿Es {wines.length === 1 ? 'este' : 'alguno de estos'}?</p>
            <ul className="mt-1 divide-y divide-stone-200">{wines.map(wine => <li key={wine.id} className="min-w-0"><button type="button" onClick={() => onChoose(wine)} className="flex min-h-[56px] w-full min-w-0 items-center gap-3 py-2 text-left">
              <NativeWinePhoto98 src={wine.photo} name={wineTitle193(wine)} type={wine.type} className="h-12 w-8 shrink-0 !bg-transparent [html.matchrim-accessibility-text_&]:hidden" />
              <span className="min-w-0 flex-1 break-words"><span className="block font-semibold text-stone-950">{wineTitle193(wine)}</span>
                <span className="block text-stone-600">{[wine.winery, kindWord204(wine.type), wine.region, year && year === String(wine.vintage ?? '') ? year : null].filter(Boolean).join(' · ')}</span></span>
              <ChevronRight className="h-5 w-5 shrink-0 text-stone-400" aria-hidden="true" /></button></li>)}</ul>
            <p className="mt-1 text-stone-600">Si no es ninguno, guárdalo como lo has escrito.</p></>}
  </div>; };
