# Matchrim 174 — auditoría de velocidad (2-dic-2026)

Encargo del propietario: «Ahora haz una auditoría basada en mejorar la velocidad de todo el sistema y haz los arreglos
necesarios. Y si necesitas subir una nueva versión a TestFlight, súbela.»

## Qué se midió y cómo

- **Trabajo propio de la app** (simulador, con el servidor de pruebas que responde al instante): tiempo desde el toque
  hasta que el contenido está en pantalla. `harness/perf174.mjs`.
- **Peticiones al servidor por pantalla** (el servidor de pruebas las anota todas).
- **Tamaño de lo que carga la app**: 13,6 MB en el propio teléfono (no se descarga); el arranque lee 528 KB de código y
  el resto de pantallas se leen cuando se abren.
- **Tienda pública de Winerim** (desde el Mac, 2-dic-2026): 0,40–0,68 s por búsqueda.

## Diagnóstico

1. La app no es lenta por sí misma: 20–130 ms por pantalla.
2. **Cada cambio de pestaña volvía a pedirlo todo al servidor.** Inicio 3 peticiones, Mis vinos 5, Perfil 15 (incluidas
   6 consultas a Winerim), aiRIM 2; y otra vez lo mismo al volver. Recorrer las cinco pestañas y volver: 37 peticiones.
   Con 4G cada una son décimas de segundo o más, y Mis vinos enseñaba su pantalla de carga hasta que llegaba la lista
   (en el teléfono llegó a agotar sus 10 s).
3. La primera vez que se abría cada pestaña tardaba 120–220 ms más que las siguientes (20–30 ms): leía su código entonces.
4. En la búsqueda, la pausa antes de preguntar (350 ms) era ya casi tanto como la respuesta de la tienda.
5. Lo que más se espera de verdad es del servidor y no se ha tocado: leer una carta (20–35 s) y la respuesta de aiRIM
   (15–25 s).

## Arreglos

1. **Memoria de lecturas en iOS** (`src/utils/readCache174.ts`). Lo que el servidor contestó hace un momento se contesta
   de memoria; dos lecturas idénticas a la vez viajan una sola vez; cualquier escritura en una tabla olvida lo
   recordado de ella, y una llamada a una función del servidor olvida los vinos y el test de la persona. Tiempos: vinos
   de la persona 30 s; test y rol 60 s; estilos y funciones de solo lectura de Winerim 5 min. Solo respuestas correctas,
   solo en memoria (al relanzar empieza limpia; al volver a la app tras tenerla en segundo plano, también), y la clave
   incluye la cuenta: una cuenta nunca ve la respuesta de otra. La web no se toca.
2. **Mis vinos enseña al instante la última lista vista** de esa sección (esta sesión, en memoria) mientras llega la nueva.
3. **El código de las otras cuatro pestañas se lee en reposo**, 2,5 s después de arrancar.
4. **Búsqueda**: la pausa antes de preguntar baja de 350 a 250 ms.

## Resultado medido (simulador, mismo recorrido)

| Paso | Peticiones antes | Peticiones después |
|---|---|---|
| Arranque → Inicio | 4 | 4 |
| Inicio → Mis vinos | 5 | 4 |
| Mis vinos → Perfil | 15 | 11 |
| Perfil → aiRIM | 2 | 0 |
| aiRIM → Escanear | 0 | 0 |
| Escanear → Inicio | 3 | 0 |
| Inicio → Mis vinos (2.ª vez) | 5 | 0 |
| Mis vinos → Inicio (2.ª vez) | 3 | 0 |
| **Total** | **37** | **19** |

Volver a una pestaña ya vista no hace ninguna petición durante el tiempo de la memoria.

## Propuestas que no he hecho (piden decisión o son del servidor)

- **aiRIM por partes**: hoy en iOS la respuesta se enseña entera cuando termina (15–25 s), porque antes de enseñarla se
  comprueba que no afirme notas ni datos sin verificar. Enseñarla según llega daría las primeras palabras en 1–2 s,
  pero esa comprobación tendría que hacerse por frases. Es una decisión de producto.
- **Lectura de cartas** (20–35 s) y **respuesta de aiRIM**: son tiempos del servidor.
- **Perfil** hace 11 peticiones la primera vez (6 a Winerim para sus vinos): se podrían pedir en una sola.

## No comprobado

- El efecto con red real: las cifras son del simulador, donde el servidor responde al instante. Lo que se debe notar en
  el teléfono es que volver a una pestaña es inmediato y que Mis vinos ya no enseña la pantalla de carga al volver.

## Candidata 174 (2-dic-2026) — subida a TestFlight

- Lleva, respecto a la 172 instalada en el teléfono: el arreglo de la 173 (ficha que no se abría desde aiRIM), el QA
  general del simulador (`MATCHRIM_174_QA_GENERAL_SIMULADOR_2026-12-02.md`) y esta auditoría. La 173 no se subió.
- `candidate174-r1` en el commit `227df20`: preparación y compilación correctas; archivo `archive174-r1` firmado y verificado.
- QA nativo: r317 (añadas, normal), r316 (añadas, máxima), r318 (catálogo, normal) y r319 (catálogo, máxima) pasan a la primera.
- Simulador sobre el binario compile174-r1 con la web del mismo commit, todo a la primera: j02–j12 85/85, ux166 13,
  ux166b 12, ux164 16, ux163 20, ux162 17, ux162b 8, ux161 7, ux159 7, ux158 16, ux168b 9; con letra máxima ux166b 12,
  ux168b 9, ux168c 11; ux172 8/8. Velocidad en ese binario: 19 peticiones en el recorrido, ninguna al volver;
  primera visita a cada pestaña 27–112 ms; búsqueda 356 ms (antes 440).
- `check-matchrim-speed174.ts` 9/9; resto de comprobaciones sin fallos nuevos.
- Subida a TestFlight el 2-dic-2026 con la autorización del propietario («…si necesitas subir una nueva versión a
  TestFlight, súbela»): `upload174-r1`, Apple acusó recibo (`appleUploadAcknowledged: true`). No comprobado que ya se
  pueda instalar. Solo beta interna. Un primer intento no llegó a exportar ni a subir: escribí mal el identificador del
  commit en la ficha de autorización y la validación lo rechazó.
- No comprobado: la 174 en el iPhone real.

## La 174 en el iPhone del propietario (3-dic-2026)

Instalada por el propietario («Ya instalada»); recorrida con el runner (`~/ClaudeCode/vivino-walk/runs/w01`–`w11`), por 4G,
con la cuenta de pruebas.

Visto y correcto:
- Volver a una pestaña ya vista: Mis vinos e Inicio aparecen en 0,0–0,1 s (antes había pantalla de carga).
- **Al tocar un vino sugerido por aiRIM se abre su ficha y se queda abierta** (arreglo de la 173).
- Valorar un vino en Mis vinos: «Probados» pasa de 12 a 13 al momento y se mantiene al cambiar de pestaña (la memoria de
  lecturas no enseña datos viejos tras guardar).
- «Encontrar vino»: el botón queda a la vista y responde con red real (tres tipos de vino con zona, uva y precio orientativo).
- Etiqueta desde la galería: Viña Coqueta 2017 reconocido con su nota.

Fallo encontrado y arreglado en la rama (para una 175):
- **La ficha de un estilo era el anuncio de la web**: «Seducción en estado puro», un corazón que llenaba la pantalla,
  «una huella imborrable en el corazón», «Potencia / Acidez / Dulzura» con rangos «0 a 5». En iOS dice ahora, con las
  palabras de la app: cómo suele ser (solo los rasgos que el estilo fija), qué tipos de vino pedir para probarlo (sin
  precios) y con qué comida suele ir bien. Ya no descarga las filas de estilos que no enseña.
  Comprobado: `check-matchrim-ux175.ts` 5/5; en el simulador, cuatro estilos sin fallos de pantalla y j02–j12 85/85.

Visto y no tocado (servidor):
- aiRIM sigue cerrando con «Confianza media: la orientación se basa en tu perfil, no en una referencia verificada».
- «Encontrar vino», a «probar una región nueva», propuso también Navarra, de la que la cuenta ya tiene un vino.
- En la ficha de un blanco, «Es como te gusta en todo» nombra también los taninos.

No comprobado en el teléfono: Menú de comida y carta con respuesta real en la 174; letra grande del sistema, cámara en
vivo y test guardado con la red caída. No hay build 175: la ficha de estilo nueva no está en el teléfono.

## Candidata 175 (3-dic-2026) — subida a TestFlight

- Encargo del propietario: «Sí, prepara la 175». Respecto a la 174 lleva solo la ficha de estilo para iOS.
- `candidate175-r1` en el commit `7036ea2`: preparación y compilación correctas; archivo `archive175-r1` firmado y verificado.
- QA nativo: r321 (añadas, normal), r320 (añadas, máxima), r322 (catálogo, normal) y r323 (catálogo, máxima) pasan a la primera.
- Simulador sobre el binario compile175-r1 con la web del mismo código, todo a la primera: j02–j12 85/85 y las pruebas
  de pantalla sin fallos, también con letra máxima; ux172 8/8; fichas de estilo sin fallos de pantalla.
- Subida a TestFlight el 3-dic-2026 con el sí expreso del propietario («Sí, sube la 175»): `upload175-r1`, Apple acusó
  recibo (`appleUploadAcknowledged: true`), a la primera. No comprobado que ya se pueda instalar. Solo beta interna.
- No comprobado: la 175 en el iPhone real.

## La 175 en el iPhone del propietario (3-dic-2026)

Instalada por el propietario («Ya instalada»); recorrida con el runner (`runs/x01`–`x13`), por 4G.

Visto y correcto:
- La ficha de estilo nueva: «Cómo suele ser», «Qué pedir para probarlo», «Con qué comida suele ir bien».
- Carta de vinos real desde la galería: 21 vinos leídos en 37 s, nota sobre la foto y «El que más encaja contigo».
- «Plato» real desde la galería: reconoce una brocheta con patatas y propone Gamay y Pinot noir.

