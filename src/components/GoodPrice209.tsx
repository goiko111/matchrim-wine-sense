import { useEffect, useMemo, useRef, useState } from 'react';
import { comparable209, goodPrice209, inSpain209, maybeGood209, otherSize209, type UsualPrice209 } from '@/utils/fairPrice209';
import { askUsualPrice209, usualPriceId209, type PricedWine209 } from '@/utils/storeListing139';

/** A line of the list with the wine it is for certain. The wine that was chosen by its price («probablemente, por el precio») comes without it: it would be compared with itself. */
export type PricedLine209 = { price: number | null; vintage: number | string | null | undefined; text: string; wine: (PricedWine209 & { country?: string | null }) | null; typical?: number | null };

// 209: only the wines that may be a good price are asked, two at a time: the store is the one the restaurants of Winerim work with.
/** The usual price of each line that costs clearly less, by its place in the list. Of the others nothing is known here, so nothing can be said. */
export const useGoodPrices209 = (lines: readonly PricedLine209[], ready: boolean): ReadonlyMap<number, number> => {
  const [found, setFound] = useState<ReadonlyMap<string, UsualPrice209 | null>>(new Map()), failed = useRef(new Set<string>());
  const wanted = useMemo(() => { if (!inSpain209()) return []; const here = comparable209(lines.map(line => line.wine?.country));
    return lines.flatMap((line, index) => line.wine && here(line.wine.country) && !otherSize209(line.text) && maybeGood209(line.price, line.typical)
      ? [{ index, id: usualPriceId209(line.wine), wine: line.wine, price: line.price, vintage: line.vintage }] : []); }, [lines]);
  const missing = ready ? wanted.filter(({ id }) => !found.has(id) && !failed.current.has(id)).map(({ id }) => id).join('\n') : '';
  useEffect(() => { if (!missing) return; let off = false; const ids = new Set(missing.split('\n')), queue = wanted.filter(({ id }) => ids.delete(id));
    const work = async () => { for (let next = queue.shift(); next && !off; next = queue.shift()) { const { id, wine } = next;
      try { const usual = await askUsualPrice209(wine); if (!off) setFound(current => new Map(current).set(id, usual)); } catch { failed.current.add(id); } } };
    void work(); void work(); return () => { off = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [missing]);
  return useMemo(() => new Map(wanted.flatMap(({ index, id, price, vintage }) => { const usual = goodPrice209(price, found.get(id), vintage); return usual === null ? [] : [[index, usual] as const]; })), [wanted, found]);
};

export const GoodPriceTag209 = ({ className = '', dark = false }: { className?: string; dark?: boolean }) => <span data-keep154 data-testid="good-price209"
  className={`inline-block w-fit shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-semibold leading-4 ${dark ? 'bg-emerald-100 text-emerald-950' : 'bg-emerald-800 text-white'} ${className}`}>Buen precio</span>;
export const goodPriceText209 = (usual: number) => `En otros restaurantes suele costar unos ${usual} €.`;
export const GoodPriceNote209 = ({ usual }: { usual: number }) => <p className="my-3 flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-sm leading-6 text-stone-800" data-testid="good-price-note209"><GoodPriceTag209 />{goodPriceText209(usual)}</p>;
