import assert from 'node:assert/strict';
import { parseRestaurantPairs91, parseRestaurantRead91, parseRestaurantRequest91, restaurantLegacyPrices180, restaurantRankCandidates91, buildRestaurantReadPrompt91, RESTAURANT_MAX_ROWS181, type RestaurantRow91 } from '../supabase/functions/_shared/matchrim-restaurant91';

// 180: Asia Restaurant wine list (public PDF used on the iPhone on 9-dic): «Copa/Glass Botella/Bottle» heading, then
// one line per wine with a glass price and a bottle price. Before 180 none of these prices could be grounded.
let checks = 0;
const check = (name: string, run: () => void) => { run(); checks++; console.log(`PASS ${name}`); };
// A reading whose price the line does not back up keeps the wine and loses only the price.
const rejects = (run: () => { rows: RestaurantRow91[]; warnings: string[] }, _reason: string) => {
  const parsed = run();
  assert.equal(parsed.rows[0].price, undefined);
  assert.ok(parsed.warnings.some((note) => note.includes('no cuadraban')));
};
const asia = 'CAVA Copa/Glass Botella/Bottle Codorniu Clásico (Macabeo, Xarel.lo, Parellada) 6,20 € 23,00 €';
const read = (rows: unknown[]) => JSON.stringify({ rows, partial: false, warnings: [] });
const wine = (patch: Record<string, unknown>) => ({ name: 'Codorniu Clásico', sourceText: asia, currency: 'EUR', ...patch });

check('Column heading grounds the glass price (first column)', () => {
  const rows = parseRestaurantRead91(read([wine({ price: 6.2, service: 'glass' })]), 'wine', 'p').rows;
  assert.equal(rows[0].price, 6.2);
});
check('Column heading grounds the bottle price (second column)', () => {
  const rows = parseRestaurantRead91(read([wine({ price: 23, service: 'bottle' })]), 'wine', 'p').rows;
  assert.equal(rows[0].price, 23);
});
check('One row per column price, both kept', () => {
  const rows = parseRestaurantRead91(read([wine({ price: 6.2, service: 'glass' }), wine({ price: 23, service: 'bottle' })]), 'wine', 'p').rows;
  assert.deepEqual(rows.map((row) => [row.price, row.service]), [[6.2, 'glass'], [23, 'bottle']]);
});
check('Swapped column is still rejected', () => {
  rejects(() => parseRestaurantRead91(read([wine({ price: 23, service: 'glass' })]), 'wine', 'p'), 'ambiguous_price_context');
  rejects(() => parseRestaurantRead91(read([wine({ price: 6.2, service: 'bottle' })]), 'wine', 'p'), 'ambiguous_price_context');
});
check('Heading order Botella then Copa maps the other way', () => {
  const text = 'TINTOS Botella Copa Roda Reserva 42,00 € 8,50 €';
  const row = { name: 'Roda Reserva', sourceText: text, currency: 'EUR' };
  assert.equal(parseRestaurantRead91(read([{ ...row, price: 42, service: 'bottle' }]), 'wine', 'p').rows[0].price, 42);
  rejects(() => parseRestaurantRead91(read([{ ...row, price: 42, service: 'glass' }]), 'wine', 'p'), 'ambiguous_price_context');
});
check('Three amounts or interleaved headings are not guessed', () => {
  const three = { name: 'Roda Reserva', sourceText: 'Copa Botella Roda Reserva 8,50 € 42,00 € 80,00 €', currency: 'EUR', price: 42, service: 'bottle' };
  rejects(() => parseRestaurantRead91(read([three]), 'wine', 'p'), 'ambiguous_price_context');
  const mixed = { name: 'Roda Reserva', sourceText: 'Copa Botella Copa Roda Reserva 8,50 € 42,00 €', currency: 'EUR', price: 42, service: 'bottle' };
  rejects(() => parseRestaurantRead91(read([mixed]), 'wine', 'p'), 'ambiguous_price_context');
});
check('Budget by bottle now keeps the wine', () => {
  const wines = parseRestaurantRead91(read([wine({ price: 6.2, service: 'glass' }), wine({ price: 23, service: 'bottle' })]), 'wine', 'w').rows;
  const foods: RestaurantRow91[] = [{ id: 'f', kind: 'food', name: 'Pluma ibérica', sourceText: 'CARNES Pluma ibérica 19,50 €' }];
  const candidates = restaurantRankCandidates91(foods, wines, { service: 'bottle', budget: { amount: 30, currency: 'EUR', service: 'bottle' } });
  assert.deepEqual(candidates.wines.map((row) => row.price), [23]);
});
check('Pairing texts reach the person without internal field names', () => {
  const wines: RestaurantRow91[] = [{ id: 'w', kind: 'wine', name: 'Codorniu Clásico', sourceText: asia, price: 23, currency: 'EUR', service: 'bottle' }];
  const foods: RestaurantRow91[] = [{ id: 'f', kind: 'food', name: 'Pluma ibérica', sourceText: 'CARNES Pluma ibérica 19,50 €' }];
  const raw = JSON.stringify({
    pairs: [{ foodId: 'f', wineId: 'w', band: 'possible', evidence: 'model_inference',
      positives: ['Pluma ibérica con Codorniu Clásico: la burbuja limpia la grasa.'],
      frictions: ['El sourceText no describe la acidez del vino.'],
      missing: ['Precio de 23 EUR por bottle.', 'Se conservan las exclusiones recibidas: 9 filas.'] }],
    warnings: ['El dato priceByUser no aplica.', 'Confirma alergias con el restaurante.'],
  });
  const result = parseRestaurantPairs91(raw, foods, wines);
  const texts = [...result.pairs[0].positives, ...result.pairs[0].frictions, ...result.pairs[0].missing, ...result.warnings];
  assert.ok(texts.every((text) => !/sourceText|priceByUser|bottle|EUR|exclusiones|filas/.test(text)), texts.join(' | '));
  assert.ok(result.pairs[0].frictions.includes('La carta no describe la acidez del vino.'));
  assert.ok(result.pairs[0].missing.includes('Precio de 23 € por botella.'));
  assert.ok(result.warnings.includes('Confirma alergias con el restaurante.'));
});

