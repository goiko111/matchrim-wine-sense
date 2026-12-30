import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { Coins, BriefcaseBusiness, Scale, ShieldCheck, UserRound } from 'lucide-react';
import { formatScanPrice, singlePriceCurrency } from '@/utils/scanMoney';
import { matchrimLine202, ownTitle202, yours202 } from '@/utils/ownShow202';
import { personalVerdictTitle159 } from '@/utils/nativeRescanVerdict159';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  bothFormats204,
  buildWineComparisonDecision,
  comparedScore202,
  someFormat204,
  wineComparisonPrice,
  wineComparisonPriceFormat,
  type ComparableWine,
  type WineDecisionMode,
  type WineDecisionPriority,
  type WineServiceFormat,
} from '@/utils/wineComparison';

interface WineComparisonWorkspaceProps {
  wines: ComparableWine[];
}

const attributeLabels: Array<[keyof NonNullable<ComparableWine['attributes']>, string]> = [
  ['body', 'Cuerpo'],
  ['acidity', 'Acidez'],
  ['tannin', 'Tanino'],
  ['sweetness', 'Dulzor'],
  ['fruit', 'Fruta'],
  ['wood', 'Madera'],
  ['intensity', 'Intensidad'],
];

const priorityLabels: Record<WineDecisionPriority, string> = {
  affinity: 'Mayor afinidad',
  certainty: 'Identidad más segura',
  value: 'Mejor valor',
};

const formatPrice = (wine: ComparableWine) => formatScanPrice(wine.price, wine.currency) ?? 'Sin precio';

const formatService = (service: ComparableWine['service']) => {
  if (service === 'glass') return 'Copa';
  if (service === 'bottle') return 'Botella';
  if (service === 'both') return 'Copa y botella';
  return 'Sin confirmar';
};

const AttributeValue = ({ value }: { value: number | null | undefined }) => {
  if (typeof value !== 'number' || !Number.isFinite(value)) return <span className="text-slate-400">-</span>;
  if (Capacitor.isNativePlatform()) return value >= 0 && value <= 5
    ? <span aria-label={`${value} de 5`}>{value}/5</span> : <span className="text-slate-400">-</span>;
  const normalized = Math.max(1, Math.min(5, Math.round(value)));
  return <span aria-label={`${normalized} de 5`}>{normalized}/5</span>;
};