Encontrado y arreglado en la rama (para una 176):
- La ficha de estilo se abrió una vez con el título tapado, al tocar mientras Perfil aún se deslizaba. Con pausa no se
  repite (teléfono y simulador). Salvaguarda: vuelve arriba un fotograma después.
- **El resultado de «Plato» y «Menú de comida» hablaba como un registro**: «1 lecturas devueltas», «El detector estima 1
  platos visibles; ha devuelto 1», «Faltan una botella identificada y sus datos sensoriales», «Hipótesis de maridaje del
  modelo», y el mismo aviso en cada tarjeta. En iOS ahora: «Esto es lo que vemos en tu foto», «Ideas de vino para
  acompañar, sin nota para ti» (dicho una vez), «Por qué puede ir bien», y un solo botón para ir a la carta de vinos
  cuando hay un solo plato. Comprobado: `check-matchrim-ux175.ts`, j02–j12 85/85 en el simulador.

Incidente: durante el recorrido el teléfono mostró otra app del propietario en vez de Matchrim; un toque del runner
pudo caer sobre ella. Se paró y se avisó. Desde entonces el runner lee la pantalla antes de tocar tras cada pausa.

No comprobado en el teléfono: el texto nuevo de «Plato» (no hay build 176); letra grande del sistema, cámara en vivo y
test guardado con la red caída.

## Candidata 176 (3-dic-2026) — subida a TestFlight

- Encargo del propietario: «si, prepara la 176 y cuando la ia te explica lo que tiene el plato, no se podría corregir? lo
  digo porque ese acompañamiento rojo son pimientos»; después, «Cuando esté lista, sube la 176».
- Lleva, respecto a la 175: el resultado de «Plato» y «Menú de comida» en llano; **«¿No es esto? Corregir»** en cada
  plato (lo corregido sustituye a lo leído, las ideas antiguas dan paso a «Ver vino para este plato» y la corrección
  viaja a aiRIM y a la búsqueda en la carta); y una pantalla abierta desde una página en movimiento empieza arriba.
- `candidate176-r1` (commit `8de6e8e`, QA nativo r324–r327 a la primera) no se subió: en su batería la ficha de estilo
  se abrió una vez con el título tapado (lo mismo visto en el teléfono con la 175). No se encontró un único
  desencadenante; el arreglo es general (congela la página un fotograma y, durante medio segundo, devuelve arriba
  cualquier movimiento que no haga la persona con el dedo) y se comprobó con un movimiento tardío simulado: antes
  fallaba, después pasa.
- `candidate176-r2` en el commit `6257edb`: preparación, compilación y archivo `archive176-r2` firmado; QA nativo r329
  (añadas, normal), r328 (añadas, máxima), r330 (catálogo, normal), r331 (catálogo, máxima), a la primera.
- Simulador sobre compile176-r2: j02–j12 85/85, todas las pruebas de pantalla también con letra máxima, ux172 8/8,
  ux176 9/9 (plato leído, corregido a «pimientos» y llevado a aiRIM), ux175 dos veces, 27 rutas sin fallos de pantalla.
- Subida: `upload176-r1`, Apple acusó recibo (`appleUploadAcknowledged: true`), a la primera. No comprobado que ya se
  pueda instalar. Solo beta interna.
- Antes de construir, la primera tentativa no arrancó porque otra sesión tenía reservado el escritorio del Mac; se
  esperó a su vencimiento con un único reintento.
- Pendiente (no aplicado): propuesta de servidor para rehacer las ideas en la misma pantalla,
  `docs/MATCHRIM_176_PROPUESTA_SERVIDOR_CORREGIR_PLATO_2026-12-03.md`.
- No comprobado: la 176 en el iPhone real.

## La 176 en el iPhone del propietario (7-dic)

Recorridos y01–y09 con la cuenta de pruebas. Versión instalada: 176.

- Foto de un plato: leída en 8,5 s como «Brocheta de carne con patatas fritas y salsa roja»; el resultado habla llano.
- «¿No es esto? Corregir» abre el texto leído; al añadir «(son pimientos, no salsa)» el título cambia, aparece
  «Corregido por ti. Cambiar» y los dos botones.
- «Ver vino para este plato» lleva el plato corregido a aiRIM (campo «Plato» y «Carta de comida»); «Analizar»
  respondió para la brocheta con pimientos.
- Las páginas de estilo (Tinto Goloso, Rosado Gastronómico) abren arriba aunque se toquen con la lista en movimiento.

Visto y arreglado en la rama (para una 177; sin compilar ni subir):

- Al llegar a aiRIM desde un plato corregido había que bajar para encontrar «Analizar» y volver a bajar para ver la
  respuesta. Ahora la pregunta se envía sola una vez (`&auto=1`) y la respuesta se trae a la vista.
- La respuesta decía «Hipótesis de maridaje, sin puntuación personal» y dos veces «Idea fuera de carta;
  disponibilidad no comprobada». Ahora: «Ideas de vino para tu plato, sin nota para ti»; las líneas sobre la carta solo
  salen si la persona ha pegado una carta, y en palabras llanas; el título de cada idea es solo el vino cuando el plato
  es el que se preguntó.
- Simulador: `ux176.mjs` 13 de 13 (con respuesta simulada de `ai-wine-chat` solo para el plato corregido).

Sin comprobar: «Menú de comida» con una carta real; texto grande del sistema; cámara en vivo.
Del servidor, sin tocar: la línea final «Confianza media…» de aiRIM; «Encontrar vino» propone Navarra como región nueva
aunque ya está probada; la ficha de un blanco nombra taninos en «Es como te gusta en todo».
`check-matchrim-native-airim99.ts` falla igual con y sin estos cambios (literal de AiRimChat; ya fallaba).

## Candidata 177 (7-dic) — lista, sin subir

Commit `b62a2a6`. `candidate177-r1`, `compile177-r1`, nativas r332–r335 en verde, `archive177-r2` (el r1 falló su
comprobación de fuentes porque edité un fichero del repositorio principal durante la compilación; aparté el cambio y
repetí solo el archivado). Batería del simulador igual que la de la 176 (j02–j12 85/85, ux172 8, ux175, ux176 13/13).
Ficha: `qa-artifacts/testflight177-20261207/RELEASE.json`. Falta el OK expreso para subir.
Regla que me dejo: no tocar `src/` del repositorio principal mientras corre una compilación.

## Trabajo hacia la 178 (7-dic) — en la rama, sin candidata todavía

Hecho sin el iPhone del propietario: solo simulador (sin red exterior, servidor simulado) y comprobaciones de código.

**Lo que la IA lee o deduce y ahora se puede corregir**
- Menú de comida: «No es un plato. Quitar de la lista» en cada línea; el botón de abajo usa el plato corregido.
- Carta de vinos y etiqueta con nota calculada desde una tienda: dice con qué vino de la tienda se calculó y deja quitar la nota («¿No es este vino?»), con deshacer.
- Etiqueta corregida a mano: se olvida la lectura anterior guardada del mismo vino.
- Chat de aiRIM: manda la pregunta y la respuesta anteriores para que «no, era un blanco» se entienda.
- Etiqueta que Winerim no tiene: lo dice llano y deja el nombre leído en el buscador para corregir una letra.

**Recorrido como persona nueva**
- Formulario guiado de aiRIM: «Analizar» arriba; restaurante, presupuesto y cartas esperan plegados como opcionales.
- Frases llanas en el contexto de aiRIM (formulario y chat): «Te responderé con tus gustos del test…» en lugar de «Perfil Matchrim base / contexto / afinidad / memoria».
- Añadir un vino a mano: región, país, uvas, alcohol y cata plegados.
- Restaurante: los tres pasos solo en el arranque vacío. Foto de plato: sin aviso «Plato analizado» encima del título.
- Ficha de un blanco: «suavidad en boca» en vez de taninos.

**Letra muy grande (tamaño máximo de accesibilidad, 312 %)**
- Formulario guiado de aiRIM: el título quedaba de una letra de ancho (los dos cuadrados de la cabecera crecen con la
  letra y llenaban la fila). Ahora el icono decorativo se quita y el título ocupa su línea.
- Hoja «¿Cuál es tu vino?»: la segunda línea del título se cortaba; ahora cabe en una.
- El recorrido del arnés perdía el tamaño al recargar la página (lo pone el código nativo al arrancar); `MAX=1` lo repone.
  El resto de pantallas del recorrido se leen y se desplazan bien a ese tamaño.

**Servidor caído, lento o sin respuesta (`harness/net178.mjs`)**
- Formulario guiado: conserva lo escrito y avisa; con respuesta vacía decía «datos no verificables o un formato no
  válido», ahora «No he podido darte una respuesta clara. Pulsa «Analizar»…».
- Foto de plato: mensaje y «Reintentar»; con lentitud muestra los segundos y deja cancelar. Dice «archivo» por la foto
  (texto compartido con la web y fijado por su QA; sin tocar).
- No cubierto por el guion: el chat libre con fallo (lo cubre j08) y «Encontrar vino» más allá de la pantalla inicial.

**Comprobaciones**
- `check-matchrim-ux178.ts` y `harness/ux178.mjs` (simulador) nuevas. `check-matchrim-consumer95-airim.ts` vuelve a pasar.
- `check-matchrim-native-airim99.ts` sigue fallando: compara los dos archivos de aiRIM con una foto fija del 21-oct y
  cualquier cambio posterior la rompe. No está en la cadena de compilación. Pendiente de decidir si se retira.

**Sin verificar (necesita servidor real o el iPhone)**
- Que el modelo real respete las frases llanas pedidas y use el intercambio anterior.
- Quitar la nota de tienda en una etiqueta escaneada (ningún dato de prueba llega a esa pantalla).
- Lectura de cartas reales fotografiadas: el simulador no tiene red exterior.

Propuestas de servidor (sin aplicar): `docs/MATCHRIM_178_PROPUESTAS_SERVIDOR_2026-12-07.md`.

## Candidata 178 (7-dic) — lista, sin subir

