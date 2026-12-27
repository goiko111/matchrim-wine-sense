// 199: whoever comes from Vivino, from CellarTracker or from a spreadsheet had to add their wines one by one. The file is
// read on the phone; nothing is saved until the person has seen what was understood.
import type { Json } from '@/integrations/supabase/types';
import { joined202, ratingOfState202, stateOfScore202, written202, type Opinion202, type State202 } from './ownScore202';
import { sameWinery191 } from './storeListing139';
import { kindOf195, type WineKind195 } from './typeLeaning195';
import { COUNTRY_NAMES } from './wineFormatters';
import { readZip199 } from './unzip199';

export const FIELDS199 = ['name', 'producer', 'vintage', 'rating', 'note', 'quantity', 'region', 'country', 'grapes', 'type', 'date', 'place', 'price', 'where', 'favorite', 'wished', 'own'] as const;
export type Field199 = typeof FIELDS199[number];
export type Rating199 = 'love' | 'ok' | 'not_for_me';
export type Where199 = 'collection' | 'wishlist' | 'tasted';
export type Table199 = { file: string; headers: string[]; rows: string[][] };
/** Which column holds each thing; several for the note. */
export type Columns199 = Partial<Record<Field199, number[]>>;
export type Draft199 = { name: string; producer: string | null; vintage: number | null; rating: Rating199 | null; note: string | null; quantity: number | null; region: string | null; country: string | null;
  grapes: string[]; type: WineKind195 | null; date: string | null; place: string | null; price: number | null; where: Where199 | null; favorite: boolean;
  /** 202: only when there is something that `rating` does not say: «Me gustó», or the person's own number from this app's file. */
  own?: Opinion202 };

const fold = (value: unknown) => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const tidy = (value: string | undefined, max: number) => Array.from(value ?? '').map(char => { const code = char.charCodeAt(0); return (code < 32 && code !== 10) || (code >= 127 && code <= 159) || (code >= 0x202a && code <= 0x202e) || (code >= 0x2066 && code <= 0x2069) ? ' ' : char; }).join('').replace(/[ \t]+/g, ' ').trim().slice(0, max);

