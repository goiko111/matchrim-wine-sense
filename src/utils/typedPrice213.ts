/** 213: a price as people write it: «27,50», «27.5», «1.500», «1.500,00», «1,500.00». In a price, three figures after the last mark are thousands: «1.500» was saved as 1,50 €.
 *  Null if there is none; undefined if it is not a price, and then nothing is saved. */
export const typedPrice213 = (text: string): number | null | undefined => { const said = text.replace(/[\s€]/g, ''); if (!said) return null;
  const [, whole, cents] = /^([1-9]\d{0,2}(?:\.\d{3})+|[1-9]\d{0,2}(?:,\d{3})+|\d+)(?:[.,](\d{0,2}))?$/.exec(said) ?? []; if (!whole) return undefined;
  const amount = Number(`${whole.replace(/[.,]/g, '')}.${cents || '0'}`); return amount > 0 ? amount : null; };
