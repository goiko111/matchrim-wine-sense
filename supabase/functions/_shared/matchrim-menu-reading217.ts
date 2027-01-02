import { hasGroundedMenuName } from './matchrim-menu-grounding.ts';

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
// Under «Wine & Beer» or «Jerez y vermut» there are wines: the rest of the function, and the app, would take them for beers.
const MIXED = /\b(?:vinos?|wines?|vins?|vinhos?|vini|weine?|sekt|bubbles|fizz|copas?|dulces?|sweet|dessert|postres?|caves?|bodega|jerez|jereces|sherry|cavas?|champan|champagnes?|espumosos?|sparkling|burbujas|generosos?|fortified|oportos?|port|tint[oa]s?|blanc[oa]s?|rosad[oa]s?|red|white|rose|finos?|manzanillas?|amontillados?|olorosos?|moscatel(?:es)?)\b/;
// Among the headings of other drinks, what is not a wine whatever the page mixes: «Negroni» under «Copas y cócteles», «Limoncello» under «Dulces y licores». Some are a wine as soon as they say something else: «Russian River», «Louis M. Martini».
const DRINK_NAMES = /\b(?:negroni|mojito|daiquiri|spritz|aperol|campari|mimosa|sangria|rebujito|tonic|tonica|cobbler|french 75|grasshopper|cosmopolitan|old fashioned|pina colada|caipirinha|limoncello|pacharan|patxaran|orujo|ratafia|baileys|amaretto|sambuca|grappa|cognac|armagnac|calvados|jagermeister)\b|^(?:(?:white|black|brandy|dry|dirty|espresso|vodka|gin|spicy|classic|frozen|irish|licor de|crema de) )*(?:russian|alexander|martini|margarita|kir|bellini|manhattan|brandy|cana|hierbas|anis|cerveza|beer|cafe|coffee)(?: royale?)?$/;
// «Champagne cocktails» are cocktails; «Wine & cocktails», the two things.
const WINE_DRINKS = /\b(?:champagne|champan|cava|prosecco|sparkling|wine|sherry|port|dessert|sweet|signature|classic|house)\s+cocktails?\b/gi;
const onlyCocktails = (section: string) => { const left = section.replace(WINE_DRINKS, ' '); return left !== section && !MIXED.test(plainly(left)); };
const DRINKS = /\b(?:vermut|vermouth|cervezas?|beers?|bier|sidras?|ciders?|whiskys?|whiskeys?|ginebras?|gins?|vodkas?|ron|rones|rums?|cocktails?|cocteles|coctel|licor|licores|liqueurs?|liquori|cocteleria|destilados?|spirits?)\b/;
// A board often says only «Tintos: Mencía, Rioja crianza». The app takes a line without a name of its own for a wine only if it reads beside it what kind of wine it is, and nothing else:
// before, that was the heading copied with the line. These are the words the app does not take for a name, and the colour that goes with each grape when the page does not say it.
const COMMON = new Set(('vino vinos wine wines vin vins de del la el los las of the by and con casa house copa copas glass glasses botella bottle bottles tinto tinta tintos tintas blanco blanca blancos blancas rosado rosada rosados rosadas red reds white whites rose blush rosato rosso bianco blanc noir '
  + 'sparkling vintage joven brut nature extra dry seco semiseco sec reserva reserve crianza roble seleccion rioja sauvignon pinot cabernet franc grigio gris cab sauv bodega bodegas magnum '
  + 'do doc docg doca dop igp igt vt aoc aop ml cl cc lt lts litro litros').split(' ')); // nor is the seal of a zone or the size of a bottle a name
