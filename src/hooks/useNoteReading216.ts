import { useCallback, useEffect, useMemo, useRef } from 'react';
import { Capacitor } from '@capacitor/core';
import { isMatchrimFixtureQaEnabled } from '@/utils/matchrimQaMode';
import { changeReading216, keepPhotos216, keepReading216, readReading216, shots216, type Reading216, type What216 } from '@/utils/readings216';

// 216: each screen that reads a photo notes in the history what it has read, by itself: nobody has to save anything to find it again. What is corrected afterwards goes to the same reading.
export type Noted216 = { what: What216; title: string; /** Whether the name may be that of the next restaurant; false: it is as it is written now. */ late?: boolean; count: number; /** What was read, asked for only when it is going to be noted; `mark` says whether it has changed. */ lines: () => readonly Record<string, unknown>[]; mark: string; /** The photos on screen, as the screen has them. */ pages: readonly (string | null | undefined)[]; from?: Reading216['from']; /** When the last reading was noted on the phone for a day: asked for at the last moment, which is when it is known. */ last?: () => number | null | undefined; menu?: string | null; /** What names it, when it can become another one with the same wines and photos on screen. */ which?: string;
  /** It is still arriving: it is noted only if the person leaves. */ coming?: boolean };
export const newReading216 = (now = Date.now()) => `r${now.toString(36)}${Math.random().toString(36).slice(2, 6)}`;
/** `now`: what there is to note, or null. `key`: what makes it another reading (the photo of a bottle); null while there is none. */
export const useNoteReading216 = (owner: string | null, now: Noted216 | null, wait = 60) => {
  const held = useRef<{ id: string; had: boolean; pages: number; owner: string | null; still?: boolean; /** Until it is written there is nowhere to put its photos. */ wrote?: Promise<unknown> } | null>(null), latest = useRef<{ owner: string | null; now: Noted216 | null }>({ owner, now }); latest.current = { owner, now };
  const waiting = useRef<Promise<string | null> | null>(null);
  const on = Capacitor.isNativePlatform() && !isMatchrimFixtureQaEnabled, said = useRef('');
  const note = useCallback(() => { const { owner, now } = latest.current; if (!on || !now || !now.count || waiting.current) return; if (held.current && held.current.owner !== owner) held.current = null;
    const it = held.current ??= { id: newReading216(), had: false, pages: 0, owner }, pages = now.pages.filter((page): page is string => Boolean(page)), { pages: _pages, mark, lines, last, coming: _coming, which: _which, ...rest } = now, at = last?.() ?? undefined, { title, late, ...known } = rest, read = JSON.stringify([it.id, known, mark, at]), same = `${read}${title}`;
    // The name of the next restaurant changes nothing of this one: what was corrected on it from another screen stays.
    if (late && said.current.startsWith(read)) said.current = same;
    if (same !== said.current) { said.current = same; const all = { id: it.id, ...rest, ...(at ? { last: at } : {}), lines: lines() };
      it.wrote = it.still ? readReading216(owner, it.id).then(kept => kept ? null : keepReading216(owner, all)) : keepReading216(owner, all); it.still = false; }
    if (pages.length > it.pages) { const fresh = pages.slice(it.pages), more = it.had || it.pages > 0; it.pages = pages.length; const wrote = it.wrote; void shots216(fresh).then(async shots => { await wrote; return keepPhotos216(owner, it.id, shots, more); }); } }, [on]);
  const signature = now && !now.coming ? JSON.stringify([now.what, now.title, now.count, now.menu ?? null, now.pages.filter(Boolean).length, now.mark, now.which]) : null;
  useEffect(() => { if (!on || signature === null) return; const timer = window.setTimeout(note, wait); return () => window.clearTimeout(timer); }, [on, signature, owner, note, wait]);
  useEffect(() => () => note(), [note]); // leaving right after a change
  return useMemo(() => ({ /** Which one it is, with the last thing corrected on it: to go on with it after another screen. Null while it is not known. */ id: (): string | null => { note(); return waiting.current ? null : held.current?.id ?? null; },
    /** The reading on screen goes, with the last thing corrected on it: what comes next is another one. */ leave: () => { note(); held.current = waiting.current = null; },
    /** It is called this from now on: the same photo looked at again is not another reading. */ as: (id: string, had = false, /** Opened again as it was left: what was corrected on it from another screen is not written over until something changes here. */ still = false) => { if (held.current?.id === id && held.current.owner === latest.current.owner) return; held.current = { id, had, pages: 0, owner: latest.current.owner, still }; },
    /** It is one that was in the history: what changes goes to it, and the photos added go after its own. */ goOn: (known: string | null | Promise<string | null>, owner: string | null) => { const go = (id: string | null) => { held.current = id ? { id, had: true, pages: 0, owner } : null; }; if (!(known instanceof Promise)) { go(known); return; }
      // Until it is known which one it is, nothing is noted: it would be noted twice.
      waiting.current = known; void known.then(id => { if (waiting.current !== known) return; waiting.current = null; go(id); note(); }); },
    /** Where it was, how its prices are and which saved list it is. */ say: (change: Parameters<typeof changeReading216>[2]) => { note(); const it = held.current; if (it) void changeReading216(it.owner, it.id, change); } }), [note]); };
