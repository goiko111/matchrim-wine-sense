import { SayName215 } from '@/components/SayName215';
import { kindLine195 } from '@/utils/typeLeaning195';
import { ForThem206 } from '@/components/Company206';
import { otherWines193 } from '@/utils/sameWine192';
import { PairingCards162 } from '@/components/PairingCards162';
import { useAuth } from '@/contexts/AuthContext';
import { useWineLevel188 } from '@/utils/wineLevel188';
import { historyLines157 } from '@/utils/history157';
import { useRatedWines157 } from '@/hooks/useRatedWines157';
import { toCount205 } from '@/utils/ratedKept205';
import type { Opinion202 } from '@/utils/ownScore202';
import { ownOpinion202, ownText202, ownTone202 } from '@/utils/ownShow202';
import { Estimate202, OwnChip202, OwnFigure202 } from '@/components/OwnScore202';
import { EvolutionAdvice166 } from '@/components/EvolutionAdvice166';
import { FlavourCards157 } from '@/components/FlavourCards157';
import { GuidedTasting185 } from '@/components/GuidedTasting185';
import { textVintageLine191 } from '@/utils/textVintage191';
import { Vintages192 } from '@/components/Vintages192';
import { cleanName192, wineTitle193 } from '@/utils/storeName192';
import { sheetOfYear192 } from '@/utils/sameWine192';
import { CompareWines191 } from '@/components/CompareWines191';
import { WineWords191 } from '@/components/WineWords191';
import { vintageGap186 } from '@/utils/savedWinerimRow186';
import { guidedTasting185 } from '@/utils/guidedTasting185';
import { loadStyleWord164 } from '@/utils/styleWord164';
import { WineOrigin164 } from '@/components/WineMap164';
import { useEffect, useState, type ReactNode } from 'react';
import { Award, Calendar, Frown, Grape, Hourglass, MapPin, Meh, Smile, Thermometer, Wine } from 'lucide-react';
import { NativeWinePhoto98 } from '@/components/NativeWinePhoto98';
import type { PublicGlobalRow103 } from '@/utils/nativeGlobalCatalogue103';
import type { MatchrimProfileLike } from '@/utils/matchrimPassport';
import { buildConsumerAffinity } from '@/utils/consumerAffinity95';
import { calculateLocalMatchrimAffinity } from '@/utils/wineAffinityExplanation';
import { usableStoreSensory138 } from '@/utils/storeEstimate138';
import { storeAffinity139, storeScore139, type StoreRow140 } from '@/utils/storeListing139';
import { scaleEnds190, traitNoun190 } from '@/utils/levelWords190';
import { compatLines142, loadWinerimDetail142, softTannin178, type WinerimDetail142 } from '@/utils/winerimDetail142';
import { formatCountryName, kindWord204 } from '@/utils/wineFormatters';
import { card150 } from '@/components/Relief150';
import { ScaleLegend156, ScaleMarks156, scaleHighAx190, scaleRowAx190 } from '@/components/Scale156';

const grapeNames = (row: PublicGlobalRow103) => [...new Set((row.grapes ?? []).flat(2).flatMap(grape => {
  const name = typeof grape === 'string' ? grape : grape && typeof grape === 'object' ? (grape as { name?: unknown }).name : null;
  return typeof name === 'string' && name.trim() ? [name.trim()] : [];
}))];
// 151: the sheet's cards take the relief of 150 (a soft shadow instead of a hairline border).
const card = card150;
const heading = 'text-lg font-semibold text-stone-950';
const more = 'flex min-h-11 cursor-pointer items-center text-sm font-semibold text-red-900';

// Two-ended flavour bars: where the wine sits and, when the person has a profile, where they sit.
const axes = [['power', 'potente', 'Ligero', 'Con cuerpo'], ['sweetness', 'dulce', 'Seco', 'Dulce'], ['acidity', 'acidez', 'Suave', 'Fresco y ácido'],
  ['tannin', 'tanico', 'Sedoso', 'Tánico'], ['fruity', 'afrutado', 'Sobrio', 'Afrutado']] as const;

