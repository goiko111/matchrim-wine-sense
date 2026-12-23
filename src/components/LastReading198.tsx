import { ChevronRight, History } from 'lucide-react';

/** 198: the way back to what was read last, with what the person corrected on it. */
export const LastReadingCard198 = ({ title, detail, onOpen }: { title: string; detail: string; onOpen: () => void }) =>
  <button type="button" onClick={onOpen} data-testid="last-reading198"
    className="flex min-h-14 w-full min-w-0 items-center gap-3 rounded-2xl bg-white px-4 py-3 text-left ring-1 ring-stone-200 active:bg-stone-50 [html.matchrim-accessibility-text_&]:flex-col [html.matchrim-accessibility-text_&]:items-start [html.matchrim-accessibility-text_&]:gap-[8px] [html.matchrim-accessibility-text_&]:px-[12px]">
    <History className="h-6 w-6 shrink-0 text-red-900" aria-hidden="true" />
    <span className="min-w-0 flex-1 text-base font-semibold leading-5 text-stone-950 [overflow-wrap:anywhere]">{title}
      <span className="block text-sm font-normal leading-5 text-stone-600">{detail}</span></span>
    <ChevronRight className="h-5 w-5 shrink-0 text-stone-500 [html.matchrim-accessibility-text_&]:hidden" aria-hidden="true" />
  </button>;
