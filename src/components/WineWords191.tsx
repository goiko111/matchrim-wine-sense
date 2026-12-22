import { useState } from 'react';
import { wineWords191, type WineWord191 } from '@/utils/wineWords191';
import type { WineLevel188 } from '@/utils/wineLevel188';

/** 191: the words of this sheet, each with its meaning one touch away. Touching the open one closes it. */
export const WineWords191 = ({ texts, level }: { texts: ReadonlyArray<string | null | undefined>; level: WineLevel188 | null }) => <WordChips193 title="Palabras de esta ficha" words={wineWords191(texts, level)} />;
/** 193: the same list, for the sheet and for an answer of aiRIM. */
export const WordChips193 = ({ title, words, onFind }: { title: string; words: readonly WineWord191[]; onFind?: (grape: string) => void }) => {
  const [open, setOpen] = useState<string | null>(null);
  if (!words.length) return null;
  const shown = words.find(item => item.word === open);
  return <section className="rounded-2xl border border-stone-200 bg-white px-4 py-3 [html.matchrim-accessibility-text_&]:px-[12px]" aria-label={title} data-testid="wine-words191">
    <h4 className="text-base font-semibold text-stone-950">{title}</h4>
    <p className="mt-1 text-sm leading-6 text-stone-600">Toca una para saber qué quiere decir.</p>
    <div className="mt-2 flex flex-wrap gap-2 [html.matchrim-accessibility-text_&]:gap-[8px]">{words.map(({ word }) => <button key={word} type="button" aria-expanded={open === word}
      className={`matchrim-pressable min-h-[44px] rounded-full border px-4 text-sm font-medium [html.matchrim-accessibility-text_&]:px-[14px] [html.matchrim-accessibility-text_&]:py-[6px] ${open === word ? 'border-red-900 bg-red-950 text-white' : 'border-stone-300 bg-white text-stone-900'}`}
      onClick={() => setOpen(current => current === word ? null : word)}>{word}</button>)}</div>
    <div role="status" aria-live="polite">{shown && <p className="mt-3 text-sm leading-6 text-stone-800" data-testid="wine-word-meaning191"><strong className="font-semibold text-stone-950">{shown.word}.</strong> {shown.meaning}</p>}</div>
    {/* 194: knowing what godello is leads to one: the search opens with that grape written. */}
    {shown?.grape && onFind && <button type="button" data-testid="wine-word-find194" className="matchrim-pressable mt-2 min-h-[44px] w-full rounded-full border border-red-900 bg-white px-4 text-sm font-semibold text-red-900 [html.matchrim-accessibility-text_&]:py-[8px]" onClick={() => onFind(shown.grape!)}>Ver vinos de {shown.word}</button>}
  </section>;
};