const REDS = ['tempranillo', 'tinta fina', 'tinto fino', 'tinta de toro', 'garnacha', 'garnatxa', 'grenache', 'syrah', 'shiraz', 'cabernet sauvignon', 'cabernet franc', 'cabernet', 'merlot', 'malbec', 'graciano', 'mazuelo', 'carignan', 'monastrell', 'mourvedre', 'mencia', 'pinot noir', 'petit verdot', 'nebbiolo', 'sangiovese', 'barbera', 'aglianico', 'nero d avola', 'pinotage', 'carmenere', 'touriga nacional', 'zinfandel'];
const WHITES = ['verdejo', 'albarino', 'godello', 'viura', 'macabeo', 'chardonnay', 'sauvignon blanc', 'riesling', 'gewurztraminer', 'moscatel', 'moscato', 'xarel lo', 'pinot grigio', 'pinot gris', 'pinot blanc', 'viognier', 'chenin blanc', 'gruner veltliner', 'semillon', 'torrontes', 'vermentino', 'verdicchio', 'trebbiano', 'falanghina', 'fiano', 'assyrtiko'];
const SPARKLING = ['prosecco', 'cava', 'champagne', 'cremant', 'spumante', 'frizzante'], FORTIFIED = ['sherry', 'jerez', 'fino', 'manzanilla', 'amontillado', 'oloroso', 'palo cortado', 'port', 'oporto'];
const plainly = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
// The heading of a section given as one more line: a wine is called in the singular, or has a price.
const HEADING = /^(?:(?:vinos?|wines?|nuestros|our|los|the) )*(?:vinos|wines|tintos|blancos|rosados|espumosos|generosos|dulces|cavas|reds|whites|roses|sparkling|champagnes)(?: (?:vinos|wines|por copas?|de la casa|by the glass))*$/;
const ownWords = (value: string) => plainly(value).split(' ').filter(word => word.length > 1 && !/^\d+(?:ml|cl|cc|lt?)?$/.test(word) && !COMMON.has(word));
const STYLES = [...REDS, ...WHITES, ...SPARKLING, ...FORTIFIED], sayStyle = (value: string) => STYLES.some(style => ` ${plainly(value)} `.includes(` ${style} `));
const COLOURS = [['Rosado', /\b(?:rosados?|rosadas?|roses?|rosat[oi]|roseweine?|blush)\b/], ['Tinto', /\b(?:tintos?|tintas?|reds?|rosso|(?:^|vini )rossi|noir|rouges?|rotweine?)\b/], ['Blanco', /\b(?:blancos?|blancas?|whites?|bianc(?:o|hi)|blancs?|brancos?|wei(?:ss| )weine?)\b/]] as const;
/** The colour a text says. Two or three, as «tintos, blancos y rosados» over the whole board, say none. */
const colourOf = (value: string) => { const said = COLOURS.filter(([, words]) => words.test(plainly(value))); return said.length === 1 ? said[0][0] : null; };
// In «Pinot Noir» and «Sauvignon Blanc» the colour is the name of the grape.
const ownColour = (name: string) => colourOf(name.replace(/\b(?:pinot (?:noir|blanc)|(?:sauvignon|chenin) blanc)\b/gi, ''));
// What a line has of its own once its grape or style is taken away: «Cava», «Champagne» or «Tempranillo» beside «Brut» or «Crianza» say what it is, not which one.
const beyondStyle = (value: string) => { let left = ` ${plainly(value)} `; [...STYLES].sort((one, two) => two.length - one.length).forEach(style => { left = left.split(` ${style} `).join('  '); }); return ownWords(left); };
// «12 meses en barrica» beside a wine says how it was made; «Kistler» or «815, Joel Gott», who makes it.
const MADE = /\b(?:mes|meses|months?|mois|mesi|barricas?|barrels?|lias|lees|roble|oaked|(?:new|french|american) oak|aged|crianza|fermentad[oa]|ecologic[oa]s?|organic|biologic[oa]|biodinamic[oa]|biodynamic|natural|vegan[oa]?|parcela|paraje|vinedos?|(?:single|old|vieux) vineyards?|altitud|uvas?|grapes?|maridaje|notas?|aromas?|afrutad[oa]|suave|ligero)\b/;
const SIZE = /^(?:\d+(?:[.,]\d+)?|\d\s*\/\s*\d|[¼½¾])\s*(?:ml|cl|cc|lts?|l|litros?)\.?$/i, BOTTLE = /^(?:750\s*ml|75\s*cl|0[.,]75\s*(?:l|lts?|litros?))\.?$/i;
// The seal goes before the zone: «D.O. Rioja» is Rioja.
const unsealed = (region: string) => region.replace(/^(?:d\.?\s*o\.?\s*(?:c\.?\s*a?\.?|p\.?|q\.?)?|doc[ag]?|dop|ig[pt]|aoc|vt)\s+(?=\p{L})/iu, '');
/** A line that is only a grape, a style or a category («Mencía», «Prosecco», «Rioja crianza», «Vino de la casa»): its kind, which is what the page says or the one that grape makes (`guessed`). null: it has a name of its own. */
const kindOf = (name: string, type: string, section: string, region = ''): { kind: string; guessed: boolean } | null => {
  let left = ` ${plainly(name)} `, kind: 'Tinto' | 'Blanco' | 'Espumoso' | 'Generoso' | null = null; if (!left.trim()) return null;
  for (const [list, said] of [[REDS, 'Tinto'], [WHITES, 'Blanco'], [SPARKLING, 'Espumoso'], [FORTIFIED, 'Generoso']] as const) [...list].sort((one, two) => two.length - one.length).forEach(style => {
    if (left.includes(` ${style} `)) { left = left.split(` ${style} `).join('  '); kind ??= said; } });
  if (ownWords(left).length) return null;
  if (kind === 'Espumoso' || kind === 'Generoso') return { kind, guessed: false };
  // What the line says comes first, then what the reader says of it, then its heading, if that is of one colour; and last, the one that grape makes.
  const colour = ownColour(name) ?? colourOf(type) ?? colourOf(section); if (colour) return { kind: colour, guessed: false }; if (kind) return { kind, guessed: true };
  const around = ` ${plainly(`${name} ${type} ${section} ${region}`)} `; return ['sparkling', 'espumoso', ...SPARKLING].some(style => around.includes(` ${style} `)) ? { kind: 'Espumoso', guessed: false } : { kind: 'Vino', guessed: true };
};
/** A row under a heading of other drinks that is not a wine. The reader is told to leave them out; this is for when it does not, and a wine taken away is worse than a drink that stays. */
const isDrink = (name: string, type: string, section: string): boolean => { const over = plainly(section), called = plainly(name); if (type || !DRINKS.test(over)) return false; if (DRINK_NAMES.test(called)) return true;
  return onlyCocktails(section) ? !kindOf(name, '', '') : !MIXED.test(over) && !sayStyle(name) && !/^(?:pedro ximenez|px)$/.test(called); };
