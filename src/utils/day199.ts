// 199: the day a person picks is kept as midnight in Greenwich. Read with the phone's clock it was the day before for
// anybody in America. A moment noted by the app («just now») is the other way round: its day is the one where the person is.
const PICKED = /^\d{4}-\d{2}-\d{2}(?:[T ]00:00:00(?:\.0+)?(?:Z|\+00(?::?00)?))?$/;
const two = (value: number) => String(value).padStart(2, '0');
/** «2026-12-24», for a form or a file; null when there is no day. */
export const dayKey199 = (value: string | null | undefined): string | null => {
  const text = typeof value === 'string' ? value.trim() : '', at = Date.parse(text); if (!text || Number.isNaN(at)) return null;
  if (PICKED.test(text)) return text.slice(0, 10);
  const day = new Date(at); return `${day.getFullYear()}-${two(day.getMonth() + 1)}-${two(day.getDate())}`;
};
/** «24 de diciembre de 2026». */
export const dayText199 = (value: string | null | undefined, options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' }): string | null => {
  const key = dayKey199(value); if (!key) return null;
  const [year, month, day] = key.split('-').map(Number); return new Date(year, month - 1, day).toLocaleDateString('es-ES', options);
};
/** 216: «Hoy», «Ayer» or the short day. */
export const nearDay216 = (at: number, now = Date.now()): string => { const key = (value: number) => new Date(value).toDateString(), before = new Date(now); before.setDate(before.getDate() - 1);
  return key(at) === key(now) ? 'Hoy' : key(at) === key(before.getTime()) ? 'Ayer' : shortDay199(at, now); };
/** A saved list says its year only when it is not this one. */
export const shortDay199 = (at: number, now = Date.now()): string => { const day = new Date(at);
  return day.toLocaleDateString('es-ES', { day: 'numeric', month: 'short', ...(day.getFullYear() === new Date(now).getFullYear() ? {} : { year: 'numeric' as const }) }); };
