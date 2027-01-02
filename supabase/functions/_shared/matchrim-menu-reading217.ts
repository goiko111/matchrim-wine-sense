// 217: one short, literal reading of a page of a wine list. Measured on 24 pages with known wines against the long one it replaces
// (every field of every wine written out, null or not, four times per photo): more prices right, a third of the time and about 40 times less.
export const MENU_PROMPT217 = `Lee esta carta de vinos o pizarra y devuelve TODOS los vinos que se lean, en el orden en que están, columna a columna. Lectura literal: copia, no completes.

Un vino = una línea o un bloque con su propio precio.
- No mezcles texto ni precios de columnas o líneas distintas. La perspectiva puede estar torcida: sigue cada línea desde el nombre hasta su precio.
- Si bodega, nombre y añada van en líneas contiguas de un mismo bloque con un solo precio, es un solo vino. Una uva o un estilo debajo de una marca no es otro vino.
- La misma referencia en otro tamaño, añada o precio es otra fila.
- Si un encabezado es la bodega de los vinos que tiene debajo, ponla en "b" de cada uno.
- Fuera: cerveza, vermut, sidra, destilados, cócteles, refrescos, platos, encabezados y maridajes. Espumosos, generosos, dulces y vinos sin alcohol sí son vinos.
- La añada va SIEMPRE en "a" con cuatro cifras ("'24" es 2024, "19" junto al nombre suele ser 2019) y se quita de "n".
- Si la foto corta una columna vecina: los precios sueltos sin nombre no son vinos; un nombre legible sin precio a la vista sí, sin "p" ni "c".
- No inventes: lo que no se lea, no lo pongas. Si no puedes leer las letras de un nombre, omite la fila antes que poner un vino parecido que conozcas. No traduzcas ni corrijas nombres.
- El precio es el impreso, como número: "1.450 €" es 1450, "24,50" es 24.5, "$3.410" de una carta donde todos los precios llevan punto de millar es 3410.
- Antes de responder, repasa cada sección y el borde inferior: no puede faltar ninguna fila legible.

Responde SOLO JSON, sin espacios de sobra y OMITIENDO las claves que no se lean:
{"m":"EUR","layout":"columns|rows","completa":true,"formatos":true,"v":[{"n":"nombre impreso","b":"bodega impresa","a":2019,"r":"región o D.O. impresa o de su encabezado","o":"país impreso o de su encabezado","s":"encabezado de sección","t":"tinto|blanco|rosado|espumoso|generoso|dulce","u":["uvas impresas"],"x":"tamaño impreso (75 cl, 1 l) u otra nota de su línea","p":24.5,"c":4.5,"l":19,"d":true}]}
"n" lleva todo lo que distingue a ese vino, aunque también vaya en otra clave: marca, parcela, uva si está en el nombre, Crianza, Reserva, Magnum, Fino, Palo Cortado, Pedro Ximénez, Brut, Rosé.
"p" es el precio de botella (o el único que haya), "c" el de copa (si la sección es por copas, solo "c") y "l" el de llevar a casa. Mira la cabecera o el dibujo de cada columna de precios (copa, botella, para llevar) para saber cuál es cada uno.
"formatos" es true solo si la carta dice, con palabras o dibujos, qué precio es de botella y cuál de copa; si lo deduces tú por el importe, false.
"m" es la moneda impresa en código ISO, sin adivinarla por un "$" suelto. "t" solo si lo dice la carta o su sección. "d":true solo si dudas de la fila. "completa" es false si has dejado vinos legibles sin poner.`;

/** A page may hold more than the 30 wines of the long reading; beyond this it is not a page of a list. */
export const MAX_ROWS217 = 200;

