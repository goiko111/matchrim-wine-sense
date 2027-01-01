import { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, ExternalLink, MapPin, Utensils, type LucideIcon } from 'lucide-react';
import type { ScanMode, scanOptions } from '@/components/wine-import/ScanHub';
import { trackAppEvent } from '@/lib/analytics';
import { getScanHistory, SCAN_HISTORY_UPDATED_EVENT } from '@/utils/scanHistory';
import { card150, title150 } from '@/components/Relief150';
import { LastReadingCard198 } from '@/components/LastReading198';
import { KEPT_MENU_ROUTE203, keptMenu203, keptMenuWords203, WAITING_MENU_ROUTE204, waitingMenuWords204 } from '@/utils/halfMenu203';
import { arePhotos198, readFiles198 } from '@/utils/keptFiles198';
import { ScanArt215 } from '@/components/ScanArt215';
import { LastReadings216 } from '@/components/Places216';
import { useReadings216 } from '@/hooks/useSpots216';

interface Props {
  ownerId: string | null;
  options: typeof scanOptions;
  onSelectMode: (mode: ScanMode) => void;
  onOpenRestaurant: () => void;
  onOpenRecent: (route: string) => void;
}

const rowClass = 'matchrim-pressable grid min-h-[44px] w-full min-w-0 grid-cols-[44px_minmax(0,1fr)_20px] items-center gap-x-[12px] gap-y-[8px] py-[20px] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-900';
const textClass = 'min-w-0 [html.matchrim-accessibility-text_&]:col-span-3 [html.matchrim-accessibility-text_&]:col-start-1 [html.matchrim-accessibility-text_&]:row-start-2';

// 153: the two ways in were two rows of a list, as quiet as «Más formas». The camera is the filled door (as on Home)
// and «Comida y vino» a card; the rest stay rows inside a card.
const looks153 = { main: 'rounded-2xl bg-red-900 px-4 text-white shadow-[0_8px_18px_-8px_rgba(127,29,29,.6)] active:bg-red-950', card: `${card150} px-4 active:bg-stone-50`, row: '' } as const;
const Entry = ({ title, subtitle, label, icon: Icon, tone, onClick, look = 'row' }: {
  title: string; subtitle?: string; label?: string; icon: LucideIcon; tone: string; onClick: () => void; look?: keyof typeof looks153;
}) => (
  <button type="button" className={`${rowClass} ${looks153[look]}`} aria-label={label} onClick={onClick} data-look153={look}>
    <span className={`flex h-[44px] w-[44px] items-center justify-center ${look === 'main' ? 'rounded-full bg-white/15 text-white' : `rounded-md ${tone}`}`}>
      <Icon className="h-[22px] w-[22px]" aria-hidden="true" focusable="false" />
    </span>
    <span className={textClass}>
      <span className="block text-base font-semibold leading-6">{title}</span>
      {subtitle && <span className={`mt-[4px] block text-sm leading-5 ${look === 'main' ? 'text-red-100' : 'text-stone-500'}`}>{subtitle}</span>}
    </span>
    <ChevronRight className={`col-start-3 row-start-1 h-[20px] w-[20px] ${look === 'main' ? 'text-white/70' : 'text-stone-400'}`} aria-hidden="true" focusable="false" />
  </button>
);

// 146: «1 referencia confirmada · 1 objetos · 0 dudosos · 0 sin reconocer» was the scanner's own bookkeeping.
export const plain146 = (title: string) => title.replace(/^(\d+) referencias? confirmadas?$/i, (_, count: string) => count === '1' ? '1 vino guardado' : `${count} vinos guardados`);
export const plainSubtitle146 = (subtitle: string) => /\bobjetos?\b|\bdudosos?\b|sin reconocer/i.test(subtitle) ? '' : subtitle;

// 191 (owner's iPhone, finding 10): «Últimos escaneos» listed questions asked in «Encontrar vino», which are not scans.
const scans191 = (ownerId: string | null) => getScanHistory(ownerId).filter(item => item.type !== 'shop-link');

