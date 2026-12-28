import assert from 'node:assert/strict';
import { Capacitor } from '@capacitor/core';
import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { OwnChip202 } from '../src/components/OwnScore202';
import { ScorePill150 } from '../src/components/Relief150';
import { byOwnNote203, canOrder203, rank203 } from '../src/utils/mineOrder203';
import { lastMove203, movedBy202 } from '../src/utils/movedBy202';
import { calculateLearnedMatchrimProfile as onPhone } from '../src/utils/matchrimLearningPlatform';
import { resolveScanProfile } from '../src/utils/scanProfile';
import { LIKED202, opinion202, OWN_SCORE202, stateOfScore202 } from '../src/utils/ownScore202';

// 203: (1) «Probados» ordered by their own number; (2) Perfil says which wine moved their tastes last, and where to;
// (3) their number has the colour of what they said with it.
let count = 0; const same = (label: string, one: unknown, two: unknown) => { count += 1; assert.deepEqual(one, two, label); };
type Row = { id: string; name: string; producer: string | null; vintage: number | null; rating: 'love' | 'ok' | 'not_for_me' | null; created_at: string; place_details: Record<string, unknown> };
const day = (ago: number) => new Date(Date.UTC(2026, 11, 28) - ago * 86_400_000).toISOString();
const row = (name: string, ago: number, rating: Row['rating'], extra: Record<string, unknown> = {}, more: Partial<Row> = {}): Row => ({ id: `${name}-${ago}`, name, producer: 'Bodega', vintage: 2020, rating, created_at: day(ago), place_details: { matchrim_rating_at: day(ago), ...extra }, ...more });
const note = (value: number) => ({ [OWN_SCORE202]: { value, at: null, estimate: 61 } });

// 1. The order.
const mine = [row('Alfa', 1, 'ok', note(65)), row('Beta', 2, 'love', note(95)), row('Gamma', 3, null), row('Delta', 4, 'ok', note(78)), row('Epsilon', 5, 'love'), row('Zeta', 6, 'not_for_me', note(12)), row('Eta', 7, 'ok', note(78)), row('Theta', 8, 'ok', { [LIKED202]: true }), row('Iota', 9, 'not_for_me'), row('Kappa', 10, 'ok')];
same('de más a menos; dos iguales, la más reciente antes; quien solo tocó una cara, en mitad de su tramo; lo que no ha valorado, al final', byOwnNote203(mine).map(({ name }) => name), ['Beta', 'Epsilon', 'Delta', 'Eta', 'Theta', 'Alfa', 'Kappa', 'Iota', 'Zeta', 'Gamma']);
same('no se pierde ni se repite ninguno, y la lista de antes queda como estaba', [byOwnNote203(mine).length, new Set(byOwnNote203(mine)).size, mine[0].name], [10, 10, 'Alfa']);
same('otra botella sin valorar va con lo que dijo de ese vino, que es lo que enseña su tarjeta', byOwnNote203([row('Alfa', 1, 'ok', note(65)), row('Beta', 2, null, {}, { vintage: 2021 }), row('Beta', 9, 'love', note(95))]).map(({ name, vintage }) => `${name} ${vintage}`), ['Beta 2021', 'Beta 2020', 'Alfa 2020']);
same('una nota de otra valoración no cuenta', rank203(opinion202(row('Alfa', 1, 'ok', note(95)))), 59.5);
same('se ofrece con cinco vinos y dos notas distintas', [canOrder203(mine), canOrder203(mine.slice(0, 4)), canOrder203(mine.map(item => ({ ...item, rating: null }))), canOrder203(mine.map(item => ({ ...item, rating: 'ok' as const, place_details: note(77) })))], [true, false, false, false]);
{ const many = Array.from({ length: 1500 }, (_, index) => row(`Vino ${index}`, index, index % 9 ? 'ok' : null, index % 9 ? note(50 + index % 35) : {})), from = performance.now(), ordered = byOwnNote203(many), took = performance.now() - from; count += 1; assert(took < 1500, `mil quinientos vinos en ${Math.round(took)} ms`);
  same('y van bien', ordered.every((item, index) => !index || (rank203(opinion202(ordered[index - 1])) ?? -1) >= (rank203(opinion202(item)) ?? -1)), true); }

// 2. What moved the tastes last.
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
  // 3. The colours: one for each of the four stretches of the bar. A calculated figure keeps its own.
  const level = (html: string) => /data-level="(\w+)"/.exec(html)?.[1], mineOf = (value: number) => level(renderToStaticMarkup(React.createElement(OwnChip202, { own: { state: stateOfScore202(value), score: { value, at: null, estimate: null } } })));
  same('su nota, del color de lo que dijo', [0, 47, 49, 50, 66, 69, 70, 80, 84, 85, 100].map(mineOf), ['low', 'low', 'low', 'maybe', 'maybe', 'maybe', 'good', 'good', 'good', 'top', 'top']);
  same('la calculada, como siempre', [44, 45, 64, 65, 79, 80].map(score => level(renderToStaticMarkup(React.createElement(ScorePill150, { score })))), ['low', 'maybe', 'maybe', 'good', 'good', 'top']);
  console.log(JSON.stringify({ result: 'PASS', checks: count, con150: `${Math.round(took)} ms` })); }