/** «Kistler», «815, Joel Gott»: each of its words begins as a name does. «crisp, citrus», «trocken» or «Pichet 50 cl» are a note, and then the zone says more. */
const NOTE = /\b(?:trocken|halbtrocken|feinherb|vol|alc|bio|glas|glass|verre|pichet|flasche|bottle|botella|media|half|copa|jarra|recomendad[oa]|recommended|nuevo|novedad|new|agotado|sold out|sin stock|sin alcohol|alcohol free|consultar|chef|temporada|parker|penin|suckling|decanter|puntos?|points?|pts|mineral|crisp|fresh|fresc[oa]|fruity|frutal|floral|bodied|body|cuerpo|frutos|semi(?:seco|dulce)|oferta|nocturna|vino de|cru|seleccion)\b/;
const isMaker = (rest: string) => !MADE.test(plainly(rest)) && !NOTE.test(plainly(rest)) && !/%/.test(rest) && (rest.match(/\p{L}[\p{L}'’]*/gu) ?? []).filter(word => word.length > 2 && !/^(?:del?|della|dei|des|les?|las?|los|and|und|von|van|the|di|da|du|dos)$/.test(word)).every(word => /^\p{Lu}|^[dl]['’]\p{Lu}/u.test(word));
const words = (value: unknown) => (Array.isArray(value) ? value : []).map(text).filter(Boolean).slice(0, 12);

/**
 * From the short keys to the answer every build already knows how to read. What the page does not say stays null, as before; what the reader
 * deduced (which of two unlabelled columns is the glass) is declared in `campos_inferidos`. null: this is not a reading.
 */
export const expandReading217 = (value: Record<string, unknown>): Record<string, unknown> | null => {
  const rows = value.v; if (!Array.isArray(rows) || rows.length > MAX_ROWS217 || rows.some(row => !row || typeof row !== 'object' || Array.isArray(row))) return null;
  const said = value.formatos === true, unread = (rows as Row[]).filter(row => !text(row.n) && !text(row.b)).length;
  const listed = (rows as Row[]).filter(row => (text(row.n) || text(row.b)) && !(HEADING.test(plainly(text(row.n))) && amount(row.p) === null && amount(row.c) === null && amount(row.l) === null)
    && !isDrink(text(row.n), text(row.t), text(row.s)));
  const times = new Map<string, number>(); listed.forEach(row => { const key = plainly(text(row.n)); times.set(key, (times.get(key) ?? 0) + 1); });
  const vinos = listed.map(row => {
    const called = text(row.n) || text(row.b), producer = text(row.b), year = Number(row.a), vintage = Number.isInteger(year) && year >= 1800 && year <= 2100 ? year : null;
    const bottle = amount(row.p), glass = amount(row.c), home = amount(row.l), grapes = words(row.u), rest = text(row.x), region = text(row.r), country = text(row.o), type = text(row.t), section = text(row.s), only = producer ? null : kindOf(called, type, section, region), zone = unsealed(region),
      // «Chardonnay · Kistler», «Albariño · Rías Baixas», «Crianza · Ribera del Duero»: with who makes it, with its zone or with what the line says of it, it does have a name.
      more = only ? [isMaker(rest) ? rest : '', zone, region, rest].find(said => beyondStyle(said).length && hasGroundedMenuName(`${called} · ${said}`, said)) : undefined, kind = more ? null : only?.kind ?? null,
      // «Crianza» of Rioja and «Brut» of Champagne: that is not yet a name, but it is what tells it from the next one. And so is the size of the glass or the jug.
      from = kind && zone && (!sayStyle(called) || SPARKLING.includes(plainly(zone))) && !` ${plainly(called)} `.includes(` ${plainly(zone)} `) ? ` · ${zone}` : '',
      size = only && SIZE.test(rest) && (!BOTTLE.test(rest) || (times.get(plainly(called)) ?? 0) > 1) ? ` ${rest}` : '',
      // «Garnacha» under «Rosados» is a rosé, which the grape alone does not say: no build would take it for a wine. And «Crianza/Roble 2,50» would be a label with its note.
      name = more ? `${called} · ${more}${size}` : !kind ? called : `${called.replace(/(?<=\p{L})\s*[/:]\s*(?=\p{L})/gu, '-')}${kind === 'Rosado' && sayStyle(called) && !ownColour(called) ? ' rosado' : ''}${from}${size}`, plain = name.toLowerCase(), prices = [printed(glass), printed(bottle), printed(home)].filter(Boolean).join(' ');
    // One price that the page does not say what it is for stays so; two are a glass and a bottle, told by the page or by their size.
    const known = said || glass !== null || home !== null, both = glass !== null && bottle !== null, deduced = !said && both;
    return {
      nombre: name, productor: producer || null, anada: vintage, region: region || null, pais: country || null,
      precio: bottle ?? glass ?? home, moneda: null, precios: { copa: glass, botella: known ? bottle : null, llevar: home },
      servicio: both ? 'ambos' : glass !== null ? 'copa' : known && bottle !== null ? 'botella' : null,
      // A kind that only its grape tells, where no heading is seen, is not a heading: with it, the same line in two photos, one of them without its heading, would be two.
      seccion: kind ? only?.guessed && (!section || kind === 'Vino') ? null : kind : (!type && DRINKS.test(plainly(section)) ? null : section || null), confidence: row.d === true ? 0.5 : 0.9,
      // The prices together at the end, as on the page: the app takes them off to say the name of a wine called only by its grape.
      // The country is not on the line but on its heading, and it has its own field: here it would be a word of the wine that nobody knows.
      texto_fuente: kind ? [kind, vintage ? `${name} ${vintage}` : name, prices].filter(Boolean).join(' · ') : unlabelled([vintage && !plain.includes(String(vintage)) ? `${name} ${vintage}` : name, producer && !plain.includes(producer.toLowerCase()) ? producer : '', plain.includes(rest.toLowerCase()) ? '' : rest, grapes.filter(grape => !plain.includes(grape.toLowerCase())).join(', '),
        plain.includes(region.toLowerCase()) ? '' : region, prices].filter(Boolean).join(' · ')),
      dudas: row.d === true ? ['Esta línea no se lee con seguridad.'] : [], campos_inferidos: deduced ? ['precios.copa', 'precios.botella', 'servicio'] : [],
      tipo: type || null, uvas: grapes, descripcion: noteOf(rest) || null, posicion: null,
    };
  });
  return { vinos, moneda: text(value.m) || null, layout: value.layout, coverage: {
    status: value.completa === true && !unread ? 'reported_complete' : 'partial', estimated_visible_wines: null, notes: [] } };
};
