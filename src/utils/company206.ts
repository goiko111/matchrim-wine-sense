// 206: wine is ordered for two, and the app only knew the taste of one: at a table it put first what the person liked, and whoever was
// with them drank what there was. A person is added in ten seconds with what anybody knows of someone they drink with (what they usually
// ask for and what they cannot stand), or with the link that person sends from their own Matchrim, which brings their real tastes.
// Everything stays on this phone, under the account: it is about somebody who has not been asked.
import { useEffect, useMemo, useState } from 'react';
import { buildMatchrimShareUrl, generateMatchrimCode, normalizeMatchrimProfileForClassifier, type MatchrimProfileLike } from './matchrimPassport';
import { calculateLocalMatchrimAffinity, normalizeWineAttributesForInsight, type WineAttributeInput } from './wineAffinityExplanation';
import { kindOf195, type WineKind195 } from './typeLeaning195';

type Taste206 = MatchrimProfileLike;
/** What somebody usually asks for. The figures are the middle of the wines of each kind in Winerim (57 common ones, read on 29-dec-2026):
 *  the tannin of what has none is never compared. */
export const LIKES206 = [
  { id: 'classic', label: 'Tintos de siempre', hint: 'Rioja, Ribera', words: 'los tintos de siempre', kind: 'tinto', taste: { potente: 4, acidez: 3, dulce: 1.2, tanico: 3.5, afrutado: 3.6 } },
  { id: 'bold', label: 'Tintos con mucho cuerpo', hint: 'Priorat, Toro', words: 'los tintos con mucho cuerpo', kind: 'tinto', taste: { potente: 5, acidez: 3, dulce: 1, tanico: 4.5, afrutado: 3.7 } },
  { id: 'soft', label: 'Tintos suaves', hint: 'Mencía, pinot noir', words: 'los tintos suaves', kind: 'tinto', taste: { potente: 2.8, acidez: 3.7, dulce: 1.3, tanico: 2, afrutado: 3.6 } },
  { id: 'fresh', label: 'Blancos frescos', hint: 'Albariño, verdejo', words: 'los blancos frescos', kind: 'blanco', taste: { potente: 2.7, acidez: 4.2, dulce: 1.1, tanico: 1, afrutado: 4 } },
  { id: 'round', label: 'Blancos con más cuerpo', hint: 'Godello, con barrica', words: 'los blancos con cuerpo', kind: 'blanco', taste: { potente: 3.3, acidez: 3.1, dulce: 1.4, tanico: 1, afrutado: 3 } },
  { id: 'rose', label: 'Rosados', hint: 'Navarra, Provenza', words: 'los rosados', kind: 'rosado', taste: { potente: 2.9, acidez: 3.7, dulce: 1, tanico: 1.5, afrutado: 3.7 } },
  { id: 'bubbles', label: 'Cava y champán', hint: 'Con burbujas', words: 'el cava y el champán', kind: 'espumoso', taste: { potente: 3.1, acidez: 4.2, dulce: 1.2, tanico: 1, afrutado: 3 } },
  { id: 'sweet', label: 'Dulces', hint: 'Moscatel, Pedro Ximénez', words: 'los dulces', kind: 'dulce', taste: { potente: 3.7, acidez: 3, dulce: 4.7, tanico: 1, afrutado: 4 } },
  { id: 'sherry', label: 'Finos y manzanillas', hint: 'Jerez seco', words: 'los finos', kind: 'generoso', taste: { potente: 3, acidez: 3.8, dulce: 0, tanico: 1, afrutado: 1.5 } },
] as const satisfies ReadonlyArray<{ id: string; label: string; hint: string; words: string; kind: WineKind195; taste: Taste206 }>;
/** What they cannot stand: from which figure of the wine on, and what is said of it. */
export const DISLIKES206 = [
  { id: 'rough', label: 'Que raspe', words: 'que raspe', key: 'tanico', from: 3.6, says: 'raspa un poco' },
  { id: 'sour', label: 'Que sea ácido', words: 'lo ácido', key: 'acidez', from: 4, says: 'es bastante ácido' },
  { id: 'sweet', label: 'Que sea dulce', words: 'lo dulce', key: 'dulce', from: 2.5, says: 'tiene dulzor' },
  { id: 'strong', label: 'Que sea muy fuerte', words: 'lo muy fuerte', key: 'potente', from: 4.6, says: 'es muy potente' },
] as const satisfies ReadonlyArray<{ id: string; label: string; words: string; key: keyof Taste206; from: number; says: string }>;
export type Like206 = typeof LIKES206[number]['id'];
export type Dislike206 = typeof DISLIKES206[number]['id'];
export type Person206 = { id: string; name: string; at: number; likes: Like206[]; dislikes: Dislike206[]; /** Their tastes, as their own Matchrim sent them. */ taste: Taste206 | null };
export type Company206 = { people: Person206[]; /** Who is at the table now. */ with: string[]; /** Since when: yesterday's company is not today's. */ since: number };