// This app's own file puts an apostrophe before what a spreadsheet would run as a formula (cell191).
const plain = (value: string | undefined, max: number) => tidy(value, max).replace(/^'(?=[=+\-@])/, '');

/** UTF-8, the UTF-16 Excel writes, or the old Western one CellarTracker uses. */
export const decode199 = (bytes: Uint8Array): string => { const [a, b] = bytes;
  if (a === 0xff && b === 0xfe) return new TextDecoder('utf-16le').decode(bytes); if (a === 0xfe && b === 0xff) return new TextDecoder('utf-16be').decode(bytes);
  try { return new TextDecoder('utf-8', { fatal: true }).decode(bytes); } catch { return new TextDecoder('windows-1252').decode(bytes); } };
const cells = (text: string, cut: string): string[][] => { const rows: string[][] = []; let row: string[] = [], cell = '', quoted = false;
  for (let i = 0; i < text.length; i += 1) { const char = text[i];
    if (quoted) { if (char === '"') { if (text[i + 1] === '"') { cell += '"'; i += 1; } else quoted = false; } else cell += char; continue; }
    if (char === '"' && !cell.trim()) { quoted = true; cell = ''; } else if (char === cut) { row.push(cell); cell = ''; } else if (char === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; } else if (char !== '\r') cell += char; }
  if (cell || row.length) { row.push(cell); rows.push(row); } return rows.filter(item => item.some(value => value.trim())); };
/** The cut that gives the most even columns. */
const cutOf = (text: string): string => { const best = [';', ',', '\t', '|'].map(cut => { const widths = new Map<number, number>(); for (const row of cells(text, cut).slice(0, 24)) widths.set(row.length, (widths.get(row.length) ?? 0) + 1);
  return { cut, score: Math.max(0, ...[...widths].map(([width, times]) => width < 2 ? 0 : times * 100 + width)) }; }).sort((a, b) => b.score - a.score)[0]; return best.score ? best.cut : '\u0000'; };
/** The names of the columns are not always on the first line: a sheet may start with its title. */
export const table199 = (file: string, text: string): Table199 | null => { const clean = text.replace(/^\uFEFF/, '').replace(/^sep=(.)\r?\n/i, ''), rows = cells(clean, cutOf(clean.slice(0, 20_000))), first = rows.slice(0, 12);
  const said = first.map(row => row.filter(value => KNOWN.has(headOf(value))).length), most = Math.max(0, ...said), filled = first.map(row => row.filter(value => value.trim()).length), wide = Math.max(0, ...filled);
  const at = most ? said.indexOf(most) : wide > 1 ? filled.findIndex(count => count > 1) : 0; if (rows.length < at + 2) return null;
  return { file, headers: rows[at].map(value => tidy(value, 60)), rows: rows.slice(at + 1) }; };

// What each column is called in Vivino, CellarTracker, this app's own file and the usual spreadsheets.
const NAMES: Record<Field199, string[]> = {
  name: ['vino', 'wine name', 'wine', 'nombre del vino', 'nombre', 'name', 'vin', 'nome', 'weinname', 'wein', 'etiqueta', 'title', 'titulo'],
  producer: ['bodega', 'winery', 'producer', 'productor', 'producteur', 'domaine', 'cantina', 'produttore', 'weingut', 'winemaker', 'marca', 'elaborador'],
  vintage: ['anada', 'vintage', 'year', 'ano', 'cosecha', 'millesime', 'annata', 'jahrgang'],
  rating: ['valoracion', 'your rating', 'my rating', 'mi valoracion', 'puntuacion', 'my score', 'score', 'rating', 'puntos', 'points', 'estrellas', 'stars', 'my'],
  note: ['mi nota', 'your review', 'personal note', 'cellar note', 'my review', 'review', 'my notes', 'tasting notes', 'tasting note', 'notas', 'notas de cata', 'nota', 'comentario', 'comentarios', 'notes', 'note', 'opinion', 'comments', 'commentaire', 'consumption note'],
  quantity: ['botellas', 'user cellar count', 'quantity', 'cantidad', 'unidades', 'bottles', 'stock', 'qty', 'existencias', 'quantite'],
  region: ['zona', 'denominacion de origen', 'denominacion', 'd o', 'appellation', 'region', 'subregion', 'sub region', 'origen', 'locale'],
  country: ['pais', 'country', 'pays', 'paese', 'land'],
  grapes: ['uvas', 'uva', 'variedades', 'variedad', 'grapes', 'grape', 'grape varieties', 'varietal', 'master varietal', 'cepage'],
  type: ['tipo', 'wine type', 'type', 'color', 'colour', 'category', 'tipo de vino'],
  date: ['fecha', 'scan date', 'consumed', 'consumption date', 'date consumed', 'fecha de consumo', 'review date', 'tasting date', 'date'],
  place: ['lugar', 'sitio', 'restaurante'],
  price: ['precio', 'purchase price', 'price', 'coste', 'cost'],
  where: ['donde esta', 'estado', 'status'],
  favorite: ['favorito', 'favourite', 'favorite'],
  wished: ['wishlisted date', 'wishlist date', 'wishlisted'],
  // 202: this app's own file only (SCORE202): the scores of the others are read on their scale and give one of the four states. Their number
  // is not kept as the person's: an 88 is a good wine on the scale of the guides and a loved one here.
  own: ['mi puntuacion 0 100'],
};
const KNOWN = new Set(Object.values(NAMES).flat());
const numeric = (value: string | undefined) => { const text = (value ?? '').trim().replace(/\s?(?:\/\s?\d+|pts?|puntos|points|★|€|eur)\.?$/i, '').replace(',', '.'); return /^\d+(?:\.\d+)?$/.test(text) ? Number(text) : null; };
// «MyScore», «ConsumptionNote»: CellarTracker writes its columns in one word.
const headOf = (value: string) => fold(value.replace(/([a-z])([A-Z])/g, '$1 $2')), headsOf = (table: Table199) => table.headers.map(headOf);
// «92-94», «92+»: how some people write a score.
const scoreOf = (value: string | undefined) => { const range = /^\s*(\d{2,3})\s*(?:[-–]\s*(\d{2,3})|\+)\s*$/.exec(value ?? ''); return range ? (Number(range[1]) + Number(range[2] ?? range[1])) / 2 : numeric(value); };
const column = (table: Table199, index: number) => table.rows.slice(0, 400).map(row => row[index] ?? '').filter(value => value.trim());
export const columns199 = (table: Table199): Columns199 => { const heads = headsOf(table), out: Columns199 = {}, taken = new Set<number>();
  for (const field of FIELDS199) { const found = NAMES[field].flatMap(name => heads.flatMap((head, index) => head === name && !taken.has(index) && column(table, index).length ? [index] : []));
    // «Nota» is a score in some spreadsheets and a comment in others: its own values say which.
    const fit = field === 'note' ? found.filter(index => !column(table, index).every(value => numeric(value) !== null)) : found; if (!fit.length) continue;
    out[field] = field === 'note' ? fit : [fit[0]]; for (const index of out[field]!) taken.add(index); }
  if (!out.rating) { const index = heads.findIndex((head, at) => head === 'nota' && !taken.has(at) && column(table, at).length > 0); if (index >= 0) out.rating = [index]; }
  return out; };

/** Five stars, ten, twenty or a hundred: the highest of the column says which. */
export const scale199 = (table: Table199, columns: Columns199): 5 | 10 | 20 | 100 => { const index = columns.rating?.[0]; if (index === undefined) return 5; if (/^(?:your rating|estrellas|stars)$/.test(fold(table.headers[index]))) return 5;
  const most = table.rows.reduce((high, row) => Math.max(high, scoreOf(row[index]) ?? 0), 0); return most <= 5 ? 5 : most <= 10 ? 10 : most <= 20 ? 20 : 100; };
/** 202: the upper half of what used to be «Correcto» (three stars and a half, a 7, a 14, an 85) is «Me gustó». */
const stateOf = (value: string | undefined, scale: 5 | 10 | 20 | 100): State202 | null => { const text = fold(value); if (!text) return null;
  if (/^(?:me encanto|love|loved)$/.test(text)) return 'love'; if (text === 'me gusto') return 'liked'; if (/^(?:correcto|ok)$/.test(text)) return 'ok'; if (/^(?:no me gusto|not for me|no)$/.test(text)) return 'not_for_me';
  const number = scoreOf(value); if (!number || number > scale) return null; const stars = scale === 100 ? (number - 50) / 10 : number / (scale / 5); return stars >= 4 ? 'love' : stars >= 3.5 ? 'liked' : stars >= 3 ? 'ok' : 'not_for_me'; };
// 202: the number says the state too: if the file was touched by hand and they disagree, the number holds.
const ownOf = (score: string | undefined, state: State202 | null): Opinion202 | null => { const value = numeric(score);
  if (value !== null && value <= 100) return { state: stateOfScore202(Math.round(value)), score: { value: Math.round(value), at: null, estimate: null } };
  return state === 'liked' ? { state, score: null } : null; };
const yearOf = (value: string | undefined, now: number): number | null => { const year = Number(/(?:^|\D)((?:19|20)\d{2})(?!\d)/.exec((value ?? '').trim().slice(0, 24))?.[1] ?? 0); return year >= 1900 && year <= now ? year : null; };
const real = (year: number, month: number, day: number) => { const at = new Date(Date.UTC(year, month - 1, day)); return year >= 1900 && at.getUTCMonth() === month - 1 && at.getUTCDate() === day && at.getTime() < Date.now() + 86_400_000 ? at.toISOString() : null; };
const MONTHS = [['ene', 'jan'], ['feb'], ['mar'], ['abr', 'apr'], ['may'], ['jun'], ['jul'], ['ago', 'aug'], ['sep', 'set'], ['oct'], ['nov'], ['dic', 'dec']];
const full = (year: string) => year.length === 4 ? Number(year) : 2000 + Number(year) <= new Date().getFullYear() ? 2000 + Number(year) : 1900 + Number(year), SLASHED = /^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4}|\d{2})(?!\d)/;
/** The day, kept as the app keeps a day picked by hand (midnight, Greenwich). `monthFirst`: the American way. */
const dayOf = (value: string | undefined, monthFirst: boolean): string | null => { const text = (value ?? '').trim(); let part = /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/.exec(text); if (part) return real(Number(part[1]), Number(part[2]), Number(part[3]));
  part = SLASHED.exec(text); if (part) { const [one, two] = [Number(part[1]), Number(part[2])]; return monthFirst ? real(full(part[3]), one, two) : real(full(part[3]), two, one); }
  // «3 de mayo de 2021», «03-may-21», «May 3, 2021».
  const said = fold(text), day = /^(\d{1,2}) (?:de )?([a-z]{3,}) (?:de |del )?(\d{4}|\d{2})(?!\d)/.exec(said), other = day ? null : /^([a-z]{3,}) (\d{1,2}) (\d{4})(?!\d)/.exec(said), written = day ? [day[1], day[2], day[3]] : other ? [other[2], other[1], other[3]] : null; if (!written) return null;
  const month = MONTHS.findIndex(names => names.includes(written[1].slice(0, 3))); return month < 0 ? null : real(full(written[2]), month + 1, Number(written[0])); };
