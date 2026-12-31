import { Bookmark, ChevronRight } from 'lucide-react';
import { wantedNames215 } from '@/utils/wanted215';

/** 215: over the list, that some of its wines are the ones they had kept to try. One opens its sheet; several, or one that is there by the glass and by the bottle, the list with only those. */
export const WantedHere215 = ({ names, onOpen }: { names: readonly string[]; onOpen: (from: HTMLElement) => void }) => names.length === 0 ? null
  : <button type="button" data-testid="menu-wanted215" onClick={event => onOpen(event.currentTarget)} className="matchrim-pressable flex min-h-[48px] w-full min-w-0 items-center gap-3 rounded-2xl bg-white px-4 py-3 text-left ring-1 ring-stone-200">
    <Bookmark className="shrink-0 text-red-900" style={{ width: 22, height: 22 }} aria-hidden="true" />
    <span className="min-w-0 flex-1"><span className="block text-sm font-semibold leading-5 text-stone-950">{names.length === 1 ? 'Aquí hay un vino que querías probar' : `Aquí hay ${names.length} vinos que querías probar`}</span>
      <span className="block break-words text-sm leading-5 text-stone-600">{wantedNames215(names)}</span></span>
    <ChevronRight aria-hidden="true" className="shrink-0 text-stone-400 [html.matchrim-accessibility-text_&]:hidden" style={{ width: 20, height: 20 }} /></button>;

/** On the wine's row and on its sheet. */
export const WantedTag215 = ({ text, className = '' }: { text: string; className?: string }) => <span className={`flex w-fit min-w-0 items-start gap-1.5 text-sm font-semibold leading-5 text-red-900 ${className}`} data-testid="wanted-tag215">
  <Bookmark className="mt-[2px] shrink-0 fill-red-900" style={{ width: 16, height: 16 }} aria-hidden="true" /><span className="min-w-0">{text}</span></span>;