type Row = Record<string, unknown>;
const text = (value: unknown) => typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : '';
const amount = (value: unknown): number | null => {
  const number = typeof value === 'number' ? value : typeof value === 'string' && /^\d+(?:[.,]\d{1,2})?$/.test(value.trim()) ? Number(value.trim().replace(',', '.')) : NaN;
  return Number.isFinite(number) && number > 0 ? number : null;
};
// «37,5» alone is half a bottle for the rest of the app; a price is «37,50».
const printed = (value: number | null) => value === null ? '' : Number.isInteger(value) ? String(value) : value.toFixed(2).replace('.', ',');
// The app trusts a price only before a note with its label («Crianza: 12 meses», «Uva: …»), which here goes first: without the mark it is a note like any other.
const unlabelled = (value: string) => value.replace(/\b(zona|zone|uva|grapes?|crianza|aging|alcohol|abv)\s*[:/]\s*/gi, '$1 ');
// What is printed beside a wine is its note when it says something: not «*», not «750 ml».
const noteOf = (value: string) => /\p{L}{3}/u.test(value.replace(/\d+(?:[.,]\d+)?\s*(?:ml|cl|cc|litros?|l)\b/gi, '')) ? value.replace(/^[\s*†·]+|[\s*†·]+$/gu, '') : '';
// Under «Wine & Beer» there are wines: the rest of the function, and the app, would take them for beers.
const MIXED = /\b(?:vinos?|wines?|vins?|vinho|caves?|bodega)\b/i, DRINKS = /\b(?:vermut|vermouth|cerveza|beer|bier|sidra|cider|whisky|whiskey|ginebra|gin|vodka|ron|rum|cocktail|coctel|cóctel|licor|destilados?|spirits?)\b/i;
const words = (value: unknown) => (Array.isArray(value) ? value : []).map(text).filter(Boolean).slice(0, 12);

/**
 * From the short keys to the answer every build already knows how to read. What the page does not say stays null, as before; what the reader
 * deduced (which of two unlabelled columns is the glass) is declared in `campos_inferidos`. null: this is not a reading.
 */
export const expandReading217 = (value: Record<string, unknown>): Record<string, unknown> | null => {
  const rows = value.v; if (!Array.isArray(rows) || rows.length > MAX_ROWS217 || rows.some(row => !row || typeof row !== 'object' || Array.isArray(row))) return null;
  const said = value.formatos === true, unread = (rows as Row[]).filter(row => !text(row.n) && !text(row.b)).length;
  const vinos = (rows as Row[]).filter(row => text(row.n) || text(row.b)).map(row => {
    const name = text(row.n) || text(row.b), producer = text(row.b), year = Number(row.a), vintage = Number.isInteger(year) && year >= 1800 && year <= 2100 ? year : null;
    const bottle = amount(row.p), glass = amount(row.c), home = amount(row.l), grapes = words(row.u), rest = text(row.x), region = text(row.r), country = text(row.o), type = text(row.t), section = text(row.s), plain = name.toLowerCase();
    // One price that the page does not say what it is for stays so; two are a glass and a bottle, told by the page or by their size.
    const known = said || glass !== null || home !== null, both = glass !== null && bottle !== null, deduced = !said && both;
    return {
      nombre: name, productor: producer || null, anada: vintage, region: region || null, pais: country || null,
      precio: bottle ?? glass ?? home, moneda: null, precios: { copa: glass, botella: known ? bottle : null, llevar: home },
      servicio: both ? 'ambos' : glass !== null ? 'copa' : known && bottle !== null ? 'botella' : null,
      seccion: !type && DRINKS.test(section) && MIXED.test(section) ? null : section || null, confidence: row.d === true ? 0.5 : 0.9,
      // The prices together at the end, as on the page: the app takes them off to say the name of a wine called only by its grape.
      texto_fuente: unlabelled([vintage && !plain.includes(String(vintage)) ? `${name} ${vintage}` : name, producer && !plain.includes(producer.toLowerCase()) ? producer : '', rest, grapes.filter(grape => !plain.includes(grape.toLowerCase())).join(', '),
        region, country, [printed(glass), printed(bottle), printed(home)].filter(Boolean).join(' ')].filter(Boolean).join(' · ')),
      dudas: row.d === true ? ['Esta línea no se lee con seguridad.'] : [], campos_inferidos: deduced ? ['precios.copa', 'precios.botella', 'servicio'] : [],
      tipo: type || null, uvas: grapes, descripcion: noteOf(rest) || null, posicion: null,
    };
  });
  return { vinos, moneda: text(value.m) || null, layout: value.layout, coverage: {
    status: value.completa === true && !unread ? 'reported_complete' : 'partial', estimated_visible_wines: null, notes: [] } };
};
