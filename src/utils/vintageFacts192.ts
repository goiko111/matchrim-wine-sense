import { estimateListing139, searchStore139 } from './storeListing139';
import { isCoded192, nameKey192 } from './storeName192';
import { loadVintages192, yearLine192 } from './sameWine192';
import { loadWinerimDetail142 } from './winerimDetail142';

// 192 (finding 6 of the iPhone QA): «Roda I Reserva 2016 y 2019, ¿en qué se diferencian y cuál abro antes?» got a
// generic answer although Winerim holds both sheets. When a question names a wine and one to three vintages, what
// Winerim says of those vintages goes with it. Public data only; without it the question is sent as before.
const LEAD = /^(?:.*[¿?¡!.:;,]\s*)?(?:(?:hola|oye|tengo|tenemos|compr[eé]|me han regalado|qu[eé] tal|c[oó]mo (?:est[aá]|es)|qu[eé] diferencias? hay entre|qu[eé] diferencias? (?:tiene|tienen)|diferencias? entre|qu[eé] (?:me )?(?:dices|opinas|sabes) (?:de|del|sobre)|cu[aá]l (?:abro|bebo) antes|compara|comparar|abro|abrir|abrimos|bebo|beber|guardo|guardar|cu[aá]ndo|si|ya|puedo|deber[ií]a|es mejor|mejor|antes|fue|es|era|buen[oa]?s?|mal[oa]s?|entre|de|del|sobre|la|el|los|las|un|una|unos|unas|dos|tres|botellas?|vinos?|a[nñ]adas?|cosechas?|y|o|con|para)\s+)*/i;
// What asks about no wine in particular: a colour, an occasion, a region.
const NOT_A_WINE = /^(?:(?:un|una|el|la)\s+)?(?:vinos?|tintos?|blancos?|rosados?|cavas?|champ[aá]n|champagne|espumosos?|regalos?|presupuesto|alguien|buen[oa]?s?|mal[oa]s?|mejor|peor|a[nñ]os?|cosecha|general|rioja|ribera(?: del? duero)?|rueda|priorat|toro|bierzo|r[ií]as baixas|jerez|burdeos|borgo[nñ]a|pened[eè]s|navarra|jumilla|somontano|espa[nñ]a|francia|italia|portugal)$/i;
const SENTENCE = /^(?:qu[eé]|c[oó]mo|cu[aá]l|cu[aá]ndo|dame|busco|quiero|necesito|recomi[eé]nda(?:me)?|regalo|merece|est[aá])\s/i;
export const vintageQuestion192 = (question: string, now = new Date().getFullYear()): { names: string[]; years: string[] } | null => {
  const YEAR = /\b(?:19[5-9]\d|20[0-4]\d)\b/, years = [...new Set([...question.matchAll(new RegExp(YEAR, 'g'))].map(match => match[0]))].filter(year => Number(year) <= now); if (!years.length || years.length > 3) return null;
  const tail = (text: string) => { let left = text, before; do { before = left; left = left.replace(/[\s,;:(«"]+(?:una?|uno|otra|otro|de|del|la|el|los|las|y|o|en|son|es|fue|a[nñ]adas?|cosechas?)?[\s,;:(«"]*$/i, ''); } while (left !== before && left); return left; };
  const tidy = (text: string) => text.replace(/[«»"“”¿?¡!()]/g, ' ').replace(/\s+/g, ' ').trim();
  const before = tail(question.slice(0, question.search(YEAR))), after = question.replace(/^[\s\S]*\b(?:19[5-9]\d|20[0-4]\d)\b/, '').match(/^\s*(?:de|del|en)\s+([^?.,;]+)/i)?.[1] ?? '';
  // The name goes before the year; «¿el 2016 o el 2019 de Roda I Reserva?» puts it after. What is left over in front of
  // the name is not guessed: two or three readings are offered and only one that Winerim has word for word counts.
  const lead = tidy(before.replace(LEAD, '')), parts = lead.split(/\s(?:un|una|el|la|al|del)\s/i);
  const names = [lead, parts.length > 1 ? tidy(lead.slice(parts[0].length).replace(/^\s\S+\s/, '')) : '', parts.length > 2 ? parts[parts.length - 1] : '', tidy(after)]
    .filter((name, index, all) => name.length >= 4 && name.split(' ').length <= 8 && !NOT_A_WINE.test(name) && !SENTENCE.test(name) && all.indexOf(name) === index).slice(0, 3);
  return names.length ? { names, years } : null; };
// «Viña Ardanza 2017»: the store has several wines that start so, but one alone of that year.
const onlyOne = async (asked: { names: string[]; years: string[] }, signal?: AbortSignal) => { const name = nameKey192({ name: asked.names[asked.names.length - 1], subname: null });
  const rows = (await searchStore139(name, signal)).filter(row => asked.years.includes(String(row.vintage ?? '')) && ` ${nameKey192(row)} `.startsWith(` ${name} `) && !isCoded192(row));
  return rows.length && new Set(rows.map(row => `${nameKey192(row)}|${row.winery}`)).size === 1 ? rows[0] : null; };
export const vintageFacts192 = async (question: string, signal?: AbortSignal, wait = 7000): Promise<string> => {
  const asked = vintageQuestion192(question); if (!asked) return '';
  const read = async () => { const matches = await Promise.all(asked.names.map(name => estimateListing139({ name, vintage: asked.years[0] }, signal).catch(() => null)));
    const match = matches.find(item => item?.kind === 'exact');
    const wine = match?.kind === 'exact' ? match.estimate.row : await onlyOne(asked, signal); if (!wine) return '';
    const rows = await loadVintages192(wine, signal);
    const lines = await Promise.all(asked.years.map(async year => { const row = rows.find(item => String(item.vintage) === year), detail = row ? await loadWinerimDetail142(row.id!, row.slugname!) : null;
      if (!detail || (detail.vintage && detail.vintage !== year)) return `- ${year}: Winerim no tiene ficha de esta añada.`;
      return `- ${year}: ${[detail.drink, detail.alcohol, yearLine192(detail, wine.name ?? '', year)].filter(Boolean).join('; ') || 'sin fechas de consumo'}`; }));
    return lines.every(line => /no tiene ficha/.test(line)) ? '' : `Datos de Winerim sobre ${wine.name} (${wine.winery}), por añada. Úsalos para responder, di que son orientativos y no inventes los que faltan:\n${lines.join('\n')}`; };
  let timer: ReturnType<typeof setTimeout> | undefined;
  try { return (await Promise.race([read(), new Promise<string>(resolve => { timer = setTimeout(() => resolve(''), wait); })])).slice(0, 1800); } catch { return ''; } finally { clearTimeout(timer); } };
