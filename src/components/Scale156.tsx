// 156: «en vez de una línea, que el vino sea un círculo que encaje dentro del círculo que es mi perfil… y me falta
// una línea para saber si está al 50 o al 60 %» (owner, 14-nov). One drawing for every two-ended scale of the app:
// a track with five marks, the wine as a red dot and the person as a ring. When the wine is where the person likes
// it, the dot sits inside the ring; the further apart, the worse that trait fits.
// 190: with the largest text 1rem is 50 px: the track (5.5rem from each side) had no width left, the ring measured
// 75 px and both sat on the words. There the words go above and the track below, in px.
const at = (value: number) => `calc(var(--scale-pad190, 0.75rem) + ${Math.max(0, Math.min(5, value)) / 5} * (100% - 2 * var(--scale-pad190, 0.75rem)))`;
// Every class is written out: Tailwind only generates the ones it can read whole in the source.
/** Classes of the row that holds the two words and the marks, for the largest text. */
export const scaleRowAx190 = `[html.matchrim-accessibility-text_&]:h-auto [html.matchrim-accessibility-text_&]:flex-wrap [html.matchrim-accessibility-text_&]:gap-x-[12px] [html.matchrim-accessibility-text_&]:rounded-[24px] [html.matchrim-accessibility-text_&]:px-[16px] [html.matchrim-accessibility-text_&]:py-[8px] [html.matchrim-accessibility-text_&]:leading-tight`;
/** Class of the second word, so that it stays on the right when it drops to its own line. */
export const scaleHighAx190 = `[html.matchrim-accessibility-text_&]:ml-auto [html.matchrim-accessibility-text_&]:text-right`;

// 197: «Con cuerpo» and «Fresco y ácido» are longer than the 88 px left for them: at 5 of 5 the dot sat on the word.
export const ScaleMarks156 = ({ wine = null, you = null, base = null }: { wine?: number | null; you?: number | null;
  /** The profile's starting point (the taste test), drawn as a small grey dot when it differs from today's. */
  base?: number | null }) =>
  <span className={`pointer-events-none absolute left-24 right-[7.25rem] inset-y-0 [html.matchrim-accessibility-text_&]:relative [html.matchrim-accessibility-text_&]:inset-x-0 [html.matchrim-accessibility-text_&]:order-last [html.matchrim-accessibility-text_&]:h-[36px] [html.matchrim-accessibility-text_&]:basis-full [html.matchrim-accessibility-text_&]:[--scale-pad190:16px]`} aria-hidden="true" data-testid="scale156"
    data-fit={wine !== null && you !== null ? (Math.abs(wine - you) <= 0.75 ? 'inside' : 'apart') : undefined}>
    <span className={`absolute inset-x-3 top-1/2 h-px -translate-y-1/2 bg-stone-300 [html.matchrim-accessibility-text_&]:inset-x-[16px]`} />
    {[0, 1.25, 2.5, 3.75, 5].map(mark => <span key={mark} className={`absolute top-1/2 h-2 w-px -translate-x-1/2 -translate-y-1/2 bg-stone-300 [html.matchrim-accessibility-text_&]:h-[10px]`} style={{ left: at(mark) }} />)}
    {base !== null && <span className={`absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-stone-300 [html.matchrim-accessibility-text_&]:h-[14px] [html.matchrim-accessibility-text_&]:w-[14px]`} style={{ left: at(base) }} />}
    {wine !== null && <span className={`absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-800 [html.matchrim-accessibility-text_&]:h-[18px] [html.matchrim-accessibility-text_&]:w-[18px]`} style={{ left: at(wine) }} />}
    {you !== null && <span className={`absolute top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-stone-950 [html.matchrim-accessibility-text_&]:h-[30px] [html.matchrim-accessibility-text_&]:w-[30px]`} style={{ left: at(you) }} />}
  </span>;

export const ScaleLegend156 = () => <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-stone-600" aria-hidden="true">
  <span className="flex items-center gap-1.5"><span className="h-3.5 w-3.5 rounded-full bg-red-800" />Este vino</span>
  <span className="flex items-center gap-1.5"><span className="h-4 w-4 rounded-full border-2 border-stone-950" />Tú</span>
  <span className="basis-full">Cuanto más dentro de tu círculo, más encaja.</span></p>;
