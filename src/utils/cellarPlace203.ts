// 203: whoever was in the middle of seven hundred bottles and went to ask aiRIM about one of them, or to Perfil, came back to the first one.
// The wine at the top of the screen is noted on leaving «Mis vinos», in memory, and it is there again on coming back.
import { WRITTEN199 } from './ratedEvent168';
import { drawnMost203 } from './cellarOrder203';

export type Place203 = { key: string; id: string; top: number; shown: number; at: number };
let left: Place203 | null = null, listening = false;
const forget = () => { left = null; };
const card = (id: string) => [...document.querySelectorAll<HTMLElement>('[data-wine203]')].find(node => node.dataset.wine203 === id);
/** Near the top there is nothing to go back to. A wine saved since then is at the top of the list, and that is where they want to be. */
export const leavePlace203 = (key: string, shown: number, now = Date.now()) => { forget(); if (window.scrollY < 600 || shown > drawnMost203) return; if (!listening) { listening = true; window.addEventListener(WRITTEN199, forget); }
  const first = [...document.querySelectorAll<HTMLElement>('[data-wine203]')].find(node => node.getBoundingClientRect().bottom > 80); if (first?.dataset.wine203) left = { key, id: first.dataset.wine203, top: first.getBoundingClientRect().top, shown, at: now }; };
export const placeLeft203 = (key: string, now = Date.now()): Place203 | null => left && left.key === key && now - left.at < 30 * 60_000 ? left : null;
/** The screen is held where it was until a finger touches it or three seconds go by: what each card says keeps arriving, and moves the ones under it.
 *  Every new screen is taken to its top and held there half a second unless somebody touches it (App): the first line says that somebody put it there. */
export const holdPlace203 = (place: Place203): (() => void) => { forget(); let live = true; window.dispatchEvent(new Event('touchstart'));
  const put = () => { const node = live && card(place.id); if (!node) return; const off = node.getBoundingClientRect().top - place.top; if (Math.abs(off) > 1) window.scrollTo({ top: window.scrollY + off, behavior: 'instant' }); };
  const watch = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(put), stop = () => { live = false; watch?.disconnect(); window.clearTimeout(timer); cancelAnimationFrame(frame); window.removeEventListener('touchstart', stop); window.removeEventListener('wheel', stop); };
  const timer = window.setTimeout(stop, 3000); let frame = requestAnimationFrame(() => { put(); frame = requestAnimationFrame(put); });
  put(); watch?.observe(document.body); window.addEventListener('touchstart', stop, { passive: true }); window.addEventListener('wheel', stop, { passive: true }); return stop; };
/** 204: a wine rated in «Por probar» goes to «Probados», where the last one saved is the first: it was eighteenth, out of sight, and nothing said where.
 *  Its card is brought to the upper part of the screen, held as any other place, and outlined for a moment. */
export const showRated204 = (id: string) => { const node = card(id); if (!node) return; const top = Math.min(node.getBoundingClientRect().top + window.scrollY, Math.round(window.innerHeight * 0.28));
  holdPlace203({ key: '', id, top, shown: 0, at: 0 }); node.classList.add('matchrim-just-rated'); window.setTimeout(() => card(id)?.classList.remove('matchrim-just-rated'), 2400); };