const monthFirst = (table: Table199, columns: Columns199) => { const index = columns.date?.[0]; if (index === undefined) return false; const parts = column(table, index).flatMap(value => { const part = SLASHED.exec(value.trim()); return part ? [[Number(part[1]), Number(part[2])]] : []; });
  return parts.some(part => part[0] > 12) ? false : parts.some(part => part[1] > 12) ? true : table.headers.some(head => /^iwine$/i.test(head)); };
let english: Map<string, string> | null = null;
const countryOf = (value: string | undefined): string | null => { const text = tidy(value, 80), key = fold(text); if (!key || /^(?:unknown|n a)$/.test(key)) return null;
  if (!english) { english = new Map([['usa', 'US'], ['u s a', 'US'], ['england', 'GB'], ['uk', 'GB']]); let names: Intl.DisplayNames | null = null; try { names = new Intl.DisplayNames(['en'], { type: 'region' }); } catch { /* only the Spanish names */ }
    for (const [code, name] of Object.entries(COUNTRY_NAMES)) { english.set(fold(name), code); english.set(fold(code), code); try { const other = names?.of(code); if (other) english.set(fold(other), code); } catch { /* that one stays as written */ } } }
  return english.get(key) ?? text; };
// «TOTAL;;5» at the end of a sheet is not a wine.
const SUM = /^(?:sub ?total(?:es)?|total(?:es)?|suma|sum|grand total|total (?:general|de )?(?:botellas|vinos|bottles|wines|bodega)?)$/;
const blank = (value: string) => /^(?:unknown|n\/?a|none|-|—)$/i.test(value) ? '' : value;
const WHERE: Record<string, Where199> = { 'en bodega': 'collection', 'por probar': 'wishlist', probado: 'tasted' };

