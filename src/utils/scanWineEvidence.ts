import type { WineCandidate } from './multiWineScan';
import type { MenuScanWine } from './wineMenuScan';
import type { MatchrimProfileLike } from './matchrimPassport';
import type { ComparableWine } from './wineComparison';
import { calculateLocalMatchrimAffinity, normalizeWineAttributesForInsight } from './wineAffinityExplanation';
import { isSafeCanonicalLabelMatch } from './winerimLabelIdentity';
import { isNonWineIdentity } from './wineCategory';
import { isMenuCurrencyAmountValid } from './menuPriceReview';
import { normalizeScanCurrency } from './scanMoney';
import { createWinerimOriginalSheet, hasWinerimGeographyConflict, isVerifiedWinerimSheetForIdentity, type WinerimOriginalSheet } from './winerimOriginalSheet';

export const MISSING_SCAN_SENSORY = 'Afinidad pendiente: faltan atributos sensoriales de una ficha de vino identificada. La foto no permite verificarlos.';

export interface ScanCatalogWine {
  id: string | number;
  name: string;
  winery?: string;
  type?: string;
  vintage?: string | number;
  originalSheetUrl?: string;
  originalSheetSource?: 'winerim-api';
  verifiedOriginalSheet?: WinerimOriginalSheet;
  region?: string;
  country?: string;
  grapes?: string[];
  tastingAttributes?: { power: number; acidity: number; sweetness: number; tannin: number; fruity: number } | null;
}

// A vision response cannot self-certify its attributes as catalog data. Only
// a separately matched catalog record may provide numerical scan affinity.
export const applyScanWineEvidence = (
  candidate: WineCandidate,
  profile: MatchrimProfileLike | null,
  catalog?: ScanCatalogWine | null,
): WineCandidate => {
  const pending: WineCandidate = {
    ...candidate, canonicalId: null, originalSheet: null, sensorySource: 'inference',
    affinity: null, affinityConfidence: null, affinityReason: MISSING_SCAN_SENSORY,
  };
  if (!catalog || !catalog.id || isNonWineIdentity(candidate.name, catalog.name, catalog.type)
    || !isSafeCanonicalLabelMatch(candidate, { ...catalog, producer: catalog.winery })) return pending;
  if (candidate.inferredFields.some(field => /^(name|nombre|producer|productor|winery|bodega|vintage|anada|añada|year)$/i.test(field))) return pending;
  if (hasWinerimGeographyConflict({ region: candidate.inferredFields.includes('region') ? null : candidate.region,
    country: candidate.inferredFields.some(field => /^(country|pais|país)$/i.test(field)) ? null : candidate.country }, catalog)) return pending;
  // Missing vintages must not silently borrow a vintage-specific sensory sheet.
  if ((candidate.vintage || catalog.vintage) && String(candidate.vintage ?? '') !== String(catalog.vintage ?? '')) return pending;
  const original = isVerifiedWinerimSheetForIdentity(candidate, catalog.verifiedOriginalSheet)
    && String(catalog.id) === catalog.verifiedOriginalSheet?.id ? catalog.verifiedOriginalSheet : null;
  if (catalog.verifiedOriginalSheet && !original) return pending;
  const scale = original ? { scale: 'winerim-0-5' as const } : {};
  const values = normalizeWineAttributesForInsight(original ? { ...original.sensoryAttributes, ...scale } : catalog.tastingAttributes);
  const sensoryAttributes = values ? {
    potencia: values.potente, acidez: values.acidez, dulzura: values.dulce,
    taninos: values.tanico, afrutado: values.afrutado, ...scale,
  } : null;
  const affinity = calculateLocalMatchrimAffinity(profile, sensoryAttributes);
  return {
    ...pending, canonicalId: String(catalog.id), originalSheet: original || createWinerimOriginalSheet(catalog), source: 'catalog', sensorySource: 'catalog',
    sensoryAttributes, affinity,
    affinityConfidence: affinity === null ? null : Math.min(candidate.confidence, 0.9),
    affinityReason: affinity !== null
      ? `Coincidencia sensorial calculada con tu perfil y la ficha de catálogo ${catalog.id}; no es una probabilidad de que te guste.`
      : !values ? MISSING_SCAN_SENSORY : 'Completa tu perfil de gustos para calcular la afinidad con esta ficha.',
  };
};

export const applyMenuWineEvidence = (wine: MenuScanWine, profile: MatchrimProfileLike | null, catalog?: ScanCatalogWine | null): MenuScanWine => {
  const candidate: WineCandidate = {
    id: 'menu', name: wine.nombre, producer: wine.productor, vintage: wine.anada,
    region: wine.region, country: wine.pais, grapes: wine.uvas ?? [], alcohol: null,
    source: 'inference', confidence: wine.confidence ?? 0, evidence: [],
    uncertaintyReasons: wine.dudas ?? [], inferredFields: wine.campos_inferidos ?? [],
    sensoryAttributes: wine.atributos,
  };
  const grounded = applyScanWineEvidence(candidate, profile, catalog);
  return {
    ...wine, canonicalId: grounded.canonicalId, originalSheet: grounded.originalSheet, sensorySource: grounded.sensorySource,
    atributos: grounded.sensorySource === 'catalog' ? grounded.sensoryAttributes as MenuScanWine['atributos'] : wine.atributos,
    compatibilidad: grounded.affinity, affinity_calibrated: grounded.affinity !== null,
    razon: grounded.affinityReason,
  };
};

