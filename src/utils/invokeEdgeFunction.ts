import { supabase } from '@/integrations/supabase/client';
import { Capacitor } from '@capacitor/core';
import { keptSession198, offline198, sessionKey198 } from '@/utils/keptSession198';
import { againIfAway198 } from '@/utils/away198';
import { NATIVE_MATCHRIM_LEARNING_MODEL } from '@/utils/matchrimLearningPlatform';
import { EdgeFunctionError, parseRetryAfterMs } from '@/utils/edgeFunctionResilience';
import { ensureMatchrimQaProfile, isMatchrimFixtureQaEnabled } from '@/utils/matchrimQaMode';
import { resolveMatchrimEdgeFunctionName } from '@/utils/matchrimEdgeRouting';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const invokeEdgeFunction = <ResponseBody>(functionName: string, body: Record<string, unknown>, signal?: AbortSignal): Promise<ResponseBody> =>
  Capacitor.isNativePlatform() ? againIfAway198(() => invokeOnce198<ResponseBody>(functionName, body, signal), signal) : invokeOnce198<ResponseBody>(functionName, body, signal);

const invokeOnce198 = async <ResponseBody>(
  functionName: string,
  body: Record<string, unknown>,
  signal?: AbortSignal,
): Promise<ResponseBody> => {
  if (isMatchrimFixtureQaEnabled) {
    const { resolveMatchrimQaFixture } = await import('@/utils/matchrimQaFixtures');
    const fixture = await resolveMatchrimQaFixture(functionName, body, signal);
    if (fixture.handled) {
      ensureMatchrimQaProfile();
      return fixture.payload as ResponseBody;
    }
  }

  // 198 (iOS): without network the session is not renewed: that is «no connection», not «sign in again», and it is said at once.
  const native198 = Capacitor.isNativePlatform();
  if (native198 && offline198()) throw new TypeError('Load failed');
  const { data: { session } } = await supabase.auth.getSession();
  if (native198 && !session && keptSession198(sessionKey198(SUPABASE_URL))) throw new TypeError('Load failed');
  const requestBody = Capacitor.isNativePlatform()
    && ['detect-wine-regions', 'analyze-wine-region', 'scan-wine-menu'].includes(functionName)
    ? { ...body, matchrimLearningModel: NATIVE_MATCHRIM_LEARNING_MODEL }
    : body;
  const resolvedName = resolveMatchrimEdgeFunctionName(functionName, import.meta.env.VITE_MATCHRIM_EDGE_RELEASE);
  const response = await fetch(`${SUPABASE_URL}/functions/v1/${resolvedName}`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${session?.access_token || SUPABASE_PUBLISHABLE_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(requestBody),
    signal,
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const invalidModel = payload?.error === 'invalid_model_response' && payload?.retryable === false;
    const message = invalidModel && typeof payload?.message === 'string' ? payload.message
      : typeof payload?.error === 'string' ? payload.error : `Error ${response.status}`;
    throw new EdgeFunctionError(message, {
      status: response.status,
      errorCode: invalidModel ? 'invalid_model_response' : response.headers.get('sb-error-code'),
      retryAfterMs: parseRetryAfterMs(response.headers.get('retry-after')),
    });
  }
  return payload as ResponseBody;
};
