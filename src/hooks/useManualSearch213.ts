import { useEffect, useState } from 'react';
import { lookFor213, type Search213 } from '@/utils/manualSearch213';

/** 213: what Winerim says of the name being written, only of that one. Null while there is nothing to ask. */
export const useManualSearch213 = (name: string | null): Search213 => {
  const wanted = name && name.length >= 3 ? name : null, [state, setState] = useState<Search213>({ name: null, look: 'idle', rows: [] });
  useEffect(() => wanted ? lookFor213(wanted, setState) : undefined, [wanted]);
  return !wanted ? { name: null, look: 'idle', rows: [] } : state.name === wanted ? state : { name: wanted, look: 'loading', rows: [] };
};
