// 198: buscar sin saber el nombre de un vino, y que lo corregido por la persona se recuerde.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { browseAsk198, chooseBrowse198 } from '../src/utils/storeBrowse198';
import type { PublicGlobalRow103 } from '../src/utils/nativeGlobalCatalogue103';

let count = 0; const ok = (name: string, value: unknown) => { assert.ok(value, name); count += 1; };
const same = (name: string, actual: unknown, expected: unknown) => { assert.deepEqual(actual, expected, name); count += 1; };
const label = (query: string) => browseAsk198(query)?.label ?? null, ask = (query: string) => { const { label: _label, zone: _zone, ...rest } = browseAsk198(query) ?? { label: '', zone: false }; return rest; };

// 91: every word is a zone, a country, a grape, a type or an age.
same('zones', ['rioja', 'ribera', 'Ribera del Duero', 'rías baixas', 'borgoña', 'priorato', 'chacolí', 'champán', 'D.O. Rueda'].map(label), ['Rioja', 'Ribera del Duero', 'Ribera del Duero', 'Rías Baixas', 'Borgoña', 'Priorat', 'Txakoli', 'Champagne', 'Rueda']);
same('types and countries', ['rosado', 'vinos tintos', 'vino dulce', 'vino argentino', 'cava bueno', 'vinos de nueva zelanda', 'espumoso italiano'].map(label), ['Rosados', 'Tintos', 'Vinos dulces', 'Vinos de Argentina', 'Cava', 'Vinos de Nueva Zelanda', 'Espumosos de Italia']);
same('two at once', ['blanco gallego', 'rosado de navarra', 'albariño rias baixas', 'rioja crianza', 'rioja gran reserva', 'tempranillo joven', 'moscatel dulce'].map(label), ['Blancos de Galicia', 'Rosados de Navarra', 'Albariño de Rías Baixas', 'Rioja crianza', 'Rioja gran reserva', 'Tempranillo joven', 'Moscatel dulce']);
same('what is asked of the store', [ask('blanco de rueda'), ask('vino argentino'), ask('cencibel'), ask('rioja reserva')], [{ types: 'blanco', regions: 'Rueda' }, { countries: 'AR' }, { grapes: 'Tempranillo' }, { regions: 'Rioja', age: 'reserva' }]);
same('names of wines and wineries stay names', ['muga', 'La Rioja Alta', 'blanco de blancos', 'viña ardanza', 'toro albalá', 'abel mendoza', 'marqués de riscal', 'ribera barato', 'reserva', 'tinto crianza', 'mar de frades', 'vino', 'rioja 2016', 'tinto con cuerpo', 'el coto', 'la mancha'].map(label),
  [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 'La Mancha']);
const wine = (id: number, name: string, winery: string, type: string, power: number, region = 'Rioja') => ({ id, name, winery, type, region, country: 'ES', vintage: null, subname: null, slugname: 'x', photo: 'https://app.winerim.com/x.png', grapes: [], tastingAttributes: { power, acidity: 3, sweetness: 1, tannin: type === 'tinto' ? 3 : 0, fruity: 3 } }) as unknown as PublicGlobalRow103;
const rows = [wine(1, 'Uno Crianza', 'A', 'tinto', 1), wine(2, 'Dos Reserva', 'A', 'tinto', 4), wine(3, 'Tres Gran Reserva', 'B', 'tinto', 4), wine(4, 'Cuatro Magnum', 'C', 'tinto', 4), wine(5, 'Cinco Blanco', 'D', 'blanco', 4), wine(6, 'Seis Vermut', 'E', 'tinto', 4)];
const palate = { potente: 4, acidez: 3, dulce: 1, tanico: 3, afrutado: 3 } as never, chosen = (query: string, profile: never | null = palate) => chooseBrowse198(rows, browseAsk198(query)!, profile).map(row => row.id);
same('the ones that suit the person, one of each winery first; no magnum, no vermouth', chosen('rioja'), [2, 3, 5, 1]);
same('without a palate, the best known first', chosen('rioja', null), [1, 3, 5, 2]);
same('a reserva is not a gran reserva', [chosen('rioja reserva'), chosen('rioja gran reserva'), chosen('rioja crianza')], [[2], [3], [1]]);
const search = readFileSync('src/components/NativeStoreSearch139.tsx', 'utf8'), home = readFileSync('src/components/NativeHome98.tsx', 'utf8');
ok('91: the search of Home looks for kinds of wine', home.includes('<NativeStoreSearch139 browse') && search.includes('data-testid="search-kind198"') && search.includes('browseIdeas198()'));

console.log(`ux198: ${count} comprobaciones correctas`);
