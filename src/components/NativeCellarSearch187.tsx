import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { NativeStoreSearch139 } from '@/components/NativeStoreSearch139';
import { NativeSearchWine138 } from '@/components/NativeSearchWine138';
import { createNativeWineDraft98, stashSignedOutWineDraft134 } from '@/utils/nativeWineDraft98';
import { buildAuthRedirectPath } from '@/utils/navigation';
import { useRatedWines157 } from '@/hooks/useRatedWines157';
import type { PublicGlobalRow103 } from '@/utils/nativeGlobalCatalogue103';
import type { MatchrimProfileLike } from '@/utils/matchrimPassport';
import type { Found199 } from '@/utils/mineSearch199';

interface Props {
  ownerId: string | null;
  profile: MatchrimProfileLike | null;
  /** The sheet may have saved or rated the wine: the list behind it is read again. */
  onChanged: () => void;
  /** 199: one of the person's own, found by its name. */
  onOpenMine199?: (wine: Found199) => void;
  /** 204: something is written: the list under it waits. */
  onSearching204?: (searching: boolean) => void;
  /** 204: they went to one of their lists from here. */
  onLeave204?: () => void;
}

// 187 (the 186 on the owner's iPhone): «Buscar en el catálogo» in Mis vinos answered «No se encontraron vinos» for a
// wine that the search of Inicio found three times. They were two searches over two catalogues. Mis vinos now uses the
// search of Inicio (Winerim's store) and opens the same sheet, where the wine is saved or rated.
export const NativeCellarSearch187 = ({ ownerId, profile, onChanged, onOpenMine199, onSearching204, onLeave204 }: Props) => {
  const [query, setQuery] = useState(''), rated202 = useRatedWines157();
  const [wine, setWine] = useState<PublicGlobalRow103 | null>(null);
  const navigate = useNavigate(); const location = useLocation();
  const open = useRef(false); open.current = Boolean(wine);
  const changed = useRef(onChanged); changed.current = onChanged; const left = useRef(onLeave204); left.current = onLeave204;
  const searching = query.trim().length >= 2; useEffect(() => { onSearching204?.(searching); return () => onSearching204?.(false); }, [searching, onSearching204]);
  // «Ver mis vinos» inside the sheet navigates to a section of this same page: the sheet closes and the list is read (204: and the search is put away, or the list stayed hidden under it).
  useEffect(() => { if (open.current) { setWine(null); left.current?.(); changed.current(); } }, [location.key]);
  return <div data-testid="cellar-search187">
    <NativeStoreSearch139 profile={profile} query={query} onQuery={setQuery} onSelect={setWine} rated202={rated202} own199={onOpenMine199 && { ownerId, onOpen: onOpenMine199 }} onManualEntry={name => {
      if (!ownerId) stashSignedOutWineDraft134({ name });
      navigate(ownerId ? '/my-wines/add' : buildAuthRedirectPath('/my-wines/add'), ownerId ? { state: createNativeWineDraft98({ name }, ownerId) } : undefined);
    }} />
    <NativeSearchWine138 wine={wine} profile={profile} backLabel="Volver a la búsqueda" onClose={() => { setWine(null); onChanged(); }} />
  </div>;
};
