import { z } from 'zod';
import type { Json } from '@/integrations/supabase/types';
import type { MenuScanWine } from './wineMenuScan';
import { isMenuIdentityConfirmed } from './wineMenuScan';
import { normalizeScanCurrency, normalizeScanPrice } from './scanMoney';
import { formatMenuPriceAmount as formatScanPrice, isMenuCurrencyAmountValid } from './menuPriceReview';
import { confirmsWineMutation } from './matchrimWineMutation';

const amount = z.number().finite().nonnegative().nullable();
const unitPrices = z.object({ copa: amount, botella: amount, llevar: amount });
const manualAssignmentSchema = z.object({
  format: z.enum(['copa', 'botella']), amount: z.number().finite().nonnegative(), currency: z.string(),
  prices: z.object({ copa: amount, botella: amount }),
  original: z.object({ amount, raw_currency: z.string().nullable(), currency: z.string().nullable(),
    prices: unitPrices, origin: z.enum(['manual', 'scan']), inferred: z.boolean() }),
}).refine((manual) => normalizeScanCurrency(manual.currency) === manual.currency
  && normalizeScanCurrency(manual.original.raw_currency) === manual.original.currency
  && manual.prices[manual.format] === manual.amount && isMenuCurrencyAmountValid(manual.amount, manual.currency)
  && Object.values(manual.prices).every((price) => price === null || isMenuCurrencyAmountValid(price, manual.currency)));
const priceSnapshotSchema = z.object({
  version: z.literal(1),
  raw_amount: amount,
  raw_currency: z.string().nullable(),
  currency: z.string().nullable(),
  service: z.enum(['copa', 'botella', 'ambos']).nullable(),
  prices: unitPrices,
  manual_assignment: manualAssignmentSchema.optional(),
  origin: z.enum(['manual', 'scan']),
  manual_pending: z.boolean(),
  inferred_service: z.boolean(),
  inferred_price: z.boolean(),
  inferred_currency: z.boolean(),
  identity_confirmed: z.boolean(),
  source_text: z.string().nullable(),
}).refine((snapshot) => normalizeScanCurrency(snapshot.raw_currency) === snapshot.currency
  && (!snapshot.manual_assignment || (snapshot.origin === 'manual' && !snapshot.manual_pending
    && snapshot.manual_assignment.currency === snapshot.currency && snapshot.manual_assignment.amount === snapshot.raw_amount
    && (['copa', 'botella'] as const).every((format) => snapshot.manual_assignment!.prices[format] === null
      || snapshot.manual_assignment!.prices[format] === snapshot.prices[format]))));

export type MenuPriceSnapshot = z.infer<typeof priceSnapshotSchema>;

const record = (value: unknown): Record<string, unknown> | null => value && typeof value === 'object' && !Array.isArray(value)
  ? value as Record<string, unknown> : null;

const sameJson = (left: unknown, right: unknown): boolean => {
  if (left === right) return true;
  if (Array.isArray(left) && Array.isArray(right)) return left.length === right.length
    && left.every((value, index) => sameJson(value, right[index]));
  const a = record(left), b = record(right);
  return Boolean(a && b && Object.keys(a).length === Object.keys(b).length
    && Object.keys(a).every((key) => Object.prototype.hasOwnProperty.call(b, key) && sameJson(a[key], b[key])));
};

export const menuPriceSnapshot = (wine: MenuScanWine): MenuPriceSnapshot => ({
  version: 1,
  raw_amount: normalizeScanPrice(wine.precio),
  raw_currency: wine.moneda ?? null,
  currency: normalizeScanCurrency(wine.moneda),
  service: wine.servicio ?? null,
  prices: {
    copa: normalizeScanPrice(wine.precios?.copa),
    botella: normalizeScanPrice(wine.precios?.botella),
    llevar: normalizeScanPrice(wine.precios?.llevar),
  },
  origin: wine.precio_origen === 'manual' ? 'manual' : 'scan',
  manual_pending: wine.precio_manual_pendiente === true,
  inferred_service: wine.campos_inferidos?.includes('servicio') ?? false,
  inferred_price: (wine.campos_inferidos ?? []).some((field) => /^(precio|precios)$/.test(field)),
  inferred_currency: wine.campos_inferidos?.includes('moneda') ?? false,
  identity_confirmed: isMenuIdentityConfirmed(wine),
  source_text: wine.texto_fuente ?? null,
  ...(wine.precio_manual_asignacion ? { manual_assignment: wine.precio_manual_asignacion } : {}),
});