- Commit `1e49ed7`. `candidate178-r1`, `compile178-r1`, `archive178-r1` (firmado, `uploaded: false`).
- Pruebas nativas: r336 (añada, letra máxima), r337 (añada, normal), r338 (catálogo, normal), r339 (catálogo, máxima): pasan.
- Simulador sobre la 178: recorridos j02–j12 85/85, tanda ux172 8, ux175, ux176 13/13, ux178 18/18. El único aviso
  (ux168c max, aiRIM sin servidor) es el mismo que en la 176 y la 177.
- Carpeta de publicación: `qa-artifacts/testflight178-20261207/RELEASE.json`. Falta `HUMAN-AUTHORIZATION.json`: la
  subida necesita el sí expreso del propietario. Incluye todo lo de la 177, que tampoco se subió.

## 178 subida a TestFlight (8-dic)

- Goiko respondió «Sube la 178» a «¿Subo la 178 a TestFlight?». Autorización en
  `qa-artifacts/testflight178-20261207/HUMAN-AUTHORIZATION.json` (commit leído de `candidate178-r1/preparation.json`).
- `export178-r1` y `upload178-r1`: Apple aceptó la subida. Que aparezca instalable en TestFlight no está comprobado.
- La 177 no se subió; la 178 la incluye. Siguiente compilación: 179.

## Trabajo hacia la 179 (8-dic) — en la rama, sin candidata; servidor sin desplegar

Goiko aprobó las propuestas de servidor 1–4 («ok a todo») y retirar `check-matchrim-native-airim99.ts` (retirada).
Detalle y tabla en `docs/MATCHRIM_178_PROPUESTAS_SERVIDOR_2026-12-07.md`.

- **Plato corregido:** al guardar la corrección la app pide las ideas de nuevo y las cambia en la misma pantalla
  («Buscando vino para tu plato…»). Con el servidor de hoy quedan los dos botones de la 176.
- **Restaurante, «Corregir lectura» (iOS):** precio, moneda, copa/botella y «hoy sí lo tienen». Solo se marca como de
  la persona lo que difiere de la carta. Si el servidor lo rechaza, compara con lo leído y lo dice.
- **Chat:** turnos reales (`history`) solo cuando el servidor ha respondido con `history_turns`.
- **«Encontrar vino»:** solo servidor (regiones ya valoradas).
- Comprobaciones nuevas: `check-matchrim-food-correction179.ts`, `check-matchrim-restaurant-user179.ts`,
  `check-matchrim-server179.ts`. Simulador (`harness/ux179.mjs`, servidor simulado antiguo y propuesto): 22 ok;
  ux176 13, ux178 18, j11 9/9, j08 4/4 sobre el binario de la 178 con la web de la rama.
- Ya fallaban antes y siguen igual (instantáneas congeladas): `cloud-snapshot`, `consumer95-personas`,
  `feedback-server96`, `food-summary96`, `openai92-routing`, `special-moments95`.
- Sin verificar: el modelo real con cualquiera de los cuatro cambios; letra máxima en el diálogo nuevo; iPhone real.

## La 178 en el iPhone de Goiko (8-dic) y lo que cambia en la 179

Recorrido con la cuenta de pruebas y el servidor real (`~/ClaudeCode/vivino-walk/runs/` z01–z17).

Bien: el chat entiende una corrección («prefiero tinto» mantuvo la paella); Restaurante enseña los tres pasos cuando
está vacío; la ficha de vino se lee bien.

| Visto en la 178 | En la 179 |
|---|---|
| Foto sin platos: «Hemos leído 0 platos… comprueba que estén todos» | «No hemos visto platos en esta foto…» y «Elegir otra foto» |
| Con una respuesta en el chat desaparecen ejemplos y consultas guiadas, sin vuelta | Botón «Empezar otra conversación» |
| La respuesta recomendaba blanco y los vinos sugeridos eran un tinto y rosados | Los sugeridos siguen el color de la respuesta |
| «La confianza es media porque…» en la respuesta del chat | Se pide al modelo que no la califique; sin verificar con el modelo real |
| Ficha de PSI 2023 con textos de la añada 2021 | Sin arreglar: es dato del catálogo |

No probado en el móvil: motivos del formulario guiado, foto real de un menú, rechazo de una estimación de tienda,
etiqueta no encontrada.

Candidata: `candidate179-r2` (commit `cc6ee77`), pruebas nativas r344–r347, `archive179-r2`. Simulador con la web de
la rama: ux179 25 ok, ux176 13, ux178 18, j08 4/4. Carpeta `qa-artifacts/testflight179-20261208/RELEASE.json`;
falta `HUMAN-AUTHORIZATION.json` (sí expreso del propietario). La `candidate179-r1` (`b7b9f3a`) queda sin usar.

## 179 subida a TestFlight (9-dic)

- Goiko respondió «Sí, sube la 179» a «¿Subo la 179 a TestFlight?». Autorización en
  `qa-artifacts/testflight179-20261208/HUMAN-AUTHORIZATION.json` (commit `cc6ee77`, leído de
  `candidate179-r2/preparation.json`).
- `export179-r1` y `upload179-r1`: Apple aceptó la subida. Que aparezca instalable en TestFlight no está comprobado.
- Servidor: las cuatro propuestas siguen sin desplegar. Siguiente compilación: 180.

## 180 subida a TestFlight (9-dic)

- Goiko respondió «Sí, súbela» a «¿Preparo y subo la build 180 a TestFlight?». Autorización en
  `qa-artifacts/testflight180-20261209/HUMAN-AUTHORIZATION.json` (commit `8b48b6a`, leído de
  `candidate180-r1/preparation.json`).
- candidate180-r1: prepare, compile, QA nativa r348–r351 y archive180-r1 en verde. `export180-r1` y `upload180-r1`:
  Apple aceptó la subida. Que aparezca instalable en TestFlight no está comprobado.
- Cambios respecto a la 179: repaso en simulador del 9-dic (pasaporte, aviso del test, página de carta no leída a la
  vista, precio «sin moneda en la carta», «…» de Mis vinos en la fila del título) y reglas 180 de Restaurante
  (precios por columnas Copa/Botella) con `clientRules180`.
- Servidor: restaurant-workspace91 desplegado a las 15:16:05 UTC (main 2b1312b). Cuando la 179 deje de usarse,
  quitar `restaurantLegacyPrices180`.
- Sin verificar: la 180 en un iPhone real; precios por columnas contra el servidor y el modelo reales.

## Build 181 subida a TestFlight (9/12, commit 9dd03bf)

- Autorización: «Sí, súbela» a «¿Preparo la build 181 y la subo a TestFlight?».
- candidate181-r1: prepare, compile, QA nativa r352–r355 y archive181-r1 en verde. `export181-r1` y `upload181-r1`:
  Apple aceptó la subida. Que aparezca instalable en TestFlight no está comprobado.
- Cambios respecto a la 180: repaso en el iPhone del 9-dic («¿Me gustará este vino?» lleva a la fila del vino y responde
  junto a él; avisos de lectura a la vista; páginas de hasta 120 líneas con `rowLimit181`; añada sin repetir; aiRIM
  nombra tipos de vino concretos; «Zonas que suelen encajarte» en el perfil; pestañas de Mis vinos más compactas).
- Servidor: restaurant-workspace91 desplegado a las 18:43:16 UTC (main 6181c29) y probado en el iPhone con la 180.
- Sin verificar: la 181 en un iPhone real; el límite de 120 líneas y el aiRIM nuevo contra el servidor y el modelo reales.

## Trabajo hacia la 182 (noche del 9/12) — en la rama, sin candidata; servidor sin desplegar

Hecho sin el iPhone, todo en el simulador con el servidor de pruebas. Nada de esto está en ninguna build.

- Restaurante: nombres sin punto final, frase del maridaje sin el título «Plato. Con Vino:», avisos de lectura en
  palabras de cliente, «Buena opción» para la pareja correcta, nota personal para las 12 parejas, mensaje claro cuando
  una web no deja descargar la carta.
- Inicio: las tres tarjetas de «Para tu paladar» ya no repiten la misma frase.
- Mis vinos: el mismo vino escaneado dos veces queda una sola vez.
- aiRIM: una respuesta ya no se sustituye entera por un texto genérico porque mencione un porcentaje de alcohol o de
  uva; si una frase afirma de más, se quita solo esa frase.
- Letra al máximo de iOS: recorridas 16 pantallas, los resultados de los tres escaneos, fichas, diálogos, formularios
  y pantallas sin sesión. Arreglado: botón «+» de Mis vinos fuera de pantalla (también falla en la 180 y la 181),
  nombre del vino recomendado de la carta con una letra por línea, ficha de vino de Inicio, privacidad y términos,
  cuadro de escribir de aiRIM, avisos con icono, buscador del resultado de etiqueta.

Sin verificar: nada de lo anterior se ha visto en un iPhone real; los cambios de servidor de la 182 no están
desplegados y sus reglas nuevas para el modelo no se han probado contra el modelo real.

### Candidata 182 preparada, sin subir (9/12, 23:19)

Código: commit 8c888f0. Compilación `compile182-r1`, cuatro pruebas nativas `native220-r356` a `r359` (etiqueta y
catálogo, letra normal y máxima) aprobadas, archivo `archive182-r1` firmado. No se ha exportado ni subido: falta el
sí expreso de Goiko (`HUMAN-AUTHORIZATION.json`). Script listo: `~/ClaudeCode/matchrim-build182/upload182.sh`.

### Build 182 subida a TestFlight (10/12, 04:52, commit 8c888f0)

- Autorización: «Sí, súbela» a «¿Subo la build 182 a TestFlight («Sí, súbela») o prefieres probar antes la 181?».
- `export182-r1` y `upload182-r1` aprobados; Apple acusó recibo («Upload succeeded», el paquete queda procesándose).
- No confirmado: que TestFlight ya la ofrezca para instalar, ni nada en un iPhone real.
- Servidor sin cambios: `restaurant-workspace91` y `restaurant-import91` «182», `ai-wine-chat` y `analyze-shop-link`
  siguen sin desplegar (cada uno con su resumen y su OK).
