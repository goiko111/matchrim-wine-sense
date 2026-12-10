import assert from 'node:assert/strict';
import { pageNotes182, pairReason182, tidyRestaurantName182 } from '../src/utils/restaurantDisplay182';

let checks = 0; const check = (name: string, fn: () => void) => { fn(); checks += 1; };
check('title in front of the sentence is dropped (as seen on the iPhone, 9-dic)', () => {
  assert.equal(pairReason182('Paella de Marisco. Con Martín Códax: el albariño suele tener frescura y un perfil salino que acompaña el marisco sin taparlo.', 'Paella de Marisco.', 'Martín Códax'),
    'El albariño suele tener frescura y un perfil salino que acompaña el marisco sin taparlo.');
  assert.equal(pairReason182('Lomo Angus con Matarromera: un tempranillo de Ribera del Duero suele tener cuerpo y tanino para acompañar la grasa de esta carne.', 'Lomo Angus', 'Matarromera'),
    'Un tempranillo de Ribera del Duero suele tener cuerpo y tanino para acompañar la grasa de esta carne.');
});
check('names with regex characters', () => {
  assert.equal(pairReason182('Arroz (2 pers.). Con Juvé & Camps Brut: la burbuja limpia cada bocado de arroz meloso.', 'Arroz (2 pers.)', 'Juvé & Camps Brut'),
    'La burbuja limpia cada bocado de arroz meloso.');
});
check('a natural sentence is left alone', () => {
  const natural = 'El albariño de Martín Códax suele ser fresco y salino: acompaña la Paella de Marisco sin tapar el marisco.';
  assert.equal(pairReason182(natural, 'Paella de Marisco.', 'Martín Códax'), natural);
  assert.equal(pairReason182('Paella de Marisco con Martín Códax: van bien.', 'Paella de Marisco', 'Martín Códax'), 'Paella de Marisco con Martín Códax: van bien.');
  assert.equal(pairReason182('Texto', '', 'Vino'), 'Texto');
});
check('names without the final full stop', () => {
  assert.equal(tidyRestaurantName182('Tempura de Verduras.'), 'Tempura de Verduras');
  assert.equal(tidyRestaurantName182('Bollinger R.D'), 'Bollinger R.D');
  assert.equal(tidyRestaurantName182('...'), '...');
});
check('page notes: what the model says about its own reading is hidden; ours and what the carta says stay', () => {
  assert.deepEqual(pageNotes182([
    'Se ha alcanzado el máximo de 60 filas. Quedan filas visibles sin transcribir en la parte inferior de la columna derecha.',
    'Esta página tiene más de 60 líneas y solo hemos leído las 60 primeras. Para leer el resto, haz una foto de la parte que falta.',
    'Limite de 60 filas alcanzado; la cobertura de la pagina no esta confirmada.',
    'No se han leido filas con evidencia suficiente.',
    'Los arroces se sirven para un mínimo de dos personas, sin medias raciones.',
    '53 precios no cuadraban con la línea de la carta y se han dejado sin poner; si los ves, ponlos con el lápiz.',
  ]), ['Esta página tiene más de 60 líneas y solo hemos leído las 60 primeras. Para leer el resto, haz una foto de la parte que falta.',
    'Los arroces se sirven para un mínimo de dos personas, sin medias raciones.',
    '53 precios no cuadraban con la línea de la carta y se han dejado sin poner; si los ves, ponlos con el lápiz.']);
});
check('183: a page with nothing of its kind says so, also for a page read before 183', () => {
  const old = ['Todos los precios incluyen IVA.', 'No hemos encontrado líneas que se lean bien en esta página.'];
  assert.deepEqual(pageNotes182(old, 'wine'), ['Todos los precios incluyen IVA.', 'En esta página no hemos visto vinos. Si los hay, haz una foto más de cerca.']);
  assert.deepEqual(pageNotes182(old, 'food'), ['Todos los precios incluyen IVA.', 'En esta página no hemos visto platos. Si los hay, haz una foto más de cerca.']);
  assert.deepEqual(pageNotes182(old), old);
  assert.deepEqual(pageNotes182(['En esta página no hemos visto vinos. Si los hay, haz una foto más de cerca.'], 'wine'), ['En esta página no hemos visto vinos. Si los hay, haz una foto más de cerca.']);
});
console.log(JSON.stringify({ checks, passed: true, scope: 'restaurant display 182: pure text helpers; no model behaviour verified' }));
