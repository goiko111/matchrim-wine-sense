import { isAuthRetryableFetchError } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';

/**
 * After a failed renewal the sign-in library answers «no session» for about a minute, and in that
 * time every request leaves with the public key: the list reads as empty and an edit touches no row
 * without any error. Ask here before reading or writing something that belongs to the person.
 */
export type SessionState = 'ready' | 'ended' | 'unreachable';

/** There is a session, but it could not be renewed now. Nothing was sent. */
export class SessionNotReadyError extends Error {
  constructor() {
    super('The session could not be renewed');
    this.name = 'SessionNotReadyError';
  }
}

/** This device no longer keeps a session: the person has to sign in again. Nothing was sent. */
export class SessionEndedError extends Error {
  constructor() {
    super('The session has ended');
    this.name = 'SessionEndedError';
  }
}

/** The row was not there to be changed: nothing was saved. */
export class NothingSavedError extends Error {
  constructor() {
    super('No row was changed');
    this.name = 'NothingSavedError';
  }
}

/** Told to this page only: closing it through the library would sign out the other tabs too. */
export const SESSION_ENDED_EVENT = 'matchrim:session-ended';

/** The library keeps the last failure in this field; without it, the next call asks the server again. */
const forgetFailedRenewal = () => {
  const auth = supabase.auth as unknown as { lastRefreshFailure?: unknown };
  if (auth.lastRefreshFailure) auth.lastRefreshFailure = null;
};

const readSession = async (): Promise<SessionState> => {
  const startedAt = performance.now();
  const first = await supabase.auth.getSession();
  if (first.data.session) return 'ready';
  if (!first.error) return 'ended';

  // A slow failure has just been asked to the server; a quick one may be the remembered one.
  const justAsked = navigator.onLine === false || performance.now() - startedAt > 1000;
  if (isAuthRetryableFetchError(first.error) && justAsked) return 'unreachable';

  forgetFailedRenewal();
  const second = await supabase.auth.getSession();
  if (second.data.session) return 'ready';
  return second.error ? 'unreachable' : 'ended';
};

const OFFLINE_LIMIT_MS = 8000;
// The library spaces its retries up to 25 s: with network it is worth waiting for the last one.
const ONLINE_LIMIT_MS = 30000;

export const sessionState = (): Promise<SessionState> =>
  new Promise((resolve) => {
    const offlineLimit = window.setTimeout(() => {
      if (navigator.onLine === false) resolve('unreachable');
    }, OFFLINE_LIMIT_MS);
    const onlineLimit = window.setTimeout(() => resolve('unreachable'), ONLINE_LIMIT_MS);

    readSession()
      .catch((): SessionState => 'unreachable')
      .then((state) => {
        window.clearTimeout(offlineLimit);
        window.clearTimeout(onlineLimit);
        resolve(state);
      });
  });

/** For someone who is signed in. `onSlow` runs once if the answer takes long enough to look broken. */
export const requireSession = async (onSlow?: () => void) => {
  const slow = onSlow ? window.setTimeout(onSlow, 3000) : undefined;
  const state = await sessionState();
  window.clearTimeout(slow);

  if (state === 'ended') {
    // The page still believes there is somebody (another tab signed out, or the site data was cleared).
    window.dispatchEvent(new Event(SESSION_ENDED_EVENT));
    throw new SessionEndedError();
  }
  if (state === 'unreachable') throw new SessionNotReadyError();
};
