// 199: the search only knew Winerim's wines. Whoever has two hundred saved could not find one of them, nor see in the shop
// that the bottle in front is the one they did not like. What the person has comes first.
import { marks202, opinion202 } from './ownScore202';
import { WORDS202 } from './ownShow202';
import { yearApart203 } from './yearApart203';

export interface Found199 { id: string; name: string; producer: string | null; vintage: number | null; region: string | null; grape_varieties: string[] | null; rating: 'love' | 'ok' | 'not_for_me' | null; status: 'collection' | 'wishlist' | 'tasted'; quantity: number | null; kind?: string | null;
  /** 202: «Me gustó» and their number, with the day of each, read on their own; a wine kept on the phone brings all its details. */ liked?: string | null; score?: unknown; said?: string | null; day?: string | null; place_details?: unknown }
const fold = (value: unknown) => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const EMPTY = new Set(['de', 'del', 'la', 'el', 'los', 'las', 'y', 'vino', 'vinos', 'mi', 'mis']);
const bottles = (wine: Found199) => wine.status === 'collection' ? wine.quantity ?? 1 : 0;
// 203: typed in a hurry in a shop, «reserba», «resreva» or «ardansa» found none of the person's own wines, and the one they did not like was there.
const sounds = new Map<string, string>(); // each word once: with 1,200 wines they are the same few hundred words at every letter
const sound = (word: string): string => { let said = sounds.get(word); if (said === undefined) { said = word.replace(/h/g, '').replace(/v/g, 'b').replace(/c(?=[ei])|z/g, 's').replace(/ll/g, 'y').replace(/([b-df-hj-np-tv-z])\1/g, '$1'); if (sounds.size > 5000) sounds.clear(); sounds.set(word, said); } return said; };
/** One letter wrong, missing, repeated or changed of place, in a word written whole. Only in long ones: «luna» is not «lana», nor «barolo» a Barroso. */
const slip = (word: string, meant: string): boolean => { if (word.length < 7 || word[0] !== meant[0] || Math.abs(word.length - meant.length) > 1 || /\d/.test(word + meant)) return false; let at = 0; while (at < word.length && word[at] === meant[at]) at += 1;
  const rest = word.slice(at), other = meant.slice(at); return rest.slice(1) === other.slice(1) || rest.slice(1) === other || rest === other.slice(1) || (rest[0] === other[1] && rest[1] === other[0] && rest.slice(2) === other.slice(2)); };
const heard = (text: string, word: string): boolean => { const said = sound(word); return text.split(' ').some(meant => { const other = sound(meant); return (said.length >= 4 && other.startsWith(said)) || slip(said, other); }); };
/** Every word typed begins a word of the wine: name, winery, year, zone, grape or kind. The ones that begin like it first.
 *  203: and only when there is none, the year apart from the name, the slips of whoever types in a hurry, and the same wine of another year (each line says its own). */
export const findMine199 = (wines: readonly Found199[], query: string): Found199[] => { const found = findWritten199(wines, query); if (found.length || fold(query).length < 4) return found;
  const apart = yearApart203(query), whole = apart === query ? found : findWritten199(wines, apart); if (whole.length) return whole;
  const words = fold(apart).split(' ').filter(word => word && !EMPTY.has(word)), years = words.filter(word => YEAR.test(word)), names = words.filter(word => !YEAR.test(word)); if (!names.length) return [];
  const near = wines.filter(wine => { const text = ` ${textOf(wine)}`; return names.every(word => text.includes(` ${word}`) || heard(text, word)); }), same = near.filter(wine => years.every(year => String(wine.vintage ?? '') === year));
  // «reserva 2018» or «rioja 2001» are no reason to bring every one of theirs: another year counts only for a wine asked for by its name or winery.
  const other = near.filter(wine => { const text = ` ${fold(wine.name)} ${fold(wine.producer)}`; return names.some(word => !KIND203.test(word) && (text.includes(` ${word}`) || heard(text, word))); });
  return [...(same.length ? same : other.length <= 6 ? other : [])].sort(byUse); };
const KIND203 = /^(?:tint[oa]s?|blanc[oa]s?|rosad[oa]s?|espumosos?|cava|reservas?|gran|crianza|joven|roble|rioja|ribera|rueda)$/;
const YEAR = /^(?:19[5-9]|20[0-4])\d$/, texts203 = new WeakMap<Found199, string>();
const textOf = (wine: Found199): string => { let text = texts203.get(wine); if (text === undefined) { text = `${fold(wine.name)} ${fold(wine.producer)} ${wine.vintage ?? ''} ${fold(wine.region)} ${(wine.grape_varieties ?? []).map(fold).join(' ')} ${fold(wine.kind)}`; texts203.set(wine, text); } return text; };
const byUse = (a: Found199, b: Found199) => Math.min(1, bottles(b)) - Math.min(1, bottles(a)) || Number(Boolean(b.rating)) - Number(Boolean(a.rating)) || a.name.localeCompare(b.name, 'es') || (b.vintage ?? 0) - (a.vintage ?? 0);
const findWritten199 = (wines: readonly Found199[], query: string): Found199[] => { const asked = fold(query), all = asked.split(' ').filter(Boolean), words = all.filter(word => !EMPTY.has(word)); if (asked.length < 2 || !words.length) return [];
  return wines.flatMap(wine => { const name = fold(wine.name), text = ` ${textOf(wine)}`;
    return words.every(word => text.includes(` ${word}`)) ? [{ wine, rank: name.startsWith(asked) ? 0 : words.every(word => ` ${name}`.includes(` ${word}`)) ? 1 : 2 }] : []; })
    .sort((a, b) => a.rank - b.rank || byUse(a.wine, b.wine)).map(item => item.wine); };
const said202 = (wine: Found199) => { const own = opinion202({ rating: wine.rating, place_details: wine.place_details ?? marks202(wine) }); return own.score ? `Tu nota es ${own.score.value}` : own.state && WORDS202[own.state]; };
/** What the person has to do with it, in one line. */
export const mineLine199 = (wine: Found199): string => { const count = bottles(wine); return [count > 0 ? `${count} ${count === 1 ? 'botella' : 'botellas'} en casa` : wine.status === 'collection' ? 'Sin botellas en casa' : '', wine.rating ? said202(wine) : wine.status === 'wishlist' ? 'Por probar' : wine.status === 'tasted' ? 'Probado, sin valorar' : ''].filter(Boolean).join(' · '); };
export const mineRoute199 = (wine: Found199): string => `/my-wines/${wine.status}`;
