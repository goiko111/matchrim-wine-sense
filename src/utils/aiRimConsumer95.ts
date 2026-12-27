import type { ScanProfileSnapshot } from './scanProfile';

export type AiRimConsumerContext95 = Readonly<{
  ownerId: string | null;
  state: 'pending' | 'general' | 'base' | 'learned' | 'learning-unavailable';
  label: string;
  notice: string;
  context: string;
  samples: number | null;
}>;

export const AIRIM_NATIVE_CONSUMER_GUARDRAILS95 = [
  'El perfil describe preferencias de vino, no preferencias de comida ni la ficha de una botella.',
  'Esta consulta no aporta atributos sensoriales verificables de una botella concreta ni un calculo de afinidad.',
  'No inventes porcentajes Matchrim, puntuaciones personales ni la ficha de una botella concreta por su nombre, bodega, uva o region.',
  // 181: on the owner's iPhone the answers were all caution («un blanco seco con algo de cuerpo… no sé qué ofrece la carta»).
  'Si puedes y debes usar lo que se sabe en general de uvas, zonas y tipos de vino: nombra dos o tres tipos concretos que pedir (por ejemplo «un godello de Valdeorras» o «un mencia joven del Bierzo») y di en una frase por que van bien. Si te dan un precio maximo, di que tipos suelen caber en el.',
  'Responde directo y corto: primero que pedir, luego el porque. Como mucho una frase de cautela al final, y solo si de verdad cambia la eleccion (una salsa, el picante). No repitas que no conoces la carta ni que la uva no garantiza el estilo.',
  'Sugiere escanear la etiqueta o la carta como mucho una vez por conversacion y en una sola frase.',
  'No afirmes un encaje ideal para esta persona, una ficha consultada ni experiencia humana de cata. No has probado estos vinos.',
  'No repitas indices internos de confianza, diversidad, coherencia o exploracion; explica los limites con palabras corrientes.',
].join('\n');

export const pendingAiRimConsumer95 = (ownerId: string | null): AiRimConsumerContext95 => ({
  ownerId, state: 'pending', label: 'Cargando tu perfil...', notice: 'Espera a que termine la consulta del perfil.', context: '', samples: null,
});

export const buildAiRimConsumer95 = (ownerId: string | null, snapshot: ScanProfileSnapshot | null): AiRimConsumerContext95 => {
  if (ownerId && !snapshot) return pendingAiRimConsumer95(ownerId);
  const profile = snapshot?.profile;
  const valid = profile && ['potente', 'acidez', 'dulce', 'tanico', 'afrutado'].every(key =>
    typeof profile[key] === 'number' && Number.isFinite(profile[key]) && profile[key] >= 0 && profile[key] <= 5);
  if (!ownerId || !valid || snapshot?.source === 'unavailable'
    || !['ready', 'training-error', 'training-timeout'].includes(snapshot?.status ?? '')) {
    const notice = !ownerId ? 'Sin perfil personal. Te dar\u00e9 orientaci\u00f3n general.'
      : snapshot?.status === 'missing' ? 'No hay un test guardado para esta cuenta. Orientaci\u00f3n general, sin afinidad personal.'
        : 'No se pudo disponer de tu perfil. Orientaci\u00f3n general, sin afinidad personal.';
    return { ownerId, state: 'general', label: 'Orientaci\u00f3n general \u00b7 sin perfil personal', notice, samples: null,
      context: [notice, 'No hay preferencias personales disponibles para esta consulta.', AIRIM_NATIVE_CONSUMER_GUARDRAILS95].join('\n') };
  }
  const unavailable = snapshot.status === 'training-error' || snapshot.status === 'training-timeout';
  const learned = !unavailable && snapshot.source === 'learned' && (snapshot.samples ?? 0) > 0;
  const samples = unavailable ? null : learned ? snapshot.samples : 0;
  const label = unavailable ? 'Test base \u00b7 valoraciones no disponibles'
    : learned ? `Perfil + ${samples} ${samples === 1 ? 'valoraci\u00f3n verificable' : 'valoraciones verificables'}` : 'Perfil Matchrim base';
  const notice = unavailable ? 'Usar\u00e9 solo el test base: no se pudieron consultar las valoraciones. Eso no significa que no las tengas.'
    : learned ? 'Usar\u00e9 el perfil ajustado con tus valoraciones verificables; sigue siendo orientativo.'
      : 'Usar\u00e9 el test base; esta lectura no contiene valoraciones verificables utilizables.';
  return { ownerId, state: unavailable ? 'learning-unavailable' : learned ? 'learned' : 'base', label, notice, samples,
    context: [notice,
      `Preferencias de vino en escala 0-5: potencia ${profile.potente}, acidez ${profile.acidez}, dulzura ${profile.dulce}, taninos ${profile.tanico}, fruta ${profile.afrutado}.`,
      learned && snapshot.note.includes('contradictorias') ? 'Hay preferencias contradictorias; cualquier consejo es provisional.' : '',
      AIRIM_NATIVE_CONSUMER_GUARDRAILS95].filter(Boolean).join('\n') };
};

