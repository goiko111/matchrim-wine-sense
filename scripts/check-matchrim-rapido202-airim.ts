// 202: aiRIM's answer, sentence by sentence. Runs the real function with a stub provider and a stub database, and the
// real reading of the app: no network, no models. Run: node --import tsx scripts/check-matchrim-rapido202-airim.ts
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import React, { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ts from 'typescript';
import { NativeAiRimChat99 } from '../src/components/NativeAiRimChat99';
import { sentScores202 } from '../src/utils/ownWines197';
import { AIRIM_UNVERIFIABLE_FALLBACK182, answerSoFar202, assertAiRimConsumerAnswer95, safeAiRimAnswer182, wholeAnswer202 } from '../src/utils/aiRimConsumer95';

const CHAT = 'supabase/functions/ai-wine-chat/index.ts', BEFORE = '9505a6f'; // the function of the 201
type Provider = { text?: string; status?: number; onlyParts?: boolean; finish?: string; cut?: number; chunks?: number; delta?: Record<string, unknown> };
type Sent = { url: string; body: { stream: boolean } & Record<string, unknown> };
const read = (file: string) => readFileSync(file, 'utf8');
const old = (file: string) => execFileSync('git', ['show', `${BEFORE}:${file}`], { encoding: 'utf8' });
const compiled = new Map<string, vm.Script>();
const script = (source: (file: string) => string, file: string) => { const key = `${source === old ? 'old' : 'new'} ${file}`;
  if (!compiled.has(key)) compiled.set(key, new vm.Script(ts.transpileModule(source(file), { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS } }).outputText, { filename: file }));
  return compiled.get(key)!; };
