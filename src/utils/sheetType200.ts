import type { WineCandidate } from './multiWineScan';
import { isGlobalWine103 } from './nativeGlobalCatalogue103';
import { nativeMasterLink259 } from './nativeMasterLink259';

/** 200: the kind that the sheet of a bottle says, if it has one. A red and a white of a house may have the same name: it is noted
 *  beside the flavour when the bottle is saved, and compared before one is taken for the other. */
export const sheetType200 = (candidate: WineCandidate): string | null => nativeMasterLink259(candidate)?.wine.type
  ?? (isGlobalWine103(candidate, candidate.globalRecord) ? candidate.globalRecord.type : null);