export const aiRimRequestContext95 = (ownerId: string | null, context: AiRimConsumerContext95): AiRimConsumerContext95 | null =>
  context.ownerId === ownerId && context.state !== 'pending' ? Object.freeze({ ...context }) : null;

// Bound waiting even if a profile transport ignores cancellation. No retry or fallback account.
export const loadAiRimConsumer95 = async (
  ownerId: string | null, signal: AbortSignal,
  load: (signal: AbortSignal) => Promise<ScanProfileSnapshot>, timeoutMs = 6000,
): Promise<AiRimConsumerContext95> => {
  if (signal.aborted) throw new DOMException('Cancelled', 'AbortError');
  if (!ownerId) return buildAiRimConsumer95(null, null);
  const controller = new AbortController();
  let rejectAbort!: (reason: unknown) => void;
  const aborted = new Promise<never>((_, reject) => { rejectAbort = reject; });
  const cancel = () => { controller.abort(); rejectAbort(new DOMException('Cancelled', 'AbortError')); };
  signal.addEventListener('abort', cancel, { once: true });
  const timer = setTimeout(() => { controller.abort(); rejectAbort(new Error('Profile unavailable')); }, timeoutMs);
  try {
    const snapshot = await Promise.race([Promise.resolve().then(() => {
      if (controller.signal.aborted) throw new DOMException('Cancelled', 'AbortError');
      return load(controller.signal);
    }), aborted]);
    if (signal.aborted) throw new DOMException('Cancelled', 'AbortError');
    return buildAiRimConsumer95(ownerId, snapshot);
  } catch (error) {
    if (signal.aborted) throw error;
    return buildAiRimConsumer95(ownerId, { profile: null, source: 'unavailable', samples: null, status: 'base-error', note: '' });
  } finally {
    clearTimeout(timer);
    signal.removeEventListener('abort', cancel);
  }
};

// 182: a sentence ends at . ! ? … followed by a space or the end, or at a line break; «12.5 %» stays whole.
const sentences182 = (text: string): string[] => {
  const parts: string[] = []; let from = 0;
  for (let at = 0; at < text.length; at += 1) {
    const char = text[at], next = text[at + 1];
    if (char === '\n' || (/[.!?\u2026]/.test(char) && (next === undefined || /\s/.test(next)))) { parts.push(text.slice(from, at + 1)); from = at + 1; }
  }
  if (from < text.length) parts.push(text.slice(from));
  return parts;
};
// 182: «un oporto ronda el 20 % de alcohol» or «80 % tempranillo» is a fact about wine, not a note for the person.
// A percentage counts as a personal claim only when its sentence speaks of the person or of fit.
const personalPercent182 = (response: string) => sentences182(response).some(sentence => /\d\s*%/.test(sentence)
  && /\b(?:afinidad|encaj\w*|compatib\w*|coincid\w*|match\w*|probabil\w*|gust\w*|paladar|perfil|t[u\u00fa]|tus|ti|te|contigo)\b/i.test(sentence));