- Aviso de Apple en la subida: desde abril de 2027 habrá que compilar con el SDK de iOS 27 (Xcode 27).

### Servidor «182»: `restaurant-workspace91` desplegada (10/12, 04:07:19 UTC, main a09e341)

- Autorización: «Sí, despliégala» a «¿Despliego `restaurant-workspace91` con los cambios de la 182?».
- A `main` fue solo `supabase/functions/_shared/matchrim-restaurant91.ts` (10 líneas): las notas del modelo sobre su
  propia lectura (filas, cobertura, límites) se filtran, el modelo anota solo lo que la carta avisa al cliente, y
  `strong` queda como mucho para la mitad de las parejas cuando hay seis o más.
- Antes: workspace91 171, columns180 14, ranking91 13, provider91 55, session91 22, documents91 27, display182 5,
  user179 6, dedup93 46, y `deno check` de la función.
- Lovable confirma coincidencia con a09e341 y despliegue solo de esa función, sin publicar la web.
- En producción: la función arranca y responde su propio 401 sin sesión. No se ha hecho ninguna lectura real ni
  ninguna llamada al modelo: falta ver en el iPhone que los avisos y las bandas salen como se espera.
- Siguen sin desplegar: `restaurant-import91`, `ai-wine-chat`, `analyze-shop-link`.

### Servidor «182»: `restaurant-import91` desplegada (10/12, 04:17:40 UTC, main 8f14e14)

- Autorización: «Sí, despliégala» a «¿Despliego también `restaurant-import91`?».
- A `main` fueron `_shared/matchrim-restaurant-import91.ts` (mensaje claro y registro del código y el host cuando la
  web se niega) y `_shared/matchrim-restaurant-url-transport91.ts` (una línea: `User-Agent` y `Accept-Language`).
- Antes de llevarlo: la rama tenía `chunks: Uint8Array[]` y main `Uint8Array<ArrayBuffer>[]` (arreglo del bot de
  Lovable del 25/10). Con el tipo de la rama `deno check` fallaba; la rama conserva ahora el de main (50c5670).
- Pruebas: documents91 27 y `deno check` de la función.
- En producción: la función arranca y responde su 401 sin sesión. No se ha importado ningún enlace real: hace falta
  una sesión de la app. Que desaparezca el 404 de neo2.com y covermanager.com sigue siendo una hipótesis.
- Visto de paso: el 401 de esta función dice «La sesion no es valida. Inicia sesion de nuevo.», sin tildes.
- Siguen sin desplegar: `ai-wine-chat`, `analyze-shop-link`.

### Servidor «179»: `ai-wine-chat` desplegada (10/12, 04:31:53 UTC, main 2e598e2)

- Autorización: «Sí, despliégala» a «¿Despliego `ai-wine-chat` (aiRIM con el historial real de la conversación)?».
- A `main` fue solo `supabase/functions/ai-wine-chat/index.ts` (32 líneas): acepta `history` (hasta 6 turnos de 1.200
  caracteres, datos de la app y nunca instrucciones; cualquier otra forma se rechaza con 400) y responde con
  `history_turns`. Las apps desde la 179 empiezan a mandar los turnos en cuanto ven ese campo; antes mandaban solo la
  pregunta y la respuesta anteriores dentro del contexto. La web no manda `history` y sigue igual.
- `main` y la rama coincidían en todo lo demás (sin arreglos del bot pendientes); `deno check` pasa en los dos.
- Pruebas: server179 6, airim-answer182 4.
- En producción: la función arranca y rechaza un mensaje vacío con 400. No he hecho ninguna pregunta real (sería una
  llamada al modelo): falta ver en el iPhone que una corrección («no, era un blanco») se entiende.
- Coste: cada pregunta de aiRIM en una conversación larga lleva ahora hasta 7.200 caracteres de turnos anteriores en
  vez de unos 1.300.
- Sigue sin desplegar: `analyze-shop-link`.

### Servidor «179»: `analyze-shop-link` desplegada (10/12, 04:44:22 UTC, main 70abb50)

- Autorización: «Sí, despliégala» a «¿Despliego `analyze-shop-link`?».
- A `main` fue solo `supabase/functions/analyze-shop-link/index.ts`: con sesión lee las regiones y países de los vinos
  que la persona ya ha valorado (hasta 300 filas suyas, solo esos dos campos, sin nombres de vino) y pide al modelo que
  no proponga como nueva ninguna de ellas (hasta 30). Sin sesión, igual que antes.
- `main` y la rama solo diferían además en tres líneas de estilo (orden de un import, una variable, una línea en
  blanco), sin efecto. `deno check` pasa; server179 6.
- En producción: la función arranca y rechaza una petición vacía con 400. No se ha hecho ninguna petición real (sería
  una llamada al modelo): falta ver en la app que «probar una región nueva» no repite regiones ya valoradas.
- Con esto no queda ninguna función de servidor pendiente de desplegar de las preparadas para 179–182.
- Visto de paso: el mensaje de petición vacía dice «Escribe que vino buscas», sin tilde.

### Build 182 en el iPhone real (10/12, 05:53–06:17) con el servidor desplegado hoy

Cuenta de pruebas, runner `~/ClaudeCode/vivino-walk` (pasadas w01–w33). `devicectl` confirma Matchrim 1.0 (182).

Lo que pasa:
- **Carta de vinos** («Asia vinos.pdf», releída desde Archivos): 74 vinos con precio en la página 1 (con la 180 eran
  60 por el tope de líneas); 31 s hasta tener la página 1. El aviso que sale es el de la carta («Todos los precios
  incluyen IVA»); ya no aparece texto sobre filas, cobertura o límites.
- **Maridajes**: 12 parejas, 6 «Muy buena pareja» y 6 «Buena opción» (antes las 12 iguales). Platos sin punto final,
  la frase no repite «Plato. Con Vino:», nota personal en las 12 (7 con estimación, 5 «no tenemos la ficha»), aviso de
  la carta sobre los arroces. No medí el tiempo exacto (menos de 95 s).
- **Importar por enlace**: el PDF de neo2.com (Santerra) que daba 404 se añade con sus 2 páginas; el de
  restaurante.covermanager.com (Goleta) se descarga y la app lo reconoce como ya añadido.
- **aiRIM**: «¿Qué vino pido con un entrecot?» → tipos concretos (Mencía joven del Bierzo, Garnacha fresca,
  Tempranillo crianza). «No, al final será lubina al horno» → Godello de Valdeorras o Albariño, sin repetir lo anterior.
- **Encontrar vino, región nueva**: propone Bierzo y Méntrida y dice que no figuran entre las ya valoradas.
- **Inicio**: de las tres tarjetas de «Para tu paladar» solo la primera lleva frase.

Lo que falla o sobra (para la 183):
1. Página 2 de «Asia vinos.pdf» (cervezas, licores, refrescos): dice «No hemos encontrado líneas que se lean bien en
   esta página». La página se lee bien; lo que no tiene es vino. Texto del servidor (`matchrim-restaurant91.ts:345`).
2. Con «Ver páginas» abierto, los avisos salen bajo cada página y otra vez en el resumen del documento.
3. «Eliminar <carta>» borra el documento y sus 74 vinos al primer toque, sin confirmar ni deshacer.
4. Enlace a un PDF servido como `application/octet-stream` (covermanager.com/files/CartaTamarine2023.pdf, 10,7 MB):
   «La URL no devuelve HTML, PDF o una imagen compatible». No miramos si el contenido empieza por `%PDF`.
5. La lista de maridajes (`<ol tabIndex={-1} aria-label="Combinaciones">`) queda como un único elemento enfocado en
   el árbol de accesibilidad: las tarjetas no aparecen. Posible problema con VoiceOver; sin comprobar con VoiceOver.
6. aiRIM: bajo la respuesta del entrecot, «Del catálogo de Winerim, para tu paladar» propone un clarete y un cava
   rosado: son los tres de Inicio, no tienen que ver con la pregunta.
7. Mensajes del servidor sin tildes: «La sesion no es valida» (import91), «Escribe que vino buscas» (shop-link).
8. El visor de página abre con el anillo de foco marcado sobre la cruz de cerrar.

Sin comprobar: letra máxima en el iPhone (hay que cambiar un ajuste de iOS), escaneo de etiqueta, horizontal, modo
avión. Capturas con avisos de otras apps, no enviar ni copiar: `runs/w21` (c04, c05, sheet0) y `runs/w28/a.png`.

### Trabajo hacia la 183 (10/12, tras la revisión en el iPhone) — sin subir ni desplegar

App (`src/pages/Restaurant.tsx`, `src/utils/restaurantDisplay182.ts`):
- La papelera de una carta con líneas leídas pregunta antes y dice qué se pierde («¿Quitar «Asia vinos.pdf»? Se
  quitan también los 74 vinos leídos en ella y lo que hayas corregido»). Una carta sin leer se quita sin preguntar.
- Con «Ver páginas» abierto, el resumen de avisos del documento se oculta: cada aviso sale una vez, bajo su página.
- Página sin nada de su tipo: «En esta página no hemos visto vinos (o platos). Si los hay, haz una foto más de
  cerca.» También para páginas leídas antes, que guardan el texto antiguo.
- Tras comparar, el foco va a un título («12 maridajes, del mejor al más justo») y no a la lista entera.
- El visor de página abre con el foco en el diálogo, no en la cruz.
- Un enlace que no es una carta muestra nuestro mensaje con el siguiente paso, no el texto del servidor.

Servidor, sin desplegar (cada uno con su resumen y su OK):
- `restaurant-workspace91`: el aviso de página sin filas sale por tipo (`restaurantNoRows183`).
- `restaurant-import91`: un PDF o una foto servidos como descarga genérica (`application/octet-stream` y parecidos, o
  sin tipo) se aceptan por su contenido; lo demás se sigue rechazando. Mensaje de sesión con tildes.
- `analyze-shop-link`: «Escribe qué vino buscas…» con tilde.