check('Server output stays acceptable to apps up to 179 (no column-only prices)', () => {
  const parsed = parseRestaurantRead91(read([wine({ price: 23, service: 'bottle' }), { name: 'Roda', sourceText: 'Roda botella 28 EUR', price: 28, currency: 'EUR', service: 'bottle' }]), 'wine', 'p');
  const legacy = restaurantLegacyPrices180(parsed);
  assert.equal(legacy.rows[0].price, undefined);
  assert.equal(legacy.rows[0].service, undefined);
  assert.equal(legacy.rows[1].price, 28);
  assert.ok(legacy.warnings.some((note) => note.includes('columnas de copa y botella')));
  assert.deepEqual(restaurantLegacyPrices180(legacy), legacy);
});
check('Apps from 180 say they know column prices; older requests stay valid', () => {
  const base = { operation: 'read', kind: 'wine', pageId: 'p', text: asia };
  assert.equal((parseRestaurantRequest91(base) as { clientRules180?: boolean }).clientRules180, undefined);
  assert.equal((parseRestaurantRequest91({ ...base, clientRules180: true }) as { clientRules180?: boolean }).clientRules180, true);
  assert.throws(() => parseRestaurantRequest91({ ...base, clientRules180: 'yes' }));
});
// 180e: what the 180 on the iPhone got on 9-dic for 53 of 60 wines of the same carta.
const lone = 'Copa/Glass Botella/Bottle Aire Rosé Brut Nature (Pinot Noir, Xarel-lo) 39,00 €';
check('One amount under a Copa/Botella heading keeps the price, without saying glass or bottle', () => {
  const parsed = parseRestaurantRead91(read([{ name: 'Aire Rosé Brut Nature', sourceText: lone, price: 39, currency: 'EUR', service: 'bottle' }]), 'wine', 'p');
  assert.equal(parsed.rows[0].price, 39); assert.equal(parsed.rows[0].currency, 'EUR'); assert.equal(parsed.rows[0].service, undefined);
  assert.equal(parsed.rows[0].sourceText, 'Aire Rosé Brut Nature (Pinot Noir, Xarel-lo) 39,00 €');
  assert.ok(!parsed.warnings.some((note) => note.includes('no cuadraban')));
  // The 179 keeps it too: the legacy filter has nothing to remove, and the row survives a second parse (what each app does).
  assert.deepEqual(restaurantLegacyPrices180(parsed), parsed);
  assert.equal(parseRestaurantRead91(JSON.stringify({ rows: parsed.rows.map(({ id: _id, kind: _kind, availability: _a, ...rest }) => rest), partial: false, warnings: [] }), 'wine', 'p').rows[0].price, 39);
});
check('The lone amount is not kept when it is not the price given, the heading has amounts, or a literal lives only in the heading', () => {
  rejects(() => parseRestaurantRead91(read([{ name: 'Aire Rosé Brut Nature', sourceText: lone.replace('39,00 €', '2023 39,00 €'), price: 2023, currency: 'EUR', service: 'bottle' }]), 'wine', 'p'), 'ambiguous_price_context');
  rejects(() => parseRestaurantRead91(read([{ name: 'Aire Rosé Brut Nature', sourceText: 'Copa 6 € Botella ' + lone.slice(26), price: 39, currency: 'EUR', service: 'bottle' }]), 'wine', 'p'), 'ambiguous_price_context');
  rejects(() => parseRestaurantRead91(read([{ name: 'Aire Rosé Brut Nature', sourceText: 'CAVA ' + lone, producer: 'CAVA', price: 39, currency: 'EUR', service: 'bottle' }]), 'wine', 'p'), 'ambiguous_price_context');
});
check('Names lose the final dot and a repeated vintage; they stay literal', () => {
  const food = parseRestaurantRead91(read([{ name: 'Tempura de Verduras.', sourceText: 'Tempura de Verduras. Calabacín, espárrago 12,00 €' }]), 'food', 'p').rows[0];
  assert.equal(food.name, 'Tempura de Verduras');
  const wineRow = parseRestaurantRead91(read([{ name: 'Martín Códax 2024', vintage: '2024', sourceText: 'Martín Códax 2024 (Albariño) 28,00 €', price: 28, currency: 'EUR' }]), 'wine', 'p').rows[0];
  assert.equal(wineRow.name, 'Martín Códax'); assert.equal(wineRow.vintage, '2024');
  assert.equal(parseRestaurantRead91(read([{ name: '2024', vintage: '2024', sourceText: '2024 tinto 10,00 €' }]), 'wine', 'p').rows[0].name, '2024');
});
check('Apps from 181 can ask for pages of up to 120 lines; others stay at 60', () => {
  const many = (n: number) => read(Array.from({ length: n }, (_, i) => ({ name: `Vino ${i + 1}`, sourceText: `Vino ${i + 1} tinto` })));
  assert.throws(() => parseRestaurantRead91(many(61), 'wine', 'p'));
  assert.equal(parseRestaurantRead91(many(61), 'wine', 'p', RESTAURANT_MAX_ROWS181).rows.length, 61);
  assert.throws(() => parseRestaurantRead91(many(121), 'wine', 'p', RESTAURANT_MAX_ROWS181));
  assert.throws(() => parseRestaurantRead91(many(10), 'wine', 'p', 500));
  const full = parseRestaurantRead91(many(60), 'wine', 'p');
  assert.ok(full.partial && full.warnings.some((note) => note.includes('solo hemos leído las 60 primeras')));
  assert.ok(buildRestaurantReadPrompt91({ kind: 'wine' }).includes('Maximo 60 filas'));
  assert.ok(buildRestaurantReadPrompt91({ kind: 'wine', rowLimit181: true }).includes('Maximo 120 filas'));
  const base = { operation: 'read', kind: 'wine', pageId: 'p', text: asia };
  assert.equal((parseRestaurantRequest91({ ...base, rowLimit181: true }) as { rowLimit181?: boolean }).rowLimit181, true);
  assert.throws(() => parseRestaurantRequest91({ ...base, rowLimit181: 1 }));
});
console.log(JSON.stringify({ checks, passed: true, remoteCalls: 0, scope: 'restaurant 180: column prices (Copa/Botella) and plain-language pairing texts; no model behaviour verified' }));