export const WineComparisonWorkspace = ({ wines }: WineComparisonWorkspaceProps) => {
  const isNative = Capacitor.isNativePlatform();
  const nativeScrollStyle = isNative ? { scrollMarginTop: 'calc(var(--matchrim-safe-top) + 144px)' } : undefined;
  // 202: their number is the figure of the wine, with what Matchrim calculated in the line under it.
  const figure202 = (wine: ComparableWine) => comparedScore202(wine);
  const title202 = (wine: ComparableWine) => wine.personal202?.score ? [yours202(wine.personal202), matchrimLine202(wine.personal202, wine.affinity ?? null)].filter(Boolean).join(' · ') : ownTitle202(wine.personal202 ?? null) ?? (wine.personalRating ? personalVerdictTitle159(wine.personalRating) : null);
  const shown204 = (wine: ComparableWine) => wine.shown204 ? `${wine.shown204}/100` : formatAffinity(figure202(wine)!);
  const formatAffinity = (score: number) => `${Math.round(score)}${isNative ? '/100' : '%'}`;
  const comparisonId = useId();
  const [selectedIds, setSelectedIds] = useState<string[]>(() => wines.slice(0, 3).map((wine) => wine.id));
  const selectionEditedRef = useRef(false);
  const [mode, setMode] = useState<WineDecisionMode>('personal');
  const [picked204, setPriority] = useState<WineDecisionPriority>('affinity');
  const [budget, setBudget] = useState('');
  const [serviceFormat, setServiceFormat] = useState<WineServiceFormat>('any');
  const hasPrices = wines.some((wine) => [wine.price, wine.prices?.glass, wine.prices?.bottle]
    .some((price) => typeof price === 'number' && Number.isFinite(price)));
  const hasServiceFormats = wines.some((wine) => wine.service);
  const hasAffinities = wines.some((wine) => comparedScore202(wine) !== null);

  useEffect(() => {
    setSelectedIds((current) => {
      const available = current.filter((id) => wines.some((wine) => wine.id === id)).slice(0, 5);
      if (!selectionEditedRef.current) return wines.slice(0, 3).map((wine) => wine.id);
      return available;
    });
  }, [wines]);

  // 204: with the scores arriving after the wines it stayed for good in «El que mejor hemos reconocido», and the first was not the one of the list.
  const priority: WineDecisionPriority = isNative && picked204 === 'affinity' && !hasAffinities ? 'certainty' : picked204;
  useEffect(() => {
    if (!isNative && wines.length > 0 && !hasAffinities && priority === 'affinity') setPriority('certainty');
  }, [hasAffinities, isNative, priority, wines.length]);

  const selectedWines = useMemo(
    () => selectedIds.flatMap((id) => {
      const wine = wines.find((candidate) => candidate.id === id);
      return wine ? [wine] : [];
    }),
    [selectedIds, wines],
  );
  // 134: the Spanish decimal keypad types "25,50"; a comma budget was silently ignored.
  const numericBudget = budget.trim() && Number.isFinite(Number(budget.trim().replace(',', '.'))) ? Number(budget.trim().replace(',', '.')) : null;
  const priceFormat = wineComparisonPriceFormat(selectedWines, mode === 'service' ? serviceFormat : 'any');
  const priceCurrency = priceFormat ? singlePriceCurrency(selectedWines.map((wine) => ({
    price: wineComparisonPrice(wine, priceFormat), currency: wine.currency,
  }))) : null;
  const decision = useMemo(() => buildWineComparisonDecision(selectedWines, {
    mode,
    priority,
    budget: numericBudget,
    budgetCurrency: priceCurrency,
    serviceFormat: mode === 'service' ? serviceFormat : 'any',
  }), [mode, numericBudget, priceCurrency, priority, selectedWines, serviceFormat]);
  const decisionLabel = decision.actionability === 'provisional'
    ? (isNative ? 'Seguramente este, pero falta algún dato' : 'Opción provisional: confirma los datos')
    : priority === 'certainty'
      ? (isNative ? 'El que mejor hemos reconocido' : mode === 'service' ? 'Identidad más segura para servir' : 'Identidad más segura')
      : (mode === 'service' ? (isNative ? 'Elección para la mesa' : 'Elección para servir') : 'Elección para ti');
  // 204: on the phone the comparison talked like a form («certeza», «Identidad más segura», «formato pendiente»).
  const words204: Record<WineDecisionPriority, string> = isNative ? { affinity: 'El que más encaja contigo', certainty: 'El que mejor hemos reconocido', value: 'El que más encaja por lo que cuesta' }
    : { affinity: 'Mayor afinidad', certainty: 'Identidad más segura', value: 'Mejor valor' };

  const toggleWine = (wineId: string) => {
    selectionEditedRef.current = true;
    setSelectedIds((current) => current.includes(wineId)
      ? current.filter((id) => id !== wineId)
      : current.length < 5
        ? [...current, wineId]
        : current);
  };

  if (wines.length < 2) return null;

  return (
    <section className={isNative ? 'min-w-0 break-words py-4' : 'matchrim-surface min-w-0 break-words rounded-lg p-4'} aria-labelledby="wine-comparison-title">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 id="wine-comparison-title" style={nativeScrollStyle} className="text-lg font-semibold text-slate-950">Comparar 2–5 vinos</h3>
          <p className="mt-1 text-sm matchrim-muted">{isNative ? 'Marca los que dudas y te decimos cuál pedir.' : 'Elige referencias y decide con afinidad, certeza, precio y formato por separado.'}</p>
        </div>
        {isNative ? <span className="text-xs font-medium text-slate-600">{selectedIds.length === 1 ? '1 marcado' : `${selectedIds.length} marcados`}, hasta 5</span>
          : <span className="text-xs font-medium text-slate-500">{selectedIds.length}/5 seleccionados</span>}
      </div>

      <div className="mt-4 grid min-w-0 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {wines.map((wine, index) => {
          const selected = selectedIds.includes(wine.id);
          const disabled = !selected && selectedIds.length >= 5;
          const identityDescriptionId = `${comparisonId}-identity-${index}`;
          return (
            <label
              key={wine.id}
              className={`matchrim-pressable flex min-h-14 min-w-0 max-w-full items-center gap-3 overflow-hidden rounded-md border px-3 py-2 ${selected ? 'border-red-800 bg-red-50' : 'border-stone-200 bg-white'} ${disabled ? 'opacity-50' : ''}`}
            >
              <Checkbox style={nativeScrollStyle} checked={selected} disabled={disabled} onCheckedChange={() => toggleWine(wine.id)} aria-label={`Comparar ${wine.name}`} aria-describedby={wine.identityConfirmed === false && !wine.known204 ? identityDescriptionId : undefined} />
              <span className="min-w-0 flex-1">
                <span className="block whitespace-normal break-words text-sm font-semibold text-slate-950">{wine.name}</span>
                <span className="block whitespace-normal break-words text-xs text-slate-500">{wine.producer || wine.region || (isNative ? '' : 'Identidad parcial')}</span>
                {isNative && wine.personalRating && <span className="block whitespace-normal break-words text-xs font-semibold text-stone-900">{title202(wine)}</span>}
                {wine.identityConfirmed === false && !wine.known204 && <span id={identityDescriptionId} className="block text-xs font-medium text-amber-800">{isNative ? 'Todavía sin reconocer' : 'Referencia por confirmar'}</span>}
              </span>
              {figure202(wine) != null && <span className="shrink-0 text-sm font-bold text-red-900">{shown204(wine)}</span>}
            </label>
          );
        })}
      </div>

      {selectedWines.length < 2 ? (
        <p className="mt-4 rounded-md border-l-4 border-amber-400 bg-amber-50 px-3 py-2 text-sm text-amber-950">Selecciona al menos dos vinos para comparar.</p>
      ) : (
        <>
          <div className="mt-5 grid gap-4 lg:grid-cols-[auto_minmax(12rem,1fr)_minmax(10rem,0.7fr)]">
            <div>
              <Label className="mb-2 block">{isNative ? '¿Para quién?' : 'Decisión'}</Label>
              <div style={nativeScrollStyle} className="inline-flex max-w-full flex-wrap rounded-md border border-stone-200 bg-stone-100 p-1" role="group" aria-label="Modo de comparación">
                <button
                  type="button"
                  style={nativeScrollStyle}
                  className={`matchrim-pressable flex min-h-11 items-center gap-2 rounded px-3 text-sm font-medium ${mode === 'personal' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600'}`}
                  onClick={() => setMode('personal')}
                  aria-pressed={mode === 'personal'}
                >
                  <UserRound className="h-4 w-4" /> Para mí
                </button>
                <button
                  type="button"
                  style={nativeScrollStyle}
                  className={`matchrim-pressable flex min-h-11 items-center gap-2 rounded px-3 text-sm font-medium ${mode === 'service' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600'}`}
                  onClick={() => setMode('service')}
                  aria-pressed={mode === 'service'}
                >
                  <BriefcaseBusiness className="h-4 w-4" />{isNative ? ' Para la mesa' : ' Servicio'}
                </button>
              </div>
            </div>

            <div>
              <Label htmlFor="comparison-priority">{isNative ? '¿Qué buscas?' : 'Prioridad'}</Label>
              <Select value={priority} onValueChange={(value) => setPriority(value as WineDecisionPriority)}>
                <SelectTrigger id="comparison-priority" style={nativeScrollStyle} className={isNative ? 'mt-2 h-auto min-h-11 whitespace-normal [&>span]:line-clamp-none [&>span]:whitespace-normal' : 'mt-2 min-h-11'}><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="affinity" disabled={!hasAffinities}>{words204.affinity}</SelectItem>
                  <SelectItem value="certainty">{words204.certainty}</SelectItem>
                  <SelectItem value="value" disabled={!hasAffinities || !hasPrices || !priceCurrency}>{words204.value}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {hasPrices && (
              <div>
                <Label htmlFor="comparison-budget">Presupuesto máximo{priceCurrency ? ` (${priceCurrency})` : isNative ? (priceFormat ? ' (no vemos la moneda)' : bothFormats204(selectedWines) ? ' (hay precios de copa y de botella)' : someFormat204(selectedWines) ? ' (de alguno no sabemos si es por copa o por botella)' : ' (la carta no dice si es por copa o por botella)') : priceFormat ? ' (moneda pendiente)' : ' (formato pendiente)'}</Label>
                <div className="relative mt-2">
                  <Coins className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                  <Input id="comparison-budget" style={nativeScrollStyle} inputMode="decimal" value={budget} disabled={!priceCurrency} onChange={(event) => setBudget(event.target.value)} className="min-h-11 pl-9" placeholder="Sin límite" />
                </div>
              </div>
            )}

            {mode === 'service' && hasServiceFormats && (
              <div>
                <Label htmlFor="comparison-service">Formato</Label>
                <Select value={serviceFormat} onValueChange={(value) => setServiceFormat(value as WineServiceFormat)}>
                  <SelectTrigger id="comparison-service" style={nativeScrollStyle} className={isNative ? 'mt-2 h-auto min-h-11 whitespace-normal [&>span]:line-clamp-none [&>span]:whitespace-normal' : 'mt-2 min-h-11'}><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Cualquier formato</SelectItem>
                    <SelectItem value="glass">Por copa</SelectItem>
                    <SelectItem value="bottle">Por botella</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>

          {isNative && mode === 'personal' && selectedWines.length > 0 && selectedWines.every(wine => wine.personalRating === 'not_for_me') && (
            <p className="mt-5 border-l-4 border-stone-400 px-4 py-3 text-sm text-stone-700" role="status">Ya has indicado que estos vinos no te gustan. No te recomiendo ninguno para ti.</p>
          )}
          {decision.primary && (!isNative || hasAffinities) && (
            <div className={`mt-5 rounded-lg border-l-4 px-4 py-3 ${decision.actionability === 'ready' ? 'border-red-900 bg-stone-50' : 'border-amber-500 bg-amber-50'}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className={isNative ? 'min-w-0 max-w-full break-words' : undefined}>
                  <div className={`flex items-center gap-2 text-sm font-semibold ${decision.actionability === 'ready' ? 'text-red-950' : 'text-amber-950'}`}>
                    {priority === 'certainty' ? <ShieldCheck className="h-4 w-4" /> : <Scale className="h-4 w-4" />}
                    {decisionLabel}
                  </div>
                  <p className="mt-1 text-lg font-semibold text-slate-950">{decision.primary.wine.name}</p>
                </div>
                {!isNative && <span className="text-xs font-semibold text-slate-500">{priorityLabels[priority]}</span>}
              </div>
              <ul className="mt-2 space-y-1 text-sm text-slate-700">
                {decision.primary.reasons.map((reason) => <li key={reason}>• {reason}</li>)}
                {decision.primary.cautions.map((caution) => <li key={caution} className="text-amber-800">• {caution}</li>)}
              </ul>
              {decision.actionability === 'provisional' && (
                <p className="mt-2 text-sm font-medium text-amber-950">{isNative ? 'Comprueba el nombre y el precio en la carta antes de pedirlo.' : 'No uses este orden como recomendación final hasta confirmar identidad, precio o formato pendiente.'}</p>
              )}
            </div>
          )}

          <div className="mt-5 hidden overflow-x-auto md:block">
            <table className="w-full min-w-[44rem] border-collapse text-sm">
              <thead>
                <tr className="border-b border-stone-200 text-left text-xs text-slate-500">
                  <th className="px-2 py-2 font-medium">Dato</th>
                  {decision.ordered.map(({ wine }) => <th key={wine.id} className="px-2 py-2 font-semibold text-slate-900">{wine.name}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                <tr><th className="px-2 py-2 text-left font-medium">Afinidad</th>{decision.ordered.map(({ wine }) => <td key={wine.id} className="px-2 py-2">{figure202(wine) == null ? '-' : shown204(wine)}</td>)}</tr>
                {isNative && wines.some(wine => wine.personalRating) && <tr><th className="px-2 py-2 text-left font-medium">Tu valoración</th>{decision.ordered.map(({ wine }) => <td key={wine.id} className="px-2 py-2">{wine.personalRating ? title202(wine) : 'Sin valorar'}</td>)}</tr>}
                {!isNative && <tr><th className="px-2 py-2 text-left font-medium">Confianza de identidad</th>{decision.ordered.map(({ wine }) => <td key={wine.id} className="px-2 py-2">{wine.identityReviewedByUser ? 'Revisada por ti' : wine.confidence == null ? '-' : `${Math.round((wine.confidence > 1 ? wine.confidence / 100 : wine.confidence) * 100)}%`}</td>)}</tr>}
                {hasPrices && <tr><th className="px-2 py-2 text-left font-medium">Precio</th>{decision.ordered.map(({ wine }) => <td key={wine.id} className="px-2 py-2">{formatPrice(wine)}</td>)}</tr>}
                {hasServiceFormats && <tr><th className="px-2 py-2 text-left font-medium">Servicio</th>{decision.ordered.map(({ wine }) => <td key={wine.id} className="px-2 py-2">{formatService(wine.service)}</td>)}</tr>}
                {attributeLabels.map(([key, label]) => decision.ordered.some(({ wine }) => wine.attributes?.[key] != null) && (
                  <tr key={key}><th className="px-2 py-2 text-left font-medium">{label}</th>{decision.ordered.map(({ wine }) => <td key={wine.id} className="px-2 py-2"><AttributeValue value={wine.attributes?.[key]} /></td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="matchrim-data-rail mt-5 divide-y divide-stone-200 rounded-lg md:hidden">
            {decision.ordered.map(({ wine, cautions }, index) => (
              <div key={wine.id} className={isNative ? 'px-3 py-3' : 'py-3'}>
                <div className="flex items-start justify-between gap-3">
                  <div className={isNative ? 'min-w-0 break-words' : 'min-w-0'}><span className="mr-2 text-xs font-bold text-red-900">{index + 1}</span><span className="font-semibold text-slate-950">{wine.name}</span></div>
                  {figure202(wine) != null && <span className="shrink-0 font-bold text-red-900">{shown204(wine)}</span>}
                </div>
                <p className="mt-1 text-xs text-slate-500">{[hasPrices ? formatPrice(wine) : null, hasServiceFormats ? formatService(wine.service) : null].filter(Boolean).join(' · ')}</p>
                {isNative && wine.personalRating && <p className="mt-1 text-sm font-semibold text-stone-900">{title202(wine)}</p>}
                <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-600">
                  {attributeLabels.flatMap(([key, label]) => wine.attributes?.[key] == null ? [] : [<span key={key}>{label} <AttributeValue value={wine.attributes[key]} /></span>])}
                </div>
                {cautions.length > 0 && <p className="mt-2 text-xs text-amber-800">{cautions.join(' · ')}</p>}
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
};