export const MOST_PEOPLE206 = 8, NAME206 = 24;
const HOURS206 = 8, EVENT = 'matchrim-company206', KEYS = ['potente', 'acidez', 'dulce', 'tanico', 'afrutado'] as const;
const KEY = (owner: string) => `matchrim:company206:${owner}`;
export const tidyName206 = (name: string) => name.replace(/\s+/g, ' ').trim().slice(0, NAME206).trim();
const tasteOf = (value: unknown): Taste206 | null => { if (!value || typeof value !== 'object') return null; const from = value as Record<string, unknown>;
  return KEYS.every(key => typeof from[key] === 'number' && Number.isFinite(from[key]) && (from[key] as number) >= 0 && (from[key] as number) <= 5) ? Object.fromEntries(KEYS.map(key => [key, from[key]])) as unknown as Taste206 : null; };
const personOf = (value: unknown): Person206 | null => { if (!value || typeof value !== 'object') return null; const from = value as Record<string, unknown>;
  const name = typeof from.name === 'string' ? tidyName206(from.name) : '', list = (known: ReadonlyArray<{ id: string }>, given: unknown) => known.filter(item => Array.isArray(given) && given.includes(item.id)).map(item => item.id);
  const person = { id: String(from.id ?? ''), name, at: Number(from.at) || 0, likes: list(LIKES206, from.likes) as Like206[], dislikes: list(DISLIKES206, from.dislikes) as Dislike206[], taste: tasteOf(from.taste) };
  return person.id && name && (person.taste || person.likes.length) ? person : null; };
const none: Company206 = { people: [], with: [], since: 0 };
export const readCompany206 = (owner: string | null | undefined, now = Date.now()): Company206 => { if (!owner) return none;
  try { const kept = JSON.parse(globalThis.localStorage?.getItem(KEY(owner)) || 'null') as { people?: unknown; with?: unknown; since?: unknown } | null; if (!kept || !Array.isArray(kept.people)) return none;
    const people = kept.people.flatMap(item => personOf(item) ?? []).slice(0, MOST_PEOPLE206), since = Number(kept.since) || 0, today = now - since < HOURS206 * 3_600_000 && since <= now + 60_000;
    return { people, with: today && Array.isArray(kept.with) ? people.filter(person => (kept.with as unknown[]).includes(person.id)).map(person => person.id) : [], since }; } catch { return none; } };
const write = (owner: string, company: Company206): boolean => { try { if (company.people.length) globalThis.localStorage.setItem(KEY(owner), JSON.stringify(company)); else globalThis.localStorage.removeItem(KEY(owner)); } catch { return false; }
  if (typeof window !== 'undefined') window.dispatchEvent(new Event(EVENT)); return true; };
/** Adds a person, or changes the one with that id, who sits at the table. False when the phone could not keep it. */
export const savePerson206 = (owner: string, person: Omit<Person206, 'id' | 'at'> & { id?: string }, sits = true, now = Date.now()): string | false => {
  const before = readCompany206(owner, now), id = person.id ?? `p${now.toString(36)}${before.people.length}`, whole = personOf({ ...person, id, at: now }); if (!whole) return false;
  const known = before.people.some(item => item.id === id); if (!known && before.people.length >= MOST_PEOPLE206) return false;
  return write(owner, { people: known ? before.people.map(item => item.id === id ? whole : item) : [...before.people, whole], with: sits && !before.with.includes(id) ? [...before.with, id] : before.with, since: sits ? now : before.since }) && id; };
