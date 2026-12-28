import { Component, createRef, type ReactNode } from 'react';

type Held = { key: string; top: number };
const scroller = (from: HTMLElement | null): HTMLElement => { for (let node = from?.parentElement ?? null; node; node = node.parentElement)
  if (node.scrollHeight > node.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(node).overflowY) && node !== document.body) return node;
  return (document.scrollingElement ?? document.documentElement) as HTMLElement; };
// 204: who was reading the answer above the list lost it when the reading ended: the first row of the list, half seen at the bottom, was what stayed still.
const answer204 = () => document.querySelector<HTMLElement>('[data-hold204]');
/** What is being looked at, and where: the answer above the list if it fills more of the screen than the list; if not, the first row that is seen. */
const seen204 = (root: HTMLElement | null): Held | null => { const row = firstSeen(root), box = answer204()?.getBoundingClientRect(); if (!box) return row;
  const height = window.innerHeight, card = Math.min(box.bottom, height) - Math.max(box.top, 72), list = row ? height - Math.max(row.top, 72) : 0;
  return card > 0 && card >= list ? { key: ANSWER204, top: box.top } : row; };
const ANSWER204 = '\u0000answer';
/** The first row that is seen, and where. */
const firstSeen = (root: HTMLElement | null): Held | null => { if (!root) return null;
  for (const row of root.querySelectorAll<HTMLElement>('[data-row202]')) { const { top, bottom } = row.getBoundingClientRect(); if (bottom > 72) return top < window.innerHeight ? { key: row.dataset.row202!, top } : null; }
  return null; };

// 202: wines, notes and the photo keep arriving with the list already on screen, and what is above it grows: the row under
// the finger moved. For whoever is already using the list, the first row they see stays at the same height until it is complete.
// WebKit has no scroll anchoring of its own.
export class SteadyList202 extends Component<{ live: boolean; used: () => boolean; className?: string; role?: string; children: ReactNode }, object, Held | null> {
  root = createRef<HTMLDivElement>(); held: Held | null = null; until = 0; ours = -1; resized: ResizeObserver | null = null;
  componentDidMount() {
    this.resized = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(() => { if (this.held && performance.now() < this.until) this.restore(this.held); });
    this.resized?.observe(document.body); window.addEventListener('touchmove', this.letGo, { passive: true }); window.addEventListener('wheel', this.letGo, { passive: true }); window.addEventListener('scroll', this.scrolled, { passive: true, capture: true });
  }
  componentWillUnmount() { this.resized?.disconnect(); window.removeEventListener('touchmove', this.letGo); window.removeEventListener('wheel', this.letGo); window.removeEventListener('scroll', this.scrolled, { capture: true }); }
  letGo = () => { this.held = null; };
  scrolled = () => { if (this.held && Math.abs(scroller(this.root.current).scrollTop - this.ours) > 2) this.held = null; };
  restore(held: Held) {
    const row = held.key === ANSWER204 ? answer204() : this.root.current?.querySelector<HTMLElement>(`[data-row202="${held.key}"]`); if (!row) return;
    const moved = row.getBoundingClientRect().top - held.top, box = scroller(this.root.current);
    if (Math.abs(moved) >= 1) box.scrollTop += moved;
    this.ours = box.scrollTop;
  }
  getSnapshotBeforeUpdate(before: { live: boolean }) { return (before.live || this.props.live) && this.props.used() ? seen204(this.root.current) : null; }
  componentDidUpdate(_props: unknown, _state: unknown, seen: Held | null) {
    if (!seen) return;
    // The photo of the list gets its height some time after it is put on the page.
    this.held = seen; this.until = performance.now() + 1500; this.restore(seen);
  }
  render() { return <div ref={this.root} className={this.props.className} role={this.props.role} style={{ overflowAnchor: 'none' }}>{this.props.children}</div>; }
}
