import { useEffect, useMemo, useRef, useState } from 'react';
import { goodPrice209, homeList209, inSpain209, maybeGood209, type UsualPrice209 } from '@/utils/fairPrice209';
import type { PricedLine209 } from '@/utils/goodPriceLine209';
import { askUsualPrice209, usualPriceId209 } from '@/utils/storeListing139';

export type GoodPrice209 = { price: number; usual: number };
/** Each answer weighs 100 KB: of a very long list only the ones that seem the best priced are asked. */
const ASKED209 = 15;
/** The bottle price and the usual one of each line that costs clearly less, by its place in the list. Of the others nothing is known here, so nothing can be said. */
export const useGoodPrices209 = (lines: readonly PricedLine209[], ready: boolean): ReadonlyMap<number, GoodPrice209> => {
  const [found, setFound] = useState<ReadonlyMap<string, UsualPrice209 | null>>(new Map()), [again, setAgain] = useState(0), failed = useRef(new Set<string>());
  useEffect(() => { const back = () => { if (failed.current.size) { failed.current.clear(); setAgain(turn => turn + 1); } }; window.addEventListener('online', back); return () => window.removeEventListener('online', back); }, []);
  const wanted = useMemo(() => !inSpain209() || !homeList209(lines.map(line => line.country)) ? [] : lines.flatMap((line, index) => line.wine && maybeGood209(line.price, line.typical, line.spread214)
    ? [{ index, id: usualPriceId209(line.wine), wine: line.wine, price: line.price, vintage: line.vintage, share: line.typical ? line.price / line.typical : .95 }] : []).sort((a, b) => a.share - b.share).slice(0, ASKED209), [lines]);
  const missing = ready ? wanted.filter(({ id }) => !found.has(id) && !failed.current.has(id)).map(({ id }) => id).join('\n') : '';
  useEffect(() => { if (!missing) return; let off = false; const ids = new Set(missing.split('\n')), queue = wanted.filter(({ id }) => ids.delete(id));
    const work = async () => { for (let next = queue.shift(); next && !off; next = queue.shift()) { const { id, wine } = next;
      try { const usual = await askUsualPrice209(wine); if (!off) setFound(current => new Map(current).set(id, usual)); } catch { failed.current.add(id); } } };
    void work(); void work(); return () => { off = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [missing, again]);
  return useMemo(() => new Map(wanted.flatMap(({ index, id, price, vintage }) => { const usual = goodPrice209(price, found.get(id), vintage); return usual === null ? [] : [[index, { price, usual }] as const]; })), [wanted, found]);
};

export const GoodPriceTag209 = ({ className = '', dark = false }: { className?: string; dark?: boolean }) => <span data-keep154 data-testid="good-price209"
  className={`inline-block w-fit shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-semibold leading-4 ${dark ? 'bg-emerald-100 text-emerald-950' : 'bg-emerald-800 text-white'} ${className}`}>Buen precio</span>;
const euros209 = (price: number) => `${Number.isInteger(price) ? price : price.toFixed(2).replace('.', ',')} €`;
export const GoodPriceNote209 = ({ good, bare = false }: { good: GoodPrice209; /** 210: the tag is already next to the price. */ bare?: boolean }) => <p className="my-3 flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-sm leading-6 text-stone-800" data-testid="good-price-note209">{!bare && <GoodPriceTag209 />}
  <span className="min-w-0">La botella está a {euros209(good.price)}: en otros restaurantes suele costar unos {good.usual} €.</span></p>;
