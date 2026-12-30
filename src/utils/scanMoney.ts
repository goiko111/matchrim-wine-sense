import { normalizeScanCurrency as readCurrency, normalizeScanPrice } from '../../supabase/functions/_shared/matchrim-scan-money';

export { normalizeScanPrice, resolveScanCurrency } from '../../supabase/functions/_shared/matchrim-scan-money';
/** 210: the reader of photos never says Mexican pesos; the list a restaurant publishes with Winerim may. */
export const normalizeScanCurrency = (value: unknown): string | null => readCurrency(value) ?? (typeof value === 'string' && value.trim().toUpperCase() === 'MXN' ? 'MXN' : null);

// 202: making a formatter costs far more than using it, and a list of 300 wines made three per row on every paint.
// One is kept per currency; the text is the same.
const formats202 = new Map<string, { format: Intl.NumberFormat; digits: number }>();
export const moneyFormat202 = (code: string) => {
  let known = formats202.get(code);
  if (!known) {
    const format = new Intl.NumberFormat('es-ES', { style: 'currency', currency: code });
    formats202.set(code, known = { format, digits: format.resolvedOptions().maximumFractionDigits });
  }
  return known;
};
let plain202: Intl.NumberFormat | null = null;
const plainFormat202 = () => plain202 ??= new Intl.NumberFormat('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: false });

export const formatScanPrice = (value: unknown, currency: unknown): string | null => {
  const price = normalizeScanPrice(value);
  if (price === null) return null;
  const code = normalizeScanCurrency(currency);
  return code
    ? moneyFormat202(code).format.format(price)
    // 180: never assume a currency the carta does not show, but say it in plain words and with a decimal comma.
    : `${plainFormat202().format(price)} \u00b7 sin moneda en la carta`;
};

export const singlePriceCurrency = (wines: Array<{ price?: number | null; currency?: string | null }>): string | null => {
  const codes = new Set(wines.filter((wine) => normalizeScanPrice(wine.price) !== null)
    .map((wine) => normalizeScanCurrency(wine.currency)).filter((code): code is string => Boolean(code)));
  return codes.size === 1 ? [...codes][0] : null;
};