/** One line of the file, understood. Null without a name. `rows` of a cellar kept bottle by bottle count one each. */
export const drafts199 = (table: Table199, columns: Columns199 = columns199(table), now = new Date().getFullYear()): Draft199[] => {
  const scale = scale199(table, columns), american = monthFirst(table, columns), heads = headsOf(table), currency = heads.findIndex(head => /currency|moneda|divisa/.test(head));
  // A list of tastings or of bottles already drunk: none of them is at home, whatever it counts.
  const drunk = columns.date !== undefined && /consum|tasting|cata/.test(heads[columns.date[0]]), notes = heads.some(head => /^(?:i note|tasting notes?|tasting date)$/.test(head)), single = heads.includes('i wine') && !columns.quantity && !drunk && !notes;
  return table.rows.flatMap(row => { const at = (field: Field199) => { const index = columns[field]?.[0]; return index === undefined ? undefined : row[index]; }, text = (field: Field199, max: number) => blank(plain(at(field), max).replace(/\n+/g, ' ')) || null;
    const name = text('name', 200) ?? text('producer', 200); if (!name || (SUM.test(fold(name)) && !at('vintage')?.trim() && (!text('name', 200) || !text('producer', 160)))) return [];
    const note = [...new Set((columns.note ?? []).map(index => plain(row[index], 1000)).filter(Boolean))].join('\n').slice(0, 1000) || null, state = stateOf(at('rating'), scale), own = ownOf(at('own'), state), rating = ratingOfState202(own ? own.state : state), count = single ? 1 : numeric(at('quantity'));
    const quantity = count !== null && count > 0 ? Math.min(999, Math.round(count)) || 1 : null, price = currency >= 0 && !/^(?:eur|€)$/i.test((row[currency] ?? '').trim()) ? null : numeric(at('price')), grapes = text('grapes', 200);
    const past = drunk && Boolean(at('date')?.trim()), where = WHERE[fold(at('where'))] ?? (quantity && !past ? 'collection' : past || rating || note ? 'tasted' : columns.wished && at('wished')?.trim() ? 'wishlist' : null);
    return [{ name, producer: text('name', 200) ? text('producer', 160) : null, vintage: yearOf(at('vintage'), now), rating, note, quantity: where === 'collection' ? quantity ?? 1 : null, region: text('region', 120), country: countryOf(at('country')),
      grapes: grapes ? grapes.split(/[,;/]/).map(grape => grape.replace(/\bblend\b/i, '').trim()).filter(Boolean).slice(0, 12) : [], type: kindOf195(at('type')), date: rating || where === 'tasted' ? dayOf(at('date'), american) : null, place: text('place', 240),
      price: price && price < 100_000 ? price : null, where, favorite: /^(?:si|yes|true|1|x)$/.test(fold(at('favorite'))), ...(own ? { own } : {}) }]; }); };