// user_wines.price is a single EUR bottle amount, never a cup price or a purchase claim.
export const menuFinancialPrice = (snapshot: MenuPriceSnapshot): number | null => {
  if (snapshot.service !== 'botella' || snapshot.currency !== 'EUR' || snapshot.manual_pending
    || snapshot.inferred_service || snapshot.inferred_price || snapshot.inferred_currency || !snapshot.identity_confirmed) return null;
  if (snapshot.raw_amount !== null && snapshot.prices.botella !== null && snapshot.raw_amount !== snapshot.prices.botella) return null;
  const value = snapshot.prices.botella ?? snapshot.raw_amount;
  return isMenuCurrencyAmountValid(value, snapshot.currency) ? value : null;
};

export const menuSaveEvidence = (wine: MenuScanWine, sensoryAttributes: Json | null) => {
  const grounded = wine.sensorySource === 'catalog' && Boolean(wine.canonicalId?.trim())
    && isMenuIdentityConfirmed(wine) && Boolean(sensoryAttributes);
  const affinity = grounded && wine.affinity_calibrated === true && typeof wine.compatibilidad === 'number'
    && Number.isFinite(wine.compatibilidad) && wine.compatibilidad >= 0 && wine.compatibilidad <= 100
    ? wine.compatibilidad : null;
  return {
    sensory_attributes: grounded ? sensoryAttributes : null,
    matchrim_affinity: affinity,
    use_for_profile_training: false,
    trace: {
      version: 1,
      canonical_id: grounded ? wine.canonicalId : null,
      sensory_source: grounded ? 'catalog' : 'inference',
      identity_confirmed: isMenuIdentityConfirmed(wine),
      affinity_calibrated: affinity !== null,
    },
  };
};

/** 212: the oldest entries from a list kept no reading of its price, or only an amount: the one the person writes was taken for that unconfirmed one, hidden the next
 *  time and then erased. What goes with it to say that it is theirs, or null if nothing is needed. */
export const ownPrice212 = (details: unknown, price: number | null | undefined): Record<string, unknown> | null => { const data = record(details);
  if (!price || data?.source !== 'menu_scanner' || data.menu_price_snapshot || ('scanned_price' in data && data.scanned_price !== price)) return null;
  const { scanned_currency: _currency, ...rest } = data; return { ...rest, scanned_price: null }; };

/** 213: the glass and the bottle of a list go on being told when its entry is joined to one written by hand, which is not «from a list» for the rest: its price is the person's. */
export const menuLines213 = (details: unknown, storedPrice: unknown): ReturnType<typeof readMenuPrice> => { const data = record(details), snapshot = data?.menu_price_snapshot;
  if (data?.source === 'menu_scanner' || !snapshot || !listedPrices213(details).length) return readMenuPrice(details, storedPrice, true);
  const read = readMenuPrice({ source: 'menu_scanner', menu_price_snapshot: snapshot }, storedPrice, true), price = typeof storedPrice === 'number' && storedPrice > 0 ? storedPrice : null;
  return read && read.state !== 'legacy' ? { ...read, price, lines: read.lines.filter(line => !line.startsWith('Identidad del vino')) } : null; };
/** What a list said of the price, with its glass and its bottle; the amount alone if it did not say of what. */
export const listedPrices213 = (details: unknown): Array<[label: '' | 'copa' | 'botella' | 'para llevar', amount: number]> => { const data = record(details), read = record(data?.menu_price_snapshot), prices = record(read?.prices), good = (value: unknown): value is number => typeof value === 'number' && value > 0;
  const told = ([['copa', prices?.copa], ['botella', prices?.botella], ['para llevar', prices?.llevar]] as const).flatMap(([label, value]) => good(value) ? [[label, value] as ['copa' | 'botella' | 'para llevar', number]] : []);
  const alone = good(read?.raw_amount) ? read.raw_amount : data?.source === 'menu_scanner' && good(data.scanned_price) ? data.scanned_price : null;
  const of = read && !read.manual_pending && !read.inferred_service && (read.service === 'copa' || read.service === 'botella') ? read.service : ''; // «5,00», read as of the glass
  const more = alone !== null && read && !read.manual_assignment && !told.some(([, value]) => value === alone) ? [['', alone] as ['', number]] : []; // «27,00 € (copa 5,00 €)»: the one without a name is on the sheet too
  return told.length ? [...more, ...told] : alone !== null ? [[of, alone]] : []; };
