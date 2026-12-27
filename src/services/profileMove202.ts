import { toast } from 'sonner';
import { loadMatchrimScanProfile } from '@/services/matchrimScanProfile';
import { TAUGHT200 } from '@/services/teach200';
import { localAccount198 } from '@/utils/matchrimLocalOwner';
import { moved202 } from '@/utils/ownShow202';

/** 202: rating a wine from a search, a scan or Home: if the person's tastes move because of it, they are told where to. «Mis vinos» tells it in
 *  its own notice, with the profile it already has. Called before saving; what it returns, with the wine once saved. Silent if nothing moved,
 *  if Winerim does not know that wine's flavour or if there is no network: it never says a movement that has not been read. */
export const tellMove202 = (ownerId: string) => { const heard = new Set<string>(); let ring: () => void = () => undefined;
  const listen = (event: Event) => { heard.add((event as CustomEvent<{ id: string }>).detail.id); ring(); }; window.addEventListener(TAUGHT200, listen);
  const read = () => loadMatchrimScanProfile(ownerId, new AbortController().signal).then(now => now.status === 'ready' ? now.profile : null, () => null), before = read();
  return async (wineId: string | null | undefined): Promise<void> => { try { if (!wineId) return;
    if (!heard.has(wineId)) await new Promise<void>(done => { const timer = window.setTimeout(done, 25_000); ring = () => { if (heard.has(wineId)) { window.clearTimeout(timer); done(); } }; });
    if (!heard.has(wineId)) return; const moved = moved202(await before, await read()); if (moved && localAccount198() === ownerId) toast.success(moved, { duration: 7000 });
  } finally { window.removeEventListener(TAUGHT200, listen); } }; };
