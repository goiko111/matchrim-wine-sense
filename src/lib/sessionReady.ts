import { supabase } from '@/integrations/supabase/client';

/**
 * After a failed renewal the sign-in library answers «no session» for about a minute, and in that
 * time every request leaves with the public key: the list reads as empty and an edit touches no row
 * without any error. Ask here before reading or writing something that belongs to the person.
 */
export class SessionNotReadyError extends Error {
  constructor() {
    super('The session could not be renewed');
    this.name = 'SessionNotReadyError';
  }
}

/** The row was not there to be changed: nothing was saved. */
export class NothingSavedError extends Error {
  constructor() {
    super('No row was changed');
    this.name = 'NothingSavedError';
  }
}

/** The library keeps the last failure in this field; without it, the next call asks the server again. */
const forgetFailedRenewal = () => {
  const auth = supabase.auth as unknown as { lastRefreshFailure?: unknown };
  if (auth.lastRefreshFailure) auth.lastRefreshFailure = null;
};

const checkSession = async (): Promise<boolean> => {
  const startedAt = Date.now();
  const first = await supabase.auth.getSession();
  if (first.data.session) return true;

  // A slow «no» has just been asked to the server; a quick one may be the remembered failure.
  if (navigator.onLine === false || Date.now() - startedAt > 1000) return false;

  forgetFailedRenewal();
  const second = await supabase.auth.getSession();
  return Boolean(second.data.session);
};

export const sessionReady = (limitMs = 8000): Promise<boolean> =>
  new Promise((resolve) => {
    const limit = window.setTimeout(() => resolve(false), limitMs);
    checkSession()
      .catch(() => false)
      .then((ready) => {
        window.clearTimeout(limit);
        resolve(ready);
      });
  });

export const requireSession = async () => {
  if (!(await sessionReady())) throw new SessionNotReadyError();
};
