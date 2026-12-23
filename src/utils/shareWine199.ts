import { winerimStoreUrl141 } from '@/components/WinerimWebSheet141';

// 199: there was no way to send a wine to somebody. What goes: the wine by its name, that it was loved if it was, and the
// public page Winerim has of it. What never goes: the person's note, the price, the place or any other rating.
export type SharedWine199 = { name: string; producer?: string | null; vintage?: string | number | null; region?: string | null; loved?: boolean };
const tidy = (text: string | null | undefined) => (text ?? '').replace(/\s+/g, ' ').trim().slice(0, 160);
const flat = (text: string) => ` ${text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()} `;
export const wineMessage199 = (wine: SharedWine199): string => {
  const name = tidy(wine.name), house = tidy(wine.producer), zone = tidy(wine.region), year = /^(?:19|20)\d{2}$/.test(String(wine.vintage ?? '')) ? String(wine.vintage) : '', dated = /\b(?:19|20)\d{2}\b/.test(name);
  // Nothing is said twice: «Viña Tondonia Reserva» of «Viña Tondonia», «Rioja Alta» in «La Rioja Alta».
  const said = (text: string, where: string) => !flat(text).trim() || flat(where).includes(flat(text));
  const whole = year && !dated ? `${name} ${year}` : name, from = house && !said(house, name) ? `, de ${house}` : '';
  return `${wine.loved ? 'Me encantó este vino' : 'Mira este vino'}: ${whole}${from}${zone && !said(zone, `${name} ${house}`) ? ` (${zone})` : ''}.`;
};
const yearOf = (value: string | number | null | undefined) => /^(?:19|20)\d{2}$/.test(String(value ?? '')) ? String(value) : '';
/** The page of the wine that is sent; never the one of another vintage. */
export const wineLink199 = (row: { id?: unknown; slugname?: unknown; vintage?: string | number | null } | null | undefined, vintage?: string | number | null): string | null => {
  const mine = yearOf(vintage), theirs = yearOf(row?.vintage); return !row || (mine && theirs && mine !== theirs) ? null : winerimStoreUrl141(row.id, row.slugname); };
/** The iPhone's own sheet, where the person chooses who gets it. Without it the text is copied. */
export const sendWine199 = async (wine: SharedWine199, link: string | null): Promise<'sent' | 'cancelled' | 'copied' | 'failed'> => {
  const text = wineMessage199(wine);
  if (typeof navigator.share === 'function') try { await navigator.share({ title: tidy(wine.name), text, ...(link ? { url: link } : {}) }); return 'sent'; }
    catch (error) { if ((error as { name?: string })?.name === 'AbortError') return 'cancelled'; }
  try { await navigator.clipboard.writeText(link ? `${text} ${link}` : text); return 'copied'; } catch { return 'failed'; }
};
