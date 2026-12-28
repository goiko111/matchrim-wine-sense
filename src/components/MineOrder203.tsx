/** 203: how «Probados» goes: the last ones first, or the ones they gave the most. */
export const MineOrder203 = ({ byNote, onChange }: { byNote: boolean; onChange: (byNote: boolean) => void }) => <div role="group" aria-label="Ordenar tus vinos" className="mb-3 flex min-w-0 flex-wrap items-center gap-1.5" data-testid="mine-order203">
  <span className="mr-1 text-sm text-stone-600 [html.matchrim-accessibility-text_&]:hidden" aria-hidden="true">Ordenar:</span>
  {([[false, 'Más recientes'], [true, 'Por tu nota']] as const).map(([value, label]) => <button key={label} type="button" aria-pressed={byNote === value} onClick={() => onChange(value)}
    className={`min-h-11 rounded-full border px-3 text-sm leading-5 ${byNote === value ? 'border-stone-400 bg-white font-semibold text-stone-950' : 'border-transparent text-stone-700 underline underline-offset-4'}`}>{label}</button>)}</div>;