/** The currency of those prices; null if the list does not say it. */
export const listCurrency213 = (details: unknown): string | null => { const data = record(details), read = record(data?.menu_price_snapshot), code = read ? read.currency : data?.source === 'menu_scanner' ? data.scanned_currency : null; return typeof code === 'string' && code ? normalizeScanCurrency(code) || null : null; };
/** 213: the place, the price and the day taken away by the person take with them what the list said; null if it said nothing. */
export const noList213 = (details: unknown): Record<string, unknown> | null => { const data = record(details); if (!data || (!data.menu_price_snapshot && !data.scanned_price)) return null;
  const { menu_price_snapshot: _snapshot, scanned_price: _price, scanned_currency: _currency, ...rest } = data; return data.source === 'menu_scanner' ? { ...rest, scanned_price: null } : rest; };

/** 212: the same line of the same list: what the entry says now that the list did not has been written by the person. */
export const sameMenuLine212 = (one: unknown, two: unknown): boolean => { const [a, b] = [one, two].map(details => priceSnapshotSchema.safeParse(record(details)?.menu_price_snapshot)); return a.success && b.success && sameJson(a.data, b.data); };

export const hasStoredMenuCatalogEvidence = (details: unknown): boolean => {
  const trace = record(record(details)?.menu_wine_evidence);
  return trace?.version === 1 && trace.sensory_source === 'catalog' && trace.identity_confirmed === true
    && typeof trace.canonical_id === 'string' && Boolean(trace.canonical_id.trim());
};

/** `phone212`: with its glass and its bottle written, the general amount is one of the two; the sheet said it was still to be given a format. And a price that
 *  is not the one of the list has been written by the person (what is saved from a list always carries the list's): it was called wrong, hidden, and lost when they corrected the place. */
