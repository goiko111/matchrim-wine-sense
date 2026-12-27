import { wineTitle193 } from '@/utils/storeName192';
import { useState } from 'react';
import { Scale } from 'lucide-react';
import { NativeStoreSearch139 } from '@/components/NativeStoreSearch139';
import type { PublicGlobalRow103 } from '@/utils/nativeGlobalCatalogue103';
import type { MatchrimProfileLike } from '@/utils/matchrimPassport';
import { usableStoreSensory138 } from '@/utils/storeEstimate138';
import { storeScore139 } from '@/utils/storeListing139';
import { matchrimLine202, ofYear202, ownOpinion202, ownText202 } from '@/utils/ownShow202';
import { useRatedWines157 } from '@/hooks/useRatedWines157';
import { better191, comparedTraits191, difference191 } from '@/utils/compareWines191';

const nameOf = (row: PublicGlobalRow103) => wineTitle193(row);
const number = (value: number) => value.toLocaleString('es-ES', { maximumFractionDigits: 1 });

/** 191: «Comparar con otro vino», inside every wine sheet: search one, see both. */
export const CompareWines191 = ({ row, profile }: { row: PublicGlobalRow103; profile?: MatchrimProfileLike | null }) => {
  const [open, setOpen] = useState(false), [query, setQuery] = useState(''), [other, setOther] = useState<PublicGlobalRow103 | null>(null), [empty, setEmpty] = useState(false);
  const rated202 = useRatedWines157(open);
  const mine = usableStoreSensory138(row), theirs = other ? usableStoreSensory138(other) : null; if (!mine) return null;
  if (!open) return <button type="button" className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-stone-300 bg-white px-4 text-sm font-semibold text-stone-900" onClick={() => setOpen(true)} data-testid="compare-open191"><Scale aria-hidden="true" className="shrink-0" style={{ width: 18, height: 18 }} />Comparar con otro vino</button>;
  const a = nameOf(row), b = other ? nameOf(other) : '', scoreA = profile ? storeScore139(profile, mine) : null, scoreB = profile && theirs ? storeScore139(profile, theirs) : null, ownA = ownOpinion202(rated202, { name: a, producer: row.winery, vintage: row.vintage, type: row.type }), ownB = other && ownOpinion202(rated202, { name: b, producer: other.winery, vintage: other.vintage, type: other.type });
  // 202: what they have said of either of them goes first: their number is its figure, and it is also what is compared.
  const shownA = ownA?.score?.value ?? scoreA, shownB = ownB?.score?.value ?? scoreB, numbers = [{ name: a, own: ownA, shown: shownA, calculated: scoreA }, { name: b, own: ownB, shown: shownB, calculated: scoreB }];
  const verdict = better191(a, b, shownA, shownB), said202 = numbers.flatMap(({ name, own }) => own?.state && !own.score ? [`${name}: ${ownText202(own)}.`] : []).join(' ');
  const figure202 = ({ own, shown }: typeof numbers[number]) => `${own?.score ? '' : '≈'}${shown}/100`, under202 = ({ own, calculated }: typeof numbers[number]) => own?.score ? [`tu nota${ofYear202(own)}`, matchrimLine202(own, calculated)].filter(Boolean).join(' · ') : null;
  return <section className="mt-3 min-w-0 rounded-2xl border border-stone-200 bg-white p-4 [html.matchrim-accessibility-text_&]:p-[12px]" aria-label="Comparar dos vinos" data-testid="compare191">
    <div className="flex items-center justify-between gap-3"><h4 className="text-base font-semibold text-stone-950">{theirs ? 'Los dos, uno al lado del otro' : '¿Con qué vino lo comparas?'}</h4>
      <button type="button" className="min-h-[44px] min-w-[52px] shrink-0 text-right text-sm font-semibold text-red-900" onClick={() => { setOpen(false); setOther(null); setQuery(''); setEmpty(false); }}>Cerrar</button></div>
    {!theirs || !other ? <div className="mt-2">{empty && <p role="status" className="mb-2 text-sm leading-6 text-stone-700">De ese vino Winerim no tiene los rasgos. Prueba con otro.</p>}
      <NativeStoreSearch139 browse inSheet profile={profile} rated202={rated202} query={query} onQuery={setQuery} onSelect={wine => { if (usableStoreSensory138(wine)) { setOther(wine); setEmpty(false); } else setEmpty(true); }} /></div>
    : <><p className="mt-1 text-sm leading-6 text-stone-800" data-testid="compare-text191">{difference191(a, b, mine, theirs)}{verdict ? ` ${verdict}` : ''}{said202 ? ` ${said202}` : ''}</p>
      {/* At the largest iOS text three columns broke every word: the same figures go one under another. */}
      <dl className="mt-3 hidden space-y-[12px] text-base text-stone-950 [html.matchrim-accessibility-text_&]:block">{comparedTraits191(mine, theirs).map(([key, label]) => <div key={key}><dt className="font-semibold">{label}</dt><dd>{a}: {number(mine[key])}</dd><dd>{b}: {number(theirs[key])}</dd></div>)}
        {shownA !== null && shownB !== null && <div><dt className="font-semibold">Contigo</dt>{numbers.map((item, at) => <dd key={at}>{item.name}: {figure202(item)}{under202(item) ? ` (${under202(item)})` : ''}</dd>)}</div>}</dl>
      <table className="mt-3 w-full table-fixed border-collapse text-sm [html.matchrim-accessibility-text_&]:hidden"><thead><tr className="align-bottom"><th scope="col" className="w-[28%] pb-2 text-left font-medium text-stone-500">De 0 a 5</th>
        {[row, other].map((wine, at) => <th key={at} scope="col" className="pb-2 pl-2 text-left font-semibold leading-5 text-stone-950 [overflow-wrap:anywhere]">{nameOf(wine)}{wine.vintage ? <span className="block font-normal text-stone-500">{wine.vintage}</span> : null}</th>)}</tr></thead>
        <tbody>{comparedTraits191(mine, theirs).map(([key, label]) => <tr key={key} className="border-t border-stone-100"><th scope="row" className="py-2 text-left font-normal text-stone-700 [overflow-wrap:anywhere]">{label}</th>
          {[mine, theirs].map((wine, at) => <td key={at} className="py-2 pl-2 align-middle"><span className="flex items-center gap-2"><span className="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-stone-200" aria-hidden="true"><span className="block h-full rounded-full bg-red-900" style={{ width: `${Math.max(0, Math.min(5, wine[key])) * 20}%` }} /></span><span className="shrink-0 tabular-nums text-stone-950">{number(wine[key])}</span></span></td>)}</tr>)}
          {shownA !== null && shownB !== null && <tr className="border-t border-stone-200"><th scope="row" className="py-2 text-left font-semibold text-stone-950">Contigo</th>{numbers.map((item, at) => <td key={at} className="py-2 pl-2 align-top font-semibold tabular-nums text-stone-950">{figure202(item)}{under202(item) && <span className="block text-xs font-normal leading-4 text-stone-600">{under202(item)}</span>}</td>)}</tr>}</tbody></table>
      <button type="button" className="mt-2 min-h-[44px] text-sm font-semibold text-red-900" onClick={() => { setOther(null); setQuery(''); }}>Comparar con otro</button></>}
  </section>;
};
