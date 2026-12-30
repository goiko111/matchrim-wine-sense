import { createHandler } from './handler.ts';
import { createAsk211 } from '../_shared/winerim-ask211.ts';

const WINERIM_API_URL = Deno.env.get('WINERIM_API_URL') ?? 'https://app.winerim.com';

Deno.serve(createHandler(WINERIM_API_URL, createAsk211({ readKey: () => Deno.env.get('MATCHRIM_GOIKO_KEY') }) as typeof fetch));
