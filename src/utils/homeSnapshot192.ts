import type { MatchrimProfileLike } from './matchrimPassport';
import { isMatchrimLocalOwner } from './matchrimLocalOwner';

// 192 (finding 18 of the iPhone QA): without network Home lost the tastes and the wines it had shown a minute before,
// and a restaurant is where the network fails. The last good Home stays on the phone, for its owner only; it is erased
// with the rest of the private cache when the account changes or signs out (matchrimLocalOwner).
export const HOME_KEY192 = 'matchrim.home192.v1';
export interface HomeSnapshot192<Wine = unknown> { owner: string; at: number; code: MatchrimProfileLike; active: MatchrimProfileLike; learning: { samples: number; confidence: number } | null; wines: Wine[] }
const TRAITS = ['potente', 'acidez', 'dulce', 'tanico', 'afrutado'] as const;
const profileOk = (value: unknown): value is MatchrimProfileLike => Boolean(value && typeof value === 'object') && TRAITS.every(key => { const item = (value as Record<string, unknown>)[key]; return typeof item === 'number' && Number.isFinite(item) && item >= 0 && item <= 5; });
export const saveHome192 = <Wine>(snapshot: Omit<HomeSnapshot192<Wine>, 'at'>, now = Date.now()) => { if (!snapshot.wines.length || !profileOk(snapshot.code) || !profileOk(snapshot.active)) return;
  try { localStorage.setItem(HOME_KEY192, JSON.stringify({ ...snapshot, wines: snapshot.wines.slice(0, 20), at: now })); } catch { /* without it Home only says that there is no network */ } };
/** Up to thirty days old, of this owner, and whole; anything else counts as nothing kept. */
export const readHome192 = <Wine>(owner: string, now = Date.now()): HomeSnapshot192<Wine> | null => { try {
  if (!isMatchrimLocalOwner(owner)) return null; const kept = JSON.parse(localStorage.getItem(HOME_KEY192) || 'null') as HomeSnapshot192<Wine> | null;
  return kept && kept.owner === owner && typeof kept.at === 'number' && now - kept.at < 30 * 86_400_000 && profileOk(kept.code) && profileOk(kept.active) && Array.isArray(kept.wines) && kept.wines.length > 0
    && kept.wines.every(wine => Boolean(wine && typeof wine === 'object' && typeof (wine as { name?: unknown }).name === 'string')) ? kept : null; } catch { return null; } };
