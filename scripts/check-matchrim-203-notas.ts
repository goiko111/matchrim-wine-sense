import assert from 'node:assert/strict';
import { Capacitor } from '@capacitor/core';
import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { OwnChip202 } from '../src/components/OwnScore202';
import { ScorePill150 } from '../src/components/Relief150';
import { lastMove203, movedBy202 } from '../src/utils/movedBy202';
import { calculateLearnedMatchrimProfile as onPhone } from '../src/utils/matchrimLearningPlatform';
import { resolveScanProfile } from '../src/utils/scanProfile';
import { OWN_SCORE202, stateOfScore202 } from '../src/utils/ownScore202';

// 203: (1) Perfil says which wine moved their tastes last, and where to; (2) their number has the colour of what they said with it.
let count = 0; const same = (label: string, one: unknown, two: unknown) => { count += 1; assert.deepEqual(one, two, label); };
type Row = { id: string; name: string; producer: string | null; vintage: number | null; rating: 'love' | 'ok' | 'not_for_me' | null; created_at: string; place_details: Record<string, unknown> };
const day = (ago: number) => new Date(Date.UTC(2026, 11, 28) - ago * 86_400_000).toISOString();
const row = (name: string, ago: number, rating: Row['rating'], extra: Record<string, unknown> = {}, more: Partial<Row> = {}): Row => ({ id: `${name}-${ago}`, name, producer: 'Bodega', vintage: 2020, rating, created_at: day(ago), place_details: { matchrim_rating_at: day(ago), ...extra }, ...more });
const note = (value: number) => ({ [OWN_SCORE202]: { value, at: null, estimate: 61 } });

// 1. What moved the tastes last.
const base = { potente: 4.6, acidez: 2.4, dulce: 1, tanico: 4.6, afrutado: 2.4 }, taste = ([potencia, acidez, dulzura, taninos, afrutado]: number[]) => ({ scale: 'winerim-0-5' as const, potencia, acidez, dulzura, taninos, afrutado });
const wine = (name: string, values: number[], ago: number, rating: Row['rating'], extra: Record<string, unknown> = {}) => ({ ...row(name, ago, rating, extra), updated_at: day(ago), use_for_profile_training: true, sensory_attributes: taste(values) });
(globalThis as { React?: unknown }).React = React; Capacitor.isNativePlatform = () => true; // the sum of the iPhone
const onApp = onPhone(base, [wine('Jarrarte', [3, 4, 1, 2, 5], 1, 'love', note(95))]).profile, told = (rows: ReturnType<typeof wine>[]) => lastMove203(base, rows, onPhone(base, rows).profile);
same('dice el vino, su nota y hacia dónde', told([wine('Jarrarte', [3, 4, 1, 2, 5], 1, 'love', note(95))])?.startsWith('Jarrarte (tu nota: 95), hacia vinos '), true);
same('sin número, lo que dijo', told([wine('Jarrarte', [3, 4, 1, 2, 5], 1, 'love')])?.startsWith('Jarrarte («Me encantó»), hacia vinos '), true);
same('sin valoraciones no dice nada', lastMove203(base, [], onApp), null);
{ const quiet = wine('Igual', [4.6, 2.4, 1, 4.6, 2.4].map(Math.round), 1, 'ok'), loud = wine('Jarrarte', [3, 4, 1, 2, 5], 3, 'love', note(95)); same('si el último no movió nada, el anterior que sí', told([quiet, loud])?.startsWith('Jarrarte') ?? false, true); }
{ const rows = [wine('Tinto', [4, 3, 1, 4, 3], 9, 'love'), wine('Jarrarte', [3, 4, 1, 2, 5], 1, 'love', note(95))], shot = await resolveScanProfile('u', null, { base: async () => base, training: async () => rows }, new AbortController().signal), now = movedBy202(shot, 'Jarrarte-1');
  same('y dice lo mismo que el aviso de cuando se guardó', told(rows), `Jarrarte (tu nota: 95), ${now?.replace('Tu perfil se ha movido ', '')}`); }
{ const long = Array.from({ length: 151 }, (_, index) => wine(`Vino ${index}`, [3, 4, 1, index % 5, 5], index, 'love')); same('con un historial largo ni se busca', told(long), null);
  const from = performance.now(); told(long.slice(1)); const took = performance.now() - from; count += 1; assert(took < 1000, `con 150 vinos, ${Math.round(took)} ms`); 
  // 2. The colours: one for each of the four stretches of the bar. A calculated figure keeps its own.
  const level = (html: string) => /data-level="(\w+)"/.exec(html)?.[1], mineOf = (value: number) => level(renderToStaticMarkup(React.createElement(OwnChip202, { own: { state: stateOfScore202(value), score: { value, at: null, estimate: null } } })));
  same('su nota, del color de lo que dijo', [0, 47, 49, 50, 66, 69, 70, 80, 84, 85, 100].map(mineOf), ['low', 'low', 'low', 'maybe', 'maybe', 'maybe', 'good', 'good', 'good', 'top', 'top']);
  same('la calculada, como siempre', [44, 45, 64, 65, 79, 80].map(score => level(renderToStaticMarkup(React.createElement(ScorePill150, { score })))), ['low', 'maybe', 'maybe', 'good', 'good', 'top']);
  console.log(JSON.stringify({ result: 'PASS', checks: count, con150: `${Math.round(took)} ms` })); }
