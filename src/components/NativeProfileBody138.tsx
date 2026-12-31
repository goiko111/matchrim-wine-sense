import { TasteMemory191 } from '@/components/TasteMemory191';
import { CompanyProfile206 } from '@/components/Company206';
import { TastedMap164 } from '@/components/WineMap164';
import type { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import { card150 } from '@/components/Relief150';
import { ScaleMarks156, scaleHighAx190, scaleRowAx190 } from '@/components/Scale156';

interface TasteRow { key: string; label: string; value: number; description: string }
import { WineLevelQuestion188 } from '@/components/WineLevel188';
import { useAuth } from '@/contexts/AuthContext';
import { ReminderSwitch207 } from '@/components/Ordered207';
import { useWineLevel188 } from '@/utils/wineLevel188';
import { plainMove203 } from '@/utils/ownShow202';
import { scaleEnds190 } from '@/utils/levelWords190';
interface Props {
  /** The sentence that says what this person likes; it carries its own test id. */
  sentence: ReactNode;
  mainStyle?: string | null;
  rows: TasteRow[];
  baseValues?: Record<string, number> | null;
  learnedSamples: number;
  styles: Array<{ id: string | number; name: string; description?: string | null }>;
  /** 205: whether the first of them is really ahead of the second; with a tie no one is «El que más». */
  topStyle205?: boolean;
  /** 205: whether those styles are the last word (Profile waits a little for what has been rated). Until then their line keeps its place, unseen. */
  stylesReady205?: boolean;
  grapes: string[];
  regions: string[];
  wines: ReactNode;
  learning: ReactNode;
  older?: ReactNode;
  passport: ReactNode;
  profileName: string;
  evolutionNote?: string | null;
  /** 203: the last wine rated, if it moves the circles, and where to (movedBy202). */
  lastMove?: string | null;
  ratedZones?: Array<{ region?: string | null; country?: string | null; rating?: string | null; place_details?: unknown }>;
  /** 214: where their tastes have gone since the first test, «hacia vinos más secos», and the way there. */
  moved214?: string | null;
  /** 214: how many tests they have done: the grey dot is the last one, and the way starts in the first. */
  tests214?: number;
  onEvolution214?: () => void;
  onStyle: (name: string) => void;
  onAllStyles: () => void;
  onRetake: () => void;
}

// The same ends as the wine sheet's «Cómo es», so «Tú» means the same thing in both places.
const ends147: Record<string, [string, string]> = { potente: ['Ligero', 'Con cuerpo'], dulce: ['Seco', 'Dulce'], acidez: ['Suave', 'Fresco y ácido'], tanico: ['Sedoso', 'Tánico'], afrutado: ['Sobrio', 'Afrutado'] };
const chip = 'rounded-full bg-white px-3 py-2 text-sm font-medium text-stone-800 shadow-[0_1px_2px_rgba(41,37,36,.08)]';
const heading = 'text-[20px] font-bold leading-7 tracking-tight text-stone-950';

/** 206: the five tastes as a profile, to be sent to somebody; null while one of them is missing. */
const taste206 = (rows: readonly TasteRow[]) => { const value = (key: string) => rows.find(row => row.key === key)?.value ?? NaN, taste = { potente: value('potente'), acidez: value('acidez'), dulce: value('dulce'), tanico: value('tanico'), afrutado: value('afrutado') };
  return Object.values(taste).every(Number.isFinite) ? taste : null; };
// 138: the iOS profile was seven screens of pastel cards, emoji and «RANGO WINERIM · Pot. Ac. Dul.» scales. It now
// follows Home: what you like in one sentence, five plain traits, and short lists for styles, grapes and regions.
export const NativeProfileBody138 = ({ sentence, mainStyle, rows, baseValues, learnedSamples, styles, topStyle205 = true, stylesReady205 = true, grapes, regions,
  wines, learning, older, passport, profileName, evolutionNote, lastMove, ratedZones, moved214, tests214 = 1, onEvolution214, onStyle, onAllStyles, onRetake }: Props) => {
  const { user: user190 } = useAuth(); const level190 = useWineLevel188(user190?.id); // 190: the ends of the scales follow the level
  return (
  <div className="space-y-8 text-stone-950" data-testid="native-profile138">
    {/* 147: the profile speaks the visual language of the wine sheet (142): soft header, round cards, and the same
        two-ended scales with the «Tú» mark the person sees on every wine. */}
    {/* 153: the sentence that says who you are as a drinker is the one dark block of the profile; it was one more pale card. */}
    <section className="rounded-2xl bg-red-950 px-5 py-6 text-white shadow-[0_10px_22px_-12px_rgba(69,10,10,.7)]" aria-label="Tu paladar" data-hero153>
      <p className="text-xs font-semibold uppercase tracking-wide text-red-200">Tu paladar</p>
      <div className="matchrim-syllables mt-2 text-xl font-semibold leading-7 text-white">{sentence}</div>
      {mainStyle && <p className={`matchrim-syllables mt-3 text-sm leading-6 text-white/80${stylesReady205 ? '' : ' invisible'}`}>Estilos que más te van: <span className="font-semibold text-white">{mainStyle}</span></p>}
      {evolutionNote && <p className="mt-3 text-sm leading-6 text-white/80" data-testid="profile-evolution164">{evolutionNote}</p>}
    </section>

    <WineLevelQuestion188 />

    {rows.length > 0 && <section aria-labelledby="profile-traits138">
      <h2 id="profile-traits138" className={heading}>Tus gustos, rasgo a rasgo</h2>
      <dl className="mt-3 space-y-2">
        {rows.map(row => { const base = baseValues?.[row.key], [low, high] = scaleEnds190(row.key, level190) ?? ends147[row.key] ?? ['Menos', 'Más'];
          return <div key={row.key}>
            <dt className="sr-only">{row.label}</dt>
            <dd className={`relative flex h-11 items-center justify-between rounded-full bg-white px-4 text-sm shadow-[0_1px_2px_rgba(41,37,36,.08)] ${scaleRowAx190}`} role="meter" aria-label={`${row.label}: perfil actual`}
              aria-valuemin={0} aria-valuemax={5} aria-valuenow={row.value}
              aria-valuetext={`${row.description}; ${row.value.toLocaleString('es-ES', { maximumFractionDigits: 1 })} de 5${typeof base === 'number' && learnedSamples > 0 ? `; test inicial: ${base.toLocaleString('es-ES', { maximumFractionDigits: 1 })} de 5` : ''}`}>
              <span className={row.value <= 2 ? 'font-semibold text-stone-950' : 'text-stone-500'} aria-hidden="true">{low}</span>
              <span className={`${row.value >= 3.5 ? 'font-semibold text-stone-950' : 'text-stone-500'} ${scaleHighAx190}`} aria-hidden="true">{high}</span>
              <ScaleMarks156 you={row.value} base={typeof base === 'number' && learnedSamples > 0 && base !== row.value ? base : null} />
            </dd>
          </div>; })}
      </dl>
      {learnedSamples > 0 && <p className="mt-2 text-xs leading-5 text-stone-500">El círculo son tus gustos de hoy, ajustados con {learnedSamples} vino{learnedSamples !== 1 ? 's' : ''} valorado{learnedSamples !== 1 ? 's de los que' : ' del que'} conocemos el sabor a fondo. El punto gris es tu {tests214 > 1 ? 'último test' : 'test inicial'}.</p>}
      {learnedSamples > 0 && lastMove && <p className="mt-1 text-sm leading-6 text-stone-800" data-testid="profile-last-move203">El último vino que los mueve: {level190 === 'starting' ? plainMove203(lastMove) : lastMove}</p>}
      {onEvolution214 && <button type="button" data-testid="profile-evolution214" onClick={onEvolution214} className={`mt-3 flex min-h-14 w-full items-center gap-3 px-4 py-3 text-left ${card150}`}>
        <span className="min-w-0 flex-1"><span className="block text-base font-semibold">Cómo se ha movido tu perfil</span>
          <span className="mt-1 block text-sm leading-5 text-stone-600">{moved214 ? `Desde tu ${tests214 > 1 ? 'primer ' : ''}test, ${level190 === 'starting' ? plainMove203(moved214) : moved214}.` : 'Tus gustos y tus vinos, desde el primero.'}</span></span>
        <ChevronRight className="h-5 w-5 shrink-0 text-stone-400" aria-hidden="true" /></button>}
      {older}
    </section>}

    <TasteMemory191 />

    {ratedZones && ratedZones.length > 0 && <TastedMap164 wines={ratedZones} />}

    <CompanyProfile206 taste={taste206(rows)} />

    {user190 && <ReminderSwitch207 owner={user190.id} />}

    {styles.length > 0 && <section aria-labelledby="profile-styles138">
      <div className="flex flex-wrap items-center justify-between gap-x-3"><h2 id="profile-styles138" className={heading}>Estilos que te van</h2>
        <button type="button" className="min-h-11 shrink-0 whitespace-nowrap text-sm font-semibold text-red-900" onClick={onAllStyles}>Ver todos</button></div>
      <ul className={`mt-1 divide-y divide-stone-100 ${card150}`}>
        {styles.map((style, index) => <li key={style.id}>
          <button type="button" className="flex min-h-14 w-full items-center gap-3 px-4 py-3 text-left" onClick={() => onStyle(style.name)}>
            <span className="min-w-0 flex-1"><span className="flex flex-wrap items-center gap-2 text-base font-semibold">{style.name}
              {index === 0 && topStyle205 && <span className="rounded-full bg-red-900 px-2 py-0.5 text-xs font-semibold text-white">El que más</span>}</span>
              {style.description && <span className="mt-1 block text-sm leading-5 text-stone-600">{style.description}</span>}</span>
            <ChevronRight className="h-5 w-5 shrink-0 text-stone-400" aria-hidden="true" />
          </button></li>)}
      </ul>
    </section>}

    {grapes.length > 0 && <section aria-labelledby="profile-grapes138">
      <h2 id="profile-grapes138" className={heading}>Uvas que suelen gustarte</h2>
      <p className="mt-1 text-sm leading-6 text-stone-600">Son las uvas de los vinos que más encajan contigo, de cualquier color. Si ves alguna en una carta, es buena pista.</p>
      <ul className="mt-3 flex flex-wrap gap-2">{grapes.map(grape => <li key={grape} className={chip}>{grape}</li>)}</ul>
    </section>}

    {regions.length > 0 && <section aria-labelledby="profile-regions138">
      {/* 181: «para explorar» listed Rioja right under a map saying the person had already tried two Riojas. */}
      <h2 id="profile-regions138" className={heading}>Zonas que suelen encajarte</h2>
      <p className="mt-1 text-sm leading-6 text-stone-600">Son las zonas de los vinos que más encajan contigo. Puede que alguna ya la conozcas.</p>
      <ul className="mt-3 flex flex-wrap gap-2">{regions.map(region => <li key={region} className={chip}>{region}</li>)}</ul>
    </section>}

    {wines}

    <section className={`px-4 ${card150} [&>details:first-child]:border-t-0 [&>details]:border-b-0`} aria-label="Más sobre tu perfil">
      {learning}
      {passport}
      {profileName && <p className="border-t border-stone-200 py-4 text-sm leading-6 text-stone-700 first:border-t-0">En un restaurante con Winerim, di tu código <span className="font-semibold text-red-900">{profileName}</span> y verás solo los vinos que encajan contigo.</p>}
    </section>

    <button type="button" className="flex min-h-12 w-full items-center justify-center rounded-full border border-stone-300 bg-white px-4 py-3 text-sm font-semibold text-stone-900" onClick={onRetake}>Repetir el test de gustos</button>
  </div>
  );
};
