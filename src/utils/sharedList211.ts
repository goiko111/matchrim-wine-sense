import { useEffect, useSyncExternalStore } from 'react';
import { useNavigate } from 'react-router-dom';
import { Capacitor, registerPlugin, type PluginListenerHandle } from '@capacitor/core';
import { readTaste206 } from './company206';
import { listCode210, type ListLink210 } from './listLink210';

// 211: «Compartir → Matchrim» with the page of a list, or its PDF. The extension leaves it on the phone and the app says that it is there: it is opened when the person says so,
// because it takes the place of the list on screen and because reading a page or a PDF is one of their readings. It waits until it has been opened or taken away, a day at most.
export interface SharedListTransport211 {
  takeSharedList(): Promise<unknown>;
  dropSharedList(options: { id: string }): Promise<unknown>;
  addListener?(event: 'sharedList', listener: () => void): Promise<PluginListenerHandle>;
}
export type SharedList211 = { id: string } & ({ kind: 'link'; link: ListLink210 } | { kind: 'pdf'; name: string; path: string } | /** An address that is not of a list. */ { kind: 'other' });
export const SHARED_LIST_ROUTE211 = '/escanear/carta-vinos', SHARED_TASTE_ROUTE211 = '/profile';
const native = registerPlugin<SharedListTransport211>('MatchrimOCR'), BROUGHT = 'matchrim.shared211';
const transport211 = () => Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'ios' && Capacitor.isPluginAvailable('MatchrimOCR') ? native : null;

/** What was left, or the message of a friend with their tastes; null when nothing is waiting. */
export const readShared211 = (raw: unknown): SharedList211 | { id: string; kind: 'taste'; text: string } | null => {
  const item = raw as { status?: unknown; id?: unknown; kind?: unknown; links?: unknown; path?: unknown; name?: unknown } | null;
  if (item?.status !== 'waiting' || typeof item.id !== 'string' || !/^[0-9a-f-]{36}$/i.test(item.id)) return null;
  if (item.kind === 'pdf') return typeof item.path === 'string' && /^\/.+\.pdf$/.test(item.path) ? { id: item.id, kind: 'pdf', path: item.path, name: typeof item.name === 'string' ? item.name.replace(/\s+/g, ' ').trim().slice(0, 120) : '' } : null;
  if (item.kind !== 'link' || !Array.isArray(item.links)) return null;
  const links = item.links.filter((link): link is string => typeof link === 'string' && link.length <= 2000).slice(0, 10), taste = links.find(link => readTaste206(link)), list = listCode210(links.map(link => link.replace(/'/g, '%27').replace(/\)$/, '%29'))); // an address given by the system is whole: nothing in it is the text around it
  return taste ? { id: item.id, kind: 'taste', text: taste } : list ? { id: item.id, kind: 'link', link: list } : { id: item.id, kind: 'other' };
};

let waiting: SharedList211 | null = null, taste: { id: string; text: string } | null = null; const heard = new Set<() => void>();
const tell = () => heard.forEach(listener => listener());
const listen = (listener: () => void) => { heard.add(listener); return () => { heard.delete(listener); }; };
export const useWaitingList211 = (): SharedList211 | null => useSyncExternalStore(listen, () => waiting, () => null);
/** The message with the tastes of a friend, for the form of Perfil. It waits too until that form is closed, with their name or without it. */
export const useSharedTaste211 = (): { id: string; text: string } | null => useSyncExternalStore(listen, () => taste, () => null); // with its id: the same message sent again is seen again
export const usedTaste211 = (transport: SharedListTransport211 | null = transport211()) => { const id = taste?.id; if (!id) return; taste = null; tell(); void transport?.dropSharedList({ id }).catch(() => undefined); };
export const dropShared211 = (id: string, transport: SharedListTransport211 | null = transport211()) => { if (waiting?.id === id) { waiting = null; tell(); } void transport?.dropSharedList({ id }).catch(() => undefined); };

/** Looks at what is waiting. Says where to go, once for each thing shared: whoever leaves it for later is not taken back there each time the app is opened. */
export const takeShared211 = async (transport: SharedListTransport211): Promise<string | null> => {
  let raw: unknown; try { raw = await transport.takeSharedList(); } catch { return null; }
  const item = readShared211(raw);
  const list = item?.kind === 'taste' ? null : item, friend = item?.kind === 'taste' ? item : null;
  if (list?.id !== waiting?.id || friend?.id !== taste?.id) { waiting = list; taste = friend; tell(); }
  if (!item) return null;
  try { if (localStorage.getItem(BROUGHT) === item.id) return null; localStorage.setItem(BROUGHT, item.id); } catch { /* without memory it is only taken there again */ }
  return friend ? SHARED_TASTE_ROUTE211 : SHARED_LIST_ROUTE211;
};

/** Mounted once in the iOS app, beside the shared photo. */
export const useSharedList211 = (transport: SharedListTransport211 | null = transport211()) => {
  const navigate = useNavigate();
  useEffect(() => {
    if (!transport) return;
    let live = true, handle: PluginListenerHandle | undefined;
    const take = async () => { const to = await takeShared211(transport); if (live && to && window.location.pathname !== to) navigate(to); };
    void take();
    void transport.addListener?.('sharedList', () => { void take(); }).then(value => { if (live) handle = value; else void value.remove(); }, () => undefined);
    return () => { live = false; void handle?.remove(); };
    // As with the photo: subscribing again on every navigation would lose one in flight.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transport]);
};

/** The PDF, from the folder where the extension left it. */
export const sharedPdf211 = async (item: Extract<SharedList211, { kind: 'pdf' }>, signal: AbortSignal): Promise<File> => {
  const answer = await fetch(Capacitor.convertFileSrc(item.path), { signal }); if (!answer.ok) throw new Error('SHARED_PDF');
  return new File([await answer.blob()], item.name || 'carta.pdf', { type: 'application/pdf' });
};
