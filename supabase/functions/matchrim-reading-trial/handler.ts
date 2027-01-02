// A bench for the reading of wine lists: the same photo with another model or other instructions, and what each one spends.
// Not part of the app. Only answers to whoever holds the one-time token (here is only its SHA-256) and closes by itself.
export const CLOSES = Date.parse('2027-01-04T00:00:00Z');
export const TOKEN_SHA256 = '01bdcb07c5ec2dccb253c21e567b6a8d22e56f6e813fca1cd42d2608f9f65b6c';
const MODELS: Record<string, string[]> = { 'gpt-6-astra': ['low'], 'gpt-6.2-sol': ['low'], 'gpt-6-sol': ['none', 'low'], 'gpt-6.1-terra': ['none', 'low'], 'gpt-6-luna': ['none', 'low'] };
const headers = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Content-Type': 'application/json' };
const say = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers });
const sha = async (text: string) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)))].map(byte => byte.toString(16).padStart(2, '0')).join('');

export const handle = async (req: Request, deps: { key: () => string | undefined; fetch: typeof fetch; now: () => number; token?: string }): Promise<Response> => {
  if (req.method === 'OPTIONS') return new Response(null, { headers });
  if (deps.now() >= CLOSES) return say(410, { error: 'closed' });
  const body = await req.json().catch(() => null) as Record<string, unknown> | null;
  if (!body || typeof body.token !== 'string' || await sha(body.token) !== (deps.token ?? TOKEN_SHA256)) return say(404, { error: 'not_found' });
  const { model, effort, prompt, image, maxTokens } = body;
  if (typeof model !== 'string' || !Object.hasOwn(MODELS, model) || typeof effort !== 'string' || !MODELS[model].includes(effort)
    || typeof prompt !== 'string' || !prompt || prompt.length > 12000
    || typeof image !== 'string' || image.length > 8_000_000 || !/^data:image\/(?:jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(image)
    || !Number.isInteger(maxTokens) || Number(maxTokens) < 1 || Number(maxTokens) > 16384) return say(422, { error: 'invalid_request' });
  const key = deps.key(); if (!key) return say(503, { error: 'no_provider' });
  const started = deps.now();
  try {
    const answer = await deps.fetch('https://api.openai.com/v1/responses', { method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(110_000),
      body: JSON.stringify({ model, input: [{ role: 'user', content: [{ type: 'input_text', text: prompt }, { type: 'input_image', image_url: image, detail: 'high' }] }], max_output_tokens: maxTokens, reasoning: { effort }, store: false }) });
    if (!answer.ok) { await answer.body?.cancel(); return say(502, { error: 'provider', status: answer.status, ms: deps.now() - started }); }
    const data = await answer.json() as { status?: string; model?: string; usage?: unknown; output?: Array<{ type?: string; content?: Array<{ type?: string; text?: string }> }> };
    const text = (data.output ?? []).filter(item => item.type === 'message').flatMap(item => (item.content ?? []).map(part => part.type === 'output_text' ? part.text ?? '' : '')).join('');
    return say(200, { text, status: data.status ?? null, model: data.model ?? null, usage: data.usage ?? null, ms: deps.now() - started });
  } catch (error) { return say(504, { error: error instanceof Error ? error.name : 'failed', ms: deps.now() - started }); }
};
