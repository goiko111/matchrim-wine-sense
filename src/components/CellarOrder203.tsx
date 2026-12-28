import { ArrowDownUp, Check } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { ORDERS203, type Order203 } from '@/utils/cellarOrder203';

/** 203: the order of the list, in words, over the first wine. With a handful of wines there is nothing to order and it is not shown. */
export const CellarOrder203 = ({ order, rated, onOrder }: { order: Order203; /** Something in this list has been rated. */ rated: boolean; onOrder: (order: Order203) => void }) => {
  const now = ORDERS203.find(([key]) => key === order)![1];
  return <DropdownMenu><DropdownMenuTrigger asChild><button type="button" data-testid="cellar-order203" aria-label={`Ordenar los vinos. Ahora: ${now}`} className="mb-2 flex min-h-[44px] max-w-full items-center gap-2 rounded-lg pr-2 text-left text-sm font-semibold text-stone-800">
      <ArrowDownUp className="shrink-0 text-stone-600" style={{ width: 16, height: 16 }} aria-hidden="true" /><span className="min-w-0">{now}</span></button></DropdownMenuTrigger>
    <DropdownMenuContent align="start" collisionPadding={12} className="max-h-[var(--radix-dropdown-menu-content-available-height)] max-w-[calc(100vw-2rem)] overflow-y-auto"><DropdownMenuRadioGroup value={order} onValueChange={value => onOrder(value as Order203)}>
      {ORDERS203.filter(([key]) => rated || key !== 'score' || order === 'score').map(([key, label]) => <DropdownMenuRadioItem key={key} value={key} className="min-h-[48px] gap-2 pl-3 pr-10 text-base [&>span:first-child]:hidden">
        <span className="min-w-0 whitespace-normal">{label}</span>{key === order && <Check className="absolute right-3 h-5 w-5 shrink-0 text-red-900" aria-hidden="true" />}</DropdownMenuRadioItem>)}
    </DropdownMenuRadioGroup></DropdownMenuContent></DropdownMenu>; };
