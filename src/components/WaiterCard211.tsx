import { useRef } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Smartphone } from 'lucide-react';
import type { WaiterCard211 as Card } from '@/utils/waiterCard211';

/** 211: what opens it, under the wine chosen and on its sheet. */
export const ShowWaiter211 = ({ dark = false, onShow }: { dark?: boolean; onShow: (from: HTMLElement) => void }) => <button type="button" data-keep154 data-testid="show-waiter211" onClick={event => onShow(event.currentTarget)}
  className={`matchrim-pressable my-1 flex min-h-[48px] w-full min-w-0 items-center justify-center gap-2 rounded-full border bg-transparent px-[16px] py-[10px] text-base font-semibold ${dark ? 'border-white/50 text-white' : 'border-stone-300 text-red-900'}`}><Smartphone className="shrink-0" style={{ width: 20, height: 20 }} aria-hidden="true" /><span className="min-w-0">Enseñar al camarero</span></button>;

// It is for somebody on the other side of the table: the name is as large as it fits without breaking a word, and the size of text of the phone only moves the least it can be.
const large = (name: string) => name.length <= 32 ? '[--waiter211:44px]' : name.length <= 60 ? '[--waiter211:36px] [html.matchrim-accessibility-text_&]:[--waiter211:44px]' : name.length <= 110 ? '[--waiter211:30px] [html.matchrim-accessibility-text_&]:[--waiter211:40px]' : '[--waiter211:26px] [html.matchrim-accessibility-text_&]:[--waiter211:40px]';
const fits = (name: string) => `max(26px, min(var(--waiter211), calc((100vw - 48px) / ${(Math.max(4, ...name.split(/[\s-]+/).map(word => word.length * (word === word.toUpperCase() ? 0.72 : 0.62)))).toFixed(2)})))`;
const line = 'text-[22px] leading-[30px] [html.matchrim-accessibility-text_&]:text-[32px] [html.matchrim-accessibility-text_&]:leading-[40px]';
// Above everything, also the notices of the app («12 vinos leídos» was left over the name).
/** Only the wine, in large letters. `card` is a copy made when it was opened: the list may go on moving underneath. */
export const WaiterCard211 = ({ card, onClose, onClosed }: { card: Card | null; onClose: () => void; /** To give the focus back to what opened it. */ onClosed: () => void }) => {
  const last = useRef<Card | null>(null); if (card) last.current = card; const shown = card ?? last.current;
  return <Dialog.Root open={card !== null} onOpenChange={open => { if (!open) onClose(); }}>
    <Dialog.Portal><Dialog.Overlay className="fixed inset-0 z-[1000000000] bg-white" />
      <Dialog.Content aria-describedby={undefined} data-testid="waiter-card211" onCloseAutoFocus={event => { event.preventDefault(); onClosed(); }} className="fixed inset-0 z-[1000000000] flex min-w-0 flex-col bg-white pb-[calc(12px+var(--matchrim-safe-bottom))] pt-[calc(16px+var(--matchrim-safe-top))] text-stone-950 outline-none">
        {shown && <div role="group" tabIndex={0} aria-label="El vino, para enseñarlo" className="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto px-[24px] outline-none"><div className="my-auto min-w-0 space-y-4 py-[16px] [overflow-wrap:anywhere]" style={{ WebkitTextSizeAdjust: '100%', hyphens: 'none', WebkitHyphens: 'none' }}>
          <Dialog.Title className={`font-bold leading-[1.15] tracking-tight ${large(shown.name)}`} style={{ fontSize: fits(shown.name), hyphens: 'none', WebkitHyphens: 'none' }} data-testid="waiter-name211">{shown.name}</Dialog.Title>
          {shown.more && <p className={`font-medium text-stone-800 ${line}`}>{shown.more}</p>}
          {shown.size && <p className={`font-semibold ${line}`} data-testid="waiter-size211">{shown.size}</p>}
          {shown.price && <p className={`font-semibold ${line}`} data-testid="waiter-price211">{shown.price}</p>}
          {shown.line && <p className="text-[18px] leading-[26px] text-stone-700 [html.matchrim-accessibility-text_&]:text-[26px] [html.matchrim-accessibility-text_&]:leading-[34px]" data-testid="waiter-line211">En la carta: {shown.line}</p>}
        </div></div>}
        <div className="shrink-0 px-[24px] pt-[12px]"><Dialog.Close className="flex min-h-[52px] w-full items-center justify-center rounded-full border border-stone-300 bg-white px-[16px] py-[10px] text-base font-semibold text-stone-950" data-testid="waiter-close211">Cerrar</Dialog.Close></div>
      </Dialog.Content></Dialog.Portal>
  </Dialog.Root>;
};
