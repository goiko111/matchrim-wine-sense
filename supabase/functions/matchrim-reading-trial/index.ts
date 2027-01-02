import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { getMatchrimOpenAiKey } from '../_shared/matchrim-openai.ts';
import { handle } from './handler.ts';

serve(req => handle(req, { key: getMatchrimOpenAiKey, fetch, now: Date.now }));
