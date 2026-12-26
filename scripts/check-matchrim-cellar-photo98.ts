import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
import { safeWineImageUrl98 } from '../src/utils/wineImage98';
import { winerimRejected198 } from '../src/utils/rejectedSheet198';
import { identitySignature } from '../src/utils/bodegaAffinity';
import { canRetryScanProfile } from '../src/utils/scanProfile';
import { brought200, clearlyOther200, COLOUR200, colour200, counted200, keptOut200, onRequest200, ONREQUEST200, settled200 } from '../src/utils/teach200';
import { confirmsWineMutation } from '../src/utils/matchrimWineMutation';

const source = ts.createSourceFile('MyWines.tsx', readFileSync('src/pages/MyWines.tsx', 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
let body = '';
const visit = (node: ts.Node) => {
  if (ts.isVariableDeclaration(node) && node.name.getText(source) === 'resolveCellarWine') body = node.initializer!.getText(source);
  ts.forEachChild(node, visit);
};
visit(source); assert(body);
const code = ts.transpileModule(`globalThis.run = ${body};`, { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText;
const photo = 'https://images.example.test/verified-detail.png';
type Options = { native?: boolean; existing?: string; photo?: string | null; mismatch?: boolean; current?: boolean; sensory?: boolean; why?: 'wine' | 'year'; own?: boolean; left?: boolean };
async function exercise(options: Options = {}) {
  const native = options.native !== false;
  const attributes = options.sensory === false ? null : { power: 0, acidity: 3.2, sweetness: 0, tannin: 1, fruity: 4 };
  const wine = { id: 'qa-wine', name: 'Luna Reserva', producer: 'Bodega Ejemplo', vintage: 2021,
    image_url: options.existing || null, rating: null, use_for_profile_training: false };
  const events: { update?: Record<string, unknown>; select?: string; merge: boolean; error: boolean; finished: boolean; away?: string } = { merge: false, error: false, finished: false };
  const query = { eq() { return query; }, select(value: string) { events.select = value; return query; },
    async single() { return { error: null, data: { id: wine.id, ...events.update,
      ...(options.mismatch ? { image_url: 'https://images.example.test/wrong.png' } : {}) } }; } };
  const supabase = { from(table: string) { assert.equal(table, 'user_wines'); return { update(value: Record<string, unknown>) { events.update = value; return query; } }; } };
  const context = vm.createContext({
    identitySignature, brought200, counted200, keptOut200, onRequest200, ONREQUEST200, clearlyOther200, COLOUR200, colour200, canRetryScanProfile, cellarScore198: () => null, settled200, localAccount198: () => options.current === false ? 'someone-else' : 'qa-owner', notSaved200(_action: unknown, _wine: string, message: string) { events.away = message; }, loadCellarProfile() {}, readOwnWinePhoto133: async () => options.own ? 'data:image/jpeg;base64,/9j/' : null,
    // 200: what is written goes through one place, on the row as it is (services/teach200, checked in check-matchrim-teach200).
    saveOnRow200: async (_owner: string, row: typeof wine, make: (row: typeof wine) => Record<string, unknown>, columns: string) => { const patch = make(row); return { ...await supabase.from('user_wines').update(patch).select(columns).single(), patch, row }; },
    AbortController, isNative: native, Capacitor: { isNativePlatform: () => native },
    beginWineAction: () => ({ ownerId: 'qa-owner', isCurrent: () => options.current !== false && !options.left, finish() { events.finished = true; } }),
    findWinerimWineForLabel: async () => ({ wine: { id: 'canonical-123', photo: options.photo === undefined ? photo : options.photo, tastingAttributes: attributes } }),
    findOriginalWinerimWineForLabel: async () => null,
    applyScanWineEvidence: () => ({ sensorySource: attributes ? 'catalog' : null, sensoryAttributes: attributes }),
    normalizeSensoryAttributesTo5: (value: unknown) => value,
    makeCellarCatalogEvidence: () => ({ id: 'verified-sensory' }),
    loadMatchrimScanProfile: async () => ({ profile: { potente: 3 } }),
    withCellarInitialAffinity: () => ({ fixtureInitial: 71 }),
    cellarAffinityView: () => ({ current: 71 }), safeWineImageUrl98, confirmsWineMutation, winerimRejected198,
    readCellarSensoryEvidence: () => true,
    readCellarInitialAffinity: (value: { place_details: unknown }) => value.place_details,
    normalizeUserWine: (value: unknown) => value,
    supabase,
    setCellarProfile() {}, setWines(updater: (rows: unknown[]) => unknown[]) { events.merge = true; updater([wine]); },
    toast: { info() {}, success() {}, error() { events.error = true; } }, console: { error() {} },
  });
  vm.runInContext(code, context);
  await context.run(wine, 'first_verified', options.why ?? false);
  assert(events.finished, 'Action lifetime always finishes');
  return events;
}
let checks = 0;
async function check(name: string, run: () => Promise<void>) { await run(); checks++; console.log('PASS', name); }
await check('Actual native closure fills a missing photo and demands exact photo readback', async () => {
  const result = await exercise(); assert.equal(result.update?.image_url, photo);
  assert(result.select?.includes('image_url')); assert(result.merge); assert(!result.error);
});
await check('Existing owner photo is never replaced by catalogue enrichment', async () => {
  const result = await exercise({ existing: 'https://images.example.test/owned.jpg' });
  assert.equal(Object.hasOwn(result.update!, 'image_url'), false); assert(result.merge);
});
await check('After a correction the photo comes only for another wine, and never over the one the person took', async () => {
  for (const [options, want] of [[{ why: 'wine' }, photo], [{ why: 'wine', own: true }, undefined], [{ why: 'year' }, undefined], [{ why: 'year', own: true }, undefined]] as Array<[Options, string | undefined]>) {
    const result = await exercise(options); assert.equal(result.update?.image_url, want, JSON.stringify(options)); assert(result.merge);
  }
});
await check('Web mutation payload and readback do not acquire a photo field', async () => {
  const result = await exercise({ native: false }); assert.equal(Object.hasOwn(result.update!, 'image_url'), false);
  assert(!result.select?.includes('image_url')); assert(result.merge);
});
await check('Missing or unsafe catalogue photo never gets persisted', async () => {
  for (const value of [null, '', 'javascript:alert(1)', 'data:image/png;base64,AA==']) {
    const result = await exercise({ photo: value }); assert.equal(Object.hasOwn(result.update!, 'image_url'), false); assert(result.merge);
  }
});
await check('A mismatching persistence readback cannot update the local wine', async () => {
  const result = await exercise({ mismatch: true }); assert(result.error); assert(!result.merge);
});
await check('A stale owner or absent verified sensory data sends no write', async () => {
  for (const options of [{ current: false }, { sensory: false }]) {
    const result = await exercise(options); assert.equal(result.update, undefined); assert(!result.merge);
  }
});
await check('What is asked for with the button is finished after leaving the screen, and says so if it fails; what is only looked for is not', async () => {
  const asked = await exercise({ left: true }); assert(asked.update); assert(!asked.merge); assert.equal(asked.away, undefined);
  const failed = await exercise({ left: true, mismatch: true }); assert(failed.update); assert(!failed.error); assert.equal(failed.away, 'No se ha podido guardar la afinidad de hoy');
  const quiet = await exercise({ left: true, why: 'wine' }); assert.equal(quiet.update, undefined); assert.equal(quiet.away, undefined);
  const web = await exercise({ left: true, native: false }); assert.equal(web.update, undefined); assert.equal(web.away, undefined);
});
console.log(JSON.stringify({ checks, passed: checks, scope: 'Actual MyWines enrichment closure with controlled existing identity/sensory bindings and actual scalar mutation confirmation. Offline; not hosted persistence or recognition.' }));
