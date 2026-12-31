import type { ReactNode } from 'react';
import { card150 } from '@/components/Relief150';

// 215: half of «Escanear» was empty, and how to take the photo was only told once it had failed. Two drawings in the hand of the taste test (149) say
// it before: the label close, and the whole page of the list, straight. They are decoration; the words under them say the same.
const corners = <path d="M22 40V28a8 8 0 0 1 8-8h12M118 20h12a8 8 0 0 1 8 8v12M138 100v12a8 8 0 0 1-8 8h-12M42 120H30a8 8 0 0 1-8-8v-12" fill="none" stroke="#7f1d1d" strokeWidth="5" strokeLinecap="round" />;
const label = <>
  <path d="M46 0h68v140H46z" fill="#7a1f2e" /><path d="M54 0h9v140h-9z" fill="#96404d" />
  <rect x="38" y="34" width="84" height="72" rx="3" fill="#fdfaf3" stroke="#e4dccb" strokeWidth="2" />
  <path d="M68 50h24" stroke="#c9a45c" strokeWidth="5" strokeLinecap="round" /><path d="M52 66h56M58 78h44" stroke="#57534e" strokeWidth="6" strokeLinecap="round" /><path d="M66 92h28" stroke="#a8a29e" strokeWidth="4" strokeLinecap="round" /></>;
const list = <>
  <rect x="44" y="14" width="72" height="112" rx="4" fill="#fff" stroke="#e4dccb" strokeWidth="2" /><path d="M66 28h28" stroke="#7a1f2e" strokeWidth="5" strokeLinecap="round" />
  {[44, 56, 68, 88, 100, 112].map((y, line) => <g key={y}><path d={`M54 ${y}h${[32, 26, 34, 28, 34, 24][line]}`} stroke="#57534e" strokeWidth="4" strokeLinecap="round" /><path d={`M99 ${y}h7`} stroke="#c9a45c" strokeWidth="4" strokeLinecap="round" /></g>)}
  <path d="M54 78h20" stroke="#d6d3d1" strokeWidth="3" strokeLinecap="round" /></>;
const Drawing = ({ back, children, words }: { back: string; children: ReactNode; words: string }) => <li className="min-w-0 flex-1 basis-[7rem]">
  <svg viewBox="0 0 160 140" role="presentation" aria-hidden="true" focusable="false" className="mx-auto block w-full max-w-[200px] rounded-[12px]" style={{ backgroundColor: back }}>{children}{corners}</svg>
  <p className="mt-[8px] text-center text-sm leading-5 text-stone-700">{words}</p></li>;

export const ScanArt215 = () => <section className={`mt-[28px] p-4 ${card150}`} aria-labelledby="scan-art215-title" data-testid="scan-art215">
  <h2 id="scan-art215-title" className="text-base font-semibold text-stone-950">Para que la foto se lea bien</h2>
  <ul className="mt-[12px] flex flex-wrap gap-[16px]"><Drawing back="#f6e9ea" words="La etiqueta, de cerca y sin reflejos">{label}</Drawing><Drawing back="#efe9dd" words="La carta, de frente y una foto por página">{list}</Drawing></ul></section>;
