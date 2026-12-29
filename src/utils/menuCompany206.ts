import { menuVerdictCertain140, storeOptionName139, type MenuVerdict139 } from './menuEstimates139';
import type { StoreEstimate138 } from './storeEstimate138';
import type { SaidVerdict202 } from './ownMenu202';
import { saidRank202 } from './ownMenu202';
import { order202, WORDS202 } from './ownShow202';
import { storeAffinity139 } from './storeListing139';
import type { ConsumerAffinityResult } from './consumerAffinity95';
import type { MatchrimProfileLike } from './matchrimPassport';
import { fitFor206, flavourOf206, saidWords207, tableRank206, type Flavour206, type Named207, type Person206 } from './company206';
import type { Opinion202 } from './ownScore202';

/** 206: a line of the wine list for everybody at the table. `figures` is what is shown («Tú ≈82», «Ana ≈74»); `worst`, the number of whoever would
 *  enjoy it least; `rank`, its place: the certain ones that suit everybody, then the wineries whose wines all do, the other certain ones, the other
 *  wineries, and what nobody can say anything about. */
export type TableLine206 = { figures: { id: string; name: string; text: string; why: string | null }[]; worst: number | null; rank: number };
const about = (low: number, high = low) => low === high ? `≈${low}` : `${low}–${high}`;
type Known206 = { /** What Matchrim calculates for the person. */ mine: number; wine: Flavour206; kind: string | null | undefined; /** 207: which wine it is, for what they have said of it. */ named?: Named207 | readonly Named207[] | null };
/** `known`: the wine, or the ones a winery without a wine may be. `certain`: it is one wine, and goes before the ones that are not. */
export const tableOf206 = (known: readonly Known206[], own: Opinion202 | null, people: readonly Person206[], certain = true): TableLine206 => {
  const theirs = people.map(person => { const fits = known.flatMap(({ wine, kind, named }) => fitFor206(person, wine, kind, named) ?? []), scores = fits.map(fit => fit.score), low = Math.min(...scores), high = Math.max(...scores);
    return { id: person.id, name: person.name, text: (fits.length && fits.every(fit => fit.said === fits[0].said) ? saidWords207(fits[0]) : null) ?? about(low, high), why: fits.length === 1 ? fits[0].why : null, score: (low + high) / 2, low }; });
  const mine = known.map(item => item.mine), low = Math.min(...mine), high = Math.max(...mine), middle = (low + high) / 2;
  // What they have said of the wine counts as in the rest of the app: a 95 is a 95, and what they did not like is never the choice.
  const place = own?.state ? Math.max(0, Math.min(100, order202(own, middle))) : middle;
  const year = own?.year ? ` (${own.year})` : ''; // what they said of another harvest
  const me = { id: 'me', name: 'Tú', text: own?.score ? `${own.score.value}${year}` : own?.state ? `${WORDS202[own.state].toLowerCase()}${year}` : about(low, high), why: null };
  const scores = [place, ...theirs.map(item => item.score)], rank = tableRank206(scores), suits = Math.min(own?.state ? place : low, ...theirs.map(item => item.low)) >= 65;
  return { figures: [me, ...theirs.map(({ score: _score, low: _low, ...item }) => item)], worst: Math.round(Math.min(...scores)), rank: own?.state === 'not_for_me' ? (own.score?.value ?? 0) / 100 : (suits ? certain ? 3000 : 2500 : certain ? 2000 : 1000) + rank }; };
export const tableLine206 = (raw: MenuVerdict139, said: SaidVerdict202, people: readonly Person206[], profile: MatchrimProfileLike | null, verified: () => ConsumerAffinityResult, type: string | null | undefined, listed: Named207 | null = null): TableLine206 => {
  const own = said.own202 ?? null, plain = saidRank202(said), blank: TableLine206 = { figures: [], worst: null, rank: Math.min(plain, 900 + plain / 100) };
  const called = ({ estimate }: { estimate: StoreEstimate138 }): Named207[] => [{ name: storeOptionName139(estimate), producer: estimate.row.winery, vintage: listed?.vintage }, ...(listed ? [listed] : [])];
  const wines: Array<{ result: ConsumerAffinityResult; type: string | null | undefined; named: Named207[] }> = raw.kind === 'verified' ? [{ result: verified(), type, named: listed ? [listed] : [] }] : raw.kind === 'estimate' || raw.kind === 'likely' ? [{ result: storeAffinity139(profile, raw.estimate.attributes), type: raw.estimate.row.type || type, named: called(raw) }]
    : raw.kind === 'range' ? raw.options.map(option => ({ result: storeAffinity139(profile, option.estimate.attributes), type: option.estimate.row.type || type, named: called(option) })) : [];
  const known = wines.flatMap(({ result, type: kind, named }) => { const wine = result.state === 'ready' ? flavourOf206(result.dimensions) : null; return result.state === 'ready' && wine ? [{ mine: result.score, wine, kind, named }] : []; });
  return known.length ? tableOf206(known, own, people, menuVerdictCertain140(raw)) : blank; };