export const dropPerson206 = (owner: string, id: string) => { const before = readCompany206(owner); return write(owner, { ...before, people: before.people.filter(item => item.id !== id), with: before.with.filter(item => item !== id) }); };
export const sitWith206 = (owner: string, ids: readonly string[], now = Date.now()) => write(owner, { ...readCompany206(owner, now), with: [...ids], since: now });
/** Who the person drinks with, and who of them is at the table now. */
export const useCompany206 = (owner: string | null | undefined) => {
  const [company, setCompany] = useState(() => readCompany206(owner));
  useEffect(() => { const sync = () => setCompany(readCompany206(owner)); sync(); window.addEventListener(EVENT, sync); window.addEventListener('focus', sync); document.addEventListener('visibilitychange', sync); return () => { window.removeEventListener(EVENT, sync); window.removeEventListener('focus', sync); document.removeEventListener('visibilitychange', sync); }; }, [owner]);
  return useMemo(() => ({ people: company.people, seated: company.people.filter(person => company.with.includes(person.id)) }), [company]);
};

/** The flavour of a wine, from what any sheet already compares. Without tannin when it does not apply (a white, a rosé, a sparkling wine: 145). */
export type Flavour206 = Omit<Taste206, 'tanico'> & { tanico: number | null };
export const flavourOf206 = (from: ReadonlyArray<{ key: string; wineValue: number }> | WineAttributeInput | null | undefined): Flavour206 | null => { if (!from) return null;
  if (!Array.isArray(from)) { const read = normalizeWineAttributesForInsight(from as WineAttributeInput); return read && { ...read, tanico: read.tanico || null }; }
  const value = (key: string) => (from as ReadonlyArray<{ key: string; wineValue: number }>).find(item => item.key === key)?.wineValue ?? null, [potente, acidez, dulce, tanico, afrutado] = KEYS.map(value);
  return potente === null || acidez === null || dulce === null || afrutado === null ? null : { potente, acidez, dulce, tanico: tanico || null, afrutado }; };
const compared = (taste: Taste206, wine: Flavour206) => calculateLocalMatchrimAffinity(taste, { scale: 'winerim-0-5', power: wine.potente, acidity: wine.acidez, sweetness: wine.dulce, tannin: wine.tanico ?? taste.tanico, fruity: wine.afrutado } as WineAttributeInput, 'scan-local-rms-0to5-v3');
const KIND_WORDS: Record<WineKind195, string> = { tinto: 'un tinto', blanco: 'un blanco', rosado: 'un rosado', espumoso: 'un espumoso', dulce: 'un dulce', generoso: 'un generoso' };
export type Fit206 = { score: number; /** What gets in the way, as it is told after their name. */ why: string | null };
/** How much a wine goes with somebody. With their own tastes, the same number as on their phone. With what we have been told, the closest of the
 *  things they like, not the middle: who likes Priorat and albariño does not like something in between. By its flavour alone a soft red looks like
 *  a white, so a kind nobody has mentioned stays in «puede que sí», and what they cannot stand, in «no». */
export const fitFor206 = (person: Pick<Person206, 'likes' | 'dislikes' | 'taste'>, wine: Flavour206 | null, type?: string | null): Fit206 | null => { if (!wine) return null;
  const likes = LIKES206.filter(item => person.likes.includes(item.id)), scores = (person.taste ? [person.taste] : likes.map(item => item.taste)).flatMap(taste => compared(taste, wine) ?? []); if (!scores.length) return null;
  const best = Math.max(0, Math.min(100, Math.max(...scores))), usual = (key: keyof Taste206) => Math.max(0, ...likes.map(item => item.taste[key]));
  // Who likes albariño and nothing «ácido» means more than an albariño: what they like never counts as what they cannot stand.
  const hit = DISLIKES206.find(item => person.dislikes.includes(item.id) && (wine[item.key] ?? 0) >= (usual(item.key) >= item.from ? usual(item.key) + .6 : item.from)); if (hit) return { score: Math.min(best, 40), why: hit.says };
  // The type may be a guess: something without tannin is not a red, however much its name says «Reserva».
  const said = kindOf195(type), kind = said === 'tinto' && wine.tanico === null ? null : said ?? (wine.tanico !== null && wine.tanico >= 3 ? 'tinto' : null);
  return !person.taste && kind && !likes.some(item => item.kind === kind || (item.kind === 'dulce' && wine.dulce >= 4)) ? { score: Math.min(best, 55), why: `es ${KIND_WORDS[kind]}` } : { score: best, why: null }; };
