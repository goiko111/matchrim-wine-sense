import type { RestaurantRow91 } from '../../supabase/functions/_shared/matchrim-restaurant91';
import type { MenuScanWine } from './wineMenuScan';

/** 210: a wine read from the page of a restaurant, as a line of the list. What the page does not say stays empty. */
export const webLine210 = (row: RestaurantRow91): MenuScanWine | null => {
  const name = row.name?.trim(); if (!name || row.kind !== 'wine' || row.availability === 'unavailable') return null;
  const price = typeof row.price === 'number' && row.price > 0 ? row.price : null, way = row.service === 'glass' ? 'copa' as const : row.service === 'bottle' ? 'botella' as const : null;
  return { nombre: name, productor: row.producer?.trim() || null, anada: /^(?:19|20)\d{2}$/.test(row.vintage ?? '') ? Number(row.vintage) : null, region: null, pais: null, tipo: '', uvas: [],
    precio: price, moneda: price === null ? null : row.currency ?? null, servicio: price === null ? null : way, precios: price === null || !way ? null : { copa: way === 'copa' ? price : null, botella: way === 'botella' ? price : null },
    descripcion: null, texto_fuente: row.sourceText?.trim() || null, dudas: [], campos_inferidos: [], confidence: 0.9 };
};
