import { cellarAffinityView, type CellarAffinityWine } from './bodegaAffinity';
import { cellarReferenceStyleView110 } from './cellarReferenceStyle110';
import { shownScore145 } from './consumerAffinity95';
import { winerimRejected198 } from './rejectedSheet198';
import type { ScanProfileSnapshot } from './scanProfile';

// One note per wine: the number of a saved wine is the same in «Mis vinos» and wherever else it is named.
export const cellarScore198 = (wine: CellarAffinityWine, snapshot: ScanProfileSnapshot | null): number | null => { if (winerimRejected198(wine)) return null;
  const view = cellarAffinityView(wine, snapshot, true); if (view.current === null) return cellarReferenceStyleView110(wine, snapshot)?.current ?? null;
  return shownScore145(snapshot?.profile, view.attributes, view.current); };
export const scoreWords198 = (score: number) => score >= 80 ? 'Muy de tu estilo' : score >= 65 ? 'Probablemente te guste' : score >= 45 ? 'Puede que sí, puede que no' : 'No es tu estilo';