Pruebas: documents91 28 (+1), display182 6 (+1), workspace91 171, columns180 14, session91 22, dedup93 46, server179 6,
qa136 7; `deno check` de las tres funciones. Simulador (web de la rama sobre el binario 182): `ux183` 8/8 nuevo,
j11-restaurant 9/9, ux179 25, ux180 4/4, ux181 8/8, ux182 9/9.

Sin verificar: nada de esto en un iPhone (hace falta la build 183); que el título enfocado resuelva lo que se vio en
el árbol de accesibilidad; el enlace de Tamarine contra el servidor real. Pendiente de decisión de Goiko: las
sugerencias de catálogo bajo una respuesta de aiRIM que no tienen que ver con la pregunta (punto 6).

### Nivel 2 confirmado y servidor de la 183 desplegado (10/12)

Goiko confirmó en esta sesión, con «Sí, sin preguntar», que las builds de Matchrim suben a TestFlight y las funciones
de servidor se despliegan en Lovable sin preguntar cuando pasan las comprobaciones, con aviso después. Siguen fuera:
la web, los testers externos, la revisión beta de Apple, envíos a terceros y cualquier gasto.

- main `f4da832` (sobre `70abb50`): solo cuatro archivos (`_shared/matchrim-restaurant-import91.ts`,
  `_shared/matchrim-restaurant91.ts`, `restaurant-import91/index.ts`, `analyze-shop-link/index.ts`), idénticos a la
  rama en `4aa451a`. `deno check` de las tres funciones sobre una copia fuera del repositorio.
- Lovable: un mensaje; confirmación del lote para `restaurant-import91`, `restaurant-workspace91` y
  `analyze-shop-link` el 10/12/2026 a las 05:49:33 UTC. Web sin publicar.
- Arranque en producción, sin llamadas al modelo: workspace91 `{}` → 401 con nuestro mensaje; import91 → 401 «La
  sesión no es válida. Inicia sesión de nuevo.»; analyze-shop-link `{}` → 400 «Escribe qué vino buscas…» (los dos
  textos con tilde prueban que corre el código nuevo).
- Sin verificar: el enlace de Tamarine (PDF servido como descarga genérica) contra el servidor real; hace falta una
  sesión de la app.

### Build 183 subida a TestFlight (10/12, 07:00)

- Fuente `4aa451a`. candidate183-r1: prepare, compile, QA nativo r360–r363 y archive183-r1 firmado, todo en verde.
- Simulador sobre el binario 183 (web de la rama): ux183 8/8, j11-restaurant 9/9, ux179 25, ux180 4/4, ux181 8/8,
  ux182 9/9, j01-home 4/4, j08-airim 4/4. No se repitió la batería entera de 20.
- `qa-artifacts/testflight183-20261210/`: RELEASE.json, HUMAN-AUTHORIZATION.json (cita «Sí, sin preguntar» y la
  pregunta), export183-r1 y upload183-r1. Apple acusó recibo de la subida; que sea instalable no está confirmado.
- Beta privada. Sin testers externos ni revisión beta. Web sin publicar.
- Sin verificar: la 183 en un iPhone real (instalarla es cosa de Goiko); el foco de la lista de maridajes con
  VoiceOver; el enlace de Tamarine contra el servidor real; letra máxima, escaneo de etiqueta, horizontal y modo
  avión en el iPhone.

### Build 183 en el iPhone real (10/12, 07:29–07:35)

Instalada por Goiko desde TestFlight (devicectl: Matchrim 1.0 (183)). Recorridos `vivino-walk/runs/x01…x09`, cuenta de
pruebas, servidor de hoy (`f4da832`).

- El borrador de la 182 sigue ahí tras actualizar: 39 platos, 74 vinos.
- Avisos: con «Ver páginas» cerrado, una vez fuera; abierto, solo bajo su página. La página 2 de la carta de vinos
  dice «En esta página no hemos visto vinos. Si los hay, haz una foto más de cerca.» (era una lectura guardada con el
  texto antiguo).
- Visor de página: abre sin recuadro en la cruz.
- Papelera de «Asia vinos.pdf»: pregunta «¿Quitar «Asia vinos.pdf»? Se quitan también los 74 vinos leídos en ella y lo
  que hayas corregido.»; «Cancelar» conserva los 74 vinos.
- Maridajes: 12, con el título «12 maridajes, del mejor al más justo»; el árbol de accesibilidad expone ya cada
  tarjeta con su plato, vino, nota personal, motivo y botones (en la 182 era un solo elemento).
- Enlace `covermanager.com/files/CartaTamarine2023.pdf` (PDF servido como descarga genérica, 10,7 MB): entra como
  «CartaTamarine2023.pdf · 14 páginas». No se leyó; al quitarlo sin leer no pregunta y el borrador queda como estaba.

Sin verificar: VoiceOver de verdad (solo el árbol de accesibilidad); el mensaje propio cuando el enlace no es una
carta; letra máxima, escaneo de etiqueta, horizontal y modo avión.

### Build 183 con la letra máxima en el iPhone real (10/12, 08:13–08:26)

Con permiso expreso de Goiko («Sí, cámbialo») se cambió el tamaño de letra de iOS: estaba en «Tamaños más grandes»
apagado y control al 50 %; se puso encendido y al 100 %, y al terminar se devolvió a apagado y 50 % (comprobado en
el árbol de Ajustes). Recorridos `vivino-walk/runs/y01…y05, z01…z14`. No enviar ni copiar `runs/z02/e1.png`,
`runs/z02/sheet0.jpg`, `runs/z04/p2.png`, `runs/z04/p3.png` ni `runs/z04/sheet0.jpg` (llevan avisos de otras apps);
`runs/z01` lleva el correo de la cuenta en Perfil.

Bien con letra máxima: Inicio, Escanear, Mis vinos (el «+» en pantalla), Perfil, la ficha «El vino y tú», aiRIM,
Restaurante (pestañas apiladas, carta de vinos, avisos una sola vez, visor de página, pregunta de la papelera con
«Quitar» y «Cancelar» apilados) y los 12 maridajes con su nota personal. Ningún texto cortado ni letra a letra,
salvo lo de abajo.

Visto y corregido en la rama (hacia la 184):
- Inicio: «Ver todos» junto a «Para tu paladar» se partía «Ver / todo / s». Ahora baja entero bajo el título
  (`NativeHome98.tsx`; lo mismo en «Estilos que te van» de Perfil, `NativeProfileBody138.tsx`).
- «Ver páginas»: «Página 1 · Leída» ocupaba tres líneas junto al icono de releer. Con letra de accesibilidad la
  etiqueta toma el ancho entero (`Restaurant.tsx`).
- Simulador sobre el binario 183, web de la rama: `ux184` 3/3 a letra normal y 3/3 a letra máxima; ux183 8/8,
  j01-home 4/4, j11-restaurant 9/9, ux181 8/8.

Visto y sin tocar:
- aiRIM con letra máxima: el título y la bienvenida ocupan más de dos pantallas antes de los ejemplos; la caja de
  pregunta sigue siempre a la vista.
- Tras cancelar la pregunta de la papelera, el botón queda con el círculo gris de foco.
- El visor de página muestra la hoja entera muy pequeña; no se probó si se puede ampliar.

Sin verificar: estos dos arreglos en un iPhone (hace falta la 184); escaneo de etiqueta, horizontal y modo avión.

### Cinco perfiles de gusto con las mismas cuatro tareas (10/12, hacia la 184)

Objetivo: comprobar si la app responde distinto, y con sentido, a personas con gustos distintos. Simulador con el
binario 183 y la web de la rama; perfiles sembrados en el backend falso (`harness/personas184.mjs` y
`personas184-lib.mjs`; resultado en `personas184.json`). Sin lecturas de IA ni iPhone. Se añadió un sexto caso,
«memoria»: alguien que ya había valorado tres vinos que luego vuelven a salir en la búsqueda y en la carta.

| Perfil | Inicio | Ficha del mismo vino | Carta del restaurante | aiRIM |
|---|---|---|---|---|
| Recién llegado (sin test) | Primeros pasos, el test primero: bien | «Haz el test · 2 min»: bien | Antes: «haz el test» en cada tarjeta y ningún botón. Ahora: un aviso con botón al test | Respuesta general, lo dice |
| Tintos potentes | 20 de 20 tintos, 86: bien | Vega Sicilia 78; pero un albariño 73 y un cava 78 «probablemente te guste» tras rechazar 3 blancos | Ardanza ≈76, albariño ≈72 «probablemente» | Perfil ajustado en el contexto (potencia 5, taninos 4,6) |
| Blancos frescos | Blancos 87: bien | Albariño 81, Vega 52: bien | Albariño ≈85 primero; Ardanza ≈66 «probablemente» tras rechazar 4 tintos | Personalizado |
| Solo dulces / espumosos | Dulces y generosos, ningún tinto: bien | Vega 44 «No es tu estilo»: bien; cava 65 | Notas personales con sentido | Personalizado |
| Experto (160 vinos) | Bien; «Ver todos» solo 5 (efecto del simulador) | Un albariño 85 por encima de Imperial 73 y Vega 64, con 45 tintos finos queridos | Igual que los demás | Personalizado |
| Memoria (ya valoró) | Bien | Antes: Imperial 62 como si no lo conociera. Ahora: «Ya lo probaste y no te gustó» | Antes: Ardanza «probablemente te guste» tras «no me gustó». Ahora lo dice y baja al final de su banda | — |

Medido sobre todo el catálogo con el código de la app (6.283 vinos): con la regla de la decisión 145 (tanino 0 = no
aplica), un amante de tintos ve el 68 % de los blancos y el 60 % de los espumosos como «probablemente te guste»;
contando el tanino serían el 1 % y el 8 %. El experto ve el 76 % de los blancos «muy de tu estilo» (3 % contando
el tanino) frente al 29 % de los tintos. Lo que la persona valora «no es para mí» sigue saliendo 57–67 (tintos) o
56–77 (experto). La app no aprende el tipo de vino (blanco, tinto) de las valoraciones. Cambiar esto es decisión
de producto de Goiko: queda en su lista.

