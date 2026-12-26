import { leakedPassword200 } from '@/utils/authErrorText135';

type Translate = (key: string) => string;

/** What the sign-in server answers arrives in English and is written for developers. */
export const authMessage = (error: unknown, t: Translate): string => {
  const raw = String((error as { message?: unknown } | null)?.message ?? error ?? '').toLowerCase();
  const say = (key: string, n?: string) => t(`account.err.${key}`).replace('{n}', n ?? '');

  const wait = raw.match(/after (\d+) seconds?/);
  if (wait) return say('wait', wait[1]);

  // One answer can carry both reasons; with only one of them the next try would fail too.
  const short = raw.match(/at least (\d+) characters?\b/);
  const leaked = leakedPassword200(raw);
  if (short || leaked) {
    return [short && say('short', short[1]), leaked && say('leaked')].filter(Boolean).join(' ');
  }

  const long = raw.match(/longer than (\d+) characters?/);
  if (long) return say('long', long[1]);

  if (raw.includes('password should contain') || raw.includes('weak password')) return say('simple');
  if (raw.includes('different from the old password')) return say('same');
  if (raw.includes('invalid login credentials')) return say('credentials');
  if (raw.includes('email not confirmed')) return say('notConfirmed');
  if (raw.includes('already registered') || raw.includes('already been registered')) return say('registered');
  if (raw.includes('rate limit') || raw.includes('too many')) return say('tooMany');
  if (raw.includes('load failed') || raw.includes('failed to fetch') || raw.includes('network')) return say('network');
  if (raw.includes('session missing') || raw.includes('session_not_found') || raw.includes('jwt expired')) return say('expired');
  if (raw.includes('email') && raw.includes('invalid')) return say('email');
  return say('unknown');
};
