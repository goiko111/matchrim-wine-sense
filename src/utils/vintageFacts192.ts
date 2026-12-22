import { estimateListing139 } from './storeListing139';
import { loadVintages192, yearLine192 } from './sameWine192';
import { loadWinerimDetail142 } from './winerimDetail142';

// 192 (finding 6 of the iPhone QA): «Roda I Reserva 2016 y 2019, ¿en qué se diferencian y cuál abro antes?» got a
// generic answer although Winerim holds both sheets. When a question names a wine and one to three vintages, what
// Winerim says of those vintages goes with it. Public data only; without it the question is sent as before.
const LEAD = /^(?:.*[¿?¡!.:;,]\s*)?(?:(?:hola|oye|tengo|tenemos|compr[eé]|me han regalado|qu[eé] tal|c[oó]mo (?:est[aá]|es)|qu[eé] diferencias? hay entre|qu[eé] diferencias? (?:tiene|tienen)|diferencias? entre|qu[eé] (?:me )?(?:dices|opinas|sabes) (?:de|del|sobre)|cu[aá]l (?:abro|bebo) antes|compara|comparar|abro|abrir|abrimos|bebo|beber|guardo|guardar|cu[aá]ndo|si|ya|puedo|deber[ií]a|es mejor|mejor|antes|fue|es|era|buen[oa]?s?|mal[oa]s?|entre|de|del|sobre|la|el|los|las|un|una|unos|unas|dos|tres|botellas?|vinos?|a[nñ]adas?|cosechas?|y|o|con|para)\s+)*/i;
export const vintageQuestion192 = (question: string): { name: string; years: string[] } | null => {
  const years = [...new Set([...question.matchAll(/\b(19[5-9]\d|20[0-4]\d)\b/g)].map(match => match[1]))]; if (!years.length || years.length > 3) return null;
  const before = question.slice(0, question.search(/\b(?:19[5-9]\d|20[0-4]\d)\b/)), after = question.replace(/^[\s\S]*\b(?:19[5-9]\d|20[0-4]\d)\b/, '');
  const clean = (text: string) => text.replace(LEAD, '').replace(/[«»"“”¿?¡!()]/g, ' ').replace(/\s+/g, ' ').replace(/(?:\s+(?:de|del|la|el|y|o|a[nñ]adas?|cosechas?|de la|en|son|es|fue))+\s*$/i, '').trim();
  // The name goes before the year; «¿el 2016 o el 2019 de Roda I Reserva?» puts it after.
  const name = clean(before).length >= 4 ? clean(before) : clean((after.match(/^\s*(?:de|del)\s+([^?.,;]+)/i)?.[1]) ?? '');
  return name.length >= 4 && name.split(' ').length <= 8 ? { name, years } : null; };
export const vintageFacts192 = async (question: string, signal?: AbortSignal, wait = 7000): Promise<string> => {
  const asked = vintageQuestion192(question); if (!asked) return '';
  const read = async () => { const match = await estimateListing139({ name: asked.name, vintage: asked.years[0] }, signal); if (match?.kind !== 'exact') return '';
    const wine = match.estimate.row, rows = await loadVintages192(wine, signal);
    const lines = await Promise.all(asked.years.map(async year => { const row = rows.find(item => String(item.vintage) === year), detail = row ? await loadWinerimDetail142(row.id!, row.slugname!) : null;
      if (!detail || (detail.vintage && detail.vintage !== year)) return `- ${year}: Winerim no tiene ficha de esta añada.`;
      return `- ${year}: ${[detail.drink, detail.alcohol, yearLine192(detail, wine.name ?? '', year)].filter(Boolean).join('; ') || 'sin fechas de consumo'}`; }));
    return lines.every(line => /no tiene ficha/.test(line)) ? '' : `Datos de Winerim sobre ${wine.name} (${wine.winery}), por añada. Úsalos para responder, di que son orientativos y no inventes los que faltan:\n${lines.join('\n')}`; };
  let timer: ReturnType<typeof setTimeout> | undefined;
  try { return (await Promise.race([read(), new Promise<string>(resolve => { timer = setTimeout(() => resolve(''), wait); })])).slice(0, 1800); } catch { return ''; } finally { clearTimeout(timer); } };
