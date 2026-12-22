import { otherWines193 } from '../src/utils/sameWine192';
// 193: el orden de Inicio solo cambia entre vinos con la misma nota.
import assert from 'node:assert/strict'; import { homeWines193, phoneCountry193 } from '../src/utils/homeWines193'; import { spellings193 } from '../src/utils/searchWines193'; import { groupStoreRows139 } from '../src/components/NativeStoreSearch139'; import { cleanName192 } from '../src/utils/storeName192'; import { isNonWineIdentity } from '../src/utils/wineCategory';
const wine = (name: string, country: string, matchPercentage: number, vintage: string | null = null, type = 'tinto') => ({ name, country, matchPercentage, vintage, type });
const list = [wine('Tannat', 'BO', 93), wine('Martí Reserva', 'ES', 93, '1998'), wine('Coco 0,0 %', 'ES', 93), wine('Martini Rosso', 'IT', 93), wine('Garnacha', 'ES', 93, '2022'), wine('Otro', 'ES', 90), wine('Barolo', 'IT', 88)];
const names = (country: string | null) => homeWines193(list, country, 2026).map(item => item.name).join('|');
assert.equal(names('ES'), 'Garnacha|Tannat|Martí Reserva|Coco 0,0 %|Otro|Barolo'); assert.equal(names(null), 'Tannat|Garnacha|Martí Reserva|Coco 0,0 %|Otro|Barolo'); assert.equal(names('IT').endsWith('Otro|Barolo'), true);
assert.equal(homeWines193([wine('Tawny', 'PT', 93, '1990', 'fortificado'), wine('X', 'FR', 93)], 'ES', 2026)[0].name, 'Tawny');
assert.equal(phoneCountry193(['es-ES', 'en-US']), 'ES'); assert.equal(phoneCountry193(['es', 'es-MX']), 'MX'); assert.equal(phoneCountry193(['es']), null); assert.equal(phoneCountry193(['zh-Hant-TW']), 'TW');
for (const name of ['Bato Amaro Siciliano', 'Bitter Orange Spritz', 'Martini Rosso', "Cidre Pays d'Auge"]) assert.equal(isNonWineIdentity(name), true, name);
for (const name of ['Masseria Surani Helios Negroamaro Rosato', 'Tedeschi Amarone della Valpolicella', 'Casamaro Verdejo', 'Martini Asti', 'Lange Twins', 'Jean Dumangin']) assert.equal(isNonWineIdentity(name), false, name);
assert.equal(cleanName192({ name: '515a) Lyrarakis Rosé', subname: undefined } as never).name, 'Lyrarakis Rosé'); assert.equal(cleanName192({ name: 'B409- Nobiles Origines Blanc' } as never).name, 'Nobiles Origines Blanc');
for (const name of ['G1 Brut Nature', '20 Years Old Tawny Port', '12 e Mezzo del Salento', '1524 (Dos Búhos)']) assert.equal(cleanName192({ name } as never).name, name);
// el buscador: apellidos que no dicen nada, cajas y faltas
for (const [subname, kept] of [['Crianza', null], ['Incluido para socios Black', null], ['D3055', null], ['N407 **', null], ['2004, 2005', null], ['Caja de 6', 'Caja de 6'], ['Finca Valiñas', 'Finca Valiñas'], ['12 Meses', '12 Meses']] as const) assert.equal(cleanName192({ name: 'Beronia Crianza', subname } as never).subname, kept, String(subname));
assert.ok(spellings193('vega cicilia').includes('vega sicilia')); assert.ok(spellings193('muga').length <= 8 && spellings193('erencia altes').includes('herencia altes') && spellings193('gramona inperial').includes('gramona imperial')); assert.ok(!spellings193('muga').includes('muga'));
const g193 = groupStoreRows139([{ id: 1, name: 'Vicalanda', subname: 'Caja de 6', winery: 'B', vintage: null, photo: null }, { id: 2, name: 'Vicalanda', subname: null, winery: 'B', vintage: null, photo: null }] as never, 'vicalanda'); assert.deepEqual(g193.map(row => row.id), [2]);
// vinos parecidos: ni el mismo vino ni uno dos veces
const habla = { id: 1, name: 'Habla del Silencio', winery: 'Habla' }, emilio = { id: 5, name: 'Emilio Moro', winery: 'Emilio Moro' };
assert.deepEqual(otherWines193(habla, [{ ...habla, id: 2 }, { id: 3, name: 'Habla No. 31', winery: 'Habla' }, emilio, { ...emilio, id: 6, winery: 'Bodegas Emilio Moro' }, { ...emilio, id: 7, name: 'Emilio Moro Crianza' }]).map(row => row.id), [3, 5, 7]);
console.log('ok 193: inicio y buscador');
