import { ShareWine199 } from '@/components/ShareWine199';
import { wineTitle193 } from '@/utils/storeName192';
import { useEffect, useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import type { PublicGlobalRow103 } from '@/utils/nativeGlobalCatalogue103';
import type { MatchrimProfileLike } from '@/utils/matchrimPassport';
import { usableStoreSensory138 } from '@/utils/storeEstimate138';
import { NativeSaveChoice142 } from '@/components/NativeSaveChoice142';
import { WineSheet142 } from '@/components/WineSheet142';
import { ArrowLeft } from 'lucide-react';

interface Props {
  wine: PublicGlobalRow103 | null;
  profile?: MatchrimProfileLike | null;
  onClose: () => void;
  /** 140: when the sheet was opened from the search, closing it returns there. */
  backLabel?: string;
  /** 144: the wine was scored by its catalogue sheet when scanned; the sheet shows that same comparison (not for related wines). */
  catalogueRule?: boolean;
}

// 138: picking a search result opened the ten-field «Añadir vino» form. Whoever searches a wine wants to know
// whether they will like it. 139: the result is a row of Winerim's public store, so the sheet opens at once with
// its photo, its Winerim data and the affinity (a labelled estimate: store data is not a verified sheet).
export const NativeSearchWine138 = ({ wine, profile, onClose, backLabel, catalogueRule = false }: Props) => {
  // 142: a related wine opens in the same sheet; «back» returns to the one before it.
  const [trail, setTrail] = useState<PublicGlobalRow103[]>([]);
  useEffect(() => { setTrail([]); }, [wine]);
  const shown = trail.at(-1) ?? wine;
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => { body.current?.scrollTo(0, 0); }, [shown]);
  const name = shown ? wineTitle193(shown) : ''; // 193: saved without the code some restaurants write
  return <Dialog.Root open={Boolean(wine)} onOpenChange={open => { if (!open) onClose(); }}>
    <Dialog.Portal><Dialog.Overlay className="fixed inset-0 z-50 bg-black/40" />
      <Dialog.Content aria-describedby="search-wine138-description" data-testid="native-search-wine138"
        className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[min(94dvh,calc(100dvh-var(--matchrim-safe-top)))] w-full max-w-xl flex-col overflow-hidden rounded-t-2xl bg-stone-50 text-stone-950">
        {/* 166: with the largest text «Volver a la búsqueda» took four lines of a bar that does not scroll; there it is the arrow alone (the words stay for VoiceOver) and the paddings are fixed. */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-stone-200 bg-white px-4 py-2 [html.matchrim-accessibility-text_&]:px-[16px] [html.matchrim-accessibility-text_&]:py-[4px]" data-testid="search-wine-bar166">
          {trail.length ? <button type="button" className="flex min-h-11 min-w-[44px] items-center gap-2 text-sm font-semibold text-red-900 [html.matchrim-accessibility-text_&]:min-h-[44px]" onClick={() => setTrail(previous => previous.slice(0, -1))}><ArrowLeft className="h-5 w-5 shrink-0 [html.matchrim-accessibility-text_&]:h-[28px] [html.matchrim-accessibility-text_&]:w-[28px]" aria-hidden="true" /><span className="[html.matchrim-accessibility-text_&]:sr-only">Volver al vino anterior</span></button>
            : backLabel ? <Dialog.Close className="flex min-h-11 min-w-[44px] items-center gap-2 text-sm font-semibold text-red-900 [html.matchrim-accessibility-text_&]:min-h-[44px]"><ArrowLeft className="h-5 w-5 shrink-0 [html.matchrim-accessibility-text_&]:h-[28px] [html.matchrim-accessibility-text_&]:w-[28px]" aria-hidden="true" /><span className="[html.matchrim-accessibility-text_&]:sr-only">{backLabel}</span></Dialog.Close> : null}
          <Dialog.Title className={trail.length || backLabel ? 'sr-only' : 'text-base font-semibold'}>El vino y tú</Dialog.Title>
          <div className="flex shrink-0 flex-row-reverse items-center gap-1"><Dialog.Close className="flex h-11 w-11 items-center justify-center [html.matchrim-accessibility-text_&]:h-[44px] [html.matchrim-accessibility-text_&]:w-[44px]" aria-label="Cerrar explicación del vino"><X className="h-5 w-5 [html.matchrim-accessibility-text_&]:h-[28px] [html.matchrim-accessibility-text_&]:w-[28px]" aria-hidden="true" /></Dialog.Close>
            {shown && <ShareWine199 wine={{ name, producer: shown.winery, vintage: shown.vintage, region: shown.region }} store={{ id: shown.id, slug: shown.slugname }} />}</div>
        </div>
        <div ref={body} className="min-h-0 overflow-y-auto px-4 pb-[calc(1rem+var(--matchrim-safe-bottom))] [html.matchrim-accessibility-text_&]:px-[16px]">
          <Dialog.Description id="search-wine138-description" className="sr-only">El vino que has buscado y cómo encaja con tus gustos.</Dialog.Description>
          {shown && <div data-testid={usableStoreSensory138(shown) ? 'native-search-estimate138' : 'native-search-missing138'}>
            <WineSheet142 key={shown.id} row={shown} profile={profile} catalogueRule={catalogueRule && !trail.length} onRelated={next => setTrail(previous => [...previous, next])}
              actions={<NativeSaveChoice142 key={shown.id} wine={{ name, producer: shown.winery, vintage: shown.vintage, region: shown.region, country: shown.country, photo: shown.photo, type: shown.type, storeId: shown.id, storeSlug: shown.slugname }} />} />
          </div>}
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>;
};
