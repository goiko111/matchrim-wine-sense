import type { FlavourId157 } from './flavours157';

// 191 (goal of 22-dec-2026, for somebody who already drinks wine with curiosity): the aromas touched on each sheet were
// kept per wine and never added up. What the person finds often, and what keeps escaping them, is said in Perfil, with
// something of the kitchen to smell before the next glass. It stays on the phone and does not change the taste profile.
const FOUND = 'matchrim.aromas164.v1', OFFERED = 'matchrim.aromas_offered191.v1';
export const TIPS191: Record<FlavourId157, { name: string; tip: string }> = {
  roja: { name: 'fruta roja', tip: 'huele unas fresas o cerezas maduras' }, negra: { name: 'fruta negra', tip: 'huele moras o una mermelada de arándanos' },
  citricos: { name: 'cítricos', tip: 'ralla un poco de piel de limón' }, manzana: { name: 'manzana y pera', tip: 'corta una manzana verde' }, hueso: { name: 'fruta de hueso', tip: 'huele un melocotón o un albaricoque' },
  tropical: { name: 'fruta tropical', tip: 'huele piña o mango' }, flor: { name: 'flores', tip: 'acércate a unas flores blancas o a unas violetas' }, hierbas: { name: 'hierbas', tip: 'frota entre los dedos tomillo o romero' },
  especias: { name: 'especias', tip: 'abre el bote de la pimienta o del clavo' }, vainilla: { name: 'vainilla', tip: 'huele una vaina o un yogur de vainilla' }, tostados: { name: 'tostados y café', tip: 'huele café molido o pan muy tostado' },
  frutosSecos: { name: 'frutos secos', tip: 'huele unas nueces o unas almendras tostadas' }, madera: { name: 'madera', tip: 'huele un lápiz recién afilado' }, cuero: { name: 'cuero', tip: 'huele un cinturón o una cartera de piel' },
  tierra: { name: 'tierra y setas', tip: 'huele unos champiñones crudos' }, mineral: { name: 'mineral', tip: 'huele una piedra mojada o una tiza' }, miel: { name: 'miel', tip: 'abre un tarro de miel' }, bolleria: { name: 'bollería', tip: 'huele un brioche o pan recién hecho' } };
type Store = Record<string, string[]>;
const read = (key: string): Store => { try { const all = JSON.parse(globalThis.localStorage?.getItem(key) || '{}'); if (!all || typeof all !== 'object' || Array.isArray(all)) return {};
  return Object.fromEntries(Object.entries(all).filter((entry): entry is [string, string[]] => Array.isArray(entry[1]) && entry[1].every(id => typeof id === 'string'))); } catch { return {}; } };
/** Which aromas a sheet offered when the person touched one: without it «no lo notas» cannot be told from «no estaba». */
export const rememberOffered191 = (wineId: string, ids: readonly string[]) => { const all = read(OFFERED); all[wineId] = [...ids];
  const keys = Object.keys(all); if (keys.length > 300) delete all[keys[0]];
  try { globalThis.localStorage?.setItem(OFFERED, JSON.stringify(all)); } catch { /* only the summary is lost */ } };
export type TasteMemory191 = { wines: number; often: Array<{ id: FlavourId157; name: string; found: number; offered: number }>; escapes: { id: FlavourId157; name: string; offered: number; tip: string } | null };
/** From two wines on. «Se te resiste» asks for three sheets that named it and none where it was found. */
export const tasteMemory191 = (found: Store = read(FOUND), offered: Store = read(OFFERED)): TasteMemory191 | null => {
  const wines = Object.keys(found).filter(id => found[id].length > 0); if (wines.length < 2) return null;
  const count = new Map<FlavourId157, { found: number; offered: number }>();
  for (const wine of wines) for (const id of new Set([...(offered[wine] ?? []), ...found[wine]])) { if (!(id in TIPS191)) continue;
    const item = count.get(id as FlavourId157) ?? { found: 0, offered: 0 }; item.offered += 1; if (found[wine].includes(id)) item.found += 1; count.set(id as FlavourId157, item); }
  const list = [...count.entries()].map(([id, item]) => ({ id, name: TIPS191[id].name, ...item }));
  const often = list.filter(item => item.found >= 2).sort((a, b) => b.found - a.found || b.found / b.offered - a.found / a.offered).slice(0, 3);
  const miss = list.filter(item => item.found === 0 && item.offered >= 3).sort((a, b) => b.offered - a.offered)[0];
  if (!often.length && !miss) return null;
  return { wines: wines.length, often, escapes: miss ? { id: miss.id, name: miss.name, offered: miss.offered, tip: TIPS191[miss.id].tip } : null };
};
