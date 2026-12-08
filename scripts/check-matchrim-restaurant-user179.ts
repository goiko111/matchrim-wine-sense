// 179: what the person types in «Corregir lectura» (price, currency, glass/bottle, «hoy sí lo tienen») is accepted as
// user data on reviewed/manual rows only. Pure functions; no network, no models.
import assert from 'node:assert/strict';
import { parseRestaurantRequest91, parseRestaurantPairs91, parseRestaurantRead91, restaurantRankCandidates91, restaurantRowPolicy91,
  buildRestaurantRankPrompt91, type RestaurantRow91 } from '../supabase/functions/_shared/matchrim-restaurant91';
import { createRestaurantSession91, editRestaurantRow91, activeRestaurantRows91, restaurantRowForRequest91, restaurantRowAsRead179,
  restaurantRowHasUserFacts179, type RestaurantSession91 } from '../src/utils/restaurantSession91';

let checks = 0; const ok = () => { checks++; };
const food: RestaurantRow91 = { id: 'f1', kind: 'food', name: 'Chuleton', sourceText: 'Chuleton 48 EUR' };
const rank = (wines: unknown[], extra: Record<string, unknown> = {}, foods: unknown[] = [food]) => parseRestaurantRequest91({ operation: 'rank', foods, wines, ...extra });
const reason = (run: () => unknown) => { try { run(); return 'accepted'; } catch (error) { return String((error as { reason?: string; message?: string }).reason ?? (error as Error).message); } };
const wine = (extra: Record<string, unknown>) => ({ id: 'w1', kind: 'wine', name: 'Muga Crianza', sourceText: 'Muga Crianza', ...extra });

// Without the user's mark nothing is relaxed.
assert.notEqual(reason(() => rank([wine({ price: 32 })])), 'accepted');
assert.notEqual(reason(() => rank([wine({ reviewed: true, price: 32, currency: 'EUR', service: 'bottle' })])), 'accepted');
assert.notEqual(reason(() => rank([wine({ priceByUser: true, price: 32, currency: 'EUR' })])), 'accepted');
assert.notEqual(reason(() => rank([wine({ reviewed: true, priceByUser: 'yes', price: 32 })])), 'accepted');
assert.notEqual(reason(() => rank([wine({ availability: 'available' })])), 'accepted'); ok();

// A reviewed row may carry the person's price, currency and format.
{ const request = rank([wine({ reviewed: true, priceByUser: true, price: 32, currency: 'EUR', service: 'bottle' })]) as { wines: RestaurantRow91[] };
  assert.deepEqual({ price: request.wines[0].price, currency: request.wines[0].currency, service: request.wines[0].service, byUser: request.wines[0].priceByUser },
    { price: 32, currency: 'EUR', service: 'bottle', byUser: true });
  for (const price of [0, -1, 100001, Number.NaN, '32']) assert.notEqual(reason(() => rank([wine({ reviewed: true, priceByUser: true, price, currency: 'EUR' })])), 'accepted', String(price));
  assert.notEqual(reason(() => rank([wine({ reviewed: true, priceByUser: true, price: 32, currency: 'euros' })])), 'accepted');
  assert.notEqual(reason(() => rank([wine({ reviewed: true, priceByUser: true, price: 32, currency: 'EUR', service: 'magnum' })])), 'accepted'); ok(); }

// The person's price decides the budget filter; an unknown price still stays out.
{ const rows = (rank([wine({ reviewed: true, priceByUser: true, price: 32, currency: 'EUR', service: 'bottle' }),
    { id: 'w2', kind: 'wine', name: 'Otro', sourceText: 'Otro' }]) as { wines: RestaurantRow91[] }).wines;
  const within = restaurantRankCandidates91([food], rows, { budget: { amount: 40, currency: 'EUR', service: 'bottle' } });
  assert.deepEqual(within.wines.map(row => row.id), ['w1']);
  const over = restaurantRankCandidates91([food], rows, { budget: { amount: 30, currency: 'EUR', service: 'bottle' } });
  assert.deepEqual(over.wines.map(row => row.id), []); ok(); }