Arreglado en la rama:
- Lo que la persona ya dijo de un vino manda sobre la estimación: maridajes del restaurante («Para ti: ya lo
  probaste y no te gustó», los queridos primero y los rechazados al final de su banda), ficha «El vino y tú» y fila
  de la carta de vinos (`ownRating184.ts`, mismo criterio que `ratingFor168`: nombre y bodega, la añada da igual).
- Inicio: la segunda y tercera tarjeta se quedaban sin frase o solo con la pega bajo «Muy de tu estilo». Ahora cada
  una dice sus siguientes rasgos aún no dichos (`allMatches`), nunca solo la pega por encima de 80 y, si ya no queda
  nada nuevo, «Encaja contigo en lo mismo que los de arriba.»
- Restaurante sin test: un aviso con botón «Hacer el test · 2 min» en lugar de la frase en cada tarjeta.
- Comprobación `scripts/check-matchrim-personas184.ts` (17). Todas: 229 bien, los mismos 121 fallos de antes.
  ux183 8/8, ux184 3/3, j01, j02 11/11, j03 15/15, j11.

Visto y sin tocar: el orden de los maridajes es el mismo para todos (banda del servidor; solo cambia la nota
personal dentro de cada banda); las tres tarjetas de Inicio llevan siempre la misma nota; las notas van de 44 a 91
(poca distancia); el contexto de aiRIM lleva reglas que se contradicen («Separa explícitamente dato… / Expresa la
confianza…» frente a «No uses etiquetas… / No califiques tu confianza»). En iOS manda la segunda, pero cuesta
tokens y confunde; se deja hasta probar respuestas reales.

Sin verificar: respuestas reales de aiRIM y maridajes con otro perfil en el iPhone (hace falta el teléfono libre y
permiso para cambiar el perfil de la cuenta de pruebas). No hay atajo: en el servidor (`ai-wine-chat`, aprendizaje
native-v2) solo cuenta el perfil que el servidor carga de la cuenta (test y valoraciones); el perfil que la app
escribe en el contexto se trata como texto no verificado, y sin sesión la respuesta es general a propósito
(`buildNativeRequestContext96`). Llamar a la función con perfiles inventados, como hace
`scripts/qa-airim-persona-responses.mjs`, ya no mide la personalización. Tampoco se puede usar una segunda cuenta
(no se crean cuentas). Lo que sí está medido: la app envía a aiRIM la pregunta y el perfil ajustado de cada persona.

### Build 184 subida a TestFlight (10/12, 11:3x)

Nivel 2 («Sí, sin preguntar»). Fuente 316326e (los arreglos de letra máxima de 79a3036 y los de los cinco
perfiles). candidate184-r1, compile184-r1, QA nativo r364–r367 bien, archive184-r1 firmado; exportada y recibida
por Apple (`qa-artifacts/testflight184-20261210/upload184-r1`). Sin cambios de servidor: nada que desplegar en
Lovable. Sin publicar la web. Que se pueda instalar en TestFlight no está confirmado hasta que Apple la procese.

### aiRIM con los cinco perfiles en el simulador (10/12, tarde, hacia la 185)

Goiko dio permiso para cambiar el perfil («Sí, cámbialo») pero el iPhone estaba en uso y luego pidió hacerlo en el
simulador («hazlo en simulador que me voy a llevar el iphone»). En el simulador aiRIM responde un servidor falso con
frases fijas y no hay sesión de la cuenta de pruebas, así que no hay respuestas reales del modelo. Lo que sí se
midió, con el código real del servidor (`ai-wine-chat`, sin llamar al modelo), es el mensaje de sistema que el
modelo recibe para la misma pregunta con cada perfil: el contexto que envió la app en el simulador más el bloque de
perfil que el servidor calcula del test y las valoraciones (`scratchpad/p184s/server.mts`).

Hallazgo: la app y el servidor aprendían el perfil con fórmulas distintas. Inicio, fichas y el contexto de aiRIM
usan el ajuste native-v4 (`matchrimLearning.ts`, desde la 132); el servidor, usado por el chat y los maridajes de
la carta, seguía con native-v2 (el propio código lo apuntaba como pendiente en `matchrimLearningPlatform.ts`). El
modelo recibía dos juegos de números en el mismo mensaje y debía quedarse con el del servidor:

| Perfil | Test | La app (Inicio, fichas, contexto) | Servidor antes (lo que mandaba) | Servidor ahora |
|---|---|---|---|---|
| Recién llegado | — | sin perfil | sin perfil: respuesta general e invita al test | igual |
| Tintos potentes | 5,2,1,5,3 | 5 · 2.4 · 1 · 4.6 · 3 | 5 · 1.8 · 1 · 5 · 2.7 | igual que la app |
| Blancos frescos | 2,5,1,1,4 | 2.3 · 4.7 · 1 · 0.4 · 4.1 | 1.6 · 5 · 1 · 0 · 4.2 | igual que la app |
| Dulces y espumosos | 2,3,5,1,5 | 2.1 · 3.6 · 3.7 · 0.1 · 4.3 | 1.6 · 3.1 · 5 · 0 · 5 | igual que la app |
| Experto (110 valoraciones) | 3,4,1,3,3 | 2.3 · 4.1 · 0.9 · 2.5 · 3.6 | 3 · 4.1 · 0.7 · 3 · 3 | igual que la app |
| Ya valoró vinos (dos Riojas no, un albariño sí) | 3,3,1,3,3 | 2.1 · 3.8 · 1 · 0.5 · 3.1 | 2.8 · 3.1 · 1 · 2.5 · 3 | igual que la app |

(potencia · acidez · dulzura · taninos · fruta). El caso más claro: quien rechazó dos Riojas veía en la app que el
tanino no es lo suyo (0.5) y aiRIM seguía leyendo 2.5, así que podía volver a proponerle un Rioja.

Arreglo: el ajuste native-v4 pasa a `supabase/functions/_shared/matchrim-fit-v4.ts`, que usan la app (sin cambiar
ni un número: 65 casos idénticos antes y después) y el servidor para las peticiones nativas (`matchrim-profile95.ts`;
las peticiones sin la marca nativa siguen con el cálculo antiguo). Sirve también para las builds ya instaladas, que
ya calculaban native-v4 en la app. Comprobación nueva `scripts/check-matchrim-server-fit185.ts`: 200 perfiles al
azar, app y servidor iguales. Actualizadas `check-matchrim-food-profile95.ts` (un «Bien» débil sobre 1,1,1,1,1 da
ahora 2.2 en vez de 1.3) y `check-matchrim-learning-lifecycle230.mjs` (compara con native-v4, el de la app).
`check-matchrim-native-compat186.mjs` registra el cambio: `native-learning186-scope.mjs` lo deshace byte a byte antes
de la inversa de la 186. `deno check` de `ai-wine-chat` y `scan-food-pairing` sobre una copia de main con el cambio.

Lo que aiRIM recibe por perfil, ya alineado: el recién llegado, orientación general e invitación al test; los
demás, sus cinco números y «Pondera tus recomendaciones para que encajen con este perfil». No recibe el tipo de vino
preferido ni qué vinos o regiones conoce ya la persona: para el experto, una «región nueva» no puede evitar lo que
ya tiene en la bodega. Queda anotado; cambiarlo es ampliar lo que el servidor lee de la cuenta.

Sin verificar: cómo responde el modelo de verdad a cada perfil (hace falta el iPhone con la cuenta de pruebas).

Desplegado (Nivel 2): main `28afac2` (sobre `f4da832`) con solo `_shared/matchrim-profile95.ts` y
`_shared/matchrim-fit-v4.ts`, idénticos a la rama en `34e3a23`. Todas las comprobaciones: 230 bien, los mismos 121
fallos de antes. Lovable verificó la coincidencia byte a byte y confirmó el lote `ai-wine-chat` + `scan-food-pairing`
el 10/12/2026 a las 12:22:43 UTC, sin tocar archivos ni publicar la web. Arranque en producción, sin llamadas al
modelo: ai-wine-chat `{}` → 400 «message o functionType son obligatorios»; scan-food-pairing `{}` → 422
`invalid_request` (v13). Afecta a todas las builds nativas instaladas, que ya calculaban native-v4 en la app.

Objetivo de los cinco perfiles cerrado por Goiko («Cerrar así», 11/12) sin respuestas reales del modelo por perfil:
quedan para cuando el iPhone esté libre (rehacer el test de la cuenta de pruebas, misma pregunta, devolver el
perfil). Siguen abiertas sus dos decisiones: tanino en blancos y espumosos (A/B/C) y si aiRIM enseña los tres vinos
de Inicio bajo una respuesta sobre un plato.

## Cata guiada en la ficha y consulta «Dónde beber» (17/12, hacia la 185)

Goiko (16/12) propuso dos líneas nuevas y contestó «Sí, las dos» a empezarlas.

**Cata guiada (hecha en la rama, sin build todavía).** Dentro de «A qué sabe», bajo las fotos de aromas, la ficha ofrece hasta tres pasos para seguir mientras se bebe: huele, prueba y el final. Cada paso pide una sola cosa y se contesta con un toque («Lo noto», «No lo noto», «No sé»); al contestar pasa al siguiente y al acabar queda un resumen donde cada respuesta se puede cambiar.

- Solo usa lo que Winerim dice de ese vino: las familias de aromas que nombra la nota (las mismas de las fotos), los números de sabor para la boca (taninos, dulzor, acidez o cuerpo) y la frase del final. Una parte sin datos no da paso; con menos de dos pasos no se ofrece la cata.
- Las respuestas se guardan en el teléfono por vino (`matchrim.cata185.v1`) y no cambian el perfil de gustos. Si más adelante deben enseñar al perfil, es una decisión aparte.
- Archivos: `src/utils/guidedTasting185.ts`, `src/components/GuidedTasting185.tsx`, una línea en `WineSheet142.tsx`.
- Comprobación: `npx tsx scripts/check-matchrim-guided-tasting185.ts` (7 grupos). En el simulador, `harness/ux185.mjs`: 16/16 a letra normal y 16/16 a letra máxima.
- Con fichas públicas reales de Winerim (17/12, solo lectura, 18 vinos de seis búsquedas): 17 traen nota y las 17 reciben los tres pasos. Casi todas las notas dicen «final largo», así que el paso del final nombra también lo que la nota dice que queda.
- La nota solo llega si la petición lleva idioma (`Accept-Language: es`); con `*` el servidor la devuelve vacía.
- Sin probar: en el iPhone.

