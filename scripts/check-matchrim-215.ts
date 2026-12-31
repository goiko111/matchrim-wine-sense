// 215: los vinos de «Por probar» que están en una carta.
import assert from 'node:assert/strict';
import { menuChips210 } from '@/utils/menuSummary210';
import { languages215, spokenName215, tongueOf215, voiceFor215, type VoiceTransport215 } from '@/utils/wineVoice215';
import { sameHarvest215, wantedNames215, wantedRow215, wantedText215, type Wanted215 } from '@/utils/wanted215';
let checks = 0; const same = (label: string, one: unknown, two: unknown) => { assert.deepEqual(one, two, label); checks += 1; };
const wish = (name: string, over: Partial<Wanted215> = {}): Wanted215 => ({ id: name, name, producer: null, vintage: null, kind: null, ...over });
const rows = [wish('Viña Tondonia Reserva', { producer: 'R. López de Heredia', vintage: 2011, kind: 'tinto' }), wish('Louro', { producer: 'Rafael Palacios', kind: 'blanco' }), wish('Reserva', { producer: 'Marqués de Murrieta' }),
  wish('Muga', { producer: 'Bodegas Muga', kind: 'blanco' }), wish('Predicador 2019'), wish('Château Musar', { kind: 'tinto' })];
const on = (name: string, producer: string | null = null, type: string | null = null) => wantedRow215(rows, { name, producer, type })?.name ?? null;
same('con la bodega o sin ella, con otra añada, con otras letras', [on('Viña Tondonia Reserva'), on('VIÑA TONDONIA RESERVA 2012', 'López de Heredia'), on('Louro', 'Rafael Palacios', 'Blanco'), on('Predicador'), on('Predicador 2020'), on('Chateau Musar')],
  ['Viña Tondonia Reserva', 'Viña Tondonia Reserva', 'Louro', 'Predicador 2019', 'Predicador 2019', 'Château Musar']);
