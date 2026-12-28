import { useEffect, useState, type ReactNode } from 'react';
import { ScorePill150 } from '@/components/Relief150';
import { matchrimLine202, ownTitle202, yours202 } from '@/utils/ownShow202';
import type { Opinion202 } from '@/utils/ownScore202';
import { estimateListing139, storeAffinity139 } from '@/utils/storeListing139';
import type { MatchrimProfileLike } from '@/utils/matchrimPassport';

// 156: with several bottles in one photo each row said «Pendiente · Afinidad pendiente · Sin ficha de Winerim todavía»,
// and yet opening the wine showed 79/100: the row never asked the store. It asks now, with the very estimate the
// wine's own sheet shows, and keeps the old words only while it waits or when the store has nothing.
/** 202: the row of a wine that already has the person's number. */
export const OwnRow202 = ({ own, calculated }: { own: Opinion202; calculated: number | null }) => own.score && <span className="flex flex-wrap items-center gap-2" data-testid="row-own202"><ScorePill150 score={own.score.value} />
  <span className="text-sm font-semibold text-stone-800">{[yours202(own), matchrimLine202(own, calculated)].filter(Boolean).join(' · ')}</span></span>;

/** 202: `own` is what the person said of this wine: their number takes the place of the estimate. */
export const RowEstimate156 = ({ identity, profile, children, onSpoken172, onFigure204, own = null }: { /** 204: the figure of the row, for the comparison under the list. */ onFigure204?: (figure: { affinity: number; shown: string; sure: boolean } | null) => void; identity: { name?: string | null; producer?: string | null; vintage?: string | number | null };
  profile: MatchrimProfileLike | null; children: ReactNode; onSpoken172?: (words: string | null) => void; own?: Opinion202 | null }) => {
  const key = JSON.stringify([identity.name, identity.producer, identity.vintage]);
  const [found, setFound] = useState<{ key: string; score: number; title: string } | null>(null);
  const [range, setRange] = useState<{ key: string; low: number; high: number } | null>(null);
  useEffect(() => {
    // 157: a label that gives no winery («Psi») still asks: the store matches it by its exact name, or not at all.
    if (!profile || !identity.name?.trim()) return;
    const controller = new AbortController();
    void estimateListing139({ name: identity.name, producer: identity.producer, vintage: identity.vintage }, controller.signal).then(match => {
      if (controller.signal.aborted || !match) return;
      // 168: the store knows the winery but the label does not say which of its wines: the row said nothing at all.
      // It now gives the span those wines cover, as the list of a restaurant does, and the sheet lets the person choose.
      if (match.kind === 'range') {
        const scores = match.options.map(option => storeAffinity139(profile, option.attributes)).flatMap(result => result.state === 'ready' ? [result.score] : []);
        if (scores.length) setRange({ key, low: Math.round(Math.min(...scores)), high: Math.round(Math.max(...scores)) });
        return;
      }
      const result = storeAffinity139(profile, match.estimate.attributes);
      if (result.state === 'ready') setFound({ key, score: result.score, title: result.title });
    }, () => undefined);
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, Boolean(profile)]);
  // 172: VoiceOver read the row's old words («Afinidad pendiente: Sin nota todavía») while the row showed ≈74; the row is told what is on screen.
  const mine202 = own?.score ? { value: own.score.value, title: ownTitle202(own), beside: matchrimLine202(own, found?.key === key ? found.score : null) } : null;
  const spoken = mine202 ? `${mine202.title}${mine202.beside ? `. ${mine202.beside}` : ''}` : found?.key === key ? `Afinidad estimada: ${found.score} de 100. ${found.title}`
    : range?.key === key ? (range.low === range.high ? `Sobre ${range.low} de 100` : `Entre ${range.low} y ${range.high} de 100`) + ', según cuál de los vinos de esta bodega sea' : null;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { onSpoken172?.(spoken); }, [spoken]);
  const figure204 = found?.key === key ? { affinity: found.score, shown: `≈${found.score}`, sure: true } : range?.key === key ? { affinity: (range.low + range.high) / 2, shown: range.low === range.high ? `≈${range.low}` : `${range.low}–${range.high}`, sure: false } : null;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { onFigure204?.(figure204); }, [figure204?.shown, figure204?.sure]);
  if (own?.score) return <OwnRow202 own={own} calculated={found?.key === key ? found.score : null} />;
  return found?.key === key
    ? <span className="flex flex-wrap items-center gap-2" data-testid="row-estimate156"><ScorePill150 score={found.score} estimate /><span className="text-sm font-semibold text-stone-800">{found.title}</span></span>
    : range?.key === key
      ? <span className="block text-sm font-semibold leading-5 text-stone-800" data-testid="row-range168">{range.low === range.high ? `Sobre ${range.low} de 100` : `Entre ${range.low} y ${range.high} de 100`}
        <span className="block text-xs font-normal text-stone-600">Según cuál de los vinos de esta bodega sea. Toca para elegirlo.</span></span>
      : <>{children}</>;
};

// 163: the row's picture. The store's bottle photo when the store has that wine (asked with the same shared search
// as the estimate, so it costs no extra call); otherwise the bottle as the person photographed it.
export const RowPhoto163 = ({ identity, crop }: { identity: { name?: string | null; producer?: string | null; vintage?: string | number | null } | null; crop: string | null }) => {
  const key = JSON.stringify([identity?.name, identity?.producer, identity?.vintage]);
  const [photo, setPhoto] = useState<{ key: string; src: string } | null>(null);
  useEffect(() => {
    if (!identity?.name?.trim()) return;
    const controller = new AbortController();
    void estimateListing139({ name: identity.name, producer: identity.producer, vintage: identity.vintage }, controller.signal).then(match => {
      const src = match?.kind === 'exact' ? match.estimate.row.photo : null;
      if (!controller.signal.aborted && src) setPhoto({ key, src });
    }, () => undefined);
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  const store = photo?.key === key ? photo.src : null;
  if (!store && !crop) return null;
  return <img src={store ?? crop ?? ''} alt="" aria-hidden="true" data-testid={store ? 'row-photo163' : 'row-photo160'} onError={() => setPhoto(null)}
    className={`absolute right-3 top-3 h-20 w-14 rounded-lg shadow-sm [html.matchrim-accessibility-text_&]:static [html.matchrim-accessibility-text_&]:h-[120px] [html.matchrim-accessibility-text_&]:w-[84px] ${store ? 'bg-white object-contain' : 'object-cover'}`} />;
};