export const NativeScanHub99 = ({ ownerId, options, onSelectMode, onOpenRestaurant, onOpenRecent }: Props) => {
  const [recent, setRecent] = useState(() => scans191(ownerId));

  useEffect(() => {
    trackAppEvent('scan_hub_opened', { userId: ownerId ?? undefined });
  }, [ownerId]);

  useLayoutEffect(() => {
    const refresh = () => setRecent(scans191(ownerId));
    refresh();
    window.addEventListener(SCAN_HISTORY_UPDATED_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(SCAN_HISTORY_UPDATED_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [ownerId]);

  const bottles = options.find(option => option.id === 'label');
  const more = options.filter(option => option.id !== 'label');
  // 203: «Escanear» in the bar comes here, not to the list: the one just read, or left half-way, had no way back in sight.
  const menu203 = useMemo(() => keptMenu203(ownerId), [ownerId]);
  // 216: everything uploaded, and not only the bottles that were saved.
  const readings216 = useReadings216(ownerId);
  const [waiting204, setWaiting204] = useState<{ photos: number; at: number } | null>(null);
  useEffect(() => { let live = true; setWaiting204(null); void readFiles198<File[]>('menu-photos', ownerId, arePhotos198).then(kept => { if (live && kept) setWaiting204({ photos: kept.data.length, at: kept.at }); }); return () => { live = false; }; }, [ownerId]);

  return <div className="min-w-0 [overflow-wrap:anywhere]" data-testid="native-scan-hub99">
    <header className="mb-[24px]">
      <h1 className={title150}>Escanear</h1>
    </header>

    <div className="space-y-3" data-testid="native-scan-primary99">
      {/* 146: one camera. The person photographed a wine list through «Botellas» twice: the app now tells a bottle from
          a list by itself (scanKind144), so there is one way in. The list reader stays under «Más formas» (PDF, several pages). */}
      {bottles && <Entry title="Botella o carta" subtitle="Haz la foto: la app sabe si es una botella o una carta de vinos"
        label={`${bottles.title} · Botellas y cartas · Una foto`} icon={bottles.icon} tone="bg-red-50 text-red-900" look="main"
        onClick={() => onSelectMode(bottles.id)} />}
      <Entry title="Comida y vino" subtitle="¿Qué vino va con mi plato? Carta de platos y de vinos"
        label="Comida y vinos del restaurante · Comida y vino" icon={Utensils} tone="bg-red-50 text-red-900" look="card"
        onClick={onOpenRestaurant} />
      {waiting204 && !menu203?.half && <LastReadingCard198 {...waitingMenuWords204(waiting204.photos, waiting204.at)} onOpen={() => onOpenRecent(WAITING_MENU_ROUTE204)} />}
      {menu203 && <LastReadingCard198 {...keptMenuWords203(menu203, Boolean(ownerId))} onOpen={() => onOpenRecent(KEPT_MENU_ROUTE203)} />}
    </div>

    {ownerId && <div className={`mt-[12px] px-4 ${card150}`} data-testid="native-scan-place216"><Entry title="Guardar un sitio" subtitle="El bar, el restaurante o la tienda donde estás, sin probar nada" icon={MapPin} tone="bg-red-50 text-red-900" onClick={() => onOpenRecent('/my-wines?sitios=nuevo')} /></div>}
    <details className={`group mt-[12px] px-4 ${card150}`} data-testid="native-scan-more99">
      <summary aria-label="Más" className="matchrim-pressable flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-[12px] py-[12px] text-sm font-semibold text-stone-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-900 [&::-webkit-details-marker]:hidden">
        <span aria-hidden="true" className="min-w-0">Más formas de escanear</span>
        <ChevronDown className="h-[20px] w-[20px] shrink-0 group-open:rotate-180" aria-hidden="true" focusable="false" />
      </summary>
      <div className="divide-y divide-stone-200">
        {more.map(option => <Entry key={option.id} title={option.id === 'wine-menu' ? 'Carta de vinos en varias fotos o PDF' : option.title} icon={option.icon}
          tone="bg-stone-100 text-stone-700" onClick={() => onSelectMode(option.id)} />)}
      </div>
    </details>

    {ownerId && <LastReadings216 rows={readings216.slice(0, 5)} title="Lo último que has subido" heading="min-w-0 text-lg font-bold text-stone-950" onOpen={onOpenRecent} onAll={() => onOpenRecent('/my-wines?sitios=dia')} />}
    {!(ownerId && readings216.length) && recent.length > 0 && <section className="mt-[28px]" aria-labelledby="native-scan-recent99-title">
      <h2 id="native-scan-recent99-title" className="mb-[8px] text-lg font-bold text-stone-950">Últimos escaneos</h2>
      <ul className={`divide-y divide-stone-100 px-4 ${card150}`}>
        {recent.slice(0, 5).map(item => <li key={item.id} className="min-w-0 py-[4px]">
          <button type="button" onClick={() => onOpenRecent(item.route)}
            className="matchrim-pressable flex min-h-[44px] w-full min-w-0 items-center gap-[12px] py-[12px] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-900">
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold">{plain146(item.title)}</span>
              {item.subtitle && plainSubtitle146(item.subtitle) && <span className="mt-[4px] block text-xs text-stone-500">{plainSubtitle146(item.subtitle)}</span>}
            </span>
            <ChevronRight className="h-[20px] w-[20px] shrink-0 text-stone-400" aria-hidden="true" focusable="false" />
          </button>
          {item.externalUrl && <a href={item.externalUrl} target="_blank" rel="noopener noreferrer"
            className="matchrim-pressable flex min-h-[44px] min-w-[44px] items-center gap-[8px] py-[8px] text-sm font-semibold text-red-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-900">
            <ExternalLink className="h-[18px] w-[18px] shrink-0" aria-hidden="true" focusable="false" />
            <span className="min-w-0">{item.actionLabel || 'Ver ficha'}</span>
          </a>}
        </li>)}
      </ul>
    </section>}
    {/* 215: with three scans they already know, and the screen is no longer empty */}
    {Math.max(recent.length, ownerId ? readings216.length : 0) < 3 && <ScanArt215 />}
  </div>;
};