// 202: the numbers the person gave (`own`: the ones that went with the question) are theirs to hear back: «le pusiste un 95 sobre 100» lost its
// sentence, and a short answer turned into «Escanea la etiqueta». Only those numbers, only where the words are about what the person said of a
// wine, and never as an affinity: «el Contino encaja con tu paladar en un 95 de 100» is still a claim nobody can check, with a 95 of theirs or not.
const saidByThem202 = /\b(?:pusiste|diste|puntuaste|valoraste)(?![a-z])|\btus? (?:[a-z]+ )?(?:notas?|puntuaci|valoraci|\d)|\bmejor(?:es)? notas?\b|\bte (?:encant|gust)(?:[o\u00f3]|aron)(?![a-z\u00e1\u00ed])/i;
const notTheirs202 = /afinidad|matchrim|\bencaje\b|compatib|coincid|probabil|confianza|\bmatch\b|encaj[^,;:]*\d|(?:ser|tendr|dar|pondr)\u00eda|calcul[oa]\b|estim[oa]\b|\bva a gust|gustar[\u00e1\u00ed]|cr\u00edtic|\bgu\u00eda\b|parker|pe\u00f1\u00edn|suckling/i;
const withoutOwn202 = (response: string, own: readonly number[]): string => { if (!own.length) return response;
  const theirs = (whole: string, before: string, score: string) => own.includes(Number(score)) ? `${before}tu nota` : whole;
  return sentences182(response).map(sentence => {
    if (!saidByThem202.test(sentence)) return sentence;
    const list = /\btus (?:[a-z\u00e1-\u00fa]+ )?(?:notas|puntuaciones|valoraciones)\b/i.test(sentence); let before = false;
    return sentence.split(/([,;]| as\u00ed que | por eso | pero | porque )/i).map((part, at) => { if (at % 2) return part;
      const goesOn = before && /^\s*(?:[ye] )?(?:(?:con )?(?:un )?\d|al? )/i.test(part), theirsHere = !notTheirs202.test(part) && (list || goesOn || saidByThem202.test(part)); before = theirsHere;
      return !theirsHere ? part : part.replace(/\b(?:19|20)\d{2}\b(?!\s*(?:\/|de|sobre)\s*100)/g, '')
        .replace(/(^|[^\d.,])(\d{1,3})\s*(?:\/|de|sobre)\s*100(?!\d|\s*%|[.,]\d)/gi, theirs).replace(/(puntuaci[o\u00f3]n[^\d\n.!?]{0,40})(\d{1,3})(?!\d|\s*[/%]|[.,]\d)/gi, theirs); }).join('');
  }).join(''); };

export const assertAiRimConsumerAnswer95 = (response: string, own: readonly number[] = []): string => {
  // These entry points have no verified bottle attributes or local personal score.
  const said = withoutOwn202(response, own);
  if (personalPercent182(said)
    || /\d\s*(?:\/\s*(?:5|10|100)\b|(?:de|sobre)\s*100\b)|(?:afinidad|matchrim|puntuaci[o\u00f3]n)[^\n.!?]{0,40}\d|\b(?:potencia|acidez|dulzor|taninos?|fruta)\s*[:=]\s*\d/i.test(said)
    || /\b(?:encaja(?: mucho| perfectamente)? contigo|(?:perfect[oa]|ideal) para (?:ti|tu perfil)|he (?:catado|probado)|en mi experiencia|ficha (?:sensorial )?(?:verificada|original)|atributos verificados)\b/i.test(response)) {
    throw new Error('Unverifiable personal wine claim');
  }
  return response;
};