const GUESSED211 = { nombre: /^(?:name|nombre)$/i, productor: /^(?:producer|productor|winery|bodega)$/i, anada: /^(?:vintage|anada|añada|year)$/i };
/** 211: what the person writes is no longer a guess of the reader, whatever the reader called that field. */
export const toldByHand211 = (guessed: readonly string[] | null | undefined, updates: Partial<MenuScanWine>): string[] => (guessed ?? []).filter(mark =>
  !(mark in updates) && !(['nombre', 'productor', 'anada'] as const).some(field => field in updates && GUESSED211[field].test(mark)));

export const updateMenuWineEvidence = (wine: MenuScanWine, updates: Partial<MenuScanWine>): MenuScanWine => {
  const edited = { ...wine, ...updates };
  if ('moneda' in updates && updates.moneda !== wine.moneda && !updates.precio_manual_asignacion) {
    delete edited.precio_manual_asignacion;
  }
  if ('precio' in updates && updates.precio !== wine.precio && !updates.precio_manual_asignacion) {
    delete edited.precio_manual_asignacion;
    edited.precio_origen = 'manual';
    const singleFormat = !wine.campos_inferidos?.includes('servicio')
      && (wine.servicio === 'copa' || wine.servicio === 'botella');
    edited.precio_manual_pendiente = !singleFormat;
    if (singleFormat && (wine.servicio === 'copa' || wine.servicio === 'botella')) {
      edited.precios = { ...wine.precios, [wine.servicio]: updates.precio ?? null };
    }
  }
  const identityChanged = (['nombre', 'productor', 'anada', 'region', 'pais', 'tipo', 'uvas'] as const)
    .some((field) => field in updates && JSON.stringify(updates[field]) !== JSON.stringify(wine[field]));
  if (!identityChanged) return edited;
  // 211: what the person writes over it is what they see in the list; its other two data stay as the list has them.
  if (wine.lista211 && !('lista211' in updates)) {
    const written = Object.fromEntries((['nombre', 'productor', 'anada'] as const).flatMap(field => field in updates && updates[field] !== wine[field] ? [[field, updates[field]]] : [])) as Partial<MenuScanWine>;
    const { leido } = wine.lista211, also = Object.fromEntries((['region', 'pais', 'uvas', 'tipo'] as const).flatMap(field => field in updates ? [[field, updates[field]]] : []));
    edited.lista211 = { ...wine.lista211, ...written, campos_inferidos: toldByHand211(wine.lista211.campos_inferidos, written), ...(leido ? { leido: { ...leido, ...also } } : {}) } as MenuScanWine['lista211'];
  }
  return {
    ...edited,
    canonicalId: null,
    originalSheet: null,
    sensorySource: 'inference',
    atributos: null,
    compatibilidad: null,
    affinity_calibrated: false,
    confidence: null,
    razon: 'Identidad editada manualmente; ficha y afinidad pendientes de verificar.',
    dudas: Array.from(new Set([...(updates.dudas ?? wine.dudas ?? []), 'Identidad editada manualmente; confianza pendiente de verificar.'])),
  };
};

export const menuWinePriceEvidence = (wine: MenuScanWine): Pick<ComparableWine, 'price' | 'currency' | 'prices' | 'service'> => {
  const inferredService = wine.campos_inferidos?.includes('servicio');
  const pending = wine.precio_manual_pendiente === true;
  const safePrice = (amount: number | null | undefined) => normalizeScanCurrency(wine.moneda)
    && amount != null && !isMenuCurrencyAmountValid(amount, wine.moneda) ? null : amount;
  const manual = wine.precio_manual_asignacion;
  if (manual && !pending) {
    const inferredPrice = (wine.campos_inferidos ?? []).some((field) => /^(precio|precios|moneda)$/.test(field));
    return {
      price: null, currency: manual.currency,
      prices: {
        glass: safePrice(manual.prices.copa ?? (!inferredService && !inferredPrice ? wine.precios?.copa : null)),
        bottle: safePrice(manual.prices.botella ?? (!inferredService && !inferredPrice ? wine.precios?.botella : null)),
      },
      service: inferredService ? null : wine.servicio === 'copa' ? 'glass'
        : wine.servicio === 'botella' ? 'bottle' : wine.servicio === 'ambos' ? 'both' : null,
    };
  }
  return {
    price: pending ? null : safePrice(wine.precio),
    currency: wine.moneda,
    prices: !pending && !inferredService && wine.precios
      ? { glass: safePrice(wine.precios.copa), bottle: safePrice(wine.precios.botella) } : null,
    service: inferredService ? null : wine.servicio === 'copa' ? 'glass'
      : wine.servicio === 'botella' ? 'bottle' : wine.servicio === 'ambos' ? 'both' : null,
  };
};