/** Everything Winerim knows about the wine, laid out to be read at a glance. Renders the parts that exist. */
export const WinerimRich142 = ({ row, profile, vintage, own = false, onRelated }: { /** 197: a wine of the person's, whose vintage may not be noted. */ own?: boolean; row: PublicGlobalRow103; profile?: MatchrimProfileLike | null;
  vintage?: string | number | null; onRelated?: (wine: StoreRow140) => void }) => {
  const [detail, setDetail] = useState<{ id: number; data: WinerimDetail142 | null } | null>(null);
  // 192: the row of a list can open the sheet of another vintage («2025» → 2003). The one of the bottle's year is
  // looked for and, when Winerim has it, it takes its place; meanwhile nothing is said of what Winerim has or not.
  const asked192 = vintage ? String(vintage) : row.vintage ? String(row.vintage) : '';
  const [looking192, setLooking192] = useState(false);
  useEffect(() => { let live = true; setLooking192(false); void loadWinerimDetail142(row.id, row.slugname).then(async data => { if (!live) return; setDetail({ id: row.id, data });
    if (!asked192 || !data?.vintage || data.vintage === asked192) return;
    setLooking192(true); const own = await sheetOfYear192(row, asked192).catch(() => null); if (!live) return; if (own) setDetail({ id: row.id, data: { ...own, vintage: asked192 } }); setLooking192(false); });
    return () => { live = false; }; // eslint-disable-next-line react-hooks/exhaustive-deps -- the row is told by its id
  }, [row.id, row.slugname, asked192]);
  const data = detail?.id === row.id ? detail.data : null;
  const rated202 = useRatedWines157(); // 202: a wine they have rated says so here too
  const attributes = usableStoreSensory138(row);
  const { user: user189 } = useAuth(); const level189 = useWineLevel188(user189?.id);
  const year = vintage ? String(vintage) : row.vintage ? String(row.vintage) : '';
  // 186: the bottle is of one vintage and Winerim's data of another: say so, and keep quiet about when to drink it.
  const gap186 = looking192 ? 'Buscando la ficha de su añada…' : vintageGap186(year, data?.vintage ?? row.vintage); // 191: the sheet's own vintage, which the row does not always tell
  const facts: Array<[typeof Wine, string]> = ([[Wine, kindWord204(row.type)], [MapPin, [row.region, row.country ? formatCountryName(row.country) : ''].filter(Boolean).join(', ')],
    [Grape, grapeNames(row).join(', ')], [Calendar, own && !vintage && year ? `Ficha de la añada ${data?.vintage ?? year}. La de tu botella no está apuntada` : year ? `Añada ${year}` : ''], [Thermometer, [data?.temperature ? `Sírvelo a ${data.temperature}` : '', data?.alcohol ?? ''].filter(Boolean).join(' · ')],
    [Hourglass, gap186 ? '' : data?.drink ?? ''], [Award, data?.classification?.name ?? '']] as Array<[typeof Wine, string]>)
    .filter(([, value]) => value);
  const pairs = (items: Array<[string, string | null | undefined]>) => items.filter((item): item is [string, string] => Boolean(item[1]));
  const note144 = pairs([['A la vista', data?.appearance], ['En nariz', data?.nose], ['En boca', data?.palate], ['Cuerpo', data?.body], ['Estructura', data?.structure], ['Final', data?.finish]]);
  const place144 = pairs([['La bodega', data?.wineryStory], ['El viñedo', data?.vineyard], ['El clima', data?.climate], [data?.classification?.name ?? 'Clasificación', data?.classification?.text]]);
  const made144 = pairs([['', data?.style], ['', data?.aging], ['', data?.winemaking]]);
  // 191: which vintage Winerim wrote each text for, when it is not the bottle's.
  const noteYear191 = textVintageLine191([data?.personality, ...note144.map(([, value]) => value)], row.name, year);
  const madeYear191 = textVintageLine191(made144.map(([, value]) => value), row.name, year);
  return <div className="space-y-6" data-testid="winerim-rich142">
    {facts.length > 0 && <ul className={`${card} divide-y divide-stone-100 px-4 [html.matchrim-accessibility-text_&]:px-[12px]`} aria-label="Datos del vino" data-testid="winerim-facts140">
      {facts.map(([Icon, value]) => <li key={value} className="flex items-center gap-3 py-3 text-sm text-stone-900 [html.matchrim-accessibility-text_&]:gap-[8px]"><Icon className="h-5 w-5 shrink-0 text-stone-500 [html.matchrim-accessibility-text_&]:h-[24px] [html.matchrim-accessibility-text_&]:w-[24px]" aria-hidden="true" /><span className="min-w-0 [overflow-wrap:anywhere]">{value}</span></li>)}
    </ul>}
    {gap186 && <p className="-mt-3 px-1 text-xs leading-5 text-stone-600" data-testid="winerim-vintage-gap186">{gap186}</p>}
    <SayName215 name={[row.name, row.subname].filter(Boolean).join(' ')} winery={row.winery} country={row.country} region={row.region} />
    {attributes && <section aria-labelledby={`taste142-${row.id}`}>
      <h4 id={`taste142-${row.id}`} className={heading}>Cómo es</h4>
      <div className="mt-3 space-y-2">{axes.filter(([key]) => !(key === 'tannin' && attributes.tannin === 0)).map(([key, mine, low0, high0]) => {
        const [low, high] = scaleEnds190(mine, level189) ?? [low0, high0]; // 190: the ends follow the level
        const you = typeof profile?.[mine] === 'number' ? profile[mine] as number : null;
        return <div key={key} className={`relative flex h-11 items-center justify-between rounded-full border border-stone-200 bg-white px-4 text-sm ${scaleRowAx190}`}
          role="img" aria-label={`${low} a ${high}: este vino ${Number(attributes[key]).toLocaleString('es-ES', { maximumFractionDigits: 1 })} de 5${you !== null ? `, tú ${you.toLocaleString('es-ES', { maximumFractionDigits: 1 })} de 5` : ''}`}>
          <span className={attributes[key] <= 2 ? 'font-semibold text-stone-950' : 'text-stone-500'} aria-hidden="true">{low}</span>
          <span className={`${attributes[key] >= 4 ? 'font-semibold text-stone-950' : 'text-stone-500'} ${scaleHighAx190}`} aria-hidden="true">{high}</span>
          <ScaleMarks156 wine={attributes[key]} you={you} />
        </div>; })}</div>
      {data?.agingLevel != null && <div className={`relative mt-2 flex h-11 items-center justify-between rounded-full border border-stone-200 bg-white px-4 text-sm ${scaleRowAx190}`} role="img" aria-label={`Joven a con crianza: este vino ${data.agingLevel} de 5`} data-testid="winerim-aging144">
        <span className={data.agingLevel <= 2 ? 'font-semibold text-stone-950' : 'text-stone-500'} aria-hidden="true">Joven</span><span className={`${data.agingLevel >= 4 ? 'font-semibold text-stone-950' : 'text-stone-500'} ${scaleHighAx190}`} aria-hidden="true">Con crianza</span>
        <ScaleMarks156 wine={data.agingLevel} />
      </div>}
      {profile && <ScaleLegend156 />}
      <CompareWines191 key={row.id} row={row} profile={profile} />
    </section>}
    {data && data.pairings.length > 0 && <section aria-labelledby={`pair142-${row.id}`}>
      <h4 id={`pair142-${row.id}`} className={heading}>Combina muy bien con</h4>
      <PairingCards162 names={data.pairings} />
      {data.pairingLine && <p className="mt-3 text-sm leading-6 text-stone-700">{data.pairingLine}</p>}
    </section>}
    {data && (data.personality || note144.length > 0) && <section aria-labelledby={`note142-${row.id}`}>
      <h4 id={`note142-${row.id}`} className={heading}>A qué sabe</h4>
      <FlavourCards157 texts={[data.nose, data.palate, data.finish]} wineId={String(row.id)} />
      {data.personality && <p className="mt-2 text-base leading-7 text-stone-800">{data.personality}</p>}
      {noteYear191 && !gap186 && <p className="mt-2 text-xs leading-5 text-stone-600" data-testid="winerim-text-year191">{noteYear191}</p>}
      {/* 185: the note as up to three steps to follow while drinking (smell, taste, finish), each with a one-tap answer. */}
      <GuidedTasting185 steps={guidedTasting185(data, attributes, level189)} wineId={String(row.id)} level={level189} />
      {/* 144: the whole tasting note of Winerim (sight, nose, mouth, body, structure, finish), each part with its name. */}
      {note144.length > 0 && <details className="mt-1"><summary className={more}>Leer la nota de cata</summary>
        <dl className="space-y-3 pb-2 text-sm leading-6 text-stone-700">{note144.map(([label, value]) => <div key={label}><dt className="font-semibold text-stone-950">{label}</dt><dd>{value}</dd></div>)}</dl></details>}
    </section>}
    {data && made144.length > 0 && <section className={`${card} px-4 py-2`} aria-labelledby={`made144-${row.id}`} data-testid="winerim-made144">
      <h4 id={`made144-${row.id}`} className="pt-2 text-base font-semibold text-stone-950">Cómo se hace</h4>
      {data.style && <p className="mt-1 text-sm leading-6 text-stone-600">{data.style}</p>}
      {madeYear191 && !gap186 && madeYear191 !== noteYear191 && <p className="mt-1 text-xs leading-5 text-stone-600" data-testid="winerim-text-year191">{madeYear191}</p>}
      {(data.aging || data.winemaking) && <details open><summary className={more}>Crianza y elaboración</summary>
        <div className="space-y-2 pb-2 text-sm leading-6 text-stone-700">{data.aging && <p>{data.aging}</p>}{data.winemaking && <p>{data.winemaking}</p>}</div></details>}
    </section>}
    {data && <WineWords191 texts={[data.personality, ...[...note144, ...made144].map(([, value]) => value), data.classification?.name, attributes && attributes.tannin >= 2 ? 'tanino' : null]} level={level189} />}
    {data && (data.story || data.origin || place144.length > 0) && <section className={`${card} px-4 py-2`} aria-labelledby={`story142-${row.id}`}>
      <h4 id={`story142-${row.id}`} className="pt-2 text-base font-semibold text-stone-950">{row.winery}</h4>
      {data.origin && <p className="mt-1 text-sm leading-6 text-stone-600">{data.origin}</p>}
      {place144.length > 0 && <details open data-testid="winerim-place144"><summary className={more}>La bodega y el viñedo</summary>
        <dl className="space-y-3 pb-2 text-sm leading-6 text-stone-700">{place144.map(([label, value]) => <div key={label}><dt className="font-semibold text-stone-950">{label}</dt><dd>{value}</dd></div>)}</dl></details>}
      {data.story && <details><summary className={more}>La historia de este vino</summary><p className="pb-2 text-sm leading-6 text-stone-700">{data.story}</p></details>}
    </section>}
    <WineOrigin164 region={row.region} country={row.country} />
    {level189 !== 'starting' && year && <Vintages192 key={row.id} wine={row} year={year} />}
    {data?.curiosity && <aside className="rounded-2xl bg-amber-50 px-4 py-3" aria-label="Curiosidad" data-testid="winerim-curiosity144">
      <p className="text-xs font-semibold uppercase tracking-wide text-amber-900">¿Sabías que…?</p><p className="mt-1 text-sm leading-6 text-stone-800">{data.curiosity}</p></aside>}
    {data && onRelated && otherWines193(row, data.related).length > 0 && <section aria-labelledby={`rel142-${row.id}`}>
      <h4 id={`rel142-${row.id}`} className={heading}>Vinos parecidos</h4>
      <div className="-mx-4 mt-3 flex items-start gap-3 overflow-x-auto px-4 pb-2" data-testid="winerim-related142">{otherWines193(row, data.related).map(wine => { const sensory = usableStoreSensory138(wine); const score = sensory ? storeScore139(profile, sensory) : null, own = ownOpinion202(rated202, { name: cleanName192(wine).name, producer: wine.winery, vintage: wine.vintage, type: wine.type });
        return <button key={wine.id} type="button" className="w-36 [html.matchrim-accessibility-text_&]:w-[208px] shrink-0 text-left" onClick={() => onRelated(wine)}>
          <NativeWinePhoto98 src={wine.photo} name={wine.name} type={wine.type} className="h-44 w-36 rounded-2xl bg-stone-100" />
          <span className="mt-2 block text-xs text-stone-600 [overflow-wrap:anywhere]">{wine.winery}</span>
          <span className="block text-sm font-semibold leading-5 text-stone-950 [overflow-wrap:anywhere]">{cleanName192(wine).name}</span>
          {own?.state ? <span className="mt-1 block"><OwnChip202 own={own} /></span> : score !== null && <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-bold ${score >= 65 ? 'bg-emerald-50 text-emerald-900' : 'bg-stone-100 text-stone-800'}`}>{score}/100</span>}
        </button>; })}</div>
    </section>}
  </div>;
};

const FITS202 = 'En qué coincide con tus gustos';
const faces = { good: [Smile, 'text-emerald-700'], fair: [Meh, 'text-amber-600'], far: [Frown, 'text-stone-500'] } as const;

// 144: «Por qué encaja contigo» listed, under that one title, also what does not fit. Two short lists now: what
// fits, and what the person may like less. Every wine sheet of the app (search, scan, saved wine) uses this block.
// 202: once they have said what they thought of the wine, «Lo que podría gustarte menos» contradicted their 95: the same lines, as a comparison.
export const WhyLines144 = ({ dimensions, note, own = null }: { dimensions: Parameters<typeof compatLines142>[0]; note: string; own?: Opinion202 | null }) => {
  const { user } = useAuth(); const level188 = useWineLevel188(user?.id);
  const lines = compatLines142(dimensions, level188), fits = lines.filter(line => line.face === 'good'), rest = lines.filter(line => line.face !== 'good');
  const group = (title: string, items: typeof lines) => items.length > 0 && <div>
    <h4 className="pt-2 text-base font-semibold text-stone-950">{title}</h4>
    <ul className="divide-y divide-stone-100">{items.map(line => { const [Face, tone] = faces[line.face];
      return <li key={line.key} className="flex items-center gap-3 py-3 text-sm leading-5 text-stone-900 [html.matchrim-accessibility-text_&]:gap-[8px] [html.matchrim-accessibility-text_&]:leading-[1.3]"><Face className={`h-5 w-5 shrink-0 [html.matchrim-accessibility-text_&]:h-[24px] [html.matchrim-accessibility-text_&]:w-[24px] ${tone}`} aria-hidden="true" />{line.text}</li>; })}</ul>
  </div>;
  // 172: a wine that fits in everything listed five lines saying the same («El cuerpo es como te gusta», «La frescura es como te gusta»…). One line says it.
  const soft178 = dimensions.some(item => item.key === 'tanico' && softTannin178(item.wineValue));
  const names = fits.map(line => line.key === 'tanico' && soft178 ? 'suavidad en boca' : traitNoun190(line.key, level188)).filter(Boolean);
  if (rest.length === 0 && names.length >= 3 && names.length === fits.length) { const [Face, tone] = faces.good;
    return <><div data-testid="why-all172"><h4 className="pt-2 text-base font-semibold text-stone-950">{own?.state ? FITS202 : 'Por qué encaja contigo'}</h4>
      <p className="flex items-center gap-3 py-3 text-sm leading-5 text-stone-900 [html.matchrim-accessibility-text_&]:gap-[8px] [html.matchrim-accessibility-text_&]:leading-[1.3]"><Face className={`h-5 w-5 shrink-0 [html.matchrim-accessibility-text_&]:h-[24px] [html.matchrim-accessibility-text_&]:w-[24px] ${tone}`} aria-hidden="true" /><span>{own?.state ? 'Coincide en todo: ' : 'Es como te gusta en todo: '}{names.slice(0, -1).join(', ')} y {names[names.length - 1]}.</span></p></div>
      <p className="pb-2 pt-1 text-xs leading-5 text-stone-500">{note}</p></>; }
  if (own?.state) return <>{group(FITS202, fits)}{group('En qué se sale de tus gustos', rest)}<p className="pb-2 pt-1 text-xs leading-5 text-stone-500">{note}</p></>;
  return <>{group('Por qué encaja contigo', fits)}{group('Lo que podría gustarte menos', rest)}<p className="pb-2 pt-1 text-xs leading-5 text-stone-500">{note}</p></>;
};

// 142: one wine sheet for the whole iOS app, with the visual order of the best wine apps and Matchrim's own answer
// in the place of honour: the bottle, «¿me gustará?» beside it, why in plain sentences, then how the wine is.
export const WineSheet142 = ({ row, profile, photo, vintage, actions, onRelated, catalogueRule = false }: { row: PublicGlobalRow103; profile?: MatchrimProfileLike | null;
  photo?: string | null; vintage?: string | number | null; actions?: ReactNode; onRelated?: (wine: StoreRow140) => void;
  /** 144: a wine just scanned and linked to its catalogue sheet was scored by the catalogue comparison (which counts a
      tannin of 0); reopened from Home it must say the same number, so the sheet compares the same way. */
  catalogueRule?: boolean }) => {
  const attributes = usableStoreSensory138(row);
  const result = !attributes || !profile ? null : catalogueRule
    ? buildConsumerAffinity({ catalogIdentityLinked: true, sensorySource: 'catalog', attributes, profile, score: calculateLocalMatchrimAffinity(profile, attributes) })
    : storeAffinity139(profile, attributes);
  const ready = result?.state === 'ready' ? result : null;
  const name = wineTitle193(row);
  const [style164, setStyle164] = useState<string | null>(null);
  const styleKey164 = attributes ? [attributes.power, attributes.acidity, attributes.sweetness, attributes.tannin, attributes.fruity, row.type].join(';') : '';
  useEffect(() => { let live = true; setStyle164(null); void loadStyleWord164(attributes, row.type).then(style => { if (live) setStyle164(style); }); return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [styleKey164]);
  const rated184 = useRatedWines157();
  const kind195 = kindLine195(toCount205(rated184), row.type), history = [...(kind195 ? [kind195] : []), ...historyLines157(toCount205(rated184), { region: row.region, grapes: grapeNames(row) })];
  // 184: a wine the person has already rated says so under the verdict; the estimate stays, as what we would have guessed.
  // 202: and if they gave it a number, theirs is the figure of the wine and what we calculated goes under it.
  const own184 = ownOpinion202(rated184, { name, producer: row.winery, vintage: row.vintage, type: row.type }) ?? ownOpinion202(rated184, { name: [row.name, row.subname].filter(Boolean).join(' '), producer: row.winery, vintage: row.vintage, type: row.type });
  return <article className="pb-4 text-stone-950" data-testid="wine-sheet142">
    <header className="-mx-4 grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-2 bg-gradient-to-b from-stone-200 to-stone-50 px-4 pb-4 pt-6 [html.matchrim-accessibility-text_&]:-mx-[16px] [html.matchrim-accessibility-text_&]:grid-cols-1 [html.matchrim-accessibility-text_&]:px-[16px]">
      <NativeWinePhoto98 src={photo || row.photo} ownedCapture={Boolean(photo)} name={name} type={row.type} className="mx-auto h-[260px] w-[130px] !bg-transparent [html.matchrim-accessibility-text_&]:h-[180px] [html.matchrim-accessibility-text_&]:w-[90px]" />
      <div className="min-w-0 text-center" data-testid="wine-verdict142">
        {own184?.score ? <OwnFigure202 own={own184} calculated={ready?.score ?? null} /> : ready ? <><p className={`text-5xl font-bold tabular-nums leading-none ${ready.score >= 65 ? 'text-emerald-800' : 'text-stone-800'}`} aria-label={`Afinidad orientativa: ${ready.score} de 100`}>{ready.score}<span className="text-lg font-semibold text-stone-500">/100</span></p>
          <p className="matchrim-syllables mt-2 text-lg font-semibold leading-6">{ready.title}</p><p className="mt-1 text-xs text-stone-600">para tu paladar</p></>
          : !profile ? <><p className="text-base font-semibold leading-6">¿Te gustará?</p><a href="/matchrim" className="mt-2 inline-flex min-h-11 items-center rounded-full bg-red-900 px-4 text-sm font-semibold text-white">Haz el test · 2 min</a></>
            : <p className="text-sm leading-6 text-stone-600">Aún no tenemos sus datos de sabor para decirte cuánto encaja contigo.</p>}
        {own184 && <p hidden={Boolean(own184.score)} className={`mx-auto mt-3 w-fit rounded-full px-3 py-1.5 text-sm font-semibold ${ownTone202(own184.state)}`} data-testid="sheet-own184">{ownText202(own184).replace(/^y/, 'Y')}</p>}
      </div>
    </header>
    <div className="pt-4">
      <p className="text-sm text-stone-600 [overflow-wrap:anywhere]">{row.winery}</p>
      <h3 className="text-2xl font-bold leading-8 [overflow-wrap:anywhere]">{name}</h3>
      <p className="mt-1 flex flex-wrap gap-2">
        {(vintage || row.vintage) && <span className="inline-block rounded-full bg-stone-100 px-3 py-1 text-sm text-stone-700">{String(vintage || row.vintage)}</span>}
        {style164 && <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-sm font-semibold text-red-900" data-testid="style-word164"><span className="h-2 w-2 rounded-full bg-red-900" aria-hidden="true" /><span className="sr-only">Estilo Matchrim: </span>{style164}</span>}
      </p>
    </div>
    <EvolutionAdvice166 name={name} producer={row.winery} className="mt-4" />
    {actions && <div className="mt-4"><Estimate202.Provider value={ready?.score ?? null}>{actions}</Estimate202.Provider></div>}
    {ready && <section className={`${card} mt-6 px-4 py-2`} aria-label="Por qué" data-testid="wine-why142">
      <WhyLines144 dimensions={ready.dimensions} own={own184} note="Estimación con los datos de Winerim. Compara el estilo del vino con tus gustos; no es una nota de calidad." />
      <ForThem206 flavour={ready.dimensions} type={row.type} named207={{ name, producer: row.winery, vintage: vintage || row.vintage }} className="border-t border-stone-100 pt-1" />
    </section>}
    {history.length > 0 && <section className={`${card} mt-4 px-4 py-2`} aria-labelledby={`history157-${row.id}`} data-testid="wine-history157">
      <h4 id={`history157-${row.id}`} className="pt-2 text-base font-semibold text-stone-950">Lo que ya has probado</h4>
      <ul className="divide-y divide-stone-100">{history.map(item => { const [Face, tone] = faces[item.face];
        return <li key={item.key} className="flex items-center gap-3 py-3 text-sm leading-5 text-stone-900"><Face className={`h-5 w-5 shrink-0 ${tone}`} aria-hidden="true" />{item.text}</li>; })}</ul>
      <p className="pb-2 pt-1 text-xs leading-5 text-stone-500">Según tus propias valoraciones en Mis vinos.</p>
    </section>}
    <div className="mt-6"><WinerimRich142 row={row} profile={profile} vintage={vintage} onRelated={onRelated} /></div>
  </article>;
};