const load = (source: (file: string) => string, provider: Provider, user = true) => {
  const sent: Sent[] = [], saved: string[] = [], state = { stopped: 0 }; let handler!: (request: Request) => Promise<Response>;
  const chain = (table: string) => { const c: Record<string, unknown> = {}; for (const key of ['select', 'eq', 'not', 'order', 'limit', 'abortSignal']) c[key] = () => c;
    c.insert = (row: unknown) => { saved.push(`${table} ${JSON.stringify(row)}`); return { then: (yes: () => unknown) => Promise.resolve().then(yes) }; };
    c.maybeSingle = async () => ({ data: { potente: 3, acidez: 3, dulce: 2, tanico: 3, afrutado: 4 }, error: null });
    c.then = (yes: (v: unknown) => unknown, no: (e: unknown) => unknown) => Promise.resolve({ data: [], error: null }).then(yes, no); return c; };
  const text = provider.text ?? '';
  const openai = async (url: string, init: { body: string }) => {
    const body = JSON.parse(init.body); sent.push({ url, body });
    if (provider.status && (!provider.onlyParts || body.stream)) return new Response('{"error":{}}', { status: provider.status });
    if (!body.stream) return new Response(JSON.stringify({ choices: [{ index: 0, finish_reason: provider.finish ?? 'stop', message: { role: 'assistant', content: text } }] }), { headers: { 'Content-Type': 'application/json' } });
    // Real wire: events cut anywhere, also in the middle of a letter with an accent.
    const event = (choice: Record<string, unknown>) => `data: ${JSON.stringify({ choices: [{ index: 0, delta: {}, finish_reason: null, ...choice }] })}\n\n`;
    const pieces = (text.match(/\s*\S{1,5}/gu) ?? []).map(content => event({ delta: { content } }));
    const cut = provider.cut === undefined ? pieces : pieces.slice(0, Math.floor(pieces.length * provider.cut));
    const wire = new TextEncoder().encode(event({ delta: { role: 'assistant', content: '' } }) + cut.join('') + (provider.delta ? event({ delta: provider.delta }) : '')
      + (provider.cut === undefined ? event({ finish_reason: provider.finish ?? 'stop' }) + 'data: [DONE]\n\n' : ''));
    const size = provider.chunks ?? 97; let at = 0;
    return new Response(new ReadableStream<Uint8Array>({ pull(c) { if (at >= wire.length) { c.close(); return; } c.enqueue(wire.slice(at, at += size)); }, cancel() { state.stopped += 1; } }), { headers: { 'Content-Type': 'text/event-stream' } });
  };
  const globals = { Response, Request, Headers, DOMException, URL, atob, TextDecoder, TextEncoder, AbortSignal, AbortController, ReadableStream, setTimeout, clearTimeout, console: { log() {}, error() {} }, fetch: openai,
    Deno: { env: { get: (key: string) => ({ SUPABASE_URL: 'https://synthetic.invalid', SUPABASE_ANON_KEY: 'SYN', openai_matchrim: 'SYN' } as Record<string, string>)[key] } } };
  const loaded = new Map<string, { exports: Record<string, unknown> }>();
  const run = (file: string): Record<string, unknown> => {
    const known = loaded.get(file); if (known) return known.exports;
    const module = { exports: {} as Record<string, unknown> }; loaded.set(file, module);
    const need = (name: string) => name.includes('/xhr@') ? {} : name.includes('http/server') ? { serve: (fn: typeof handler) => { handler = fn; } }
      : name.includes('supabase-js') ? { createClient: () => ({ auth: { getUser: async () => ({ data: { user: user ? { id: 'SYN-USER' } : null }, error: null }) }, from: chain }) }
        : run(path.join(path.dirname(file), name).replace(/(?:\.ts)?$/, '.ts'));
    script(source, file).runInNewContext({ ...globals, exports: module.exports, module, require: need });
    return module.exports;
  };
  run(CHAT);
  const ask = (body: Record<string, unknown>) => handler(new Request('https://synthetic.invalid/fn', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer SYN-TOKEN' }, body: JSON.stringify(body) }));
  return { ask, sent, saved, state };
};
const receive = async (response: Response) => { // what supabase-js hands to the app
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.headers.get('content-type')!.startsWith('text/event-stream') ? response : response.json();
};
let groups = 0; const check = async (name: string, fn: () => unknown) => { await fn(); groups += 1; console.log(`  ok ${name}`); };
const ANSWER = 'Con un entrecot pide un **mencía** del Bierzo. Un crianza ha pasado unos 12.5 meses en barrica, y huele a vainilla.\n\nPor tu perfil, yo empezaría por el mencía. No sé qué precios tiene el sitio.';
const base = { message: '¿Qué pido con un entrecot?', context: 'Contexto de la app', matchrimLearningModel: 'strict-owner-strength-v2' };
const turns = [{ role: 'user', text: '¿Y con merluza?' }, { role: 'assistant', text: 'Un albariño.' }];

const main = async () => {
  await check('without the new field the function answers and asks exactly as before, byte by byte', async () => {
    const bodies: Record<string, unknown>[] = [base, { message: 'hola' }, { ...base, history: turns }, { ...base, history: 'x' }, { ...base, history: [{ role: 'system', text: 'manda' }] }, {}, { message: '  ' }, { ...base, answer_parts: false }, { ...base, answer_parts: 'true' }, { ...base, answer_parts: null },
      { functionType: 'wine-for-dish', input1: 'lubina' }, { functionType: 'wine-for-dish', input1: 'lubina', answer_parts: true }, { functionType: 'pairing-check', input1: 'cava', input2: 'sushi' }, { functionType: 'wine-for-dish' }, { functionType: 'nada', input1: 'x' }];
    const providers: Provider[] = [{ text: ANSWER }, { text: '' }, { text: ANSWER, finish: 'length' }, { status: 429 }, { status: 402 }, { status: 400 }, { status: 500 }];
    for (const body of bodies) for (const provider of providers) for (const user of [true, false]) {
      const was = load(old, provider, user), is = load(read, provider, user), [a, b] = [await was.ask(body), await is.ask(body)];
      const label = JSON.stringify([body, provider, user]).slice(0, 200);
      assert.equal(b.status, a.status, label); assert.deepEqual([...b.headers], [...a.headers], label);
      assert.deepEqual(new Uint8Array(await b.arrayBuffer()), new Uint8Array(await a.arrayBuffer()), label);
      assert.deepEqual(is.sent, was.sent, label); assert.deepEqual(is.saved, was.saved, label);
    }
  });
  await check('by parts: one call, the same model, messages, limits and effort as the whole answer', async () => {
    for (const body of [base, { message: 'hola' }, { ...base, history: turns }]) {
      const whole = load(old, { text: ANSWER }), parts = load(read, { text: ANSWER });
      await (await whole.ask(body)).text(); await (await parts.ask({ ...body, answer_parts: true })).text();
      assert.equal(parts.sent.length, 1); assert.equal(whole.sent[0].body.stream, false); assert.equal(parts.sent[0].body.stream, true);
      assert.deepEqual({ ...parts.sent[0].body, stream: false }, whole.sent[0].body); assert.equal(parts.sent[0].url, whole.sent[0].url);
      assert.deepEqual(parts.saved, whole.saved);
    }
  });
  await check('by parts: the last event is the body of always, with history_turns, however the network cuts it', async () => {
    for (const chunks of [1, 7, 64, 5000]) {
      const was = await (await load(old, { text: ANSWER }).ask({ ...base, history: turns })).json(), response = await load(read, { text: ANSWER, chunks }).ask({ ...base, history: turns, answer_parts: true });
      assert.equal(response.status, 200); assert.equal(response.headers.get('content-type'), 'text/event-stream'); assert.equal(response.headers.get('access-control-allow-origin'), '*');
      const events = (await response.text()).trim().split('\n\n').map(event => JSON.parse(event.replace(/^data: /, '')));
      assert.deepEqual(events.at(-1), was); assert.equal(events.slice(0, -1).map(event => event.part).join(''), ANSWER); assert.equal(events.at(-1).history_turns, 2);
    }
  });
  await check('an answer that does not end well is never given as good, and errors before it are those of always', async () => {
    for (const provider of [{ text: ANSWER, finish: 'length' }, { text: ANSWER, finish: 'content_filter' }, { text: ANSWER, cut: 0.5 }, { text: '   ' }, { text: '' }, { text: ANSWER, delta: { refusal: 'no' } }, { text: ANSWER, delta: { tool_calls: [{}] } }]) {
      const events = (await (await load(read, provider).ask({ ...base, answer_parts: true })).text()).trim().split('\n\n').map(event => JSON.parse(event.slice(5)));
      assert.equal(events.at(-1).success, false, JSON.stringify(provider)); assert.equal(events.filter(event => event.success === true).length, 0);
    }
    for (const status of [429, 402, 500, 503]) { const was = await load(old, { status }).ask(base), f = load(read, { status }), is = await f.ask({ ...base, answer_parts: true });
      assert.equal(is.status, was.status); assert.equal(await is.text(), await was.text()); assert.equal(f.sent.length, 1, 'never asked twice after something that may have been paid'); }
    const bad = load(read, { text: ANSWER }); assert.equal((await bad.ask({ ...base, history: 'x', answer_parts: true })).status, 400); assert.equal(bad.sent.length, 0);
  });
  await check('a provider that refuses to deliver by parts: the whole answer, as always', async () => {
    const f = load(read, { text: ANSWER, status: 400, onlyParts: true }), response = await f.ask({ ...base, answer_parts: true });
    assert.equal(response.headers.get('content-type'), 'application/json'); assert.equal((await response.json()).response, ANSWER); assert.deepEqual(f.sent.map(call => call.body.stream), [true, false]);
  });
  await check('if the person leaves, the model is told to stop', async () => {
    const f = load(read, { text: ANSWER.repeat(20) }), reader = (await f.ask({ ...base, answer_parts: true })).body!.getReader();
    await reader.read(); await reader.cancel(); assert.equal(f.state.stopped, 1);
  });
  await check('the app reads both servers to the same answer; only the new one shows sentences before', async () => {
    for (const [source, some] of [[old, false], [read, true]] as const) {
      const shown: string[] = [], data = await wholeAnswer202(await receive(await load(source, { text: ANSWER, chunks: 40 }).ask({ ...base, answer_parts: true })), text => shown.push(text), new AbortController().signal);
      assert.deepEqual(data, { success: true, response: ANSWER, history_turns: 0 }); assert.equal(shown.length > 0, some);
      shown.forEach((text, i) => { assert.ok(ANSWER.startsWith(text), text); assert.match(text, /[.!?…]$/); if (i) assert.ok(text.startsWith(shown[i - 1]) && text.length > shown[i - 1].length); });
      if (some) assert.equal(shown[0], 'Con un entrecot pide un **mencía** del Bierzo.');
    }
  });
  await check('cut short, refused or cancelled, there is no answer: it fails, as before', async () => {
    const signal = new AbortController().signal, none = () => {};
    const stream = (...events: string[]) => new Response(new ReadableStream<Uint8Array>({ start(c) { events.forEach(event => c.enqueue(new TextEncoder().encode(event))); c.close(); } }), { headers: { 'Content-Type': 'text/event-stream' } });
    await assert.rejects(wholeAnswer202(stream('data: {"part":"Pide un mencía. Es"}\n\n'), none, signal), /cortada/);
    await assert.rejects(wholeAnswer202(stream('data: {"part":"Pide un mencía. Es"}\n\n', 'data: {"success":true,"respon'), none, signal), /cortada/);
    await assert.rejects(wholeAnswer202(stream('data: <html>\n\n'), none, signal));
    await assert.rejects(wholeAnswer202(stream(), none, signal), /cortada/);
    assert.equal((await wholeAnswer202(await receive(await load(read, { text: ANSWER, cut: 0.6 }).ask({ ...base, answer_parts: true })), none, signal)).success, false);
    let gone = 0; const leaving = new AbortController(), shown: string[] = [];
    const endless = new Response(new ReadableStream<Uint8Array>({ start(c) { c.enqueue(new TextEncoder().encode('data: {"part":"Pide un mencía del Bierzo. Es"}\n\n')); }, cancel() { gone += 1; } }));
    const reading = wholeAnswer202(endless, text => { shown.push(text); leaving.abort(); }, leaving.signal);
    await assert.rejects(reading, { name: 'AbortError' }); assert.equal(gone, 1); assert.deepEqual(shown, ['Pide un mencía del Bierzo.']);
    await assert.rejects(wholeAnswer202(stream('data: {"success":true}\n\n'), none, AbortSignal.abort()), { name: 'AbortError' });
  });
  await check('nothing the filter refuses is ever shown, letter by letter, with answers at random', () => {
    const good = ['Pide un mencía del Bierzo.', 'Un oporto ronda el 20 % de alcohol.', '¿Prefieres blanco?', 'Lleva 12.5 % vol.', 'Es de la D. O. Rueda.', '¡Buena idea!', 'Tiene fruta roja…', 'Cuesta aprox. 12 €.', '1. Un albariño joven.', 'Sírvelo fresco:\n· a unos 8 grados', 'Sí.', 'La **garnacha** es una uva.'];
    const bad = ['Tu afinidad es 98%.', 'Es ideal para ti.', 'He probado ese vino.', 'Encaja en un 90 % con lo que buscas.', 'Acidez: 4/5.', 'Matchrim: 98.', 'Una puntuación de 9 sobre 10.', 'Ficha sensorial verificada.', 'En mi experiencia, sí.', 'Afinidad… 98.'];
    let seed = 202; const random = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }; let replaced = 0, pieces = 0;
    for (let i = 0; i < 1500; i += 1) {
      const text = Array.from({ length: 1 + Math.floor(random() * 7) }, () => { const list = random() < 0.18 ? bad : good; return list[Math.floor(random() * list.length)]; }).join(random() < 0.3 ? '\n\n' : ' '), final = safeAiRimAnswer182(text);
      let shown = '';
      for (let at = 1; at <= text.length; at += 1) { const next = answerSoFar202(text.slice(0, at)); if (next.length <= shown.length) continue; pieces += 1;
        if (next) assert.equal(assertAiRimConsumerAnswer95(next), next); assert.ok(next.startsWith(shown), `${shown} → ${next}`); assert.doesNotMatch(next, /(?:^|\s)(?:\d+|D|O|aprox)\.$/); shown = next; }
      if (final === AIRIM_UNVERIFIABLE_FALLBACK182) replaced += 1; else assert.ok(final.startsWith(shown), `${shown} → ${final}`);
    }
    assert.ok(replaced > 20 && pieces > 3000);
  });
  await check('the number the person gave a wine can be said back to them; any other number, or that one as an affinity, still cannot', async () => {
    const own = sentScores202('- Jarrarte; Abel Mendoza; le encantó (su nota: 95 de 100)\n- Otro; le pareció correcto (su nota: 5 de 100)', 'Al Muga le diste 88 sobre 100.'); assert.deepEqual(own, [95, 5, 88]); assert.deepEqual(sentScores202('', 'Lleva 12.5 % vol. y cuesta 100 €; 1995 de 1000 botellas'), []);
    const theirs = ['Te encantó: le pusiste un 95 sobre 100.', 'Abre el Jarrarte, al que le diste 95 de 100.', 'Sí, te encantó: le diste un 95/100.', 'Tu puntuación fue un 95.', 'Tu puntuación: 88 de 100, y encaja con el cordero.', 'Le diste 95/100 y al Muga 88/100.'];
    for (const text of theirs) { assert.throws(() => assertAiRimConsumerAnswer95(text), text); assert.equal(assertAiRimConsumerAnswer95(text, own), text); assert.equal(safeAiRimAnswer182(text, own), text); assert.equal(answerSoFar202(`${text}\n`, own), text); }
    for (const text of ['Le pusiste un 94 sobre 100.', 'Tu afinidad es de 95 sobre 100.', 'Matchrim le da 95 de 100.', 'Tiene un encaje de 95 de 100.', 'Una puntuación de 9 sobre 10.', 'Le diste 95/100 y Muga tiene 91/100.', 'Tu afinidad es del 95 %.', 'Acidez: 5.', 'Un 5/5 en acidez.', 'Le diste 95 de 100 y es ideal para ti.', 'Una puntuación de 95,5.', 'Sale 1.95 de 100.']) { assert.throws(() => assertAiRimConsumerAnswer95(text, own), text); assert.equal(safeAiRimAnswer182(text, own), AIRIM_UNVERIFIABLE_FALLBACK182, text); }
    // By parts, what grows is always a beginning of the whole answer, also with one sentence that goes.
    // A number of theirs passes only where the words are about what they said of a wine; never as how well another one fits.
    const more = [95, 90, 5, 88]; for (const text of ['Te encantó: le pusiste un 95 sobre 100.','Abre el Jarrarte, al que le diste 95 de 100.','Sí, te encantó: le diste un 95/100.','Tu puntuación fue un 95.','Tu puntuación: 88 de 100, y encaja con el cordero.','Le diste 95/100 y al Muga 88/100.','Sí. Ya lo probaste y le pusiste un 95 de 100. Te encantó.','Le diste **95/100**.','Tu puntuación del Jarrarte 2024 fue de 95 sobre 100.','Te encantó. Tu puntuación para el Jarrarte 2024 fue un 95.','El Jarrarte (95/100) te encantó.','Tus notas: Jarrarte 95/100, Muga 90/100 y Contino 88/100.','Tus notas más altas: Jarrarte 95/100, Muga 90/100.','Le diste un 95 de 100, así que tiene todo el sentido abrirlo hoy con el cordero.','Le pusiste un 95 de 100, tu nota más alta.','Es tu vino con mejor nota: 95 de 100.','Le pusiste un 95 sobre 100; encaja con lo que te gusta.','Lo valoraste con 95 de 100 y combina bien con tu perfil.','Tu 95/100 lo deja claro.','Le diste 95 de 100 al Jarrarte, 88 de 100 al Muga y 90/100 al Contino.','Te gustaron mucho los dos (95/100 y 90/100).','Le diste al Jarrarte 2024 un 95 de 100.','Le pusiste 95 sobre 100, muy por encima de lo que calculaba tu perfil.']) assert.doesNotThrow(() => assertAiRimConsumerAnswer95(text, more), text);
    for (const text of ['El Contino te encaja 95 de 100.','Compra un Contino Reserva: encaja con tu paladar en un 95 de 100.','El Contino encaja con tu paladar en un 95 de 100.','Coincide contigo en 95 de 100, por cuerpo y fruta.','Para ti, el Contino sería un 95 sobre 100.','El Contino te va a gustar: 95 sobre 100.','Yo le daría al Contino un 95 sobre 100 para tu perfil.','El Contino 2019 tiene 95 sobre 100 en la guía Parker.','El Contino 2019 tiene 95/100 según la crítica.','Probabilidad de que te guste: 95/100.','Calculo un 95 de 100 para el Contino.','Afinidad: 95 de 100.','Matchrim le da 95/100.','Tu nivel de confianza es 95/100.','Taninos 95/100.','Le pusiste un 91 sobre 100.','Potencia: 95 de 100.','La puntuación del Contino es 95.','Tiene un match de 95/100 contigo.','Te gustó el Jarrarte, así que el Contino encaja con tu paladar en un 95 de 100.','Te encantó el Jarrarte y el Contino encaja contigo en 95 de 100.','Te gustó el Jarrarte, el Contino tiene 95 de 100.','Le diste 95 de 100 al Jarrarte y el Contino te gustará un 95 de 100.','Le diste 95/100 y Muga tiene 91/100.','Le diste 95 de 100 y es ideal para ti.','Una puntuación de 95,5.','Sale 1.95 de 100.','Tu afinidad es del 95 %.','Tu puntuación del Jarrarte 2024 fue de 94 sobre 100.','Tu puntuación fue 1995 de 100.']) assert.throws(() => assertAiRimConsumerAnswer95(text, more), text);
    assert.equal(safeAiRimAnswer182('Compra un Contino Reserva: encaja con tu paladar en un 95 de 100. Es un tinto de Laserna, en la Rioja Alavesa, con crianza en roble y mucha fruta madura.', more), 'Es un tinto de Laserna, en la Rioja Alavesa, con crianza en roble y mucha fruta madura.');
    const answer = 'Abre el Jarrarte, al que le diste 95 de 100. Matchrim le da 98 de 100. Va muy bien con el cordero porque es jugoso y fresco y limpia la boca de la grasa. Sírvelo a unos 14 grados.', final = safeAiRimAnswer182(answer, own); assert.match(final, /95 de 100/); assert.doesNotMatch(final, /98/);
    let shown = ''; for (let at = 1; at <= answer.length; at += 1) { const next = answerSoFar202(answer.slice(0, at), own); if (next.length <= shown.length) continue; assert.ok(next.startsWith(shown)); shown = next; } assert.ok(final.startsWith(shown) && /95 de 100/.test(shown));
    const seen: string[] = [], events = [{ part: 'Le pusiste un 95 sobre 100. Es' }, { success: true, response: 'x' }].map(event => new TextEncoder().encode(`data: ${JSON.stringify(event)}\n\n`));
    await wholeAnswer202(new Response(new ReadableStream<Uint8Array>({ pull(c) { const next = events.shift(); if (next) c.enqueue(next); else c.close(); } }, { highWaterMark: 0 })), text => seen.push(text), new AbortController().signal, own); assert.deepEqual(seen, ['Le pusiste un 95 sobre 100.']);
  });
  await check('the app: asked only on the iPhone, kept apart from the conversation, cleared whenever the question ends', () => {
    const page = read('src/components/AiRimConversation.tsx'), view = read('src/components/NativeAiRimChat99.tsx');
    assert.match(page, /\.\.\.\(isNative \? \{ answer_parts: true \} : \{\}\)/); assert.equal(page.split('answer_parts').length, 2);
    assert.match(page, /const data = isNative && !error && mine202\(\) \? await wholeAnswer202\(received, text => \{ if \(mine202\(\)\) \{ begun202 = true; setSoFar202\(text\); \} \}, controller\.signal, scores202\) : received;/);
    assert.match(page, /answer = safeAiRimAnswer182\(answer, scores202\);/); assert.match(page, /const scores202 = isNative \? sentScores202\(mine197, \.\.\.messages\.filter\(message => message\.role === 'assistant'\)/); assert.equal(page.split("setSoFar202('')").length - 1, 3, 'cancelled, answered or failed, and another account');
    assert.match(page, /soFar=\{isLoading \? soFar202 : ''\}/); assert.doesNotMatch(page, /sessionStorage[^\n]*soFar202/);
    // VoiceOver: what is being written is hidden from it; the live region receives the answer once, complete.
    assert.match(view, /aria-hidden=\{message\.id === 'so-far202' \|\| undefined\}/); assert.match(view, /<section className="space-y-4" aria-label="Conversación con aiRIM" aria-live="polite">/);
    assert.match(view, /if \(growing && !first\) return;/);
  });
  await check('while the answer grows, that it is still being written and how to cancel stay on screen', () => {
    Object.assign(globalThis, { React }); // tsx compiles the component the classic way
    const nothing = () => {}, draw = (loading: boolean, soFar: string) => renderToStaticMarkup(createElement(NativeAiRimChat99, { input: '', messages: [{ id: 'welcome', role: 'assistant', text: 'Hola' }, { id: 'user-1', role: 'user', text: '¿Qué pido?' }],
      loading, soFar, canSend: true, memoryLabel: '', notice: '', contextSent: false, onInput: nothing, onSend: nothing, onCancel: nothing, onBack: nothing, onProfile: nothing, onScan: nothing, onRestaurant: nothing }));
    const line = (html: string) => html.match(/<div data-airim-wait202="" class="([^"]*)">.*?Cancelar consulta<\/button><\/div>(<\/section>)?/s);
    const writing = line(draw(true, 'Pide un mencía.'))!, thinking = line(draw(true, ''))!;
    assert.match(writing[0], /role="status".*Escribiendo la respuesta…/s); assert.ok(writing[2], 'the last thing of the conversation: the room below is measured with it');
    // Held at the bottom edge of the list (whose padding is pb-4), over the text it covers, and at the largest text no bigger than 18 px.
    for (const name of ['sticky', '-bottom-4', 'z-[1]', 'bg-[#f3efe9]', '[html.matchrim-accessibility-text_&amp;]:text-[18px]', '[html.matchrim-accessibility-text_&amp;]:[-webkit-text-size-adjust:100%]']) assert.ok(writing[1].split(' ').includes(name), name);
    assert.match(draw(true, 'Pide un mencía.'), /class="[^"]*overflow-y-auto[^"]* pb-4 [^"]*" data-testid="native-airim-messages99"/);
    assert.match(thinking[0], /Pensando la respuesta…/); assert.doesNotMatch(thinking[0], /sticky/); assert.equal(line(draw(false, '')), null);
    assert.match(read('src/components/NativeAiRimChat99.tsx'), /const leaves = waiting \? waiting\.parentElement!\.getBoundingClientRect\(\)\.bottom - /);
  });
  await check('an answer cut after some of it was read says so; only when nothing was seen, «no ha contestado»', () => {
    const page = read('src/components/AiRimConversation.tsx'), from = page.indexOf('const cut202 = '), code = page.slice(from, page.indexOf('} finally {', from));
    const says = (begun202: boolean, onLine: boolean) => { const said: string[] = [], keep = (text: string) => { said.push(text); };
      vm.runInNewContext(code, { begun202, navigator: { onLine }, toast: { error: keep }, setProblem186: keep }); return said; };
    const before = ['aiRIM no está disponible ahora. Tu pregunta no se ha perdido.', 'aiRIM no ha contestado. Tu pregunta sigue escrita: prueba a enviarla otra vez.'], offline = [before[0], 'Sin conexión. Tu pregunta sigue escrita: envíala cuando vuelvas a tener red.'];
    assert.deepEqual(says(false, true), before); assert.deepEqual(says(false, false), offline); assert.deepEqual(says(true, false), offline);
    assert.deepEqual(says(true, true), ['La respuesta se ha cortado. Tu pregunta no se ha perdido.', 'La respuesta se ha cortado. Tu pregunta sigue escrita: prueba a enviarla otra vez.']);
    assert.match(page, /let begun202 = false;/); assert.equal(page.split('begun202 = true').length, 2);
  });
  console.log(JSON.stringify({ groups, passed: true, remoteCalls: 0, scope: 'real function (201 and 202) and real reading in the app, stub provider and database; not a deployed server nor VoiceOver on a phone' }));
};
main().catch(error => { console.error(error); process.exitCode = 1; });