const opinionOf = (draft: Draft199): Opinion202 => draft.own ?? { state: draft.rating, score: null };
const keyOf = (wine: { name: string; vintage: number | null }) => `${fold(wine.name).replace(/ /g, '') || wine.name.trim().toLowerCase()}|${wine.vintage ?? ''}`;
const sameHouse = (one: string | null | undefined, other: string | null | undefined) => !fold(one) || !fold(other) || fold(one) === fold(other) || sameWinery191(one!, other!);
/** The same wine in several lines or files is one: bottles add up inside a file, and nothing said of it is lost. */
export const merge199 = (files: readonly Draft199[][]): Draft199[] => { const all = new Map<string, Array<Draft199 & { from: number }>>(), out: Array<Draft199 & { from: number }> = [];
  files.forEach((drafts, from) => { for (const draft of drafts) { const list = all.get(keyOf(draft)) ?? [], had = list.find(item => sameHouse(item.producer, draft.producer));
    if (!had) { const fresh = { ...draft, from }; list.push(fresh); all.set(keyOf(draft), list); out.push(fresh); continue; }
    const quantity = had.quantity && draft.quantity ? had.from === from ? had.quantity + draft.quantity : Math.max(had.quantity, draft.quantity) : had.quantity ?? draft.quantity;
    const later = (draft.date ?? '') > (had.date ?? ''), [first, second] = later ? [draft, had] : [had, draft], note = [first.note, second.note].filter((value, index, both) => value && both.indexOf(value) === index).join('\n').slice(0, 1000) || null;
    // 202: «Me gustó» and the number go with the rating that stays.
    const said = joined202(opinionOf(first), opinionOf(second)); if (said.score || said.state === 'liked') had.own = said; else delete had.own;
    Object.assign(had, { producer: had.producer ?? draft.producer, rating: ratingOfState202(said.state), note, quantity: quantity ? Math.min(999, quantity) : null, region: had.region ?? draft.region, country: had.country ?? draft.country, grapes: had.grapes.length ? had.grapes : draft.grapes,
      type: had.type ?? draft.type, date: first.date ?? second.date, place: first.place ?? second.place, price: had.price ?? draft.price, favorite: had.favorite || draft.favorite,
      where: quantity ? 'collection' : [had.where, draft.where].includes('tasted') ? 'tasted' : had.where ?? draft.where }); } });
  return out.map(({ from: _from, ...draft }) => draft); };

