import { Capacitor } from '@capacitor/core';
import { native216, parsePlaces162, type Found216, type Place162 } from './places162';

// 216: the places around, for whoever is there now. The phone asks for the permission the first time, and only when the person touches the button: never on opening the app.
// Once given, the places are already there when a place is going to be kept. Where the person is does not come here: only the names around them.
export type NearStatus216 = 'ok' | 'ask' | 'denied' | 'restricted' | 'off' | 'reduced' | 'timeout' | 'offline' | 'busy' | 'empty' | 'replaced' | 'unavailable';
const KNOWN = new Set<string>(['ok', 'ask', 'denied', 'restricted', 'off', 'reduced', 'timeout', 'offline', 'busy', 'empty', 'replaced']);
const known = (value: unknown): NearStatus216 => typeof value === 'string' && KNOWN.has(value) ? value as NearStatus216 : 'unavailable';
type Qa216 = { state?: () => string; nearby?: (prompt: boolean) => Promise<{ status: string; places?: unknown }> | { status: string; places?: unknown }; settings?: () => void };
const qa = () => (globalThis as { __matchrimNearQa216?: Qa216 }).__matchrimNearQa216;
/** Whether it can be asked without the phone showing its question. */
export const nearAllowed216 = async (): Promise<boolean> => { const test = qa(); if (test) return test.state?.() === 'granted';
  if (!Capacitor.isNativePlatform()) return false; try { return (await native216.locationState()).status === 'granted'; } catch { return false; } };
export const nearPlaces216 = async (prompt: boolean): Promise<{ status: NearStatus216; places: Found216[] }> => { try { const test = qa();
  if (!test && !Capacitor.isNativePlatform()) return { status: 'unavailable', places: [] };
  const answer = test ? await test.nearby?.(prompt) ?? { status: 'unavailable' } : await native216.nearby({ prompt }), places = parsePlaces162(answer.places, 12), status = known(answer.status);
  return { status: status === 'ok' && !places.length ? 'empty' : status, places }; } catch { return { status: 'unavailable', places: [] }; } };
export const openLocationSettings216 = () => { const test = qa(); if (test) { test.settings?.(); return; } if (Capacitor.isNativePlatform()) void native216.openSettings().catch(() => undefined); };
/** What is said, and whether Settings has something to do with it. `null`: nothing to say. */
export const nearWords216 = (status: NearStatus216): { text: string; settings: boolean } | null => status === 'denied' ? { text: 'Matchrim no tiene permiso para ver dónde estás. Puedes dárselo en Ajustes, o escribir el nombre del sitio.', settings: true }
  : status === 'reduced' ? { text: 'Tu iPhone nos dice la zona, pero no el sitio exacto. Activa «Ubicación exacta» en Ajustes, o escribe el nombre del sitio.', settings: true }
  : status === 'restricted' || status === 'off' ? { text: 'La ubicación está apagada en este iPhone. Escribe el nombre del sitio y se guarda igual.', settings: false }
  : status === 'timeout' ? { text: 'No hemos podido saber dónde estás. Prueba otra vez cerca de una ventana o en la calle, o escribe el nombre.', settings: false }
  : status === 'offline' ? { text: 'Sin conexión no podemos mirar qué hay cerca. Escribe el nombre y se guarda igual.', settings: false }
  : status === 'busy' ? { text: 'El mapa está ocupado. Prueba dentro de un minuto, o escribe el nombre.', settings: false }
  : status === 'empty' ? { text: 'El mapa no tiene bares, restaurantes ni tiendas a menos de 500 metros. Escribe el nombre y se guarda igual.', settings: false }
  : status === 'unavailable' ? { text: 'Ahora no podemos mirar qué hay cerca. Escribe el nombre y se guarda igual.', settings: false } : null;
export const metresWords216 = (metres: number | undefined): string => metres === undefined ? '' : metres < 20 ? 'aquí mismo' : metres < 1000 ? `a ${Math.round(metres / 10) * 10} m` : `a ${(metres / 1000).toLocaleString('es-ES', { maximumFractionDigits: 1 })} km`;
/** Without what only the map knows. */
export const bare216 = ({ name, address, lat, lng }: Place162): Place162 => ({ name, address, lat, lng });