export const fitWords206 = (score: number) => score >= 80 ? 'muy de su estilo' : score >= 65 ? 'probablemente le guste' : score >= 45 ? 'puede que sí, puede que no' : 'no es su estilo';

const list = (items: readonly string[], word = 'y') => items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} ${word} ${items[items.length - 1]}`;
/** «a Ana y a ti», «a Ana, a Luis y a ti». */
export const toAll206 = (people: ReadonlyArray<Pick<Person206, 'name'>>) => list([...people.map(person => `a ${person.name}`), 'a ti']);
/** «Le gustan los tintos suaves y los blancos frescos. No le gusta que raspe.» */
export const personWords206 = (person: Pick<Person206, 'likes' | 'dislikes' | 'taste'>): string => person.taste ? 'Con los gustos de su Matchrim.'
  : [`Le gustan ${list(LIKES206.filter(item => person.likes.includes(item.id)).map(item => item.words))}.`, person.dislikes.length ? `No le gusta ${list(DISLIKES206.filter(item => person.dislikes.includes(item.id)).map(item => item.words), 'ni')}.` : ''].filter(Boolean).join(' ');

/** The message with the person's own tastes. The web page of the link rounds them to whole numbers (`v`); `g` brings the tenths, which that page does not look at.
 *  The text carries them too: Messages puts the link in a bubble of its own, and copying the other one brought nothing. */
export const tasteMessage206 = (taste: Taste206): { text: string; url: string } => { const whole = normalizeMatchrimProfileForClassifier(taste), fine = KEYS.map(key => Math.round(Math.max(0, Math.min(5, taste[key])) * 10)).join('-');
  return { text: `Estos son mis gustos de vino: ${fine}. Si tienes Matchrim, copia este mensaje y pégalo en Perfil, en «Con quién bebes»: elegirá vinos que nos gusten a los dos.`,
    url: `${buildMatchrimShareUrl(whole, generateMatchrimCode(whole))}&g=${fine}` }; };
/** The tastes that come in a message or a link of Matchrim, or null when there are none. */
export const readTaste206 = (text: string): Taste206 | null => { const link = /usar-matchrim\/?\?([^\s"'<>]+)/i.exec(text.replace(/&amp;/g, '&'));
  const tenths = (given: string | null | undefined) => { const fine = (given ?? '').split('-').map(Number); return /^\d{1,2}(-\d{1,2}){4}$/.test(given ?? '') && fine.every(value => value <= 50) ? Object.fromEntries(KEYS.map((key, at) => [key, fine[at] / 10])) as unknown as Taste206 : null; };
  if (!link) return tenths(/gustos de vino: (\d{1,2}(?:-\d{1,2}){4})\b/i.exec(text)?.[1]);
  const values = new URLSearchParams(link[1].replace(/[).,;»”]+$/, '')), whole = values.get('v') ?? '', exact = tenths(values.get('g')); if (exact) return exact;
  return /^[0-5]{5}$/.test(whole) ? Object.fromEntries(KEYS.map((key, at) => [key, Number(whole[at])])) as unknown as Taste206 : null; };

/** How a wine stands for the whole table: the one who would enjoy it least decides, and between equals, the rest. */
export const tableRank206 = (scores: readonly number[]) => Math.min(...scores) + scores.reduce((sum, score) => sum + score, 0) / scores.length / 1000;
