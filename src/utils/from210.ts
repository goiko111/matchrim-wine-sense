import { readingAge198 } from './lastReading198';

// 210: whose list it is, when it came from its QR or its link, and what can be said of it. `at` is when it was opened: what the restaurant published then is not what it publishes now.
export type From210 = { name: string; host: string | null; soldOut: number; at: number; /** There may be more wines than the ones shown. */ more?: boolean };
export const validFrom210 = (value: unknown): From210 | undefined => { const it = value as From210 | null | undefined;
  return it && typeof it.name === 'string' && (it.host === null || typeof it.host === 'string') && Number.isInteger(it.soldOut) && typeof it.at === 'number' ? it : undefined; };
const FRESH_MS = 15 * 60_000;
export const fresh210 = (from: From210, now = Date.now()) => now - from.at < FRESH_MS;
export const fromTitle210 = ({ name, host }: From210) => name || host ? `Carta de ${name || host}` : 'Carta del restaurante';
export const fromWords210 = (from: From210, priced: boolean, now = Date.now()): string => {
  const more = from.more ? ' La carta puede tener más vinos que estos.' : '', fresh = fresh210(from, now), age = readingAge198(from.at, now);
  if (from.host) return `Leída de ${from.host}${fresh ? '' : ` ${age}`}. Antes de pedir, confirma el precio con el restaurante.${more}`;
  const out = !from.soldOut ? '' : `, sin ${from.soldOut === 1 ? 'el' : `los ${from.soldOut}`} que ${fresh ? 'tiene' : 'tenía'} ${from.soldOut === 1 ? 'agotado' : 'agotados'}`;
  return `Los vinos${priced ? ' y los precios' : ''} que ${fresh ? 'publica ahora el restaurante' : `publicaba el restaurante ${age}`}${out}.${priced ? '' : ' Sus precios no salen aquí.'}${fresh ? '' : ' Pueden haber cambiado.'}${more}`;
};