same('la bodega dentro del nombre', on('Marqués de Murrieta Reserva'), 'Reserva');
same('otro vino, otra bodega u otro color, no', [on('Viña Tondonia Gran Reserva'), on('Viña Tondonia'), on('Reserva', 'Muga'), on('Muga', 'Bodegas Muga', 'tinto'), on('Louro', 'Otra Casa'), on(''), on('2019'), on('Château Musar', null, 'blanco')], Array(8).fill(null));
same('si no se sabe el color, vale', [on('Muga', 'Muga'), on('Reserva', 'Marqués de Murrieta', 'tinto')], ['Muga', 'Reserva']);
same('sin nada apuntado', wantedRow215([], { name: 'Louro' }), null);
same('lo que dice en su línea', [wantedText215(rows[0], 2015), wantedText215(rows[0], '2011'), wantedText215(rows[0]), wantedText215(rows[1], 2022)], ['En tu lista Por probar, del 2011', 'En tu lista Por probar', 'En tu lista Por probar', 'En tu lista Por probar']);
same('otra añada se puede guardar aparte', [sameHarvest215(rows[0], 2015), sameHarvest215(rows[0], 2011), sameHarvest215(rows[0], null), sameHarvest215(rows[1], 2022)], [false, true, true, true]);
same('los nombres, en una frase', [[], ['A'], ['A', 'Iglesia'], ['A', 'Hidalgo'], ['A', 'Hielo'], ['A', 'B', 'C'], ['A', 'B', 'C', 'D', 'E'], ['A', 'A', ' ']].map(names => wantedNames215(names)), ['', 'A', 'A e Iglesia', 'A e Hidalgo', 'A y Hielo', 'A, B y C', 'A, B y 3 más', 'A']);
const line = (wanted: boolean) => ({ score: 60, type: 'tinto', glass: false, good: false, wanted });
same('en el resumen, con los demás', menuChips210([...Array(5).fill(line(false)), line(true), line(true)]).map(chip => `${chip.count} ${chip.label}`), ['2 que querías probar']);
same('si no hay ninguno, no se dice', menuChips210(Array(8).fill(line(false))), []);
// Cómo se dice: el idioma sale del país, y lo que se lee es el nombre entero, sin año ni siglas.
const tongue = (country: string | null, name = '', region: string | null = null, winery: string | null = null) => tongueOf215({ country, name, region, winery });
same('el idioma del vino', [tongue('Francia'), tongue('fr'), tongue('Italia'), tongue('AT'), tongue('Alemania'), tongue('Portugal'), tongue('Nueva Zelanda'), tongue('EE. UU.'), tongue('United States')], ['fr', 'fr', 'it', 'de', 'de', 'pt', 'en', 'en', 'en']);
same('sin país o de donde no hay duda, nada', [tongue(null), tongue(''), tongue('España'), tongue('es'), tongue('Argentina'), tongue('Chile'), tongue('Hungría'), tongue('Suiza'), tongue('Georgia')], Array(9).fill(null));
same('el Alto Adigio, según su nombre', [tongue('Italia', 'Gewürztraminer Nussbaumer', 'Alto Adige'), tongue('Italia', 'Kellerei Bozen Lagrein', 'Südtirol'), tongue('Italia', 'San Leonardo', 'Trentino-Alto Adige'), tongue('Italia', 'Barolo', 'Piemonte')], ['de', 'de', null, 'it']);
same('lo que se dice', [spokenName215('Ch. Margaux 2015', 'Château Margaux', 'fr'), spokenName215('CHÂTEAUNEUF-DU-PAPE', 'DOM. DU VIEUX TÉLÉGRAPHE', 'fr'), spokenName215('Puligny-Montrachet 1er Cru', 'Domaine Leflaive', 'fr'), spokenName215('Impérial Brut NV (75 cl)', 'Moët & Chandon', 'fr'), spokenName215('Brunello di Montalcino DOCG 2016', 'Biondi-Santi', 'it'), spokenName215('Moscato d’Asti 0,75 l', null, 'it'), spokenName215('Riesling Kabinett', 'Joh. Jos. Prüm', 'de'), spokenName215('Côtes du Rhône', 'E. Guigal', 'fr'), spokenName215('St-Émilion Grand Cru', '', 'fr')],
  ['Château Margaux', 'Châteauneuf-Du-Pape, Domaine Du Vieux Télégraphe', 'Puligny-Montrachet Premier Cru, Domaine Leflaive', 'Impérial Brut, Moët et Chandon', 'Brunello di Montalcino, Biondi-Santi', 'Moscato d’Asti', 'Riesling Kabinett, Joh. Jos. Prüm', 'Côtes du Rhône, E. Guigal', 'Saint Émilion Grand Cru']);
same('un año que es el nombre entero no deja una frase vacía', [spokenName215('2015', 'Penfolds', 'en'), spokenName215('Bin 389', 'Penfolds', 'en')], ['Penfolds', 'Bin 389, Penfolds']);
same('la voz que haya en el teléfono', [voiceFor215('fr', ['es-ES', 'fr-CA', 'fr-FR']), voiceFor215('en', ['en-US']), voiceFor215('de', ['es-ES']), voiceFor215(null, ['fr-FR'])], ['fr-FR', 'en-US', null, null]);
{ let asked = 0; const phone = { languages: async () => { asked += 1; if (asked === 1) throw new Error('no'); return { languages: ['fr-FR', 7, null] }; } } as unknown as VoiceTransport215; same('si no contesta, no hay voces, y se vuelve a preguntar', [await languages215(phone), await languages215(phone), await languages215(phone), asked], [[], ['fr-FR'], ['fr-FR'], 2]); }
{ const many = Array.from({ length: 800 }, (_, index) => wish(`Vino ${index}`, { producer: `Bodega ${index % 90}` })), start = performance.now(); let found = 0; for (let index = 0; index < 700; index += 1) if (wantedRow215(many, { name: `Vino ${index * 2}`, producer: `Bodega ${(index * 2) % 90}`, type: 'tinto' })) found += 1;
  const took = performance.now() - start; same('una carta de 700 con 800 apuntados', found, 400); assert.ok(took < 400, `${took} ms`); console.log(JSON.stringify({ result: 'PASS', checks, 'carta de 700': `${Math.round(took)} ms` })); }