export const AIRIM_UNVERIFIABLE_FALLBACK182 = 'Sin una ficha sensorial contrastada no puedo afirmar una afinidad personal con ese vino. Podr\u00eda orientarte de forma general seg\u00fan el plato y la preparaci\u00f3n. Escanea la etiqueta o carta para contrastar la referencia.';
// 182: one sentence that claims too much no longer costs the whole answer: only that sentence goes. If too little
// is left to be an answer, the person reads the plain explanation as before.
export const safeAiRimAnswer182 = (response: string, own: readonly number[] = []): string => {
  try { return assertAiRimConsumerAnswer95(response, own); } catch { /* keep what can be said */ }
  const kept = sentences182(response).filter(sentence => { try { assertAiRimConsumerAnswer95(sentence, own); return true; } catch { return false; } }).join('').replace(/[ \t]+\n/g, '\n').trim();
  try { if (kept.replace(/\s+/g, ' ').length >= 60) return assertAiRimConsumerAnswer95(kept, own); } catch { /* fall through */ }
  return AIRIM_UNVERIFIABLE_FALLBACK182;
};

// 202: aiRIM's answer was read whole after ten to twenty seconds of waiting. While it is being written, what can already be
// shown: whole sentences only, each one past the same filter, and the same rule for an answer that loses one (nothing until
// enough is left). Whenever the answer passes whole, this is a beginning of it. «1.», «D.» or «aprox.» do not end a sentence.
const abbreviated202 = /(?:^|[\s(«])(?:\d{1,2}|\p{L}{1,2}|aprox|etc|máx|mín|núm)\.$/iu;
export const answerSoFar202 = (text: string, own: readonly number[] = []): string => {
  const parts = sentences182(text);
  if (!text.endsWith('\n')) parts.pop(); // still being written, or a full stop that may be the one in «12.5»
  while (parts.length && abbreviated202.test(parts[parts.length - 1])) parts.pop();
  const passed = parts.filter(sentence => { try { assertAiRimConsumerAnswer95(sentence, own); return true; } catch { return false; } }), whole = passed.length === parts.length;
  const said = whole ? passed.join('').trimEnd() : passed.join('').replace(/[ \t]+\n/g, '\n').trim();
  if (!whole && said.replace(/\s+/g, ' ').length < 60) return '';
  try { return assertAiRimConsumerAnswer95(said, own); } catch { return ''; }
};
/** 202: a server that answers by parts is read to the end, and the last thing it says is the body of always; any other answer
 *  is that body already. Cut short, it is no answer: the same failure as before, never half a text left as if it were one. */
export const wholeAnswer202 = async <T,>(received: T | Response, onSoFar: (text: string) => void, signal: AbortSignal, own: readonly number[] = []): Promise<T> => {
  const body = (received as Response | null)?.body as ReadableStream<Uint8Array> | null | undefined;
  if (typeof body?.getReader !== 'function') return received as T;
  const reader = body.getReader(), decoder = new TextDecoder(), leave = () => { void reader.cancel().catch(() => {}); };
  signal.addEventListener('abort', leave, { once: true });
  let buffer = '', text = '', shown = '';
  try {
    if (signal.aborted) throw new DOMException('Consulta cancelada', 'AbortError');
    for (;;) {
      const { done, value } = await reader.read();
      if (signal.aborted) throw new DOMException('Consulta cancelada', 'AbortError');
      buffer += done ? decoder.decode() : decoder.decode(value, { stream: true });
      const lines = buffer.split('\n'); buffer = lines.pop() ?? '';
      for (const line of lines) {
        if (!line.startsWith('data:')) continue;
        const said = JSON.parse(line.slice(5)) as { part?: unknown; success?: unknown };
        if (typeof said?.success === 'boolean') return said as T;
        if (typeof said?.part === 'string') text += said.part;
      }
      if (done) throw new Error('Respuesta cortada');
      const next = answerSoFar202(text, own);
      if (next.length > shown.length) { shown = next; onSoFar(shown); }
    }
  } finally { signal.removeEventListener('abort', leave); leave(); }
};