export const readMenuPrice = (details: unknown, storedPrice: unknown, phone212 = false): {
  price: number | null;
  lines: string[];
  state: 'current' | 'pending' | 'legacy';
} | null => {
  const data = record(details);
  if (data?.source !== 'menu_scanner') return null;
  const parsed = priceSnapshotSchema.safeParse(data.menu_price_snapshot), stored212 = phone212 && typeof storedPrice === 'number' && Number.isFinite(storedPrice) && storedPrice > 0 ? storedPrice : null;
  if (!parsed.success) {
    const raw = formatScanPrice(data.scanned_price, data.scanned_currency);
    const own212 = 'scanned_price' in data && stored212 !== data.scanned_price ? stored212 : null;
    return { price: own212, state: 'legacy', lines: !raw && (own212 !== null || (phone212 && data.scanned_price === null)) ? [] : [raw ? `Lectura anterior: ${raw}` : 'Precio no disponible', 'Formato y origen pendientes de confirmar'] };
  }
  const snapshot = parsed.data;
  const expected = menuFinancialPrice(snapshot);
  const own212 = phone212 && storedPrice !== expected ? { price: stored212 } : null;
  const inconsistent = !own212 && storedPrice !== expected;
  const invalidPrecision = Boolean(snapshot.currency) && [snapshot.raw_amount, ...Object.values(snapshot.prices)]
    .some((price) => price !== null && !isMenuCurrencyAmountValid(price, snapshot.currency));
  if (snapshot.manual_assignment) {
    const manual = snapshot.manual_assignment;
    const serviceConflict = (snapshot.service === 'copa' || snapshot.service === 'botella')
      && manual.prices[snapshot.service === 'copa' ? 'botella' : 'copa'] !== null;
    const lines: string[] = [];
    for (const [format, label] of [['copa', 'Copa'], ['botella', 'Botella'], ['llevar', 'Para llevar']] as const) {
      const value = formatScanPrice(snapshot.prices[format], snapshot.currency);
      if (!value) continue;
      const manualValue = format !== 'llevar' && manual.prices[format] !== null;
      lines.push(`${manualValue ? 'Manual' : 'Carta'} \u00b7 ${label}${!manualValue && manual.original.inferred ? ' (sin confirmar)' : ''}: ${value}`);
    }
    for (const [format, label] of [['copa', 'Copa'], ['botella', 'Botella'], ['llevar', 'Para llevar']] as const) {
      const value = formatScanPrice(manual.original.prices[format], manual.original.currency);
      if (value && (manual.original.currency !== snapshot.currency || manual.original.prices[format] !== snapshot.prices[format])) {
        lines.push(`Lectura anterior \u00b7 ${label}${manual.original.inferred ? ' (sin confirmar)' : ''}: ${value}`);
      }
    }
    if (Object.values(manual.original.prices).every((price) => price === null)) {
      const raw = formatScanPrice(manual.original.amount, manual.original.currency);
      if (raw) lines.push(`Lectura anterior \u00b7 Importe sin formato: ${raw}`);
    }
    if (!snapshot.service || snapshot.inferred_service || serviceConflict) lines.push('Disponibilidad por copa o botella pendiente de confirmar');
    if (snapshot.inferred_price || snapshot.inferred_currency) lines.push('Otras lecturas de precio o moneda pendientes de confirmar');
    if (!snapshot.identity_confirmed) lines.push('Identidad del vino pendiente de verificar');
    if (inconsistent) lines.push('Precio guardado incoherente, sin confirmar');
    const pending = snapshot.inferred_service || snapshot.inferred_price || snapshot.inferred_currency
      || !snapshot.identity_confirmed || !snapshot.service || serviceConflict || inconsistent || invalidPrecision;
    return { price: own212 ? own212.price : inconsistent ? null : expected, state: pending ? 'pending' : 'current', lines };
  }
  const told212 = phone212 && snapshot.service === 'ambos' && !snapshot.manual_pending && snapshot.raw_amount !== null && snapshot.prices.copa !== null && snapshot.prices.botella !== null
    && (snapshot.raw_amount === snapshot.prices.copa || snapshot.raw_amount === snapshot.prices.botella);
  const pending = snapshot.manual_pending || snapshot.inferred_service || snapshot.inferred_price
    || snapshot.inferred_currency || !snapshot.identity_confirmed || !snapshot.currency || !snapshot.service
    || (snapshot.service === 'ambos' && snapshot.raw_amount !== null && !told212) || inconsistent || invalidPrecision;
  const lines: string[] = [];
  const raw = told212 ? null : formatScanPrice(snapshot.raw_amount, snapshot.currency);
  const singleService = !snapshot.manual_pending && !snapshot.inferred_service
    && (snapshot.service === 'copa' || snapshot.service === 'botella') ? snapshot.service : null;
  const unit = singleService === 'copa' ? 'Copa' : singleService === 'botella' ? 'Botella' : null;
  if (raw) lines.push(`${snapshot.origin === 'manual' ? 'Manual' : 'Carta'}${unit ? ` \u00b7 ${unit}` : ''}: ${raw}`);
  if (snapshot.manual_pending || !snapshot.service) lines.push('Formato pendiente; importe sin asignar');
  else if (snapshot.inferred_service) lines.push('Formato inferido, sin confirmar');
  else if (snapshot.service === 'ambos' && raw) lines.push('Importe general pendiente de asignar a un formato');
  for (const [service, label] of [['copa', 'Copa'], ['botella', 'Botella'], ['llevar', 'Para llevar']] as const) {
    if (service === singleService && raw && snapshot.prices[service] === snapshot.raw_amount) continue;
    const formatted = formatScanPrice(snapshot.prices[service], snapshot.currency);
    const source = snapshot.inferred_service || snapshot.inferred_price || snapshot.inferred_currency
      ? ' (dato inferido)' : snapshot.manual_pending ? ' (lectura de carta)' : '';
    if (formatted) lines.push(`${label}${source}: ${formatted}`);
  }
  if (snapshot.inferred_price || snapshot.inferred_currency) lines.push('Precio o moneda inferidos, sin confirmar');
  if (!snapshot.identity_confirmed) lines.push('Identidad del vino pendiente de verificar');
  if (inconsistent) lines.push('Precio guardado incoherente, sin confirmar');
  if (!lines.length) lines.push('Precio no disponible');
  return { price: own212 ? own212.price : inconsistent ? null : expected, state: pending ? 'pending' : 'current', lines };
};

export const confirmsMenuInsert = (data: unknown, payload: {
  user_id: string; name: string; producer: string | null; vintage: number | null;
  status: string; is_favorite: boolean; price: number | null;
  use_for_profile_training: boolean; sensory_attributes: Json | null; matchrim_affinity: number | null;
  place_details: Json;
}): boolean => {
  const row = record(data);
  if (typeof row?.id !== 'string' || !row.id.trim()) return false;
  if (!confirmsWineMutation(row, row.id, {
    user_id: payload.user_id, name: payload.name, producer: payload.producer, vintage: payload.vintage,
    status: payload.status, is_favorite: payload.is_favorite, price: payload.price,
    use_for_profile_training: false, matchrim_affinity: payload.matchrim_affinity,
  })) return false;
  const expected = record(payload.place_details);
  const actual = record(row.place_details);
  const price = priceSnapshotSchema.safeParse(actual?.menu_price_snapshot);
  const wanted = priceSnapshotSchema.safeParse(expected?.menu_price_snapshot);
  return actual?.source === 'menu_scanner' && price.success && wanted.success
    && sameJson(price.data, wanted.data)
    && sameJson(actual.menu_wine_evidence, expected?.menu_wine_evidence)
    && sameJson(row.sensory_attributes, payload.sensory_attributes);
};