export type Mine199 = { name: string; producer: string | null; vintage: number | null };
/** The ones the person already has stay as they are: only the others are brought. */
export const fresh199 = (drafts: readonly Draft199[], mine: readonly Mine199[]): { fresh: Draft199[]; had: number } => { const all = new Map<string, Mine199[]>(); for (const wine of mine) all.set(keyOf(wine), [...all.get(keyOf(wine)) ?? [], wine]);
  const fresh = drafts.filter(draft => !(all.get(keyOf(draft)) ?? []).some(wine => sameHouse(wine.producer, draft.producer))); return { fresh, had: drafts.length - fresh.length }; };

/** What is saved. Never flavour data and never the taste profile: only what the person's file says. `id`: which time it was, to take it back whole. */
export const row199 = (draft: Draft199, userId: string, where: Where199, at: string, id: string) => ({ user_id: userId, name: draft.name, producer: draft.producer, vintage: draft.vintage, region: draft.region, country: draft.country, grape_varieties: draft.grapes.length ? draft.grapes : null,
  status: where, quantity: where === 'collection' ? draft.quantity ?? 1 : null, rating: draft.rating, personal_note: draft.note, consumption_date: draft.date, consumption_place: draft.place, price: draft.price, is_favorite: draft.favorite,
  matchrim_affinity: null, sensory_attributes: null, use_for_profile_training: false, created_at: draft.date ?? at, place_details: { source: 'file_import199', import199: id, ...(draft.type ? { wine_type: draft.type } : {}),
    ...(draft.own ? written202({ ...draft.own, score: draft.own.score && { ...draft.own.score, at: draft.own.score.at ?? draft.date ?? at } }) : {}) } as Json });

export const MOST199 = 5000;
export type ReadFile199 = { ok: true; tables: Table199[] } | { ok: false; why: 'empty' | 'excel' | 'zip' | 'big' };
const WANTED = /\.(?:csv|tsv|txt)$/i;
export const readFiles199 = async (files: ReadonlyArray<{ name: string; size: number; arrayBuffer: () => Promise<ArrayBuffer> }>): Promise<ReadFile199> => { const tables: Table199[] = [];
  for (const file of files) { if (file.size > 20_000_000) return { ok: false, why: 'big' }; const bytes = new Uint8Array(await file.arrayBuffer()), zipped = bytes[0] === 0x50 && bytes[1] === 0x4b;
    if (/\.(?:xlsx?|numbers|ods)$/i.test(file.name) || (bytes[0] === 0xd0 && bytes[1] === 0xcf)) return { ok: false, why: 'excel' };
    let inside: Array<{ name: string; bytes: Uint8Array }>; try { inside = zipped ? await readZip199(bytes, name => WANTED.test(name) && !/(?:^|\/)(?:__MACOSX|\.)/.test(name)) : [{ name: file.name, bytes }]; } catch { return { ok: false, why: 'zip' }; }
    for (const item of inside) { const table = table199(item.name.split('/').pop() ?? item.name, decode199(item.bytes)); if (table) tables.push(table); } }
  return tables.length ? { ok: true, tables } : { ok: false, why: 'empty' }; };
/** Of a Vivino download, only the lists of wines (it brings prices and other things too). */
export const winesIn199 = (tables: readonly Table199[]) => { const good = tables.filter(table => columns199(table).name); return good.length ? good : tables.slice(0, 1); };