// «Hoy sí lo tienen»: only on a reviewed/manual row, and it brings the row back into the pairings.
{ const soldOut = { id: 'w3', kind: 'wine', name: 'Viña Tondonia', sourceText: 'Viña Tondonia agotado' };
  assert.equal(restaurantRowPolicy91(soldOut as RestaurantRow91).pairingAllowed, false);
  const plain = (rank([soldOut]) as { wines: RestaurantRow91[] }).wines[0];
  assert.equal(plain.availability, 'unavailable'); assert.equal(restaurantRankCandidates91([food], [plain]).wines.length, 0);
  const said = (rank([{ ...soldOut, reviewed: true, availability: 'available' }]) as { wines: RestaurantRow91[] }).wines[0];
  assert.equal(said.availability, 'available'); assert.equal(restaurantRankCandidates91([food], [said]).wines.length, 1);
  // A reviewed row that does not say it keeps the reading's verdict.
  assert.equal((rank([{ ...soldOut, reviewed: true }]) as { wines: RestaurantRow91[] }).wines[0].availability, 'unavailable');
  // A reading can never claim it.
  assert.notEqual(reason(() => parseRestaurantRead91(JSON.stringify({ rows: [{ kind: 'wine', name: 'Viña Tondonia', sourceText: 'Viña Tondonia agotado', availability: 'available' }], partial: false, warnings: [] }), 'wine', 'p1')), 'accepted');
  assert.notEqual(reason(() => parseRestaurantRead91(JSON.stringify({ rows: [{ kind: 'wine', name: 'Muga', sourceText: 'Muga', priceByUser: true }], partial: false, warnings: [] }), 'wine', 'p1')), 'accepted'); ok(); }

// The pairing says whose data it is.
{ const wines = (rank([wine({ reviewed: true, priceByUser: true, price: 32, currency: 'EUR', service: 'bottle', availability: 'available' })]) as { wines: RestaurantRow91[] }).wines;
  const result = parseRestaurantPairs91(JSON.stringify({ pairs: [{ foodId: 'f1', wineId: 'w1', band: 'possible', positives: ['Chuleton con Muga Crianza'], frictions: [], missing: [], evidence: 'model_inference' }], warnings: [] }), [food], wines);
  assert(result.pairs[0].missing.some(text => /los has puesto tú; no salen de la carta/.test(text)));
  assert(result.pairs[0].missing.some(text => /Has dicho que hoy lo tienen; confírmalo al pedir/.test(text)));
  assert.match(buildRestaurantRankPrompt91([food], wines), /priceByUser indica que precio, moneda y servicio los escribio el usuario/); ok(); }

// App session: editing the price marks it as the person's; the same row can travel as it was read.
{ const read: RestaurantRow91 = { id: 'r1', kind: 'wine', name: 'Muga Crianza', sourceText: 'Muga Crianza 30 EUR agotado', price: 30, currency: 'EUR', availability: 'unavailable' };
  let state: RestaurantSession91 = { ...createRestaurantSession91(), pages: [{ id: 'p1', documentId: 'd1', number: 1, enabled: true, status: 'read', partial: false, warnings: [] }],
    rows: [{ ...read, pageIds: ['p1'], reviewed: false, origins: [{ pageId: 'p1', row: read }] }] };
  state = editRestaurantRow91(state, 'r1', { name: 'Muga Crianza' });
  assert.equal(activeRestaurantRows91(state)[0].priceByUser, undefined); assert.equal(restaurantRowHasUserFacts179(activeRestaurantRows91(state)[0]), false);
  state = editRestaurantRow91(state, 'r1', { price: 34, currency: 'EUR', service: 'bottle', availability: 'available' });
  const row = activeRestaurantRows91(state)[0];
  assert.equal(row.priceByUser, true); assert.equal(restaurantRowHasUserFacts179(row), true);
  const sent = restaurantRowForRequest91(row);
  assert.deepEqual({ price: sent.price, service: sent.service, availability: sent.availability, byUser: sent.priceByUser }, { price: 34, service: 'bottle', availability: 'available', byUser: true });
  assert.equal(reason(() => rank([sent])), 'accepted');
  const asRead = restaurantRowAsRead179(row);
  assert.deepEqual({ price: asRead.price, currency: asRead.currency, service: asRead.service, availability: asRead.availability, byUser: asRead.priceByUser },
    { price: 30, currency: 'EUR', service: undefined, availability: 'unavailable', byUser: undefined });
  assert.equal(reason(() => rank([asRead])), 'accepted');
  state = editRestaurantRow91(state, 'r1', { price: undefined, currency: undefined, service: undefined });
  assert.equal(activeRestaurantRows91(state)[0].priceByUser, false); assert.equal(restaurantRowForRequest91(activeRestaurantRows91(state)[0]).priceByUser, undefined); ok(); }

console.log(JSON.stringify({ checks, passed: true, remoteCalls: 0, scope: 'restaurant91 user price/format/availability: parsing, budget filter and app session; no model behaviour verified' }));
