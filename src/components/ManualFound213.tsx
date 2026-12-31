import { AlertCircle, CheckCircle, ChevronRight, Loader2 } from 'lucide-react';
import { NativeWinePhoto98 } from '@/components/NativeWinePhoto98';
import { title213, type Look213 } from '@/utils/manualSearch213';
import type { PublicGlobalRow103 } from '@/utils/nativeGlobalCatalogue103';
import { offline198 } from '@/utils/keptSession198';
import { kindWord204 } from '@/utils/wineFormatters';

const SAID: Partial<Record<Look213 | 'offline', [string, string]>> = {
  late: ['Winerim está tardando', 'Puedes guardarlo ya. Si aparece, te lo enseñamos aquí.'],
  none: ['No lo encontramos en Winerim', 'Mira que el nombre esté bien escrito. Puedes guardarlo igual.'],
  error: ['No hemos podido buscarlo en Winerim', 'Puedes guardarlo igual.'],
  offline: ['No tienes conexión', 'Podrás buscarlo y guardarlo cuando vuelva. Lo que has escrito sigue aquí.'] };
/** 213: under the name written by hand, the wines of Winerim it may be. Choosing one fills in the rest; saving waits four seconds at most. */
export const ManualFound213 = ({ look, wines, year, chosen, onChoose }: { look: Look213; wines: readonly PublicGlobalRow103[]; year: string; chosen: boolean; onChoose: (wine: PublicGlobalRow103) => void }) => {
  const said = SAID[look === 'error' && offline198() ? 'offline' : look], done = `Datos de Winerim. ${year ? 'Mira que la añada sea la de tu botella.' : 'Si sabes la añada, escríbela.'}`;
  // For VoiceOver, one line that is always there: a region that comes and goes, or that has buttons, is not read when the wines appear. What it says is not said again below.
  const heard = chosen ? done : look === 'loading' ? 'Buscando el vino en Winerim' : look === 'found' ? wines.length === 1 ? 'Winerim tiene un vino que puede ser este' : `Winerim tiene ${wines.length} vinos que pueden ser este` : said ? said.join('. ') : '';
  return <><p className="sr-only" role="status" data-testid="manual-heard213">{heard}</p>
    {chosen || look !== 'idle' ? <div className="mt-2 min-w-0 rounded-2xl border border-stone-200 bg-stone-50 p-3 text-sm leading-6 text-stone-800 [html.matchrim-accessibility-text_&]:p-[10px]" data-testid="manual-found213">
      {chosen ? <p aria-hidden="true" className="flex items-start gap-2"><CheckCircle className="mt-1 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" /><span className="min-w-0">{done}</span></p>
        : look === 'loading' ? <p aria-hidden="true" className="flex items-center gap-2"><Loader2 className="h-4 w-4 shrink-0 animate-spin motion-reduce:animate-none" aria-hidden="true" />Buscando el vino en Winerim…</p>
          : said ? <div aria-hidden="true" className="flex items-start gap-2"><AlertCircle className="mt-1 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" /><p className="min-w-0"><span className="block font-semibold text-stone-950">{said[0]}</span>{said[1]}</p></div>
            : <><p className="font-semibold text-stone-950">¿Es {wines.length === 1 ? 'este' : 'alguno de estos'}?</p>
              <ul className="mt-1 divide-y divide-stone-200">{wines.map(wine => <li key={wine.id} className="min-w-0"><button type="button" onClick={() => onChoose(wine)} className="flex min-h-[56px] w-full min-w-0 items-center gap-3 py-2 text-left">
                <NativeWinePhoto98 src={wine.photo} name={title213(wine)} type={wine.type} className="h-12 w-8 shrink-0 !bg-transparent [html.matchrim-accessibility-text_&]:hidden" />
                <span className="min-w-0 flex-1 break-words"><span className="block font-semibold text-stone-950">{title213(wine)}</span>
                  <span className="block text-stone-600">{[wine.winery, kindWord204(wine.type), wine.region, year && year === String(wine.vintage ?? '') ? year : null].filter(Boolean).join(' · ')}</span></span>
                <ChevronRight className="h-5 w-5 shrink-0 text-stone-400" aria-hidden="true" /></button></li>)}</ul>
              <p className="mt-1 text-stone-600">Si no es ninguno, guárdalo como lo has escrito.</p></>}
    </div> : null}</>; };
