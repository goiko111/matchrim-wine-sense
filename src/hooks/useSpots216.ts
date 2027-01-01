import { useCallback, useEffect, useMemo, useState } from 'react';
import { allRows199 } from '@/utils/allRows199';
import { readCellar198 } from '@/utils/privateDraft198';
import { WRITTEN199 } from '@/utils/ratedEvent168';
import { importOld216, spots216, type PlacedWine216, type Spots216 } from '@/utils/history216';
import { listPlaces216, PLACES_EVENT216 } from '@/utils/places216';
import { listReadings216, READINGS_EVENT216, type Reading216 } from '@/utils/readings216';
import { listSavedMenus162 } from '@/utils/savedMenus162';

const FIELDS = 'id,name,producer,vintage,status,rating,consumption_place,consumption_place_type,consumption_date';
const fromPhone = (owner: string): PlacedWine216[] => { const all = new Map<string, PlacedWine216>(); for (const section of ['collection', 'tasted', 'wishlist']) for (const row of readCellar198<PlacedWine216>(owner, section)?.rows ?? []) if (row.consumption_place?.trim()) all.set(row.id, row); return [...all.values()]; };
/** Every place of this person and everything they have uploaded, put together: what they kept by hand, their lists, their photos and where their wines were. */
export const useSpots216 = (owner: string | null): Spots216 & { /** Null while it is being read; false if the phone could not read its store. */ read: boolean | null; again: () => void } => {
  const [turn, setTurn] = useState(0), [rows, setRows] = useState<{ owner: string | null; rows: Reading216[] | null } | null>(null), [wines, setWines] = useState<{ owner: string; wines: PlacedWine216[] } | null>(null), again = useCallback(() => setTurn(value => value + 1), []);
  useEffect(() => { for (const name of [PLACES_EVENT216, READINGS_EVENT216]) window.addEventListener(name, again); return () => { for (const name of [PLACES_EVENT216, READINGS_EVENT216]) window.removeEventListener(name, again); }; }, [again]);
  useEffect(() => { let live = true; void importOld216(owner).then(() => listReadings216(owner)).then(found => { if (live) setRows({ owner, rows: found }); }); return () => { live = false; }; }, [owner, turn]);
  const [written, setWritten] = useState(0);
  useEffect(() => { const more = () => setWritten(value => value + 1); window.addEventListener(WRITTEN199, more); return () => window.removeEventListener(WRITTEN199, more); }, []);
  // Where their wines were is in their account: without a connection, what the phone keeps of Mis vinos.
  useEffect(() => { if (!owner) return; let live = true;
    void import('@/integrations/supabase/client').then(({ supabase }) => allRows199<PlacedWine216>((from, to) => supabase.from('user_wines').select(FIELDS).eq('user_id', owner).not('consumption_place', 'is', null).order('id').range(from, to)))
      .then(found => { if (live) setWines({ owner, wines: found }); }, () => { if (live) setWines(before => before?.owner === owner ? before : { owner, wines: fromPhone(owner) }); });
    return () => { live = false; }; }, [owner, written]);
  const mine = rows && rows.owner === owner ? rows.rows : null, placed = wines && wines.owner === owner ? wines.wines : null;
  const all = useMemo(() => spots216(listPlaces216(owner), mine ?? [], listSavedMenus162(owner), placed ?? []), [owner, mine, placed, turn]); // eslint-disable-line react-hooks/exhaustive-deps -- `turn`: the places and the lists are read from the phone again
  return { ...all, read: rows && rows.owner === owner ? rows.rows !== null : null, again };
};
/** What has been uploaded, without asking the account for the wines: for Inicio and Escanear. Empty until it is read. */
export const useReadings216 = (owner: string | null, on = true): Spots216['readings'] => { const [all, setAll] = useState<{ owner: string | null; rows: Spots216['readings'] } | null>(null), [turn, setTurn] = useState(0);
  useEffect(() => { const again = () => setTurn(value => value + 1); for (const name of [PLACES_EVENT216, READINGS_EVENT216]) window.addEventListener(name, again); return () => { for (const name of [PLACES_EVENT216, READINGS_EVENT216]) window.removeEventListener(name, again); }; }, []);
  useEffect(() => { if (!on) return; let live = true; void importOld216(owner).then(() => listReadings216(owner)).then(rows => { if (live) setAll({ owner, rows: spots216(listPlaces216(owner), rows ?? [], listSavedMenus162(owner), []).readings }); }); return () => { live = false; }; }, [owner, turn, on]);
  return all?.owner === owner ? all.rows : EMPTY; };
const EMPTY: Spots216['readings'] = [];
