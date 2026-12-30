import type { MenuVerdict139 } from './menuEstimates139';
import type { MenuScanWine } from './wineMenuScan';
import { otherSize209, otherWay209, sameWine209, type NamedWine209 } from './fairPrice209';
import { colour209, type PricedWine209 } from './storeListing139';

/** A line of the list with the wine it is for certain, or without one: then its price is not compared. */
export type PricedLine209 = { price: number | null; vintage: number | string | null | undefined; country: string | null; wine: PricedWine209 | null; typical: number | null };

// What the reader supposed is not what the list says.
const GUESSED209 = new Set(['nombre', 'productor', 'precio', 'precios', 'moneda']);

/**
 * 209: which lines may be compared. All of it was a false «Buen precio» in the tests: half a bottle under «MEDIAS BOTELLAS», a white read as its red,
 * «Protos – 9 meses», the price of a glass or to take away. The wine that was chosen by its price («probablemente, por el precio») is out too: it would be compared with itself.
 */
export const pricedLine209 = (wine: MenuScanWine, verdict: MenuVerdict139 | null | undefined, bottle: number | null): PricedLine209 => {
  const sheet = wine.originalSheet, row = verdict?.kind === 'estimate' ? verdict.estimate.row : null, chosen = verdict?.kind === 'estimate' && Boolean(verdict.chosen);
  const named: (PricedWine209 & NamedWine209 & { country?: string | null }) | null = row ? { name: row.name, subname: row.subname, winery: row.winery, type: row.type, region: row.region, country: row.country, grapes: row.grapes }
    : verdict?.kind === 'verified' && sheet?.producer ? { name: sheet.name, winery: sheet.producer, type: sheet.type ?? null, region: sheet.region, country: sheet.country, grapes: sheet.grapes } : null;
  const guessed = new Set(wine.campos_inferidos ?? []), line = { name: wine.nombre, producer: wine.productor, region: wine.region, section: wine.seccion, source: wine.texto_fuente };
  const size = [wine.nombre, wine.texto_fuente, wine.formato, wine.seccion, named?.name, named?.subname].filter(Boolean).join(' · '), whole = wine.precios?.botella ?? null, tint = colour209(wine.tipo);
  const fair = named !== null && ![...GUESSED209].some(field => guessed.has(field)) && !otherSize209(size) && tint !== null && tint === colour209(named.type)
    && (whole !== null || (wine.servicio !== 'copa' && wine.servicio !== 'ambos' && wine.precios?.copa == null && wine.precios?.llevar == null && !otherWay209(`${wine.formato ?? ''} ${wine.seccion ?? ''}`)))
    && (chosen || sameWine209(line, named));
  return { price: bottle, vintage: wine.anada, country: named?.country ?? null, wine: fair ? named : null, typical: verdict?.kind === 'estimate' ? verdict.estimate.typicalPrice ?? null : null };
};
