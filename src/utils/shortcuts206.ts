import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Capacitor, registerPlugin, type PluginListenerHandle } from '@capacitor/core';

// 206: holding the app's icon down offers the four things one opens it for. The shell keeps which one was chosen until the
// page asks for it (once): it works with the app closed and with it open. Without it (web, an older shell) nothing happens.
export interface ShortcutTransport206 {
  takeShortcut(): Promise<unknown>;
  addListener?(event: 'shortcut', listener: () => void): Promise<PluginListenerHandle>;
}
const native = registerPlugin<ShortcutTransport206>('MatchrimOCR');
const transport206 = () => Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'ios' && Capacitor.isPluginAvailable('MatchrimOCR') ? native : null;
const SHORTCUTS206: Readonly<Record<string, { to: string; state?: object }>> = {
  'wine.matchrim.carta': { to: '/escanear/carta-vinos' }, 'wine.matchrim.botella': { to: '/escanear/etiqueta' },
  'wine.matchrim.buscar': { to: '/', state: { openSearch191: '' } }, 'wine.matchrim.mis-vinos': { to: '/my-wines' },
};
export const readShortcut206 = async (transport: ShortcutTransport206): Promise<{ to: string; state?: object } | null> => {
  let raw: unknown; try { raw = await transport.takeShortcut(); } catch { return null; }
  const chosen = (raw as { shortcut?: unknown } | null)?.shortcut; return typeof chosen === 'string' && Object.prototype.hasOwnProperty.call(SHORTCUTS206, chosen) ? SHORTCUTS206[chosen] : null; };

/** Mounted once in the iOS app. */
export const useShortcuts206 = (transport: ShortcutTransport206 | null = transport206()) => {
  const navigate = useNavigate();
  useEffect(() => { if (!transport) return; let live = true, handle: PluginListenerHandle | undefined;
    // Already there, nothing moves: a list being read, or a sheet half written, stays as it is.
    const take = async () => { const chosen = await readShortcut206(transport); if (!live || !chosen || (!chosen.state && window.location.pathname === chosen.to)) return; navigate(chosen.to, { state: chosen.state }); };
    void take(); void transport.addListener?.('shortcut', () => { void take(); }).then(value => { if (live) handle = value; else void value.remove(); }, () => undefined);
    return () => { live = false; void handle?.remove(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transport]); };