**«Dónde beber» (pendiente de desarrollo).** Matchrim no puede hoy buscar un vino en varios restaurantes ni tiene un listado de restaurantes con ciudad. Consulta publicada en el tablón: tarea 524, https://tareas.winerim.com/?thread=matchrim-donde-beber-datos-20261217 (consulta vino → restaurantes, recuento por ciudad y cuáles tienen stock por TPV). Dato añadido a la tarea el mismo día: la búsqueda pública de la tienda ya devuelve una fila por carta (Roda I Reserva: ids, añadas y precios distintos, de 70 a 105 €, con `stock` y `stockId`), pero sin el restaurante. No se construye nada hasta tener respuesta. Decisión de Goiko para después: si aparecen todos los restaurantes o solo los que acepten.

### Build 185 subida a TestFlight (17/12, 06:1x)

Nivel 2 («Sí, sin preguntar»). Fuente 4345427 (cata guiada en la ficha y el ajuste de perfil compartido con el
servidor, ya desplegado el 10/12). candidate185-r1, compile185-r1, QA nativo r368–r371 bien, archive185-r1 firmado;
ux185 16/16 sobre el binario compile185-r1. Exportada y recibida por Apple
(`qa-artifacts/testflight185-20261217/upload185-r1`). Sin cambios de servidor nuevos ni publicación de la web.
Que se pueda instalar en TestFlight no está confirmado hasta que Apple la procese. Sin probar en el iPhone.

### Build 186 subida a TestFlight (17/12, 09:17)

Nivel 2 («Sí, sin preguntar»). Fuente 66d50d5: arreglos del primer QA completo de la 185 en el iPhone (añada del vino
guardado, cata guiada con letra máxima, aiRIM y Mis vinos sin conexión, estilo de aiRIM para quien empieza; detalle en
`docs/MATCHRIM_186_QA_IPHONE_185_2026-12-17.md`). candidate186-r2, compile186-r2, QA nativo r372–r375 bien,
archive186-r2 firmado. El primer intento (candidate186-r1) se preparó por error desde el commit de la 185 y se paró al
compilar; no se usa. En el simulador sobre el binario compile186-r2: ux186 7/7, ux186b 5/5, ux185 16/16, j10 6/6,
j02 11/11. Exportada y recibida por Apple (`qa-artifacts/testflight186-20261217/upload186-r1`). Sin cambios de
servidor ni publicación de la web. Que se pueda instalar no está confirmado hasta que Apple la procese. Sin probar en
el iPhone; las instrucciones nuevas de aiRIM no se han visto con respuestas reales.

### Build 187 subida a TestFlight (17/12, 11:38)

Nivel 2 («Sí, sin preguntar»). Fuente d82f975: buscador único en Mis vinos, corregir la añada de un vino guardado,
aviso de Inicio sin conexión y vino seco que ya no sale como «más dulce» (detalle en
`docs/MATCHRIM_186_QA_IPHONE_185_2026-12-17.md`). candidate187-r1, compile187-r1, QA nativo r376–r379 bien,
archive187-r1 firmado. Dos intentos anteriores no empezaron porque otra sesión tenía reservado el escritorio del Mac.
En el simulador sobre el binario compile187-r1: ux187 6/6, ux187b 6/6, ux187c 3/3, ux186 7/7, ux186b 5/5, ux185 16/16,
j02 11/11, j03 15/15, j10 6/6. Exportada y recibida por Apple (`qa-artifacts/testflight187-20261217/upload187-r1`).
Sin cambios de servidor ni publicación de la web. Que se pueda instalar no está confirmado hasta que Apple la procese.
Sin probar en el iPhone.

### Build 188 subida a TestFlight (17/12, 12:58)

Nivel 2 («Sí, sin preguntar»). Fuente 09e2b4d: «¿Cuánto sabes de vino?» en Perfil (palabras de la ficha y aviso a
aiRIM según el nivel) y campo de añada pulido (detalle en `docs/MATCHRIM_186_QA_IPHONE_185_2026-12-17.md`).
candidate188-r1, compile188-r1, QA nativo r380–r383 bien, archive188-r1 firmado. En el simulador sobre el binario
compile188-r1: ux188 8/8, ux187 6/6, ux187b 6/6, ux187c 3/3, ux186 7/7, ux186b 5/5, ux185 16/16, j02 11/11, j03 15/15,
j10 6/6; j08-airim 3/4 con el mismo paso que ya fallaba en el binario de la 185. Exportada y recibida por Apple
(`qa-artifacts/testflight188-20261217/upload188-r1`). Sin cambios de servidor ni publicación de la web. Que se pueda
instalar no está confirmado hasta que Apple la procese. Sin probar en el iPhone.

### Build 189 subida a TestFlight (17/12, 17:57)

Nivel 2 («Sí, sin preguntar»). Fuente 3b8cbc4: la pregunta del nivel también en la primera pantalla de la guía de
bienvenida (opcional), cata guiada y razones de la carta y de Inicio según el nivel, cómo pedir el mejor vino de la
carta para quien empieza, y la guía legible con la letra más grande del sistema (detalle en
`docs/MATCHRIM_186_QA_IPHONE_185_2026-12-17.md`). candidate189-r1, compile189-r1, QA nativo r384–r387 bien,
archive189-r1 firmado. En el simulador sobre el binario compile189-r1: ux189 16/16, ux188 8/8, ux187 6/6, ux187b 6/6,
ux187c 3/3, ux186 7/7, ux186b 5/5, ux185 16/16, ux158 16/16, ux159 7/7, ux162 17/17, j02 11/11, j03 15/15, j10 6/6.
Con la web de la rama y la letra máxima, antes de compilar: ux189 16/16. Exportada y recibida por Apple
(`qa-artifacts/testflight189-20261217/upload189-r1`). Sin cambios de servidor ni publicación de la web. Que se pueda
instalar no está confirmado hasta que Apple la procese. Sin probar en el iPhone (la 188 tampoco).

## Build 190 subida a TestFlight (18/12, 10:05)

Fuente d9a94ec. Apple confirmó la recepción; falta que la procese y que el propietario la instale. Lleva lo que enseñó la 188 en el iPhone (hallazgos 26, 27, 28, 30 y 31) y las otras opciones de la carta con su razón. El 18/12 a las 9:00 TestFlight aún no había ofrecido la 189 al teléfono (tenía la 188).

## Build 191 subida a TestFlight (22/12, 07:53)

Fuente 86f5d76. Autonomía nivel 2 («Sí, sin preguntar»). Apple confirmó la recepción
(`qa-artifacts/testflight191-20261222/upload191-r1`); que se pueda instalar no está confirmado hasta que la procese. Lleva
lo que enseñó la 190 en el iPhone y una novedad por nivel (detalle en `docs/MATCHRIM_186_QA_IPHONE_185_2026-12-17.md`).
candidate191-r2, compile191-r2, QA nativo r396–r399 bien, archive191-r2 firmado; el primer candidato se paró para arreglar
la añada de la ficha. En el simulador sobre ese binario: ux191 12/12, ux191b 16/16, ux191c 21/21, ux190 17/17, ux189 16/16,
ux188 8/8, ux187 6/6, ux187b 6/6, ux187c 3/3, ux186 7/7, ux186b 5/5, ux185 16/16, ux158, ux159 y ux162 sin errores, j02 11/11,
j03 15/15, j10 6/6. Con la letra máxima: ux191b 16/16, ux191c 21/21, ux190 17/17, ux186 7/7. Sin probar en el iPhone.

## Build 192 subida a TestFlight (22/12, 09:06)

Fuente b015fe5. Autonomía nivel 2 («Sí, sin preguntar»). Apple confirmó la recepción
(`qa-artifacts/testflight192-20261222/upload192-r1`); que se pueda instalar no está confirmado hasta que la procese. Lleva
las añadas de un vino, el Inicio sin red, la nota tras guardar y un resultado por vino en el buscador (detalle en
`docs/MATCHRIM_186_QA_IPHONE_185_2026-12-17.md`). QA nativo r400–r403 bien, archive192-r1 firmado. En el simulador sobre ese
binario, a letra normal: ux192 10/10, ux192b 9/9, ux191 12/12, ux191b 16/16, ux191c 21/21, ux190 17/17, ux189 16/16, ux188 8/8,
ux187 6/6, ux187b 6/6, ux187c 3/3, ux186 7/7, ux186b 5/5, ux185 16/16, ux158, ux159 y ux162 sin errores, j02 11/11, j03 15/15,
j10 6/6. Con la letra máxima: ux192 10/10, ux191b 16/16, ux191c 21/21, ux190 17/17. En la primera vuelta tres baterías de letra
máxima y un intento de j10 caducaron en puntos distintos, con el Mac casi sin memoria; repetidas, pasaron. Sin probar en el iPhone.

Para la próxima: el guion `distribute-matchrim<N>.mjs` lleva el número de build en varias comprobaciones (cambiarlas todas), y
al subir el código del repositorio tiene que ser el de esa build: no traer la siguiente hasta después de subir.

## Build 193 subida a TestFlight (22/12, 09:56)

Fuente bca0450. Autonomía nivel 2 («Sí, sin preguntar»). Apple confirmó la recepción
(`qa-artifacts/testflight193-20261222/upload193-r1`); que se pueda instalar no está confirmado hasta que la procese. Lleva el
buscador que enseña los vinos de cada bodega, el orden de Inicio y las palabras de aiRIM explicadas (hallazgos 44–50 en
`docs/MATCHRIM_186_QA_IPHONE_185_2026-12-17.md`). QA nativo r404–r407 bien, archive193-r1 firmado. Las 21 baterías a letra normal
y las 5 a letra máxima, limpias a la primera. Sin probar en el iPhone.

