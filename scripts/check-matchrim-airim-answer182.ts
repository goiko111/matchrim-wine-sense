import assert from 'node:assert/strict';
import { AIRIM_UNVERIFIABLE_FALLBACK182, assertAiRimConsumerAnswer95, safeAiRimAnswer182 } from '../src/utils/aiRimConsumer95';

let checks = 0; const check = (name: string, fn: () => void) => { fn(); checks += 1; };
check('a fact with a percentage is an answer, not a personal note', () => {
  for (const fact of ['Un oporto ronda el 20 % de alcohol, bastante más que un tinto de mesa.',
    'Un rioja clásico suele llevar un 80% de tempranillo y el resto garnacha y graciano.',
    'El cava debe pasar al menos 9 meses en botella. Un brut nature tiene 12.5 % vol.']) {
    assert.equal(assertAiRimConsumerAnswer95(fact), fact); assert.equal(safeAiRimAnswer182(fact), fact);
  }
});
check('a percentage about the person or about fit is still refused', () => {
  for (const claim of ['Tu afinidad es 98%', 'Encaja en un 90 % con lo que buscas', 'Te gustará con un 85% de probabilidad', 'Coincide al 92 % con el perfil',
    'Matchrim: 98', 'Afinidad personal de 98 sobre 100', 'Acidez: 4/5', 'Es ideal para ti', 'He probado ese vino', 'Ficha sensorial verificada']) {
    assert.throws(() => assertAiRimConsumerAnswer95(claim), claim);
    assert.equal(safeAiRimAnswer182(claim), AIRIM_UNVERIFIABLE_FALLBACK182, claim);
  }
});
check('one sentence that claims too much goes; the rest of the answer stays', () => {
  const answer = 'Con un chuletón pide un tinto con cuerpo, como un Ribera del Duero o un Toro.\nEs ideal para ti. Si la carne va muy hecha, mejor uno más joven y afrutado.';
  const shown = safeAiRimAnswer182(answer);
  assert.match(shown, /Ribera del Duero o un Toro\./); assert.match(shown, /mejor uno más joven y afrutado\./);
  assert.doesNotMatch(shown, /ideal para ti/); assert.doesNotThrow(() => assertAiRimConsumerAnswer95(shown));
});
check('too little left is not an answer', () => {
  assert.equal(safeAiRimAnswer182('Tu afinidad es 98%. Pídelo.'), AIRIM_UNVERIFIABLE_FALLBACK182);
  assert.equal(safeAiRimAnswer182('Podría ir con lubina si la salsa es ligera; escanea la etiqueta.'), 'Podría ir con lubina si la salsa es ligera; escanea la etiqueta.');
});
console.log(JSON.stringify({ checks, passed: true, scope: 'aiRIM answer filter 182: pure text; no model behaviour is verified here' }));
