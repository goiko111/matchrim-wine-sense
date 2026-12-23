// 200: opening something near the foot of the screen («Más opciones», «Mi código Matchrim», «Consultas guiadas»…) showed nothing
// but its arrow turning: what it holds was under the tabs, or under the box to write in. Whatever the person opens comes into
// view, no more than it needs to, and never past the button they tapped.
type Edge = { top: number; bottom: number };
export const moveToShow200 = (box: Edge, opener: Edge, view: Edge) => Math.max(0, Math.round(Math.min(box.bottom - view.bottom, opener.top - view.top)));

const OPENERS = 'summary, button[aria-expanded="false"]:not([aria-haspopup]):not([role="combobox"])', AIR = 12, GREW = 8, SETTLES_MS = 1200;
const still = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const scrolls = (node: Element) => node.scrollHeight > node.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(node).overflowY);

export const installShowOpened200 = (page: Document = document) => { page.addEventListener('click', event => {
  const opener = event.target instanceof Element ? event.target.closest<HTMLElement>(OPENERS) : null, fold = opener?.parentElement;
  if (!opener || (fold instanceof HTMLDetailsElement && fold.open) || typeof ResizeObserver !== 'function') return;
  // Before anything answers the tap: how tall each block around the button is. The first one to grow is what was opened.
  const around: [HTMLElement, number][] = [];
  for (let box = opener.parentElement; box && box !== page.body && around.length < 6; box = box.parentElement) around.push([box, box.offsetHeight]);
  // Only what is open: something else that loads meanwhile and makes the page longer moves nothing.
  const open = () => !opener.isConnected || (fold instanceof HTMLDetailsElement ? fold.open : opener.getAttribute('aria-expanded') === 'true');
  const show = () => { if (!open()) return; const box = around.find(([node, height]) => node.isConnected && node.offsetHeight > height + GREW)?.[0]; if (!box) return;
    let list: Element | null = box.parentElement; while (list && !scrolls(list)) list = list.parentElement;
    const own = list && list !== page.body && list !== page.documentElement ? list : null, edge = own?.getBoundingClientRect(), pane = own ?? page.scrollingElement;
    const tabs = opener.closest('[role="dialog"]') ? null : page.querySelector('.matchrim-tab-bar')?.getBoundingClientRect();
    const view = { top: Math.max(edge?.top ?? 0, parseFloat(getComputedStyle(page.documentElement).getPropertyValue('--matchrim-native-safe-top')) || 0) + AIR,
      bottom: Math.min(edge?.bottom ?? innerHeight, innerHeight, tabs?.height ? tabs.top : innerHeight) - AIR };
    const move = moveToShow200(box.getBoundingClientRect(), (opener.isConnected ? opener : box).getBoundingClientRect(), view);
    if (move > 1) pane?.scrollBy({ top: move, behavior: still() ? 'auto' : 'smooth' }); };
  // Some write what they hold once open, so it is followed for a moment, until the person moves the page.
  const watch = new ResizeObserver(show), stop = () => { watch.disconnect(); page.removeEventListener('touchstart', stop); page.removeEventListener('wheel', stop); };
  around.forEach(([node]) => watch.observe(node)); page.addEventListener('touchstart', stop, { passive: true }); page.addEventListener('wheel', stop, { passive: true }); setTimeout(stop, SETTLES_MS);
}, true); };