## Build 196 subida a TestFlight (23/12, 07:24)

Fuente 119a5ff. Autonomía nivel 2 («Sí, sin preguntar») y petición del día («sube la 196 no?»). Apple confirmó la recepción
(`qa-artifacts/testflight196-20261222/upload196-r1`); que se pueda instalar no está confirmado hasta que la procese. Contiene la
194 y la 195, que no se subieron (hallazgos 53–71 en `docs/MATCHRIM_186_QA_IPHONE_185_2026-12-17.md`). QA nativo r420–r423 bien,
archive196-r2 firmado. Sobre el binario: 25 baterías a letra normal y 11 a letra máxima, limpias; `recarga196` confirma que la
letra grande sobrevive a una recarga. La sesión se cortó el 22/12 al mediodía con dos baterías por pasar (ux191c y ux190 a letra
máxima): pasadas el 23/12 antes de subir. Sin probar en el iPhone. Las 191, 192 y 193 llevan el fallo de la foto: no instalarlas.

### 197 en TestFlight (23/12, 09:58)

Subida con el OK permanente de Goiko («Sí, sin preguntar», 10/12). Fuente `cee7984`. Apple confirmó la recepción
(`qa-artifacts/testflight197-20261223/upload197-r1`); que se pueda instalar no está confirmado hasta que la procese. Contiene lo que
enseñó la 196 en el iPhone (hallazgos 72–90 en `docs/MATCHRIM_186_QA_IPHONE_185_2026-12-17.md`). QA nativo r424–r427 bien,
archive197-r1 firmado. Sobre el binario: 29 baterías a letra normal y 12 a letra máxima, limpias. Sin probar en el iPhone.

### 198 en TestFlight (23/12, 12:54)

Subida con el OK permanente de Goiko («Sí, sin preguntar», 10/12). Fuente `5c19571`. Apple confirmó la recepción
(`qa-artifacts/testflight198-20261223/upload198-r1`); que se pueda instalar no está confirmado hasta que la procese. Contiene los
hallazgos 91–120 de `docs/MATCHRIM_186_QA_IPHONE_185_2026-12-17.md`: buscar por zona o gusto, lo corregido se recuerda, deshacer,
sin cobertura, «En casa» y «En un restaurante» separados. QA nativo r428–r431 bien, archive198-r1 firmado. Sobre el binario: 45
baterías a letra normal, limpias (el paso «acceso» de ux162 borra la sesión a mano, y la app ahora lo cuenta como sesión
caducada: prueba adaptada). A letra máxima, limpias salvo el ancho: el dibujo de Escanear etiqueta se
sale 25 puntos por cada lado (desde la 163) y el botón «Hacerla otra vez» de una foto borrosa no cabe; corregido en la 199. Sin probar en el iPhone.

### 199 en TestFlight (23/12, 15:21)

Subida con el OK permanente de Goiko («Sí, sin preguntar», 10/12). Fuente `57b6476`. Apple confirmó la recepción
(`qa-artifacts/testflight199-20261223/upload199-r1`); que se pueda instalar no está confirmado hasta que la procese. Contiene los
hallazgos 121–131 de `docs/MATCHRIM_186_QA_IPHONE_185_2026-12-17.md`: traer los vinos de Vivino o de otra aplicación, buscar antes entre
los propios, bodegas de más de mil vinos, enviar un vino y que un dato roto no deje a nadie sin pantalla. QA nativo r433–r436 bien,
archive199-r2 firmado. Baterías sobre el binario, en ese simulador: 52 a letra normal y 14 a letra máxima, todas bien. Dos hubo que repetirlas:
`j11-restaurant`, que al encontrar cartas ya leídas enseñó el fallo 133, y `ux198c`, que agotó el tiempo dos veces con el Mac cargado y pasa 31
de 31 con más margen. `lleno` llena la memoria de una forma que solo vale en el navegador (9 de 9 allí, 6 de 9 dentro de la app); en la app la
sustituye `llenoreal`, 5 de 5. Sin probar en el iPhone.

Desde el 23/12 al mediodía, las baterías de la app solo corren en un simulador (`Matchrim QA84 isolated`), el único que Goiko ha permitido
en la sesión; lo demás va en el navegador sin pantalla (`harness/headless`).

### 200 en TestFlight (25/12, 21:54)

Subida con el OK permanente de Goiko («Sí, sin preguntar», 10/12). Fuente `ef7482f`. Apple confirmó la recepción
(`qa-artifacts/testflight200-20261224/upload200-r1`); que se pueda instalar no está confirmado hasta que la procese. Contiene los
hallazgos 132–171 de `docs/MATCHRIM_186_QA_IPHONE_185_2026-12-17.md`: toda valoración enseña al perfil, Perfil ofrece recuperar lo valorado antes,
corregir la añada o el color, juntar dos entradas y deshacer sin perder nada con mala cobertura, y una contraseña robada se dice en llano.
QA nativo r441–r444 bien, archive200-r3 firmado. 80 de 81 pasadas de las baterías dentro de la app compilada, a letra normal y máxima, bien; la otra (`aprende-max`) agrandaba la letra dos veces sobre un simulador que ya la tenía al máximo, y con el máximo real la pantalla cabe entera (440 de 440). Sin probar en el iPhone: `~/ClaudeCode/matchrim-tarde-20261109/REVISAR_200_EN_IPHONE.md`.

En el servidor: `ai-wine-chat` y `scan-food-pairing` desplegadas el 24/12 a las 20:13 desde `main` (`eef5caf`, solo `matchrim-fit-v4.ts`). La
comprobación de contraseñas robadas, activada en Lovable el 25/12 con el sí de Goiko del 24.

Los bancos de prueba de esta versión (la pantalla de verdad contra un servidor de mentira, sin simulador) están en
`~/ClaudeCode/matchrim-tarde-20261109/bancos-200`, con su `LEEME.md`.

### Web publicada (26/12, 11:31)

Con el sí de Goiko («Sí, publícala»). Fuente `main` `b0b5d99`; antes estaba `95aa750`, del 21/10 (Lovable lo confirma: el «4 de septiembre» que se decía era un error).
La web lleva puesto su commit: `curl -s https://matchrim-wine-sense.lovable.app/ | grep -o 'commit-sha="[a-f0-9]*'`.

- Cambia: la contraseña robada se explica en ES, EN y FR al cambiarla, y en castellano al registrarse; «ya registrada» sale en castellano (un segundo aviso tapaba el
  traducido); supabase-js 2.103.3 → 2.118.0, que ya había subido Lovable en `main`; y el fichero de sesión de la vista previa de Lovable.
- Comprobado: compilar `95aa750` en local da el mismo archivo publicado, byte a byte, así que se comparó contra eso. 52 recorridos en Chromium (393 y 1280) y WebKit, 21 de cuenta,
  y tres revisores con sus verificadores sobre vinos, escáner, chat, sesión entre versiones y navegadores antiguos. Lo servido después es idéntico a lo probado (126 archivos).
- Empeora, raro: con la sesión caducada y más de unos 25 s sin red, durante cerca de un minuto Mis vinos sale vacío y una valoración hecha entonces se pierde sin avisar. Es una espera
  nueva de auth-js 2.118 (`REFRESH_FAILURE_COOLDOWN_MS`). Al cerrar sesión sin red, ahora sí sale, pero el aviso dice «Error al cerrar sesión».
- Ya pasaba en la web y sigue: en Mis vinos, «Añadir manualmente», «Quiero Probar», «Ya Probados», «Favoritos» y «No repetir» dan 404 (`src/App.tsx` solo tiene `/my-wines`);
  Mis vinos, escáneres y eliminar cuenta no enseñan ningún aviso, ni bueno ni malo (falta montar el `Toaster` de sonner); un administrador que abre directamente `/import-csv`,
  `/data-viewer`, `/wine-search` o `/wine-import` acaba en la portada; varios errores del registro siguen en inglés.
- Banco y guiones: `~/ClaudeCode/matchrim-web-20261226` (`LEEME.md`).

### Web publicada otra vez (26/12, 13:15): Mis vinos arreglado

Con el sí de Goiko («Sí, arréglalos»). Fuente `main` `28b3b95` (0db186e, 6274661 y 28b3b95). Los fallos de los dos últimos puntos de arriba quedan corregidos:

- Mis vinos: ruta `/my-wines/:section?`, así que las cinco secciones, «Añadir manualmente» y los enlaces directos funcionan. «Ya Probados» cuenta y enseña también lo marcado como probado sin nota.
- Avisos: montado el `Toaster` de sonner. Con un diálogo abierto, el aviso se puede cerrar sin cerrar el diálogo.
- Sesión (`src/lib/sessionReady.ts`): antes de leer o guardar se comprueba que hay sesión y se distingue «no hay red» de «ha terminado». Una valoración hecha tras un corte se guarda o se avisa.
- Administración por enlace directo espera a saber quién es; cerrar sesión da el aviso correcto; errores de cuenta en ES, EN y FR (`src/utils/authMessage.ts`).
- Antiguos encontrados de paso y corregidos: guardar un vino dos veces si se perdía la respuesta (ahora el id lo pone el cliente); papelera invisible en pantallas táctiles; con el reloj del equipo
  adelantado una hora, la página recargaba sin parar.
- Comprobado: dos revisiones independientes con verificadores (la segunda paró un fallo de la primera corrección: los botones del alta quedaban apagados tras cerrar un guardado a medias);
  48 comprobaciones en Chromium 393 y 1280 y WebKit 393; 52 rutas iguales a la anterior salvo ese contador; 104 archivos publicados idénticos a los probados; y las 48 repetidas sobre la web en vivo.
- Sin probar: servidor real con una cuenta real y un iPhone de verdad. Estos cambios están solo en `main`, no en la rama de la app.
