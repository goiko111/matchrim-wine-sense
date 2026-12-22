// 191 (goal of 22-dec-2026): Winerim says from when to when many wines drink well; the cellar never used it. For the
// bottles kept at home, which to open first. Winerim often keeps only a later vintage (measured 22-dic: 5 of 12 usual
// bottles): up to four years apart the same years of ageing are counted from the bottle's own vintage, and it is said.
export type OpenAdvice191 = { order: number; text: string; tone: 'now' | 'fine' | 'wait' };
const years = (value: string | null | undefined, pattern: RegExp): [number, number] | null => { const match = (value ?? '').match(pattern); return match ? [Number(match[1]), Number(match[2] ?? match[1])] : null; };
/** Reads the sentence of the sheet: «Mejor en 2022–2030 (bebible 2017–2034)», «Mejor en …» or «Para beber en …». */
export const windows191 = (drink: string | null | undefined) => ({ prime: years(drink, /Mejor en (\d{4})(?:–(\d{4}))?/), whole: years(drink, /(?:bebible|Para beber en) (\d{4})(?:–(\d{4}))?/) });
/** Years between the bottle and the sheet: 0 when they agree or one has no vintage, null when it is too far to say. */
export const vintageShift191 = (bottle: string | number | null | undefined, sheet: string | number | null | undefined): number | null => { const a = Number(bottle), b = Number(sheet);
  if (!(a > 1900) || !(b > 1900)) return 0; return Math.abs(a - b) <= 4 ? a - b : null; };
export const openAdvice191 = (drink: string | null | undefined, now = new Date().getFullYear(), shift = 0): OpenAdvice191 | null => {
  const moved = (range: [number, number] | null): [number, number] | null => range && [range[0] + shift, range[1] + shift];
  const read = windows191(drink), prime = moved(read.prime), whole = moved(read.whole), best = prime ?? whole; if (!best) return null; const last = Math.max(whole?.[1] ?? 0, best[1]);
  if (now > last) return { order: 0, tone: 'now', text: shift ? `Ábrela ya: estaría buena hasta ${last}.` : `Ábrela ya: Winerim la daba por buena hasta ${last}.` };
  if (now > best[1]) return { order: 1, tone: 'now', text: `Ábrela pronto: su mejor momento era hasta ${best[1]}.` };
  if (now >= best[0] && best[1] - now <= 1) return { order: 2, tone: 'now', text: `Está en su mejor momento, y le queda poco: hasta ${best[1]}.` };
  if (now >= best[0]) return { order: 3, tone: 'fine', text: `Está en su mejor momento, hasta ${best[1]}. Sin prisa.` };
  return { order: 4 + best[0] / 10000, tone: 'wait', text: whole && now >= whole[0] ? `Ya se puede beber, pero estará mejor desde ${best[0]}.` : `Guárdala: estará mejor desde ${best[0]}.` };
};
