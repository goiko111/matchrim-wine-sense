import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Capacitor, registerPlugin, type PluginListenerHandle } from '@capacitor/core';
import { readCompany206 } from './company206';
import { ORDERED_EVENT207, readOrdered207, remindAt207, waiting207, type Ordered207 } from './ordered207';

// 207: a notice of the phone, the day after, about the wine they asked for. Only for whoever says yes, and it is the phone itself that keeps it and shows
// it: nothing is sent anywhere. The page says every time which ones there have to be, so a wine already told is not asked about.
export type Allowed207 = 'yes' | 'no' | 'ask';
export type Reminder207 = { id: string; at: number; title: string; body: string };
export interface RemindersTransport207 {
  state(): Promise<unknown>; ask(): Promise<unknown>; put(input: { items: Reminder207[] }): Promise<unknown>; takeTapped(): Promise<unknown>; openSettings(): Promise<unknown>;
  addListener?(event: 'tapped', listener: () => void): Promise<PluginListenerHandle>;
}
const native = registerPlugin<RemindersTransport207>('MatchrimReminders');
export const transport207 = () => Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'ios' && Capacitor.isPluginAvailable('MatchrimReminders') ? native : null;
const KEY = (owner: string) => `matchrim.reminders207.${owner}`, EVENT = 'matchrim-reminders207';
/** What they have chosen in the app: yes, no, or nothing yet. */
export const wants207 = (owner: string | null | undefined): boolean | null => { if (!owner) return null; try { const kept = globalThis.localStorage?.getItem(KEY(owner)); return kept === '1' ? true : kept === '0' ? false : null; } catch { return null; } };
export const setWants207 = (owner: string, on: boolean) => { try { globalThis.localStorage.setItem(KEY(owner), on ? '1' : '0'); } catch { return false; } window.dispatchEvent(new Event(EVENT)); return true; };
const allowed = (raw: unknown): Allowed207 => { const state = (raw as { state?: unknown } | null)?.state; return state === 'yes' || state === 'ask' ? state : 'no'; };

/** One notice for each moment, however many wines there are in it; what has already gone by is not announced. */
export const reminders207 = (orders: readonly Ordered207[], people: ReadonlyArray<{ id: string; name: string }>, now = Date.now()): Reminder207[] => { const moments = new Map<number, Ordered207[]>();
  for (const order of orders) { const at = remindAt207(order.at); if (at > now && (!order.said || waiting207(order, people).length)) moments.set(at, [...(moments.get(at) ?? []), order]); }
  return [...moments].sort(([one], [two]) => one - two).map(([at, all]) => { const mine = all.filter(order => !order.said), first = mine[0] ?? all[0], more = (mine.length ? mine : all).length - 1, where = first.place ? `, en ${first.place}` : '', wines = `${first.name}${more ? more === 1 ? ' y otro vino' : ` y otros ${more} vinos` : where}`;
    const whom = mine.length ? null : waiting207(first, people)[0]?.name;
    return { id: `ordered207.${at}`, at, title: whom ? `¿Le gustó a ${whom}?` : more ? '¿Qué tal estaban?' : '¿Qué tal estaba?', body: whom ? `${wines}. Dilo y acertaremos más la próxima vez.` : `${wines}. Dilo en un toque y acertaremos más contigo.` }; }); };

/** What the phone lets do, and what they want. `turnOn` asks for the permission of the phone the first time. */
export const useReminderChoice207 = (owner: string | null | undefined, transport: RemindersTransport207 | null = transport207()) => {
  const [wants, setWants] = useState(() => wants207(owner)), [state, setState] = useState<Allowed207 | null>(null);
  useEffect(() => { let live = true; const sync = () => { setWants(wants207(owner)); if (transport && !document.hidden) void transport.state().then(raw => { if (live) setState(allowed(raw)); }, () => undefined); };
    sync(); window.addEventListener(EVENT, sync); document.addEventListener('visibilitychange', sync); return () => { live = false; window.removeEventListener(EVENT, sync); document.removeEventListener('visibilitychange', sync); }; }, [owner, transport]);
  const turnOn = async () => { if (!owner || !transport) return; const now = state === 'yes' ? 'yes' : allowed(await transport.ask().catch(() => null)); setState(now); setWants207(owner, true); };
  return { /** Null while it is not known, and where there are no notices (the web, an older app). */ state: transport ? state : null, wants, turnOn, turnOff: () => { if (owner) setWants207(owner, false); }, openSettings: () => { void transport?.openSettings().catch(() => undefined); } }; };

/** Mounted once in the iOS app: it keeps the notices of the phone up to date, and opens Inicio when one is touched. */
export const useReminders207 = (owner: string | null | undefined, transport: RemindersTransport207 | null = transport207()) => { const navigate = useNavigate();
  useEffect(() => { if (!transport || owner === undefined) return; let last = ''; // not known yet: what the phone has stays
    const sync = (event?: Event) => { if (document.hidden) return; if (event?.type === 'visibilitychange' || event?.type === EVENT) last = ''; // the permission may have changed meanwhile
      const items = owner && wants207(owner) ? reminders207(readOrdered207(owner), readCompany206(owner).people) : [], now = JSON.stringify(items); if (now === last) return; last = now; void transport.put({ items }).catch(() => { last = ''; }); };
    sync(); for (const event of [ORDERED_EVENT207, EVENT, 'matchrim-company206']) window.addEventListener(event, sync); document.addEventListener('visibilitychange', sync);
    return () => { for (const event of [ORDERED_EVENT207, EVENT, 'matchrim-company206']) window.removeEventListener(event, sync); document.removeEventListener('visibilitychange', sync); }; }, [owner, transport]);
  useEffect(() => { if (!transport) return; let live = true, handle: PluginListenerHandle | undefined;
    const take = async () => { const tapped = await transport.takeTapped().catch(() => null); if (live && (tapped as { tapped?: unknown } | null)?.tapped === true && window.location.pathname !== '/') navigate('/'); };
    void take(); void transport.addListener?.('tapped', () => { void take(); }).then(value => { if (live) handle = value; else void value.remove(); }, () => undefined);
    return () => { live = false; void handle?.remove(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transport]); };
