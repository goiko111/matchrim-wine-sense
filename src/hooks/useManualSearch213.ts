import { useEffect, useState } from 'react';
import { lookFor213, type Search213 } from '@/utils/manualSearch213';

/** 213: what Winerim says of the name being written, only of that one. Null while there is nothing to ask. */
export const useManualSearch213 = (name: string | null): Search213 => {
  const wanted = name && name.length >= 3 ? name : null, [state, setState] = useState<Search213>({ name: null, look: 'idle', rows: [] }), [again, setAgain] = useState(0);
  useEffect(() => wanted ? lookFor213(wanted, setState) : undefined, [wanted, again]);
  // It could not be looked for: when the network is back it is, by itself.
  const failed = wanted !== null && state.name === wanted && state.look === 'error';
  useEffect(() => { if (!failed) return; const back = () => setAgain(times => times + 1); window.addEventListener('online', back); return () => window.removeEventListener('online', back); }, [failed]);
  return !wanted ? { name: null, look: 'idle', rows: [] } : state.name === wanted ? state : { name: wanted, look: 'loading', rows: [] };
};
