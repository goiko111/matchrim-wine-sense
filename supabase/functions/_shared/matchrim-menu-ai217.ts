import { getMatchrimOpenAiKey } from './matchrim-openai.ts';

// 217: the call that reads a page of a wine list, apart from the shared one so that nothing else changes its model. Measured on the same photos:
// the vision model got 90 % of the prices right in the hard ones, this one 99 %. MATCHRIM_OPENAI_MENU_MODEL changes it without publishing again.
const MODEL = 'gpt-6.2-sol', REASONS = /^gpt-6(?:\.[12])?-(?:astra|sol)$|^gpt-6\.1-terra$/;
export type MenuRead217 = { text: string; provider: 'openai'; model: string; complete: boolean };

type Answer = { status?: string; error?: unknown; incomplete_details?: unknown; usage?: { input_tokens?: number; output_tokens?: number };
  output?: Array<{ type?: string; role?: string; status?: string; content?: Array<{ type?: string; text?: string }> }> };

const modelOf = () => { const configured = Deno.env.get('MATCHRIM_OPENAI_MENU_MODEL')?.trim(); return configured && REASONS.test(configured) ? configured : MODEL; };
const refused = (status: number) => new Error(status === 429 ? 'Demasiadas solicitudes. Espera un momento e intenta de nuevo.' : `El proveedor de IA rechazo la solicitud (${status}).`);
/** Whether there is anybody to read the page, asked with one word (two hundredths of a cent; it asks for the same room as a page, so that the same limits stop it). A part that is answered without reading it must fail when the others fail, or the
 *  app takes the photo for read and empty: so it asks the same door, and it answers about when a page does, so that a connection that is cut cuts it too. */
export const readerThere217 = async (about = 12_000): Promise<void> => { const since = Date.now(), response = await fetch('https://api.openai.com/v1/responses', { method: 'POST', headers: { Authorization: `Bearer ${getMatchrimOpenAiKey()}`, 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(20_000), body: JSON.stringify({ model: modelOf(), input: 'Di solo: sí', max_output_tokens: 12_000, reasoning: { effort: 'low' }, store: false }) });
  await response.body?.cancel(); console.log(`menu217 door ${response.status}`); if (!response.ok && response.status !== 400) throw refused(response.status); // 400: somebody is there and does not like the question
  await new Promise(done => setTimeout(done, Math.max(0, about - (Date.now() - since)))); };

export const readMenuPage217 = async (prompt: string, image: string): Promise<MenuRead217> => {
  const key = getMatchrimOpenAiKey(); if (!key) throw new Error('Configura la clave openai_matchrim en el backend antes de analizar.');
  if (!/^data:image\/(?:jpeg|png|gif|webp);base64,[\s\S]+$/i.test(image)) throw new Error('El proveedor independiente requiere una imagen JPEG, PNG, GIF o WebP.');
  const model = modelOf();
  const response = await fetch('https://api.openai.com/v1/responses', { method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(55_000),
    body: JSON.stringify({ model, input: [{ role: 'user', content: [{ type: 'input_text', text: prompt }, { type: 'input_image', image_url: image, detail: 'high' }] }],
      max_output_tokens: 12_000, reasoning: { effort: 'low' }, store: false }) });
  if (!response.ok) { // its text may repeat what the photo says: never in a log
    await response.body?.cancel();
    throw refused(response.status);
  }
  const data = await response.json() as Answer, messages = (data.output ?? []).filter(item => item.type === 'message');
  console.log(`menu217 ${model} in=${Number(data.usage?.input_tokens) || 0} out=${Number(data.usage?.output_tokens) || 0}`); // what it spends, nothing of what it says
  const blocks = messages.flatMap(item => item.content ?? []);
  return { provider: 'openai', model, text: blocks.map(block => block.type === 'output_text' ? block.text ?? '' : '').join('').trim(),
    complete: data.status === 'completed' && !data.error && !data.incomplete_details && messages.length > 0
      && messages.every(item => item.role === 'assistant' && item.status === 'completed') && blocks.every(block => block.type === 'output_text') };
};
