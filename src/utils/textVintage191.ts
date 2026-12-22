// 191 (owner's iPhone, 22-dec-2026): the sheet of «Remelluri Reserva 2018» described «El Remelluri Reserva 2016». Winerim
// often keeps the text of an earlier vintage (Muga Reserva 2021 → 2020, Vega Sicilia Único 2013 → 2010…). The text stays,
// and the sheet says which vintage it was written for. Years of the winery («fundada en 1985») are not vintages.
const fold = (value: string) => value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const escape = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** The vintage a text speaks of when it is not the bottle's; null when it names the right one, none, or the bottle has no year. */
export const textVintage191 = (texts: ReadonlyArray<string | null | undefined>, wineName: string, bottle: string | number | null | undefined): string | null => {
  const year = /^(19|20)\d{2}$/.test(String(bottle ?? '')) ? String(bottle) : ''; if (!year) return null;
  const last = fold(wineName).replace(/\b(?:19|20)\d{2}\b/g, ' ').match(/[a-z0-9]+/g)?.pop() ?? '';
  const named = new RegExp(`(?:\\b(?:anada|cosecha|vendimia)(?:\\s+(?:de|del))?${last.length >= 3 ? `|\\b${escape(last)}(?:\\s+de)?` : ''})\\s+((?:19|20)\\d{2})\\b`, 'g');
  const seen = texts.flatMap(text => [...fold(text ?? '').matchAll(named)].map(match => match[1]));
  return !seen.length || seen.includes(year) ? null : seen[0];
};
export const textVintageLine191 = (texts: ReadonlyArray<string | null | undefined>, wineName: string, bottle: string | number | null | undefined): string | null => {
  const other = textVintage191(texts, wineName, bottle);
  return other ? `Winerim escribió este texto para la añada ${other}; la tuya es ${bottle}. El estilo es el mismo, pero puede haber diferencias.` : null; };
