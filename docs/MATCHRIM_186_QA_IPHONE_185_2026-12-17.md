# Matchrim 185 en el iPhone de Goiko — primera pasada del QA completo (17-dic-2026)

Goiko (17/12): «Tienes la 185 en mi móvil. Puedes hacer QA completo de la App y buscar mejoras, corregir errores o
ampliar funcionalidades? […] Esta app va enfocada desde los que se introducen en el mundo del vino a hasta aquellos
que son expertos». Goal propuesto y casillas: `~/ClaudeCode/matchrim-tarde-20261109/GOAL_MATCHRIM_2026-12-17.md`.
Teléfono libre («Sí, está libre»), cuenta de pruebas, runner `walk.py` (pasadas k01–k25, 07:52–08:1x).

## Recorrido hecho

Inicio · ficha de un vino recomendado · cata guiada entera · Perfil · Mis vinos (bodega y probados) · aiRIM (pregunta
de quien empieza y pregunta de experta) · búsqueda por nombre · ficha desde la búsqueda · valorar · ficha en Mis vinos ·
borrar · Escanear (pantalla y selector de fotos) · modo restaurante con la carta guardada (39 platos, 74 vinos) y
maridajes · guía de ayuda.

Sin hacer en esta pasada: escanear una etiqueta y una carta nuevas (la foto elegida a ciegas no era una botella),
test de gustos, compartir, estilos, horizontal, letra máxima, modo oscuro y sin conexión (ajustes de iOS: piden permiso).

## Lo que funciona

- **Cata guiada (nueva en la 185)**: aparece en la ficha del catálogo y en la de Mis vinos; tres pasos, «Lo noto / No lo
  noto / No sé», resumen, «Cambiar» y «Repetir». El paso del final nombra lo que la nota dice que queda.
- Búsqueda: resultados al momento. Ficha: afinidad, motivos, datos, «Cómo es», maridajes, sabores, cómo se hace, bodega,
  mapa, vinos parecidos.
- aiRIM contesta en unos 10 s. Maridajes de la carta: 12 parejas en menos de 20 s, con el motivo en palabras llanas.
- Guardar como probado, borrar con confirmación, guía de seis pasos.

## Hallazgos

| n.º | Gravedad | Para quién | Qué pasa | Estado |
|---|---|---|---|---|
| 1 | Grave | Experta | Roda I Reserva 2020 valorado desde la búsqueda: en Mis vinos la ficha enseñaba el texto, el alcohol (13,5 %) y «Mejor en 2022–2030 (bebible 2017–2034)» de otra añada bajo la etiqueta «Añada 2020». | Arreglado en la rama (abajo) |
| 2 | Media | Experta | En Mis vinos no se puede corregir la añada de un vino guardado (ni desde «Más opciones»). | Arreglado (187) |
| 3 | Media | Empieza | aiRIM, a «No sé de vino, ¿por dónde empiezo?»: recomienda «godello» y «mencia» (sin tilde) y habla de taninos y acidez sin explicar nada ni decir qué hacer después. | Mejorado (función desplegada tras la 186); aún nombra uvas sin decir que lo son, visto en una sola respuesta |
| 4 | Media | Todas | aiRIM dice «Por lo que me cuentas, ese estilo parece encajar…» cuando la persona no ha contado nada: lo saca del perfil. | Arreglado (función desplegada tras la 186), visto en una sola respuesta |
| 5 | Media | Todas | El texto de aiRIM recomienda godello y mencía y debajo salen tres vinos del catálogo que son otra cosa (clarete, cava rosado, tinto de Conca de Barberà). Ya estaba preguntado a Goiko. | Decisión abierta |
| 6 | Media | Experta | aiRIM, a «Roda I Reserva 2016 y 2019, ¿en qué se diferencian y cuál abro antes?»: respuesta genérica («el 2016 probablemente más evolucionado»), sin usar las fichas de esas añadas que Winerim sí tiene. | Arreglado en la 192 (en la app) |
| 7 | Baja | Experta | La ficha dice «Es más dulce de lo que sueles preferir, por poco» de un tinto seco (dulzor 2 frente a 1). | Arreglado (187) |
| 8 | Baja | Experta | La búsqueda enseña «T97-Roda I Reserva D.O Rioja»: el código interno de una carta. Además «Roda I» y «Roda I Reserva» salen como dos vinos. | Arreglado en la 192 (en la app) |
| 9 | Baja | Todas | Tras valorar en la ficha de la búsqueda solo queda «Ver mis vinos»: para cambiar la valoración o apuntar la nota hay que salir. | Arreglado en la 192 |
| 10 | Baja | Todas | Escanear → «Últimos escaneos» lista consultas de aiRIM («Encontrar vino: Mencía…»), no los escaneos de botellas. | Arreglado (191) |
| 11 | Baja | Todas | aiRIM: el botón de enviar va en su propia fila bajo el campo y deja una franja vacía. | Arreglado (191) |
| 12 | Baja | Todas | Perfil dice «ajustados con 2 vinos valorados» y Mis vinos tiene 13 probados: no explica por qué solo cuentan 2. | Arreglado: el Perfil dice que cuentan los vinos «de los que conocemos el sabor a fondo» |
| 13 | Sin confirmar | Todas | Una foto que no era una etiqueta se leyó como vino y la app ofreció guardarla con el texto leído. No sé qué foto era (no la miré). | Por reproducir en el simulador |

## Arreglo del n.º 1 (hacia la 186)

Causa, reproducida fuera del teléfono contra la tienda pública: la ficha de Mis vinos volvía a buscar el vino por
nombre. La búsqueda por lotes contesta una sola fila (id 209231, añada 2022) y la ficha la enseñaba con la añada de la
botella encima. Además, la tienda tiene dos filas con añada 2020 (3348 y 4332) con contenidos distintos: la lista de
búsqueda abre la primera y la comparación por añada se quedaba con la última.

- `src/utils/savedWinerimRow186.ts` (nuevo): la ficha guardada abre la misma fila pública desde la que se guardó
  (`place_details.winerim_public_catalogue`); si no la hay, la de la añada de la botella; si Winerim no tiene esa añada,
  lo que estime la búsqueda.
- `WinerimRich142`: cuando la botella es de una añada y los datos de otra (o de ninguna), lo dice bajo los datos y no
  enseña la ventana de consumo.
- `matchListing139`: de dos filas de la añada pedida se queda la primera, la misma que abre la lista.
- Comprobación: `npx tsx scripts/check-matchrim-saved-row186.ts` (5 grupos). Contra la tienda real: botella 2020 → fila
  3348; 2016 → 1463; 2012 (Winerim no la tiene) → fila de 2020 con el aviso.
- Sin tocar: la fila de la lista de Mis vinos sigue estimando foto y afinidad con la búsqueda por nombre (una petición
  menos por fila). Sin probar en el simulador ni en el iPhone.

## Segunda pasada: modo oscuro, letra máxima y sin conexión (17/12, 08:15–08:28)

Con permiso de Goiko («Sí, cámbialos»). Ajustes apuntados antes y comprobados después en el árbol de Ajustes: aspecto
«Claro» con «Automático» apagado; «Tamaños más grandes» apagado y control al 50 %; modo avión apagado. Los tres quedaron
como estaban. Al cambiar el modo avión el runner pierde la conexión con el teléfono unos segundos (la pasada que lo
cambia termina en error); la siguiente pasada ya funciona.

| n.º | Gravedad | Qué pasa | Estado |
|---|---|---|---|
| 14 | Media | Letra máxima, cata guiada: al contestar o pulsar «Repetir» la tarjeta cambia de alto y la pantalla se queda donde estaba; el título del paso nuevo quedaba hasta dos pantallas más arriba. | Arreglado en la rama |
| 15 | Baja | Letra máxima, cata guiada: el margen interior de la tarjeta crece con la letra y deja una columna de 298 de 440 puntos. | Arreglado en la rama |
| 16 | Media | Sin conexión, aiRIM: la pregunta vuelve al campo, desaparecen las preguntas rápidas y a los 8 s no queda ningún mensaje que diga qué ha pasado. | Arreglado en la rama |
| 17 | Media | Sin conexión, Mis vinos: los contadores dicen «En bodega, 0 · Por probar, 0 · Probados, 0» con los vinos guardados en la lista. | Arreglado en la rama |
| 18 | Baja | Sin conexión, Inicio: «No hemos podido cargar tus gustos» sin decir que falta la conexión, y sin las recomendaciones que ya estaban en el teléfono. | Arreglado en la 192 |
| 19 | Sin confirmar | Sin conexión, Perfil: a los 3 s seguía en «Cargando tu perfil Matchrim»; la lectura a los 15 s se perdió con el corte del runner. | Arreglado en la 192: sin red, aviso a los 3 s |
| 20 | Mejora | Matchrim no tiene tema oscuro: con el iPhone en oscuro se queda en claro (se lee bien; nada roto). En un restaurante de noche la pantalla blanca molesta. | Propuesta |
| 21 | Ya conocido | Letra máxima, Inicio: «Botella o carta» y «Comida y vino» ocupan una pantalla cada uno; la primera recomendación está tres pantallas abajo. | Arreglado en la 192 |

Bien: la búsqueda sin conexión dice «No hemos podido buscar. Comprueba la conexión.» con «Reintentar» y «Añadir a mano»;
la ficha de un vino guardado abre sin red; al volver la red, Inicio, Mis vinos y Perfil se recuperan solos.

Arreglo de 14 y 15 (`GuidedTasting185.tsx`): tras cada cambio de paso, si el principio de la tarjeta queda fuera de la
zona que se desplaza, se trae de vuelta; márgenes fijos con la letra de accesibilidad. En el simulador con la 185 la
prueba nueva `harness/ux186.mjs` daba 2 de 7 con letra máxima; con el arreglo, 7 de 7 a letra máxima y a letra normal,
y `ux185` sigue en 16 de 16 en las dos.

Arreglo de 16 (`AiRimConversation.tsx`, `NativeAiRimChat99.tsx`): junto al botón de enviar queda escrito «Sin conexión.
Tu pregunta sigue escrita: envíala cuando vuelvas a tener red.» o «aiRIM no ha contestado. Tu pregunta sigue escrita:
prueba a enviarla otra vez.» hasta el siguiente intento. Arreglo de 17 (`MyWines.tsx`): las pestañas no llevan número
hasta que los contadores se han leído una vez. Prueba nueva en el simulador `harness/ux186b.mjs`: 5 de 5.

Hallazgos 3 y 4 (aiRIM con palabras de experto y «por lo que me cuentas» para lo que sale del perfil): las instrucciones
de estilo viajan desde la app (`aiRimGrounding.ts`), no desde el servidor. Ahora piden explicar uvas, zonas y palabras
de cata la primera vez, no usarlas con quien dice que no sabe de vino, escribir los nombres con sus tildes y reservar
«por lo que me cuentas» para lo escrito en la conversación. Sin comprobar con respuestas reales: hay que mirarlo en el
iPhone con la 186.

## La 186 en el iPhone (17/12, 10:05–10:20)

Goiko: «Ya está instalada». `devicectl` confirma Matchrim 1.0 (186) en el teléfono. Sin cambiar ajustes de iOS.

| Qué | Resultado |
|---|---|
| Hallazgo 1: Roda I Reserva 2020 guardado desde la búsqueda y abierto en Mis vinos | Bien: «Añada 2020», 14,5 % vol., «Mejor en 2025–2028 (bebible 2024–2030)» y textos de la añada 2020, iguales que en la ficha de la búsqueda. En la 185 daba 13,5 % y 2022–2030. |
| Hallazgos 3 y 4: aiRIM, «No sé de vino, ¿por dónde empiezo?» | Mejor: dice «Por tu perfil…», escribe «mencía» con tilde y describe a qué sabe sin taninos ni acidez. Sigue nombrando «un godello de Valdeorras» y «un mencía joven del Bierzo» sin decir que son uvas. Una sola respuesta. |
| Cata guiada a letra normal en el vino guardado | Bien: los tres pasos y el resumen «Has notado 1 de 3» se quedan en el mismo sitio de la pantalla. |
| Contadores de Mis vinos con red | Bien: 3 · 1 · 13 (14 con el vino de prueba). |

No comprobado en el iPhone con la 186: letra máxima y sin conexión (piden cambiar ajustes de iOS; vistos en el
simulador).

Hallazgo nuevo:

| n.º | Gravedad | Qué pasa | Estado |
|---|---|---|---|
| 22 | Media | Mis vinos, «Buscar en el catálogo»: «Roda I Reserva» daba «No se encontraron vinos.»; el buscador de Inicio encuentra tres. Son dos buscadores sobre dos catálogos distintos (`NativeWineSearch97` llama a la función `search-wines`; Inicio busca en la tienda de Winerim). | Arreglado (187): un solo buscador |

Sigue igual el hallazgo 5 (el texto de aiRIM recomienda godello y mencía y la lista de debajo son tres rosados):
decisión de producto abierta.

El vino de prueba se guardó sin valorar y se borró al terminar (Probados vuelve a 13). Las respuestas de la cata
guiada de ese vino quedan solo en el teléfono. La conversación de aiRIM con la pregunta de prueba sigue en el teléfono.

## Arreglos de la 187 (17/12, 10:30–11:15)

| Hallazgo | Arreglo | Prueba |
|---|---|---|
| 22 · el buscador de Mis vinos no encontraba lo que encuentra el de Inicio | Mis vinos usa el buscador de Inicio (tienda de Winerim) y su ficha «El vino y tú»; al guardar desde ella la lista se relee (`NativeCellarSearch187.tsx`). El buscador antiguo queda solo en la web. | `harness/ux187.mjs` 6/6 |
| 2 · no se podía corregir la añada de un vino guardado | «Más opciones» ofrece «Corregir la añada (2020)» o «Poner la añada»: cuatro cifras entre 1900 y el año en curso, o «No lleva añada» (`CellarVintage187.tsx`). La ficha busca después la fila de Winerim de la añada corregida; la fila guardada solo manda mientras sea de la añada de la botella. | `harness/ux187b.mjs` 6/6 |
| 18 · Inicio sin conexión no nombraba la conexión | Si el teléfono dice que no hay red: «Parece que no hay conexión. Tus gustos y tus vinos siguen guardados: vuelve a cargar cuando tengas red.» | `harness/ux187c.mjs` 3/3 |
| 19 · Perfil sin conexión | No era un fallo: a los 35 s termina en «No hemos podido cargar tu test. No necesitas repetirlo. Comprueba la conexión…» con «Reintentar perfil». | `harness/ux187c.mjs` |
| 7 · «Es más dulce de lo que sueles preferir» en un tinto seco | Un vino en la parte seca de la escala (2 de 5 o menos) se llama seco: «Es seco, aunque algo menos de lo que sueles preferir». | `check-matchrim-ux187` |

Al corregir la añada, la afinidad contrastada del vino (la de la ficha de la añada anterior) deja de enseñarse y pasa a
la estimación de la tienda si Winerim tiene el vino; si no lo tiene, queda «Aún no tenemos datos de este vino».

`check-matchrim-ux187` 5 grupos. Batería completa del repositorio: 233 pasan y fallan las mismas 122 de antes.
Simulador con la web de la rama sobre el binario de la 186: ux187 6/6, ux187b 6/6, ux187c 3/3, ux186 7/7, ux186b 5/5,
ux185 16/16, j02 11/11, j03 15/15, j10 6/6.

Quedan del QA: 5 (decisión abierta), 6 (aiRIM y las añadas), 9, 10, 11, 12, 20 (tema oscuro, propuesta) y 21.

## La 187 en el iPhone (17/12, 11:45–12:00)

Goiko: «Ya está instalada». `devicectl` confirma Matchrim 1.0 (187). Sin cambiar ajustes de iOS.

| Qué | Resultado |
|---|---|
| 22 · «Buscar en el catálogo» en Mis vinos con «Roda I Reserva» | Bien: da resultados, abre «El vino y tú», se guarda («Guardado en Probados») y «Ver mis vinos» cierra la ficha con la lista ya actualizada (Probados 14, el vino el primero). |
| 7 · dulzor de un tinto seco | Bien: «Es seco, aunque algo menos de lo que sueles preferir». |
| 2 · corregir la añada | Bien: «Más opciones» ofrece «Corregir la añada (2020)». «No lleva añada» deja la ficha general (13,5 %, sin línea de añada). Con 2016 la ficha pasa a «Añada 2016», 14,5 % y «Mejor en 2022–2028 (bebible 2020–2030)», y la afinidad estimada de 74 a 76. |

No comprobado en el iPhone: el aviso de Inicio sin conexión (pide modo avión).

Hallazgos nuevos, arreglados en la rama para la 188:

| n.º | Gravedad | Qué pasa | Estado |
|---|---|---|---|
| 23 | Media | Campo de añada con un año ya escrito: al tocarlo y teclear otro año no cambia nada (el campo admite cuatro cifras y ya las tiene). Había que borrar antes. | Arreglado: al tocar el campo se selecciona el año y lo tecleado lo sustituye |
| 24 | Baja | El formulario de añada se abre pegado al borde inferior de la pantalla; el primer toque en «No lleva añada» no entró. | Arreglado: al abrirse se centra en pantalla |

Tras guardar la añada, la ficha vuelve arriba (enseña la añada nueva en la cabecera). El vino de prueba se guardó sin
valorar y se borró al terminar (Probados vuelve a 13).

## La 188: el nivel de la persona (17/12)

Primera parte del bloque D del goal. Perfil pregunta «¿Cuánto sabes de vino?» (Empiezo · Me defiendo · Sé bastante),
debajo de la frase del paladar. La respuesta se guarda en el teléfono, por cuenta, y no toca el perfil de gustos. Sin
respuesta, la app habla como hasta ahora.

- Ficha del vino («Por qué encaja contigo»): con «Sé bastante» las mismas líneas y las mismas caras, con palabras de
  cata («Tiene más tanino…», «Tiene menos acidez…») en vez de «Es más áspero en boca…», «Es menos fresco…».
- aiRIM: la app añade una instrucción según el nivel (a quien empieza, sin palabras de cata ni uvas sin explicar; a
  quien sabe, sin simplificar). Sin ver con respuestas reales.
- Aún no cambia: la cata guiada, la carta del restaurante, ni hay pregunta en la bienvenida (decisión de Goiko).

`check-matchrim-level188` (3 grupos; comprueba que ningún nivel quita una línea ni cambia su cara). Simulador
`harness/ux188.mjs` 8/8 a letra normal y a la más grande; `ux187b` 6/6 a la más grande con el campo de añada pulido.
Batería completa: fallan las mismas 122; `check-matchrim-consumer95-airim` puesta al día.

## Capturas que no se enseñan

`vivino-walk/runs/k04` y `runs/s13`–`s16` (el correo de la cuenta en Perfil), `runs/k15`–`k17` (selector de fotos y la
foto elegida) y `runs/s01`–`s02`, `s10`–`s11`, `s15` (pantalla raíz de Ajustes).

## La 189: el nivel llega a la bienvenida, la cata guiada, la carta e Inicio

Goiko preguntó «¿tú qué harías?» sobre si la pregunta del nivel debía salir también en la bienvenida. Decidido aquí:
sí, en la primera pantalla de la guía, con un toque y sin obligación de contestar. Se quita borrando ese bloque.

- **Bienvenida.** «¿Cuánto sabes de vino?» bajo «No hace falta saber de vinos». «Siguiente» y «Saltar guía» siguen
  igual sin contestar. Lo contestado antes de entrar con la cuenta vale para la cuenta hasta que ella elija.
- **Cata guiada.** «Empiezo»: cada paso dice cómo se hace (girar la copa, cuánto tener el sorbo, contar el final) y la
  tarjeta avisa de que no hay respuestas malas. «Sé bastante»: versión corta y la palabra de cata en el paso de boca
  («Tanino marcado: ¿te seca las encías?»). Los pasos, lo que se busca en nariz y final y la frase de la nota son los
  mismos para todos.
- **Carta del restaurante e Inicio.** Las razones de una línea, con palabras de cata para «Sé bastante» («Tanino bajo,
  como prefieres»). Tabla frase a frase: ningún nivel quita una razón ni añade otra. A «Empiezo» la carta le dice
  además cómo pedir el vino con las palabras de la carta.
- **Hallazgo 25 (también en la 188 y anteriores).** Con la letra más grande del sistema la guía de bienvenida eran dos
  botones sin texto: los márgenes y los botones, escritos en rem, ocupaban 870 puntos de una tarjeta de 557 y al
  texto le quedaban cero. Ahora la tarjeta se desplaza entera en una columna; la escena de ejemplo no se enseña con
  esa letra.

Comprobado en el simulador con la web de la rama: batería de la 189 16/16 con letra normal y 16/16 con la máxima;
guía (158, 159, 162), nivel de la 188 y cata guiada de la 185 sin cambios. Batería del repositorio: 235 bien, las
mismas 122 de antes fallan. Sin ver en el iPhone. No visto con respuestas reales de aiRIM.

## La 188 en el iPhone (18/12, 9:00)

El teléfono tenía la 188, no la 189 (pasó de 187 a 188 durante la comprobación). Pasada con la cuenta de pruebas, nivel sin elegir al empezar.

Visto bien:
- Perfil enseña «¿Cuánto sabes de vino?» con los tres botones y su frase de estado.
- Ficha de un tinto con crianza: con «Sé bastante» dice «La acidez es como te gusta» y «Tiene más tanino de lo que sueles preferir»; con «Empiezo», «La frescura es como te gusta» y «Es más áspero en boca de lo que sueles preferir». Mismos datos, mismas cifras.
- aiRIM, misma pregunta («¿Qué vino pido con un entrecot?»): con «Sé bastante» contesta con mencía del Bierzo, taninos, acidez viva y Rioja crianza sin explicar nada; con «Empiezo» explica la acidez («sensación fresca en la boca») y los taninos («que resecan menos») y dice qué pedir.

Hallazgos nuevos:
- 26. Una vez elegido un nivel no se puede volver a «sin elegir». El teléfono se queda en «Me defiendo», que habla igual que sin elegir.
- 27. No siguen el nivel: las escalas de «Cómo es» («Sedoso a Tánico», «Suave a Fresco y ácido»), la frase de cuando encaja en todo («cuerpo, frescura, dulzor, taninos y fruta») y los nombres del detalle de afinidad («Frescura»).
- 28. aiRIM con «Empiezo» contesta más largo que con «Sé bastante» y suelta «mencía» sin decir que es una uva en la primera frase.
- 29. Dos veces la misma pregunta dieron tres vinos distintos debajo (un rosado y un cava rosado la primera; tres tintos la segunda). Va con la decisión abierta de los tres vinos bajo una respuesta de plato.
- 30. La ficha abierta desde la búsqueda tiene la cabecera pegada a la barra de estado (20 puntos más arriba que abierta desde Inicio).

Sin ver en el iPhone: todo lo de la 189 (pregunta en la guía, cata guiada, carta e Inicio por nivel) y el campo de añada.

## La 190: lo que enseñó la 188 en el iPhone

- **26, quitar el nivel.** Tocar otra vez el nivel elegido lo quita (en Perfil y en la guía). La frase de estado lo dice: «Para quitarla, tócala otra vez».
- **27, todo sigue el nivel.** Las escalas de «Cómo es» y de Perfil, la frase de cuando encaja en todo y los nombres del detalle de afinidad: «Acidez baja / alta» y «Tanino bajo / alto» para «Sé bastante»; «Sedoso / Áspero», «Suave / Fresco» y ninguna mención a taninos para «Empiezo» («La aspereza en boca es como te gusta»). Sin nivel o con «Me defiendo», como estaba. Tabla única en `src/utils/levelWords190.ts`.
- **28, aiRIM para quien empieza.** La instrucción pide decir qué es cada uva o zona que nombre y cuatro frases cortas como mucho. Sin ver con respuestas reales.
- **30, ficha desde la búsqueda.** Deja arriba el mismo hueco que la de Inicio (94 % de alto en vez de 96 %).
- **31, nuevo: escalas con la letra más grande.** Las palabras y las marcas se pisaban («Ligero / Con cuerpo» ilegible, el círculo medía 75 px). Con esa letra las palabras van arriba y la línea con las marcas debajo, en píxeles. Pasaba en todas las builds anteriores.
- **Carta, las otras opciones (bloque E).** «Otra que encaja contigo» y «Por afinidad y precio» dicen por qué encajan, con las palabras del nivel, y a quien empieza cómo pedirlas.

El 29 (los tres vinos de debajo de una respuesta de plato cambian entre dos preguntas iguales) queda con la decisión abierta.

Comprobado: `check-matchrim-level190` (6 grupos), batería de simulador `ux190` 17 de 17 con letra normal y 17 de 17 con la máxima.

## La 190 en el iPhone (22/12, 5:51–6:17)

Visto bien: pregunta del nivel en la guía, fichas, cata guiada, respuestas de aiRIM, Inicio, carta guardada y comida y vino.
Carta nueva en PDF con 24 vinos y sin moneda: leída en unos 35 segundos, 36 líneas en la vista rápida a los pocos segundos.

Hallazgos:
- 33. 18 de los 24 vinos salían «No lo hemos encontrado»: la carta los escribe «uva, vino, bodega».
- 34. «El que más encaja contigo de esta carta» cuando solo se conocían 6 de 24.
- 35. La vista rápida enseñaba frases que no son vinos («You are the», «Glass Bottle»).
- 36. «sin moneda en la carta» repetido en cada vino.
- 37. El vino elegido no decía si es tinto, blanco o espumoso.
- 38. El buscador no tenía botón de borrar y al cancelar el alta a mano se perdía la búsqueda.
- 39. El mismo vino y añada podía estar dos veces en «Probados» con notas distintas.
- 40. La ficha de una añada enseñaba textos escritos para otra sin decirlo.

## La 191: lo que enseñó la 190

- **Carta (33–37).** Arreglados. Con las respuestas reales de Winerim la carta pasa de 6 a 12 líneas encontradas (11 con datos para dar afinidad); las otras 12 se comprobaron una a una y no están en Winerim.
- **41, nuevo: la misma bodega escrita de dos formas.** Winerim guarda «CVNE» y «Cune (CVNE)», «Marqués de Riscal» y «Herederos de Marqués de Riscal», «Pazo Señorans». La app las tomaba por bodegas distintas y «Imperial Reserva» o «Marqués de Riscal Reserva» se quedaban entre varios vinos, sin ficha, en cartas, etiquetas y vinos guardados. Ahora cuentan como una y se abre la añada pedida (`sameWinery191`).
- **Buscador, duplicados y otra añada (38–40).** Botón de borrar, vuelta a la búsqueda, «Lo tienes guardado dos veces» con «Dejar solo esta» y aviso cuando el texto habla de otra añada.
- **Quien empieza.** Las palabras de la ficha se explican con un toque; en Inicio, «Tus primeros vinos»: seis estilos, por cuál empezar según su test, cómo pedirlo y ejemplos.
- **Aficionada.** En Perfil, «Lo que notas al catar» (los aromas que más encuentra y el que se le resiste). En la ficha, «Comparar con otro vino». En bodega, «¿Qué botella abro antes?», con las fechas de Winerim; si la ficha es de otra añada (hasta cuatro años) se calcula y se dice. En 14 botellas corrientes tuvieron consejo 12.
- **Experta.** La nota de Winerim se enseña al final de la cata y no en cada paso; «Mi nota» se puede escribir por apartados (vista, nariz, boca, final, puntos); «Sacar mis vinos y mis notas a un archivo», que se abre en Numbers o Excel.

- **42, nuevo: el idioma del teléfono.** Winerim escribe la ficha en el idioma que se le pide. Con el iPhone en catalán, euskera, gallego, portugués o italiano llegaba sin nota de cata ni historia, y en inglés, francés o alemán en ese idioma. La app pide ahora siempre castellano; comprobado en el motor del iPhone (simulador) que el teléfono respeta lo que pide la app.
- **43, nuevo: la añada de verdad de la ficha.** La carta recibe la fila «Pazo de Señorans 2025», pero esa fila abre la ficha de la 2003 (igual con Alión, Pintia o Clos Mogador). La app enseñaba las fechas de consumo de la 2003 como si fueran de la 2025. Ahora lee la añada de la propia ficha, lo dice y calla las fechas que no tocan.

Comprobado: `check-matchrim-carta191` (5 grupos), `ficha191` (3), `niveles191` (9). En el simulador: ux191 12/12, ux191b 16/16 y ux191c 21/21 con letra normal; ux191b 16/16 y ux191c 21/21 con la máxima. Sin ver en el iPhone, incluido el menú de compartir real.

## La 192: cerrar lo antiguo (22/12)

- **Añadas de un vino** (aficionada y experta): en la ficha, «¿Qué cambia de una añada a otra?» enseña las que tiene
  Winerim con fechas de consumo, alcohol y el tiempo de cada año. No sale para quien empieza.
- **Ficha del año de la botella:** si la fila abre la ficha de otra añada, la app busca antes la de su año.
- **Hallazgo 6:** al preguntar a aiRIM por un vino y una a tres añadas, la pregunta lleva los datos de Winerim de cada
  una. Solo datos públicos, con un límite de 7 s; sin ellos se envía como antes. Medido con vinos reales: 3–5 s.
- **Hallazgo 9:** tras guardar se puede cambiar la valoración y apuntar una nota sin salir de la ficha.
- **Hallazgo 18:** sin red, Inicio enseña lo último que se vio en ese teléfono y con esa cuenta (hasta 30 días) y lo dice.
  Se borra al cerrar sesión o cambiar de cuenta. Un perfil inválido sigue dando el aviso de siempre.
- **Hallazgo 21:** con la letra máxima los dos accesos de Inicio ocupan media pantalla.
- **43 b. El año dentro del nombre:** la tienda tiene «Pintia 2016» archivado como 2021. Manda el año del nombre. «Pintia»
  y «Alión» ya no se quedan en duda ni abren una añada suelta. En 123 líneas de carta grabadas no cambia ninguna.
- **Hallazgo 8:** el buscador junta las filas del mismo vino que algunos restaurantes escriben con su código («T52-Pintia»),
  la denominación, el año, «750 ml» o «BIN-3011», y no enseña esos añadidos. Con diez búsquedas reales, Pintia pasa a 2
  resultados y Alión a 1. Si se escribe el año («Alión 2017»), se abre el de ese año.

## La 193: seis paladares y treinta búsquedas contra Winerim real (22/12)

Lecturas públicas de Winerim, despacio y con caché (al ir rápido respondió «demasiadas peticiones»). Nada de IA.

- **44. El buscador escondía los vinos de una bodega.** Llegan 20 filas y en las bodegas conocidas todas son el mismo vino.
  Ahora se completa con la búsqueda de las cartas: Marqués de Riscal pasa de 1 a 5 vinos, Mar de Frades de 1 a 5, Moët de
  1 a 5, Muga de 3 a 6, en 0,3–0,5 s.
- **45. Faltas.** «vega cicilia», «valvuena» o «castiyo de perelada» no daban nada. Si no hay resultado se prueba el cambio
  de una letra (c/s, b/v, z/s, ll/y, h, g/j, n/m).
- **46. Inicio, resultado del test y Perfil.** Notas y razones correctas en los seis paladares. Entre vinos con la misma
  nota van primero los del país del teléfono, y al final las añadas de más de doce años y los vinos sin alcohol. En 36
  paladares, los españoles entre los tres primeros pasan de 1,56 a 2,28 de media. Ninguna nota cambia.
- **47. Bebidas que no son vino.** Salían un vermut, un amaro, un spritz y una sidra entre las recomendaciones: fuera.
- **48. Números de otra carta en el nombre** («519) Gallo Family», «B409- Nobiles»): no se enseñan.
- **49. «Vinos parecidos» repetía.** Bajo Habla del Silencio salía tres veces Habla del Silencio, y bajo Protos dos veces
  Emilio Moro. Fuera el propio vino y los repetidos.
- Los vinos se guardan con su nombre limpio, sin el código de la carta de otro restaurante.
- **50. aiRIM nombra uvas sin decir que lo son** (lo que quedaba del hallazgo 3). Bajo la respuesta sale «Palabras de esta
  respuesta»: las uvas y palabras que usa, cada una con su explicación al tocarla. «Sé bastante» no la ve. El texto de
  aiRIM no se toca y no hay ninguna consulta más.

## La 194: dos callejones sin salida (22/12)

- **51. Saber qué es una uva no llevaba a ningún vino.** Al tocar una uva bajo la respuesta de aiRIM sale «Ver vinos de…»,
  que abre el buscador de Inicio con esa uva. Comprobado con Winerim real: hay vinos para las 21 uvas explicadas. Si se busca
  solo una uva van antes los vinos del país del teléfono, cuando los hay entre los que devuelve Winerim: con «tempranillo»
  pasan delante los de Rioja; con «merlot» y «chardonnay» ese día no vino ninguno español.
- **52. Buscar «vino barato» o «tinto para carne» no daba nada.** Ahora ofrece preguntárselo a aiRIM, que se abre con lo
  escrito en la caja y sin enviarlo.
- **53. Con la letra máxima el buscador y aiRIM no se leían.** El nombre de cada vino quedaba en una columna de 60 px, a dos
  letras por línea; la respuesta de aiRIM se cortaba por la derecha y el campo del buscador enseñaba la mitad de lo escrito.
  Venía de antes de estas builds. Ahora el texto va debajo de la foto o de la nota, a todo el ancho. Dos pruebas nuevas miden
  textos cortados y columnas estrechas en 27 pantallas (`ancho194`, `ancho194b`).

## 195: lo que la persona ha dicho de un tipo de vino

- **54. Inicio proponía blancos y espumosos a quien los ha rechazado todos.** Salen con buena nota porque un tanino de 0 no
  cuenta (regla 145, decisión del propietario, que se mantiene). **Ninguna nota cambia.** Con dos o más «No me gustó» de un
  tipo, ningún «Me encantó» y al menos el 60 % de rechazos, Inicio deja de proponer ese tipo mientras queden tres vinos, y dice
  por qué; la ficha lo recuerda en una línea. Un «Me encantó» de ese tipo lo deshace. `src/utils/typeLeaning195.ts`,
  `scripts/check-matchrim-tipos195.ts`, batería `ux195`. El tipo de un vino guardado sale de Winerim o de sus uvas; si hay
  duda, no cuenta.

Una lectura independiente del código de la 191 a la 195 encontró siete fallos; comprobados y arreglados en la 195:

- **55. «Dejar solo esta» podía borrar la única foto de la etiqueta** (desde la 191) si estaba en la otra copia, y perdía la
  zona, el país, las uvas y el enlace a Winerim. Ahora pasan a la que se queda; si la foto no se puede mover, no se borra nada.
- **56. Valorar un vino desde Inicio podía cerrar su ficha** al dejar de proponerse ese tipo (solo en la 195 sin publicar).
- **57. Aromas y cata guiada no se borraban al entrar otra cuenta** en el mismo móvil, y Perfil los suma desde la 191.
- **58. Sin red, «¿Qué botella abro antes?» decía que Winerim no lo sabía.** Ahora lo dice y deja reintentar.
- **59. Esa lista contaba vinos por los que no había preguntado** (sin añada o más allá de treinta). Ahora los dice aparte.
- **60. El tipo de vino se perdía al guardar desde Inicio o tras escanear.** Se guarda con el vino cuando Winerim lo da.
- **61. «Tinto Fino» se tomaba por un generoso y «Château La Rose» por un rosado.**

## 196: lo guardado no se pisa

Las 194 y 195 no se subieron: la 196 las contiene. Una segunda lectura independiente, solo sobre pérdida de datos, encontró
ocho casos; comprobados en el código y arreglados. Todos venían de antes de hoy, también en la 190.

- **62. «Cambiar» el sitio de un vino borraba el precio y ponía la fecha de hoy.** El formulario abre con lo que ya había.
- **63. «Lo tengo en casa» sobre un vino ya guardado dejaba 1 botella, hubiera las que hubiera.** Se respetan y lo dice.
- **64. Una nota recién guardada parecía perdida al reabrir la ficha**, y escribir encima la borraba.
- **65. Si fallaba el guardado al iniciar sesión, el vino y su valoración desaparecían sin aviso.** Espera al siguiente intento.
- **66. Una añada distinta podía cambiar la valoración de otra.** Manda la añada; si a una le falta, solo se toma por la misma
  cuando no pisa nada (`src/utils/sameSaved196.ts`). «Por probar» ya no dice que guarda lo que sigue en Probados.
- **67. El test hecho antes de crear la cuenta se borraba al entrar.** Ahora Inicio pregunta si es suyo. Las cartas guardadas
  sin cuenta pasan a la cuenta.
- **68. La carta guardada número 13 echaba a la más antigua, y dos con el mismo nombre escrito a mano se pisaban.** Hasta 40
  cartas de 300 líneas; al llegar al máximo avisa.
- **69. Si no se podía leer el borrador de «Comida y vino», la pantalla vacía lo sustituía.**
- **70. La letra grande se perdía si la página volvía a cargarse** (iOS la cierra con poca memoria) hasta cerrar la app. Las
  baterías «a letra máxima» medían letra normal después de cada recarga; la herramienta ya lo repone y avisa.
- **71. «¿Dónde lo tomaste?» no se podía leer con la letra máxima.**

`scripts/check-matchrim-datos196.ts`, batería `ux196` (10) y `recarga196`.

Un tercer lector revisó estos arreglos antes de subirlos y encontró seis fallos en ellos, corregidos en la misma 196: guardar la
carta de otro restaurante borraba la que estaba abierta; un fallo al juntar dos copias podía sumar las botellas dos veces; el
aviso de un vino pendiente salía en otra cuenta y caducaba a los 30 minutos (ahora una semana y solo para su dueño); al juntar
copias los datos de sabor van con sus pruebas o no van; el borrador de «Comida y vino» vaciado a propósito volvía; y con 40
cartas no dejaba actualizar una ya guardada.


## 197: lo visto con la 196 en el iPhone

Revisión del 23/12 (07:30–07:57, cuenta de pruebas). Bien: nota y sitio guardados, precio y día conservados, juntar copias,
cata guiada, archivo de vinos, carta «Asia vinos» 11 de 24 con nota (6 con la 190), dos cartas guardadas a la vez.

- **72. «¿Cuál de mis botellas abro?» → «No veo qué botellas tienes».** Si la pregunta va de tus vinos, aiRIM recibe tu lista
  (nombre, añada, botellas, valoración y cuándo beberla) y debajo salen los tuyos, que abren su ficha. Nunca notas, sitio ni
  precio; está dicho en privacidad (`src/utils/ownWines197.ts`, `readOwnWines197.ts`).
- **73. Los vinos de debajo no eran de lo recomendado.** Ahora son de la uva de la respuesta, de la zona que nombra o del país,
  uno por bodega (`src/utils/answerPicks197.ts`). «Volver a aiRIM» vuelve a la conversación.
- **74. La pregunta que venía del buscador se quedaba sin enviar.** Se envía sola, una vez.
- **75. «Precio pendiente» con el precio a la vista.** El móvil rellena los que faltan con su propia lectura, solo si coincide
  con el servidor en al menos tres vinos de la página y en el 80 %. Nunca un número que forme parte del nombre
  (`src/utils/devicePrices197.ts`).
  Medido con 310 cartas dibujadas en diez formatos, algo giradas y leídas con el lector de Apple
  (`matchrim-tarde-20261109/harness/precios197`): recupera el 78–80 % de los precios que faltaban, con 3 falsos entre 2.529. La
  primera versión recuperaba el 51 % con un 2 % de falsos. Si el precio va en la línea de debajo del nombre no rellena nada.
- **76. «Cabernet Sauvignon» a secas** dice la marca que hay en el texto. Sin ella se tomaba por un título y no salía en la lista.
- **77. Una nota al pie contada como vino y aviso de «mucha luz» en un PDF.** Fuera los dos.
- **78. La carta guardada** dice de qué sitio es, no pide otra foto y ofrece guardar solo si algo cambió.
- **79. En «Cartas» salían debajo los vinos de la pestaña anterior** y el número no bajaba al quitar una.
- **80–81. El teclado tapaba resultados y no se cerraba con «Buscar».** Y no se abre si la búsqueda llega ya escrita.
- **82. «bodegas muga» daba un vino.** Da los mismos que «muga».
- **83. El aviso de repetido solo salía si las dos copias estaban en la misma pestaña.**
- **84. Inicio proponía un vermut.** **86.** «Añada 2022» en una botella sin añada apuntada: ahora lo dice.
- **87. El sitio, el precio y el día de compra se pueden quitar.** **89.** El punto de «Cómo es» ya no pisa la palabra.
- **90. Lo que se corrige en una línea de la carta se guarda con ella**: el vino elegido, el buscado a mano y «¿No es este vino?»
  (`src/utils/menuChoice197.ts`). Antes, al reabrirla volvía el error. Además, tras «¿No es este vino?» el que se buscaba a mano no
  salía: la línea seguía como no encontrada.

Se quedan como están: **85** (el orden sale de las uvas que a la persona le encantan) y **88** (lo que lee VoiceOver en Escanear
se entiende y lo usan las pruebas nativas).

Una lectura independiente encontró cinco fallos en estos arreglos, corregidos antes de subir: juntar copias podía borrar una botella
a la que se le acababa de corregir la añada; tocar tu vino en aiRIM no abría la ficha; en una carta guardada se perdían las
correcciones de uvas, país y notas; un número del nombre podía salir como precio; y al volver a aiRIM desaparecían tus vinos.
El simulador encontró otro: el lector del iPhone rechaza una segunda lectura mientras hace la primera, y los precios que faltaban
se perdían. Ahora van en cola (`inTurn197`).

`scripts/check-matchrim-ux197.ts` (73) y batería `ux197` (33, a letra normal y máxima).

## 198: buscar sin saber el nombre y que lo corregido se recuerde

Dos hilos salidos de la 197: qué escribe quien no conoce ningún vino, y dónde se olvidaba lo que la persona había corregido.

- **91. El buscador entiende zonas, tipos, países, uvas y cómo debe ser el vino.** «Rioja» daba veinte filas del mismo Murua, «borgoña» un txakoli llamado Artizar Borgoña y «burdeos» nada: la tienda busca esas palabras en el nombre. También filtra (`types`, `regions`, `countries`, `grapes`, hasta 300 filas), y nadie lo usaba. Si todas las palabras son de ese tipo («blanco gallego», «rioja crianza», «vino argentino», «tinto suave», «blanco afrutado»), salen vinos de esa clase, uno por bodega, primero los que encajan con la persona y lo típico de la zona; debajo, lo que lleva la palabra en el nombre. Con una palabra desconocida es un nombre, como antes. Con el buscador vacío se proponen siete por donde empezar. La primera vez la tienda tarda 5–8 s; luego 0,4 s y una semana guardado en el móvil. Medido con vinos reales: `harness/zonas198.mts`.
- **92. Una carta guardada se guarda sola al corregirla.** Después del primer «Guardar» no había forma de guardar otra corrección, y en una carta abierta el botón quedaba arriba, fuera de la vista. Si se añaden páginas se sigue guardando a mano: puede ser otra carta.
- **93. «Comida y vino»: releer una página conserva lo corregido y lo quitado.** Lo quitado se puede devolver («Has quitado 1 línea. Devolverla»), también si se quitó sin querer. Si la relectura falla, se queda la lectura anterior (antes desaparecían las líneas).
- **94. Lo último que se leyó espera un día en el móvil**: la carta sin guardar, el menú y el plato, con sus correcciones. Salir a aiRIM o a Mis vinos y volver obligaba a repetir la foto y pagar otra lectura.
- **95. Un vino guardado se corrige entero** («¿Algo está mal? Corregir», bajo su nombre): vino, bodega, añada, tipo, zona, país y uvas, a mano o eligiéndolo en Winerim. Si cambia el nombre o la bodega se quitan la ficha, la foto y la nota del vino equivocado; tu nota, tus botellas y tu valoración se quedan. Si solo cambia la zona, lo verificado sigue verificado.
- **96. Corregir solo la añada de una etiqueta ya no borra la zona, el país y las uvas** que la propia etiqueta decía. El resto se corrige en la ficha guardada (95).
- **97. «¿No es este vino? Quitar estos datos»** en la ficha guardada: desaparecen los datos, la foto y la estimación de Winerim, y ese vino deja de afinar el perfil. Se puede deshacer, y corregir el vino lo busca otra vez. De paso, la ficha abre la fila de la tienda desde la que se guardó (se anotaba y no se leía).
- **98. El vino rechazado en Escanear se olvida en Inicio**, que seguía preguntando «¿Te gustó?».

### 99–109: lo escrito no se pierde, un desliz se deshace y sin cobertura se ve lo último

Un lector recorrió el código con tres preguntas: qué texto a medias se pierde, qué no se puede deshacer y qué pasa en un sótano.

- **99. «Mi nota» se guarda sola al cerrar la ficha** (o al valorar, que cambia el vino de sección). Si no hay red, queda escrita en la ficha con «La dejaste sin guardar». «Corregir» a medias se retoma mientras la app siga abierta.
- **100. Botellas: «Tienes 3 botellas · Cambiar»**, con más y menos. La última que se bebe se puede deshacer desde el aviso.
- **101. Un pulgar sin querer en «Por probar» se deshace** desde el aviso (9 segundos, también desde otra pantalla): vuelve sin valorar y a su sección. Más tarde, sin valoración, «Aún no lo he probado» en «Más opciones».
- **102. Mis vinos se abre con lo último que cargó** (hasta 200 vinos por sección, 30 días, solo de esa cuenta y se borra al cerrar sesión). Sin red, o con red mala, lo dice y ofrece «Actualizar» en vez de 30 segundos de espera y un error. Mientras no contesta el servidor no deja cambiar nada: podría pisar algo más nuevo.
- **103. El test a medias se retoma** por su pregunta durante una semana. **104.** Terminado sin red, «Guardar otra vez»; antes mira si ya se había guardado.
- **105. La pregunta de borrar dice qué vino es y qué se pierde** («tu valoración, tu nota y tus botellas»).
- **106. Sin conexión, «Tu último escaneo» lo dice**; antes abría «Añadir a mano» como si el vino no existiera. **107.** Si «¿Te gustó?» no se guarda, los pulgares siguen ahí.
- **108. «Empezar otra conversación» se deshace** desde el aviso. **109.** Un doble toque en «Quitar» ya no borra una carta, y dice cuántos vinos se pierden.

Un segundo lector encontró ocho fallos en esto mismo, corregidos antes de compilar: «Deshacer» no refrescaba la lista y podía pisar un cambio posterior (ahora comprueba que el vino siga como lo dejó ese toque, y el aviso se va con el cambio siguiente); una nota escrita mientras se guardaba la anterior se perdía; dos notas del mismo vino escritas en dos móviles se juntan en vez de pisarse; «Corregir» a medias solo guarda los campos tocados; borrar un vino ya no intenta guardar su nota; el número de botellas antiguo no reaparece al volver; el test a medias también se ofrece desde los resultados.

### 110–116: sin red, sesión caducada e interrupciones del iPhone

Tercera lectura del código, con una sola pregunta: qué le pasa a la persona cuando el iPhone se cruza (un sótano, una llamada,
el móvil bloqueado a media lectura, el permiso de cámara negado, la página cerrada para dejar sitio a la cámara).

- **110. Abrir sin cobertura pasada una hora ya no parece una cuenta vacía.** La sesión dura una hora y renovarla necesita red: la
  librería esperaba medio minuto y contestaba «no hay nadie». Mis vinos pedía la contraseña y se borraba lo que el móvil
  guardaba de esa cuenta. Ahora manda la sesión que quedó en el teléfono (`keptSession198.ts`), se ve lo último al momento y, al volver
  la red, se renueva y se actualiza sola. Una petición que saldría firmada como «nadie» teniendo sesión no se envía: el servidor
  contestaría «cero vinos» y la app se lo creía.
- **111. La sesión que caduca sola se dice una vez** («Tu sesión ha caducado. Entra otra vez para seguir donde estabas») y al entrar
  vuelve al mismo sitio. Lo de la persona (historial, test, aromas, notas a medias) se aparta 30 días y vuelve con ella; si cierra sesión o entra
  otra cuenta, se borra como antes.
- **112. Una foto de la carta cortada al bloquear el móvil se vuelve a pedir sola, una vez.** Si aun así no se lee, lo dice, la
  conserva y ofrece «Volver a leerla»; antes faltaban esos vinos y nadie lo decía. También en etiquetas, platos y PDF.
- **113. Los maridajes de «Comida y vino» siguen al volver** de otra pestaña (se perdían y había que pedirlos otra vez).
- **114. «Load failed»** salía en inglés en «Comida y vino».
- **115. Cámara sin permiso:** se abría en negro. Ahora lo dice, con «Abrir Ajustes» y «Elegir de la galería» (código nativo).
- **116. Un estante leído se conserva un día y las fotos por leer de una carta, dos horas** (`keptFiles198.ts`, en el almacén de ficheros del
  teléfono): mirar otra pestaña los perdía. Las botellas ya guardadas vuelven marcadas, para no guardarlas dos veces.

La web se queda como estaba: todo esto solo actúa en iOS.

Una tercera lectura independiente, antes de probar nada en el simulador, encontró siete fallos en 110–116. Los siete, arreglados:

- Al rechazar el servidor la renovación, la biblioteca avisa dos veces de que la sesión ha terminado. La segunda se tomaba por un
  «Cerrar sesión» de la persona y borraba justo lo que decíamos conservar. Ahora solo borra el botón de la persona (`sessionEnd198`).
- Sin red, «Cerrar sesión» se quedaba más de un minuto y no cerraba. Ahora el iPhone olvida la sesión en el momento.
- La foto de la carta que no se pudo leer se perdía si otras sí se leyeron. Vuelve con su lista, durante un día.
- Una foto desenfocada se ofrecía como «Volver a leerla». Ahora se dice que ha salido desenfocada y se ofrece hacerla otra vez.
- Tras reintentar una foto con éxito, volvía a la bandeja como pendiente.
- La web recuperaba el maridaje de la última carta, algo pensado solo para el iPhone.
- **117.** Guardar varias botellas a la vez las añadía sin mirar: una que ya tenías salía repetida, y también la que se quedó a medias
  al cortarse. Antes de guardarlas se mira cuáles están ya en Mis vinos, y se dice («2 vinos guardados en Por probar. Otro ya lo tenías
  en casa»). Si no se puede mirar, no se envía nada y la lista sigue como estaba (`beforeSaving198`).

Lo que enseñó el simulador:

- El aviso «Tu sesión ha caducado» salía otra vez en cada pantalla. Sale una vez.
- **118.** Al volver la red, la renovación de la sesión tardaba entre 4 y 10 s, porque la biblioteca va espaciando los reintentos.
  Ahora espera al aviso de red y sale en menos de una décima de segundo; la lista se actualiza sola en ese momento.

Una cuarta lectura, solo de estos arreglos, no encontró nada en la sesión ni al cambiar de cuenta, y sí seis cosas más pequeñas:
«Todavía no se ha guardado» dejaba puesto el cierre automático para el siguiente escaneo; dos entradas del mismo vino en una foto
podían quedarse en una al reintentar; sin red, algunas pantallas seguían medio minuto con la rueda (ahora dos segundos, `soon198`);
un intento fallido con otra carta borraba la foto pendiente de la anterior; al releer una foto se quitaba el aviso de la desenfocada; y
se culpaba a la conexión de fallos que no lo eran.


### 119–120: comer en casa, y corregir una línea de la carta donde se ve

- **119. «¿Qué va con mi plato?» solo servía en un restaurante.** Para usarlo había que fotografiar dos cartas; en casa, con las botellas
  delante, no había dónde escribir «cordero asado». «Comida y vino» tiene ahora dos lados: **En casa** (se escribe el plato y se elige entre
  las botellas de «En bodega», con lo que ya se opinó de cada una y la misma nota que en Mis vinos) y **En un restaurante** (como siempre, y
  además se puede escribir el plato sin fotografiar su carta). Desde Mis vinos › En bodega: «¿Qué abro con la comida?».
  La primera versión metía las botellas de casa en la sesión del restaurante; el quinto lector vio que podían acabar comparadas con la carta
  de un restaurante, y platos de otro día con los de hoy. Se rehízo separada de raíz: otra pantalla, otra memoria (8 horas, por cuenta) y
  ningún dato en común. El servidor no cambia: ya aceptaba platos y vinos escritos a mano.
  El sexto lector encontró ocho cosas, todas ciertas. La peor: con varios platos en una sola pregunta el servidor contesta doce parejas
  como mucho, así que un plato podía quedarse sin valorar y la app decía «ninguno le va bien». Ahora cada plato es su pregunta (cuatro como
  máximo) y el que falta se nombra. Además: «no hemos podido cargar tus gustos» no es «no los conocemos» (también en el restaurante);
  corregir el tipo, la zona o el nombre de una botella pide volver a elegir; las 8 horas cuentan desde la respuesta, no desde el último
  toque; y lo que por el nombre no es vino (un vermut) se dice en vez de contarlo como que no va con nada.
- **120. Un nombre mal leído en una carta pedía cinco toques** («Más opciones › Guardar o corregir un vino › el vino › Editar»). Ahora está en
  la ficha del vino: «¿Está mal leído? Corregir», con vino, bodega, añada, tipo, zona y precio. Al corregir el nombre se busca otra vez su
  nota; si solo se corrige la añada, se respeta el vino elegido a mano. En una carta guardada, el cambio se guarda solo.

Al probarlo en el simulador salieron otras cinco cosas, arregladas:

- «No es este vino» quitaba los datos de Winerim, pero la nota y los motivos ya calculados seguían en la ficha.
- «Tienes 2 botellas · Cambiar» casi no se leía sobre el panel granate, y «¿Cuántas botellas tienes en casa?» salía blanco sobre blanco.
- Al corregir el nombre de un vino guardado, la búsqueda llevaba también la bodega mal leída y no encontraba nada.
- Con la red lenta, Mis vinos enseñaba lo último cargado sin decir que estaba actualizando. Ahora lo dice a los 2,5 s.
- Cerrar sesión sin red desde Perfil acababa en la pantalla de entrar en vez de en Inicio, y el aviso «Sesión cerrada» se borraba solo: la
  app limpia los avisos al cambiar de cuenta y este salía justo antes.

## 199: que un dato roto no deje a nadie sin pantalla (23/12, desde las 12:00)

Se probó rompiendo a propósito, dato a dato, lo que guarda el móvil, lo que llega de la cuenta y lo que contesta la red, y pasando por
todas las pantallas después de cada rotura (`harness/headless/romper.mjs` y `red.mjs`: la misma app en un navegador sin pantalla).

- **121. Una copia rota tiraba la pantalla y «Reintentar» volvía a caer en ella.** La única salida era borrar la app, con las cartas
  guardadas dentro. Ahora se tiran las copias que se pueden volver a pedir (las de la tienda) y la pantalla se carga otra vez, sin que
  la persona haga nada. Si no basta, van también las últimas listas de Mis vinos y de Inicio, salvo sin cobertura, porque entonces son
  lo único que hay. Lo escrito o guardado por la persona no se toca nunca. Si aun así falla, se dice en llano («Esta pantalla ha
  fallado. El fallo es nuestro…»), sin inglés ni código, con «Contarnos qué ha pasado», que abre un correo ya escrito
  (`heal199`, `AppErrorBoundary`). Hay una segunda red de seguridad alrededor de la cuenta y el idioma: un fallo ahí dejaba la app en
  blanco.
- **122. El iPhone da cinco megas a la app, y ahí vive también la sesión.** Con muchas cartas guardadas (unas treinta de cien vinos) se
  llenaban: la sesión renovada no cabía y la persona se quedaba fuera; el test sin cuenta se cortaba en la última pregunta. Ahora las copias
  ceden el sitio a lo que importa, y las cartas guardadas llegan como mucho a tres megas: al pasarse se dice «No caben más cartas en
  este iPhone. Quita alguna que ya no uses» (`room199`, `savedMenus162`).
- **123. El día elegido se veía como el anterior en América.** Se guarda a medianoche de Greenwich y se enseñaba con el reloj del teléfono.
  Corregido en la ficha, en el formulario y en el archivo de «Sacar mis vinos» (`day199`, comprobado en seis husos). Una carta guardada
  el año pasado dice su año.
- **124. Enviar un vino a alguien.** Estaba apuntado para probarlo desde el 17/12 y resulta que no existía en la app. «Enviar», arriba en las
  dos fichas, abre la hoja del iPhone con el nombre, la añada, la bodega y la zona, «Me encantó» si es así, y la página pública de
  Winerim de ese vino. Nunca van la nota, el precio, el sitio ni otra valoración, ni la página de otra añada (`shareWine199`).
- **125.** Los grises de la letra pequeña pasan de 4,2 a más de 4,5 de contraste.
- **126.** El iPad, que no se había mirado nunca: doce pantallas en vertical y apaisado. Nada se sale ni se corta; no se ha cambiado nada.

El cambio de año se probó con el reloj de la app en el 2 de enero de 2027.

Un lector independiente vio cuatro cosas, corregidas: sin cobertura se tiraban las listas de Mis vinos; «Enviar» podía enlazar la página de otra
añada, o decir dos años si el nombre ya llevaba uno; y el aviso de un test sin guardar decía que se había repetido.

### Desde las 12:30: que quien ya lleva sus vinos en otra parte pueda empezar aquí

- **127. Traer mis vinos.** Hasta ahora solo se podían sacar. «+» › «Traer de Vivino u otra app», y al pie de Mis vinos. Vale el .zip de
  Vivino tal cual, los archivos de CellarTracker, una hoja guardada como CSV con cualquier orden de columnas y el propio archivo de «Sacar
  mis vinos». Primero se enseña lo que se ha entendido (cuántos, dónde va cada uno, cuatro de muestra) y no se guarda nada hasta decir
  que sí. Los que ya se tenían se quedan como están; los que están sin valorar no se traen si no se pide; las valoraciones traídas no
  cambian el perfil, y Perfil sigue diciendo con cuántos vinos «de los que conocemos el sabor a fondo» se ha ajustado. Se puede cambiar de
  pestaña mientras guarda; un corte se retoma sin repetir ninguno; los vinos de un archivo se quitan todos juntos durante un mes,
  diciendo cuántos son. Un Excel o un Numbers se rechaza explicando cómo sacarlo en CSV (`importWines199`, `saveImport199`,
  `importState199`, `ImportWines199`).
- **128. Más de mil vinos.** El servidor contesta mil filas como mucho: una bodega mayor se contaba de menos y el resto no aparecía en
  ningún sitio. Ahora se pide entera, se pintan 80 fichas y las demás al ir bajando (de 20.700 nodos a 1.900; abre en 0,1 s).
- **129. Buscar enseña antes lo tuyo.** En Inicio y en Mis vinos, «En Mis vinos» sale por delante de «En Winerim», con las botellas y la
  valoración, y abre su ficha. Funciona sin cobertura con las listas que guarda el móvil. Si el vino ya no está en su lista, se dice.
- **130. Con la letra más grande** tres cosas se salían: el dibujo de Escanear etiqueta (25 puntos por cada lado, desde la 163: una regla
  escrita antes de que existiera el dibujo lo volvía a enseñar), el botón «Hacerla otra vez» de una foto borrosa y los otros dos avisos
  de la carta, y el panel de «Traer mis vinos», que se abría por debajo de la pantalla y parecía que no pasaba nada.
- **131. Lo guardado hace un momento.** Una lista pedida justo antes de guardar y contestada después se quedaba como buena medio minuto,
  sin lo que se acababa de guardar (`readCache174`).

Dos lecturas más de un lector independiente, con trece fallos corregidos. Los que más importaban: las catas de CellarTracker entraban como
botellas en casa; un título encima de las columnas dejaba la hoja sin leer; y al juntar dos entradas del mismo vino, la marca del archivo
pasaba a la de la persona y «Quitar los que trajiste» se la llevaba.

Los formatos de Vivino y de CellarTracker salen de lo que documentan (invintory.com/help › How to import from Vivino;
oenari-support.pages.dev/import/cellartracker): los archivos de prueba están escritos a mano, no sacados de una cuenta de verdad.

**Romper la red** (`red.mjs`): 126 estados, con cada dato de las siete respuestas vacío o ausente. Ninguna pantalla cae.

Banco de pruebas: `harness/headless/` (la app en un navegador sin pantalla, decenas de recorridos a la vez) y `harness/enapp.sh`, que pasa esas
mismas pruebas dentro de la app en el simulador, con el motor del iPhone y a letra máxima. Así salió el 130.

### El hallazgo del día: valorar desde el buscador no enseñaba nada

La app dice junto a los botones de valorar «Cada valoración afina lo que te recomendamos». No era verdad para casi todo lo guardado: para ajustar el
perfil hace falta el sabor verificado del vino, y solo la cámara se lo pedía al catálogo maestro de Winerim. Contado en producción el 23/12 (solo
recuentos, sin mirar de quién es cada vino):

| Vinos valorados (28) | Cuántos |
|---|---|
| Con el sabor verificado: los únicos que pueden ajustar el perfil en la app | 4 |
| Sin sabor | 16 |
| Con sabor pero sin verificar, marcados como «se usa» (hasta junio) | 4 |
| Con sabor pero sin verificar, sin usar | 4 |

Además, valorar dos veces un vino sin datos lo dejaba marcado como «no usar para el perfil», como si lo hubiera pedido la persona: el único vino con
esa marca en producción es de esos. De los 12 guardados desde el buscador no cuenta ninguno.

Con 75 vinos corrientes, la búsqueda que hacía la app al valorar habría encontrado datos en 2 (`~/ClaudeCode/matchrim-tarde-20261109/medidas-20261223/`).
Simulado con `calculateLearnedMatchrimProfile`: a quien le gustan los tintos con cuerpo, con 12 valoraciones que cuentan un Malleolus le sube de 78 a 87 y
un Belondrade le baja de 69 a 62.

### Para la 200 (subida el 25/12, 21:54)

- **132. Lo que se abre al pie de la pantalla, se ve.** Dieciocho desplegables («Más opciones» de la ficha, «Mi código Matchrim», «Consultas
  guiadas» de aiRIM, los vinos de Perfil…) se abrían por debajo de las pestañas: solo giraba la flecha y parecía que no pasaba nada. La página
  sube lo justo, sin pasar nunca del botón que se ha tocado (`showOpened200`, prueba `pliegues.mjs`: de 18 tapados a 0).
- **133. «Empezar de cero», en «Comida y vino»,** no sale hasta que hay algo que borrar, y al usarlo vuelve al primer paso. Antes borraba y dejaba
  a la persona en «3 · Maridajes», vacío y con el botón apagado: le pasaba a quien volvía otro día con un maridaje hecho. Salió al pasar las
  baterías al binario de la 199 (`j11-restaurant`), y ya estaba en las versiones anteriores.
- **134. Toda valoración pregunta por el sabor del vino.** Al valorar desde el buscador, la lista, una carta o una ficha compartida, la app pide el
  sabor al catálogo maestro con la regla de la cámara (285): la fila de la añada de la botella o la general, nunca la de otro año. Si Winerim no lo
  tiene o no contesta, la valoración se guarda igual y no sale ningún aviso. Corregir el año o el vino, o juntar dos entradas, vuelve a
  preguntar (`teach200`).
- **135. Lo valorado antes, a petición.** En Perfil, bajo los gustos: «3 de tus vinos valorados aún no cuentan en estos gustos. Podemos preguntar a
  Winerim a qué saben» y «Que cuenten también». Los traídos de Vivino van aparte y solo si la persona lo dice, o si los vuelve a valorar aquí; de 40
  en 40, con «Parar».
- **136. Contraseña robada, dicho en llano.** Si el servidor rechaza una contraseña porque aparece en listas de contraseñas robadas, la app decía «No se
  ha podido crear la cuenta. Inténtalo de nuevo», y la página de cambiarla lo decía en inglés. Ahora: «Esa contraseña aparece en listas de contraseñas
  robadas. Elige otra distinta» (`leakedPassword200`, prueba `robada.mjs`). La comprobación del servidor la activó Goiko («Sí, actívala», 24/12) al
  subir la 200: quien ya tiene cuenta entra como siempre, y solo se mira al crear una cuenta o cambiar la contraseña.

**Qué cuenta como «lo dejó fuera la persona»** (`keptOut200`, una sola regla para toda la app): la marca «excluded» puesta con el sabor del vino
delante, o la misma decisión conservada al corregir el vino (`matchrim_training_kept_out200`). Una marca sin sabor es la que dejaba la app al valorar
dos veces, y se quita. Un vino verificado después de valorarlo cuenta: antes quedaba sin usar y, a la siguiente valoración, como excluido.

Un lector independiente encontró cinco fallos en la primera versión de 134 y 135, corregidos: el vino verificado después de valorarlo; corregir solo el
año no volvía a preguntar; Perfil podía recuperar algo excluido si antes se había corregido el nombre; anotar «cómo cambió en la copa» mientras
Winerim contestaba podía borrar el sabor recién llegado; y Perfil decía «Winerim no tiene datos» cuando a veces solo había duda sobre qué vino era.

Pruebas: `check-matchrim-teach200` (42), `aprende.mjs` (33), `aprende2.mjs` (16, los casos del lector) y `aprende-max.mjs` (letra grande), con el
catálogo maestro simulado. Falta verlo con una cuenta real: cuántos de los vinos del buscador tienen fila de su añada en el maestro no se puede
medir sin iniciar sesión.

La 200 dentro de la app, en el simulador permitido (motor del iPhone): `aprende` 33 y `aprende2` 16 a letra normal y máxima, `pliegues` 0 tapados de 28,
`j11-restaurant` 10 de 10 en los dos tamaños y `ux197` 33 de 33. Las 163 comprobaciones que nombran algo cambiado: ningún fallo nuevo.

Librerías con avisos de seguridad (`npm audit`): casi todas son de construir la app y no llegan al móvil. La del enrutador sí llega, pero la app ya filtra las
direcciones de vuelta (`getSafeRedirectPath`, probado con 19 direcciones tramposas). Actualizarlas queda para otra versión.

También se miró, sin encontrar nada: unos 200 botones de veinte pantallas (ninguno se queda sin responder, tampoco con tres segundos y medio de
espera en cada respuesta) y los nombres y tamaños para VoiceOver y dedos grandes en 23 pantallas.

## 24/12 — La 200: lo que encontró la revisión antes de subirla

Goiko dio el sí a activar en el servidor la comprobación de contraseñas robadas cuando suba la 200 («Sí, actívala», 24/12). Antes de compilar, cuatro
lectores independientes repasaron el cambio y otros cuatro intentaron tumbar cada hallazgo: 30 fallos ciertos, todos con su reproducción sobre la
pantalla real de «Mis vinos» (banco en jsdom con un PostgREST de mentira). Arreglados en `7eaeb1b`; cada uno tiene su comprobación.

- **137. Lo que se dice de un vino se guarda sobre su fila, tal como está en ese momento.** El seguro contra pisarse comparaba `updated_at`, que en
  producción nadie mueve: valorar y contestar «¿Cómo cambió en la copa?» mientras llegaba el sabor podía borrar una de las dos cosas. Ahora cada
  guardado lleva como condición lo que la app creía que había (`held200`); si no coincide, lee la fila y repite encima (`saveOnRow200`). Vale para la
  nota, la copa, el interruptor, las correcciones, la añada y «Deshacer», también si la persona sale de la pantalla al momento.
  **No crear un disparador que mueva `updated_at`**: el aprendizaje de la web ordena por esa columna (`matchrimLearning.ts`).
- **138. Corregir la añada** dejaba el sabor de la otra cosecha contando, y podía encender una valoración que la persona había apagado en la web. Ahora
  la añada se corrige como cualquier otro dato (`ownUpdate198`): se va el sabor verificado de la otra cosecha y se queda lo que la persona decidió. El que
  calculó la cámara de la web, sin ficha que lo pruebe, no se toca: el iPhone no lo usa y la web sí.
- **139. Lo que no está claro no se enciende solo.** Una valoración traída de otra aplicación que se junta con un vino propio, o la que estaba apagada con un
  sabor que nadie había verificado, queda marcada (`matchrim_training_on_request200`): Perfil la ofrece y valorarla otra vez lo resuelve.
- **140. Tinto y blanco de la misma casa con el mismo nombre**: el sabor no se pone si el color no coincide (`matchrim_taste_colour200`).
- **141. El día de la nota.** Al hacer contar una antigua se le ponía la fecha de hoy, y pesaba como recién dada. Lleva la suya.
- **142. Con muchos vinos en favor el perfil saltaba.** Desde unos treinta «Me encantó» el paso del ajuste era demasiado largo y el resultado caía a un lado
  u otro del gusto: con noventa tintos con cuerpo, Perfil decía «Frescura 0,2, Fruta 0,2»; ahora «3,5 y 3,5», y añadir uno más no lo mueve
  (`matchrim-fit-v4.ts`, lo usan la app y el servidor; prueba `muchos.mjs`). Con pocos vinos el resultado es el mismo. A nadie le había pasado: en
  producción hay 28 vinos valorados en total.
- **143. El correo para cambiar la contraseña, pedido desde el iPhone**, acababa en la portada de Matchrim, sin el formulario: la app mandaba volver a
  `winerim.wine`, que el servidor no admite. Ahora vuelve a `matchrim-wine-sense.lovable.app/reset-password` (comprobado con el servidor, no con un
  correo de verdad). Se fija en `scripts/prepare-matchrim-native102.mjs` (`VITE_AUTH_REDIRECT_ORIGIN`).
- **144. Volver a fotografiar una botella valorada** no recordaba la nota si la ficha maestra tenía otra ficha pública (`nativeRescanVerdict159.ts`).

**La segunda revisión del mismo día** (otros cuatro lectores y cuatro que intentaron tumbar lo que decían) miró los arreglos de la primera: 22 fallos más,
casi todos de casos poco frecuentes, ninguno de pérdida de datos nueva. Lo que cambió:

- **145. Juntar dos entradas repetidas** (`twinWines191.ts`): la nota que se queda manda sobre si cuenta y trae su día. Una traída de otra aplicación ya no
  empieza a contar al juntarla; una propia que esperaba su sabor, cuenta; lo que la persona apagó en cualquiera de las dos sigue apagado; con la zona o el
  país de la otra el sabor sigue verificado. El tinto y el blanco de una casa con el mismo nombre ya no salen como «guardado dos veces» (se sabe por lo que
  dice cada uno, por su ficha o por los taninos). Las dos filas se leen otra vez después de la pregunta: si han cambiado, no se toca nada.
- **146. Escribir mal la añada y volver a la buena** lo deja todo como estaba: la afinidad del primer día, «¿No es este vino?», la foto que hizo la persona y
  su sabor, que se guarda aparte (`matchrim_taste_left200`) mientras el vino dice otro año (desde la tercera revisión, también en los valorados y al
  corregir el color: véase 155). No dejar nunca en la fila el sabor verificado de otra añada: la web lo lee sin comprobar de qué año es. Corregir solo la
  añada ya no cambia la foto.
- **147. Lo dicho de un vino se guarda en el orden en que se dijo** (una cola por vino en `services/teach200.ts`), y «Guardar afinidad de hoy» y la ficha que
  llega después de guardar escriben también sobre la fila tal como está. `held200` mira además `status`: **toda columna que compare tiene que estar en
  `COLUMNS`**, o dejaría de aprender en silencio (hay una comprobación que lo vigila).
- **148. «Corregir»** manda solo lo que la persona tocó; el resto sigue como esté guardado. Un vino elegido en Winerim va entero.
- **149. Sin red se dice al momento.** Una lectura se reintentaba sola tres veces, siete segundos con los botones apagados. Ahora un tropiezo se reintenta una vez
  (`readSoon200`) y, si no hay red, el aviso sale enseguida, también para quien ya ha salido de la pantalla y con el nombre del vino. Beber una botella no
  escribe nada si no ha podido leer cuántas quedan.
- **150. Perfil › «Que cuenten también»**: dos consultas que fallan siempre ya no bloquean a las demás, la tarjeta se pone al día si se valora y se abre
  Perfil enseguida, y no se contradice cuando la red se corta a medias.
- **151. El ajuste del perfil con casi todo «no me gustó»** y unos cuarenta vinos o más se quedaba a medio camino: el paso depende ahora de cuántas notas
  hay a favor y en contra (`votes` en `matchrim-fit-v4.ts`). Con pocos vinos el resultado no cambia.
- **152. Valorar desde «Por probar»** un vino que otro teléfono ya había puesto en casa no lo saca de ahí, y repetir la nota porque se perdió la respuesta lleva a
  Probados con su «Deshacer». «Deshacer» vuelve a mirar la fila antes de cada intento y devuelve también las afinidades de los demás vinos.

**La tercera revisión, también del 24/12** (cuatro lectores y cuatro que intentaron tumbar lo que decían), miró los arreglos de la segunda: 23 avisos ciertos.
Lo que cambió:

- **153. El tinto y el blanco de la misma casa, también al guardar y en la cámara.** Decir «No me gustó» a un blanco desde el buscador cambiaba la nota del
  tinto del mismo nombre y el blanco no se guardaba (`NativeSaveChoice142.tsx`). «Lo tienes guardado dos veces» salía con uno en cada pestaña y al tocarlo
  contestaba que no eran el mismo (los recuentos no traían el color: `COUNTED200`). Y fotografiar el blanco enseñaba la nota del tinto
  (`nativeRescanVerdict159.ts`). Los tres sitios usan ya la misma regla (`apart191`). El sabor que calcula la web pone taninos 3 a los blancos: solo dice
  «es un tinto» desde 4.
- **154. «¿No es este vino?» vale para la que se queda** al juntar dos, se escriba como se escriba la bodega, y sigue ahí si se corrige la añada o el color y se
  vuelve atrás. Antes el vino rechazado volvía a contar.
- **155. Ida y vuelta de la añada o del color, con nota y sin red.** Lo que había vuelve al poner lo de antes aunque Winerim no tenga la ficha o no conteste;
  una valoración que contaba dejaba de contar para siempre y Perfil no la ofrecía.
- **156. Lo que la 199 dejó valorado sin contar** (desde el buscador, la cámara o Inicio) se tomaba por apagado por la persona. Perfil lo ofrece y valorarlo otra
  vez lo resuelve; no se enciende solo (`unsaid200`).
- **157. Tocar otra pestaña antes de que conteste el servidor** dejaba debajo la lista de la anterior, y volver a tocarla no lo arreglaba (5 de 60 recorridos al
  azar; ahora 0 de 120). `loadWines` lee la pestaña que hay en ese momento.
- **158. «Deshacer» sin red** se perdía: el aviso se cierra al tocarlo. El del fallo lo lleva otra vez, y repetirlo cuando solo se perdió la respuesta termina bien.
- **159. Lo que no se ha podido guardar se dice en los once casos** a quien ya ha salido de la pantalla (antes en seis): también favorito, eliminar, juntar,
  «Guardar afinidad de hoy» y la nota escrita, con el nombre del vino y qué valoración era. No se dice si la persona ha cerrado sesión o ha entrado otra:
  lo sabe el teléfono (`localAccount198`), sin preguntar al servidor. **Un banco que no ponga `matchrim.local_profile_owner.v1` no verá ningún aviso.**
- **160. Al juntar dos entradas** la segunda lectura sale del servidor: el teléfono contestaba con lo leído hacía menos de medio minuto y podía borrar la nota
  puesta en otro teléfono mientras se pensaba la respuesta.
- **161. Palabras.** «Con tus gustos de hoy encaja 80/100» cuando la cifra es de hoy (decía «encajaba», y no coincidía con la de antes de valorar); la tarjeta de
  Perfil habla en singular cuando es un solo vino; corregir y salir ya no deja el botón en «Seguir corrigiendo».

**La cuarta revisión, también del 24/12** (tres lectores y tres que intentaron tumbar lo que decían), miró los arreglos de la tercera: 16 avisos ciertos, uno de
los que obligan a parar. Y midiendo ese salió otro que no había visto ningún lector. Lo que cambió:

- **162. El color por los taninos se pasaba de listo.** La regla de la 153 tomaba por «otro vino» un blanco con taninos 2 o más, un rosado con 3 o más y un tinto con 0.
  Medido con 3.874 fichas reales de Winerim: 59 de 1.558 blancos (3,8 %), 4 de 92 rosados (4,3 %) y 6 de 1.513 tintos (0,4 %) son así, y solo 1 vino de cada 3.908 se
  llama igual que otro de otro color con la misma bodega y añada. Consecuencias: valorar desde el buscador un blanco así que la cámara ya había guardado lo dejaba
  repetido y sin contar, y la cámara dejaba de recordar su nota. `clearlyOther200` (`src/utils/teach200.ts`) pide ahora que lo digan también las uvas, o unos taninos
  de 4 o más, que no tiene ningún blanco: se equivoca con 2 de 3.163, y las dos están mal clasificadas en Winerim. Donde la persona ha dicho otro color
  (`ownIdentity198.ts`) sigue `otherColour200`: ahí ya se sabe que hay algo que cambiar.
- **163. La cámara apunta el color de la ficha** junto al sabor (`matchrim_taste_colour200`, `src/utils/sheetType200.ts`), y al guardar una sola botella pasa también
  el tipo. Así el caso anterior ya no depende de los taninos para lo que se guarde desde la 200.
- **164. Juntar dos entradas con mala cobertura.** Si el borrado llegaba pero su respuesta no, se devolvían las botellas a la que quedaba y se perdían las de la otra
  (ya pasaba en la 199); si se perdía la respuesta de la suma, repetirlo las sumaba dos veces. Ahora se mira cómo ha quedado antes de deshacer nada.
- **165. Un vino valorado con la 199 sin contar** dejaba de ofrecerse en Perfil, y ya no se podía encender valorándolo, si antes se corregía la añada o se decía
  «¿No es este vino?» y luego «Sí era este».
- **166. «Guardar afinidad de hoy» sin poder leer el test** borraba la afinidad que tenía el vino y decía «Completa tu test» a quien ya lo ha hecho.
- **167. Una sola cifra en los blancos.** El historial decía otra que la cabecera (66 y 79 en el mismo vino): los taninos 0 de un blanco no cuentan arriba y sí contaban
  abajo. Las dos pasan por la misma regla (145), también el aviso al guardarla. VoiceOver lee ya el número: «Con tus gustos de hoy encaja 82 de 100».
- **168. Avisos de más.** «No se ha podido guardar tu nota» salía dos veces, o después de haberla guardado al segundo intento, o a quien había entrado con otra
  cuenta; lo mismo con «Deshacer», eliminar y favoritos. «Deshacer» de una valoración ya no borra la fecha en que se bebió si se había apuntado entretanto.

**La quinta lectura, el 25/12**, con la 200 ya firmada: tres lectores sobre lo último cambiado y tres más que intentaron tumbar sus avisos. La del 24 por la noche se
había cortado por el límite de uso sin contestar nada. Uno de los avisos paró la subida, y se compiló otra vez.

- **169. Juntar dos entradas con varios cortes seguidos.** Si se perdía la respuesta del borrado y tampoco se podía leer si la otra seguía, se devolvían las botellas a
  ciegas: quedaba 1 donde había 3, y la otra entrada ya borrada. En ese caso era peor que la 199. Ahora se lee una vez más, y las botellas solo se devuelven si consta que
  la otra sigue ahí. Con el banco (`bancos-200/quinta/juez-red/a.mjs`): de 8 pérdidas en 36 tiempos probados a ninguna, y tampoco se suman dos veces.
- **170. Cerrar sesión con «Dejar solo esta» a medias.** Salía «Listo: queda uno solo» en la pantalla de otra cuenta, y se borraba del teléfono la foto de una entrada que
  seguía guardada. Ya no se dice ni se borra nada.
- **171. La biblioteca de Winerim sí dice el color de su ficha**, y la app lo tiraba. Al corregir la añada o el nombre de un blanco podía entrar el sabor del tinto que se
  llama igual, y contar. Ahora manda ese color (`type` en `winerimOriginalSheet.ts`); solo si falta se miran los taninos y las uvas.

Para otra versión, porque ya pasaban en la 199 o son solo palabras: la nota de la otra entrada puede quedar escrita dos veces si hay que repetir «Dejar solo esta»; el
historial dice «esta diferencia no indica que hayan cambiado tus gustos» también cuando han cambiado; si no se puede leer el test, el aviso habla de la ficha del vino; y
faltan comprobaciones que vigilen que la web no cambie en dos puntos (la consulta de `NativeSaveChoice142` y el aviso de la afinidad).

**La sexta lectura, el mismo día**, solo de esos tres arreglos (dos lectores y dos verificadores): nada que pare la subida. Para la 201, en este orden:

- Apuntar en el vino el color de la ficha de la biblioteca (`COLOUR200`, en `enriched` de `MyWines.tsx`): si el tipo y la añada estaban mal y se corrigen por separado, en ese
  orden puede quedarse, contando, el sabor del otro color. Y al corregir solo el tipo, volver a preguntar a la biblioteca si el vino se ha quedado sin sabor.
- La cámara no usa ese color (`nativeRescanVerdict159.ts`): a un blanco con uvas de tinta o taninos de 4 que solo está en la biblioteca no le recuerda su valoración.
- Con el borrado fallido, cerrar sesión y volver a entrar con la misma cuenta antes de que conteste la lectura: sale «Listo: queda uno solo» con los dos guardados todavía ahí
  y se borra la foto del segundo en el teléfono. Hay que darlo por hecho solo si la sesión no se ha cerrado entre medias.
- `winerimOriginalSheet.ts:239`: el mismo vino repetido con dos tipos distintos sería ahora «ambiguo», también en la web cuando se publique. No hay ninguno en las respuestas reales guardadas.

Límites que quedan, a propósito: `matchrimScanProfile.ts` y las funciones del servidor leen hasta 1.000 vinos que cuentan; el interruptor de la web publicada no
deja marca ni día (una nota puesta y apagada allí, sin sabor verificado, Perfil la ofrece; no se enciende sola); dos notas dadas a la vez en dos pantallas
distintas, gana la última que llega; si la primera petición se queda colgada, la segunda nota del mismo vino espera hasta 12 segundos; un vino guardado antes de
la 200 sin tipo ni uvas conocidas todavía se puede tomar por el de otro color que se llame igual, en los dos sentidos, como en la 199 (uno de cada 3.908 vinos tiene ese tocayo);
si al juntar dos entradas la red se corta más de un segundo justo al sumar las botellas, quedan las dos y hay que mirarlas, como dice el aviso; con la ficha maestra solo del tinto, la cámara puede enlazar el blanco
con ella (como en la 199).

### La 201 (subida a TestFlight el 26/12, 21:06)

- **172. Un vino se guarda una sola vez.** Reintentar tras perder la respuesta, tocar dos veces, volver a una carta, un plato o una foto de varias botellas, o salir mientras se
  guarda dejaba el vino repetido. El formulario usa un identificador propio (`pendingSave160.ts`), y todos los sitios que guardan pasan por una misma fila por vino y persona
  (`src/utils/turn201.ts`): el segundo espera al primero y mira antes de escribir. Lo pedido sigue guardándose al salir de la pantalla, y si hay duda se dice con el nombre del vino.
- **173. La hora del teléfono.** Con el reloj adelantado o atrasado la app renovaba o recargaba sin parar y escondía borradores. La duración de la sesión se cuenta con el reloj
  del teléfono (`keptSession198.ts`); tras una renovación fallida o lenta, lo que se quedó sin leer se lee solo.
- **174. La lista de arriba.** Color de la ficha de la biblioteca apuntado y usado por la cámara; cerrar sesión con «Dejar solo esta» a medias; la nota que se escribía dos veces;
  las palabras del historial y del test. El tinto y el blanco de una casa con el mismo nombre en una carta son dos vinos.
- **175. Tres lecturas independientes.** La última encontró dos cosas que había metido la segunda tanda: un lote no volvía a mirar la botella guardada mientras esperaba, y Mis vinos
  se quedaba con la ruedecita hasta acabar el lote (18 segundos con doce botellas y red lenta; ahora 2,6, como en la 200). También, con más de mil vinos, una nota guardada
  mientras llegaba la lista desaparecía de la pantalla (ya pasaba antes).

Para otra versión: el reloj atrasado con la app dormida y una renovación a medias (arreglo probado aparte en `matchrim-build201/revision3/d-formulario-y-sesion/arreglo-reloj.diff`);
el primer guardado colgado más de doce segundos que llega tarde (lo que lo quitaría: repetir siempre con el mismo identificador de fila); añadir a mano un vino que ya se tiene (decide Goiko).
**Estado:** compilada y firmada desde 72fc225 (`candidate201-r1`, `compile201-r1`, `archive201-r1`), con las cuatro pasadas nativas (r445–r448) bien. En las baterías dentro de la app, en
el simulador, solo falla `aprende-max`, igual que en la 200, porque la prueba fuerza la letra; con la letra máxima real no se sale nada. No se ha visto en un iPhone.
Los casos nuevos (red cortada, lotes, reloj) se probaron con la app montada sin pantalla. Subida con la regla del 10/12 (`qa-artifacts/testflight201-20261226`); la espera a que se viera la 200 fue una recomendación de la Torre de control, que ella retiró.
Pruebas fijas: `check-matchrim-guardar201` y `check-matchrim-lista201`. Bancos en `~/ClaudeCode/matchrim-build201/arreglo` (`repite4.sh` y `ronda4.sh`).

### La 202 (subida a TestFlight el 28/12, 01:20)

Petición: medirlo todo, hacer la lista de lo que más tarda, arreglarlo y medir cada cambio antes y después. Y, a media mañana, que la persona pueda poner su propia nota a un vino.
**Con una bodega normal el código de la app ya tardaba de 5 a 30 ms**: el «diez veces más rápido» está en las bodegas grandes y en las esperas que ponía la propia app, no en lo que tarda el modelo.

- **176. Velocidad.** Mis vinos calcula lo de cada vino una vez y pinta 24 filas primero; volver a una sección no vuelve a montarla. Una carta sale en cuanto el servidor la ha leído
  y las fichas de Winerim llegan después a su fila (antes se pedían dos por vino y se esperaba a todas); una foto grande enseña cada zona al llegar, con «Parar». Las notas de los
  vinos de un plato se piden a la vez. Perfil enseña los vinos para probar sin esperar a la lista guardada más de 350 ms y el mapa se calcula en medio milisegundo. El test no espera
  a guardar para seguir. Inicio enseña lo último visto también tras días sin abrirla, y la ficha abierta ya no se cierra sola.
- **177. aiRIM frase a frase.** `ai-wine-chat` acepta `answer_parts: true` y entrega la respuesta según se escribe; un pedido, el mismo modelo. Cada frase pasa por el mismo filtro. Si el proveedor no deja recibirla por partes, contesta entera como antes.
- **178. Nota propia.** «Para mí es un 95», de 0 a 100, y un cuarto estado, «Me gustó». Desde entonces se enseña «tu nota» y, en pequeño, lo que calculaba Matchrim. Se guarda en
  `place_details.matchrim_own_score202` y `matchrim_said_day202`, sin tocar la base de datos; la web publicada no lo conoce. Cuenta en el perfil: cuanto más se quedó corta la app, más
  enseña ese vino, con tope. Con personas inventadas, quien puntúa como la escala ordena mejor los vinos sin probar (con 20 vinos, de 0,78 a 0,93); quien da 25 puntos menos a todo, algo peor (0,73 a 0,69).
  Decisiones y motivos: `~/ClaudeCode/matchrim-build202/NOTA.md`.
- **179. Las lecturas.** Cada zona la leyó otro agente y, ya juntas, cuatro más, un corrector y un comprobador: doce hallazgos reales, diez arreglados. El peor perdía un número al tocar
  «Deshacer» desde otra pantalla. El comprobador encontró que aiRIM podía decir «encaja contigo en un 95» de otro vino si coincidía con una nota de la persona: ahora un número suyo solo pasa donde se habla de lo que ella dijo.

**Antes (201) y después (202)**, mediana en milisegundos, el mismo guion para las dos. «En la app» es la app compilada en el simulador con 1.200 vinos, ocho tandas alternando versiones para que la carga del Mac no engañe; no es un iPhone.

| Paso | Navegador, 1.200 vinos | En la app, 1.200 vinos | Navegador, 24 vinos y red real |
|---|---|---|---|
| Abrir Mis vinos | 160 → 61 | 191 → 115 | 396 → 28 |
| Pasar a Probados | 255 → 20 | 295 → 70 | igual |
| Volver a En bodega | 315 → 21 | 321 → 63 | igual |
| Abrir un vino | 16 → 12 | 49 → 32 | igual |
| Volver a entrar en Mis vinos | 105 → 14 | 148 → 31 | 17 → 8 |
| Volver a Inicio desde Escanear | 13 → 14 | 58 → 31 | igual |
| Perfil | 30 → 32 | 86 → 74 | igual |
| aiRIM | 19 → 20 | 67 → 63 | igual |
| Buscar «imperial» | 265 → 264 | 285 → 282 | 810 → 263 |

El resto de pantallas queda igual (diferencias de 1 a 7 ms, dentro del ruido). Las esperas que ponía la app, con el servidor simulado: carta de 100 vinos, primera fila 34,8 s → 0,7 s; carta de 20, 7,7 → 0,66 s;
foto grande por zonas, primeros vinos 48 → 21 s y todos 48 → 29–30 s; restaurante, última nota 19 → 3,8 s; vinos para probar de Perfil 723 → 200 ms; mapa 163 → 0,5 ms; pregunta del test 289 → 188 ms;
Inicio tras diez días sin abrir 770 → 47 ms; primera frase de aiRIM 12 → 2,7 s (respuesta simulada de 12 s).

Límites: valorar desde el buscador hace dos peticiones más que en la 201 (el tiempo es el mismo); con 400 filas a la vista, abrir un vino tarda unos 10 ms más a un tercio de velocidad;
un «No va» y luego «Me encanta» en la web publicada devuelve en el iPhone el 95 de antes (se quita publicando la web); al buscar, abrir un vino antes de que conteste la segunda búsqueda puede
abrir otra añada (3 de 80); salir de una carta a medio leer pierde lo leído, como antes. Lo que queda por ganar está en el servidor: que la función que lee cartas entregue por partes (necesita lecturas de pago para probarla).

**Estado:** compilada y firmada desde 533282d (`candidate202-r1`, `compile202-r1`, `archive202-r1`), con las cuatro pasadas nativas (r449–r452) bien. En las baterías dentro de la app, en el simulador,
tres resultados explicados: `aprende-max`, que falla igual que en la 200 y la 201 porque la prueba fuerza la letra; `j03`, que buscaba un título que la 202 cambia a propósito; y `cura`, que perdía su respuesta si la app se recargaba
en ese instante (dieciséis pasadas para comprobar que la app seguía viva; prueba corregida). No se ha visto en un iPhone.
Servidor: `ai-wine-chat` y `scan-food-pairing` publicadas el 27/12 a las 22:46 desde `main` 9fabf07; la entrega por frases solo se ha probado con un proveedor simulado. Para volver atrás: revertir 9fabf07 en `main` y publicar las dos.
Pruebas fijas: `check-matchrim-rapido202-*` y `check-matchrim-nota202`. Medidores en `~/ClaudeCode/matchrim-build202/medir` (`final.sh` en el navegador, `sim/alterna.sh` dentro de la app).

### La 203 (subida a TestFlight el 28/12 a las 7:42)

Pedido de Goiko: «¿puedes dedicarle 2 horas a mejorar la app?». Cinco zonas a la vez, cada una mirada como persona que la usa, y una sola versión.

**Quien empieza**
- El test hecho sin cuenta ya no se pierde: al entrar, Inicio, Perfil, el propio test, la carta y Mis vinos preguntan «¿Es tuyo?», y «No es mío» se puede deshacer. «Perfil» sin cuenta enseña el resultado.
  El test a medias y la carta a medias sin cuenta también pasan a la cuenta que entra.
- El primer vino que se quiere guardar espera a quien termina el registro aunque iOS cierre la app entretanto (media hora). Solo entra en la cuenta de ese mismo correo; en el teléfono queda una huella, no el correo. «Registrarse» abre el formulario directamente.
- El resultado del test lleva a los vinos; un test a medias dice en qué pregunta se quedó. Sin conexión lo dice y se recupera solo.

**Mis vinos**
- Cinco órdenes desde cinco vinos: últimos guardados, tu nota, añada (antigua o nueva primero) y bodega. Uno por pestaña; se queda en el teléfono, con la cuenta.
  Se hizo dos veces en paralelo («notas» y «bodega») y se dejó solo la de «bodega».
- «¿Qué botella abro antes?» recorre toda la bodega por añadas, de 30 en 30, y abre la botella. Antes miraba siempre las mismas treinta.
- Al volver de otra pantalla, la lista está donde estaba. Abrir desde el buscador el vino número 1.000: de 910 a 120 ms (con el procesador tres veces más lento, de 1.092 a 184).

**Carta y cámara**
- Salir de una carta a medio leer conserva lo leído: «Esta carta quedó a medias» y «Leer lo que falta», que solo lee las zonas que faltan. Hay una tarjeta en Escanear para volver. Guardada a medias, lo dice; al terminarla se actualiza la misma.
- «¿Cuál pido?» se queda arriba y la foto debajo (invierte el orden de la decisión 141). Una foto mala dice primero qué hacer.

**Buscador y aiRIM**
- Al volver de un vino, la lista y el sitio siguen ahí (de 270 a 11 ms con una red como la real); repetir una búsqueda, de 264 a 6 ms. No parpadea entre letras.
- Los vinos propios salen desde la segunda letra, con erratas y con la añada pegada («imperial2018»). Si se busca un año que no hay, lo dice y cada fila lleva su añada.
- «¿Qué abro esta noche con cordero?» sin botellas en casa enseña vinos; ya no propone un rosado por la uva.

**Notas y Perfil**
- El número propio lleva el color de lo que se dijo con él. Si número y estado no casan, se explica por qué.
- Perfil: «El último vino que los mueve: …», y hacia dónde. Solo mira el último valorado; si no mueve nada o el test es posterior, no sale.

**Revisión:** tres lectores independientes sobre las cinco ramas ya juntas encontraron quince fallos, casi todos donde se cruzaban dos zonas
(un toque que caía en «No es mío» y borraba el test; la carta que se perdía al entrar; el vino de otra persona en la cuenta; una carta a medias guardada como entera).
Otros dos lectores, sobre los arreglos, dijeron «no subir»: cuatro formas nuevas de perder vinos o fotos de una carta a medias y dos frases que podían ser falsas. Todo está arreglado y sus guiones, repetidos.
**La lección:** la carta a medias es lo que más fallos dio (once de los veinticinco). Cada estado nuevo que se guarda hay que cruzarlo con: dos fotos, hacer el test, guardar, corregir, entrar, y el teléfono lleno.

**Lo que se vio y no entra**
- **A quien puntúa siempre bajo, el perfil le aprende al revés** (personas simuladas; con sesenta vinos, peor que el test solo). La corrección está escrita y simulada en `~/ClaudeCode/matchrim-build203/zonas/notas/escala/`. Va en `_shared/matchrim-fit-v4.ts` y obliga a publicar a la vez `ai-wine-chat` y `scan-food-pairing`: es lo primero de la 204.
- Una carta guardada a medias, terminada de leer y no vuelta a guardar, se ofrece otra vez con los vinos de antes. La foto sigue, así que se recupera leyendo otra vez.
- Una cuenta con perfil que entra en un teléfono con un test a medias sin cuenta lee en la página del test que lo está repitiendo, sin poder descartarlo.
- El aviso al guardar y Perfil pueden decir direcciones distintas al cambiar una nota ya puesta: uno compara con la opinión anterior y el otro con no haberlo valorado.
- Una búsqueda nueva tarda lo mismo (unos 770 ms con una red como la real): se deja la pausa antes de preguntar para no cargar la tienda.

**Estado:** compilada y firmada desde a9a40e8 (`candidate203-r4`, `compile203-r4`, `archive203-r4`), con las cuatro pasadas nativas (r453–r456) bien. Dentro de la app, en el simulador: 15 baterías con la r3 y 13 con la r4 (ocho a letra normal y cinco a la más grande), todas bien; no se repitieron todas las de la 202. Sin pantalla, 58 de 62 con el código final; las otras cuatro fallan igual en la 202. Dos tropiezos de las pruebas, no de la app: el simulador se quedó a medio arrancar (se perdieron veinte minutos) y `buscar` no puede ir justo detrás de `jarrarte`. No se ha visto en un iPhone.
Servidor: sin cambios; las funciones publicadas siguen siendo las de `main` 9fabf07.
Pruebas fijas: `check-matchrim-203-{empieza,carta,buscar,notas,bodega}`. Guiones de los lectores en `~/ClaudeCode/matchrim-build203/revision`; la batería `grande2` espera ahora 25 tarjetas al cerrar un vino lejano, no 1.101.

### La 204 (subida a TestFlight el 28/12 a las 17:10)

Pedido de Goiko: «¿puedes revisarla en simulador?». La 203 se usó a mano en el simulador, pantalla a pantalla, con la letra normal y con la más grande; después cinco revisores miraron capturas de toda la app, cada uno una zona. No añade nada: arregla lo que se vio.

**Carta y cámara**
- Al terminar la lectura la pantalla ya no salta ni se lleva la recomendación que se estaba mirando. El comparador elige el mismo vino que la lista, y «Afinidad mínima» no esconde vinos que sí la cumplen.
- Una carta parada o a medias lo dice en el título y en el recuento. Con un filtro puesto se lee «12 de 20». El círculo «+4» de la foto abre los cuatro vinos. Una carta guardada dice de qué restaurante es.
- Una botella ilegible pide otra foto; antes ofrecía «Ver si me gustará» de un vino sin leer. Sin conexión ya no dice que Winerim no tiene el vino. Una carta sin precios no repite «Precio pendiente» en cada fila.

**Mis vinos**
- Añadir a mano se puede guardar sin decir dónde se compró, y «Volver» conserva lo escrito.
- Un vino bebido hasta la última botella pregunta qué te pareció. La tienda ya no pasa por el sitio donde se tomó, y «Cambiar» enseña lo guardado. El precio y el día traídos de otra app se ven en la ficha. Los apuntes largos se leen enteros.
- Buscar algo que no está no deja debajo toda la lista. Las pestañas vacías nombran botones que existen. El aviso de «Guardado» sale por debajo de la cabecera de la ficha y no tapa su X.

**Quien empieza**
- iPhone pequeño: la guía avisa de que hay más («Sigue leyendo»). «Valora uno que hayas probado» se tacha con cualquier vino. El registro dice qué falta. Con letra grande el test no parte palabras por la mitad.
- Las descripciones de los 16 estilos están en palabras de cada día. En el iPhone no sale el selector de idioma: solo la pantalla de entrar estaba traducida.

**Perfil**
- El mapa cuenta todos los vinos, también los «Correcto». «Vinos para probar» no repite un vino. La política de privacidad ya no enseña una nota interna de trabajo.

**aiRIM y comida**
- Debajo de una respuesta solo salen los vinos propios que nombra. «Vino para regalar» hace tres preguntas del regalo, no cuántos sois ni qué se come. Al pedir un segundo plato, la pantalla se para en su título.
- Una foto que falla lo dice en pantalla, y dice si es por la conexión. Una consulta que falla se queda escrita, con qué hacer.

**Lo que se vio y no entra**
- El resultado del test y Perfil pueden nombrar estilos distintos para el mismo test: se eligen por dos caminos (`profileStyles162.ts` y `winerimClassifier.ts`).
- A quien puntúa siempre bajo, el perfil le aprende al revés. La corrección sigue lista en `~/ClaudeCode/matchrim-build203/zonas/notas/escala/`; obliga a publicar dos funciones a la vez.
- Sin conexión, un vino que se valoró en otra botella vuelve a preguntar «¿Lo has probado?» en la lista. Se vio a mano con la 204 ya compilada, y la 203 hace lo mismo. Un primer arreglo se retiró porque podía enseñar una nota ya cambiada; el diseño bueno está en `~/ClaudeCode/matchrim-build205/valoraciones-sin-red/LEEME.md`.
- El plazo real que los proveedores de IA guardan una imagen tiene que darlo quien lleve lo legal.

**La relectura antes de compilar**
Tres lectores leyeron el cambio entero y encontraron veinte fallos que venían del propio arreglo; un cuarto los repitió y confirmó los veinte. Los más serios: con algo escrito en la búsqueda de Mis vinos, cambiar de pestaña no enseñaba nada; la comparación se quedaba en el vino «mejor reconocido» y podía elegir el que menos encajaba; y a quien preguntaba «un vino con cuerpo» aiRIM le quitaba los vinos, porque «con» se tomaba por un plato. Todos están corregidos y con su comprobación en `scripts/check-matchrim-204-mirar.ts`.

Se repitió dos veces más, cada vez solo sobre lo último cambiado. La segunda encontró trece fallos (una valoración que tardaba en guardarse cerraba la búsqueda y borraba lo escrito; releer una botella podía llevarse el nombre puesto a mano) y la tercera, cuatro. El más serio de la tercera: sin conexión, tocar en la búsqueda un vino guardado de otra pestaña decía que no se podía abrir, y el teléfono lo tenía. Se reprodujo en pantalla con la web anterior y se comprobó arreglado con la nueva (`misvinos4/q3-sinred.mjs`). Las tres veces, el fallo lo había metido el arreglo anterior.

La 204 se compiló tres veces. En la primera, `ux197` dio dentro de la app 29 de 33 y la 203 daba 33: el teléfono busca en la foto los precios que faltan uno o dos segundos después de salir la lista, y mientras tanto la 204 decía «Sin precio». Ahora dice «Precio pendiente» hasta que termina, y solo si puede encontrarlo (necesita tres precios ya leídos). Solo se ve dentro de la app: el banco sin pantalla no tiene ese lector.

**La lección:** las baterías pasaban todas. Lo que se encontró se veía mirando: frases que no cuadran entre dos pantallas, avisos fuera de la vista, letra grande. Antes de cada versión hay que mirar capturas de la app entera, no solo de lo nuevo.

**Estado:** compilada y firmada desde 703ac95 (`candidate204-r3`, `compile204-r3`, `archive204-r3`), con las cuatro pasadas nativas (r465, r466, r467 y r468) bien. Usada a mano en el simulador, con la letra normal y con la más grande, y con baterías dentro de la misma app. No se ha visto en un iPhone.
Servidor: sin cambios; las funciones publicadas siguen siendo las de `main` 9fabf07.
Prueba fija: `check-matchrim-204-mirar.ts`. Capturas y guiones de los revisores en `~/ClaudeCode/matchrim-build203/sim/ojos`; herramientas en `~/ClaudeCode/matchrim-build204`.

### La 205 (subida a TestFlight el 28/12 a las 19:21)

Pedido de Goiko: «continua», después de leer las tres cosas que la 204 dejó apuntadas. Son esas tres y nada más.

**El test y Perfil dicen los mismos estilos**
- Los dos eligen con `src/utils/tasteStyles205.ts`. Antes había dos caminos y el mismo test podía dar nombres distintos. `profileStyles162.ts` se ha borrado.
- A quien lee «Seco» no se le propone nada dulce (antes le pasaba a uno de cada cuatro tests simulados). A quien le gustan con cuerpo no se le propone un tinto ligero, ni uno que seque la boca a quien le gustan suaves.
- Perfil quita los tipos de vino que la persona ha rechazado, pone delante el que más le gusta (no el que más bebe) y solo dice «El que más» si no hay empate.

**Sin conexión recuerda lo ya valorado**
- Un vino valorado en otra botella o añada dice «Te encantó el 2008» también sin red. El teléfono guarda una copia de lo valorado, de una sola cuenta.
- La copia se borra antes de enviar una nota que cambia y se rehace después. Quitar una botella o marcar un favorito no la toca. Una nota cambiada en otro teléfono se ve como estaba hasta que contesta el servidor.

**Aprende bien de quien puntúa bajo**
- Con cinco notas con número o más, si sus tres mejores se quedan por debajo de lo que aquí es un vino que encanta y además puntúa claramente menos de lo esperable, el perfil aprende en su escala. Su nota se guarda y se enseña tal cual, y Perfil lo dice en una frase.
- Medido con personas simuladas (error del perfil; menos es mejor). Quien da 25 puntos menos: de 1,46 a 0,57 con 8 vinos y de 1,51 a 0,40 con 40. Quien da 17 menos: de 1,06 a 0,63 y de 0,73 a 0,41. Quien puntúa como nosotros se queda igual.
- Coste conocido: con el test muy equivocado y solo vinos que el test recomienda, aprende algo menos (0,99 en vez de 0,88 con 40 vinos). La guarda que lo evitaba quitaba casi toda la mejora a quien puntúa bajo.
- Si mezcla botones y números, los números se comparan con el perfil que dan los botones solos. Si ni sus mejores notas pasan de «No me gustó», no se toca nada. Los «No me gustó» con botón no entran en esa comparación: dicen de qué alejarse, no dónde está su gusto.
- Queda, para decidir aparte: a quien puntúa bajo, tocar «Correcto» o «Me gustó» le mueve las notas de los demás vinos unos 3 puntos, y un 95 de repente devuelve su perfil al de la 204. La única variante que lo suaviza empeora algo a quien tiene el test medio equivocado.

**Las relecturas antes de compilar**
- Tres vueltas de lectores independientes, cada una con otra persona que intentaba desmentir lo encontrado y lo repetía con el código real: catorce fallos, luego siete y luego uno. Los de la segunda y la tercera los habían metido los arreglos anteriores.
- Los más serios de la primera: a quien lee «Dulzor: Seco» le salía un vino «con un punto dulce»; cualquier gesto en Mis vinos borraba lo recordado; y quien solo pone número a los vinos que le decepcionan pasaba por alguien que puntúa bajo.
- De la segunda: «El que más» se lo llevaba el tipo que más se bebe; a quien puntúa bajo, un «No me gustó» con el botón le deshacía lo aprendido; y a quien le encantan los oportos se le decía «como un amontillado».
- De la tercera: a quien le encantan los oportos y rechaza los moscateles, «El que más» se lo llevaba un blanco sin probar. Se recorrieron las 800.000 combinaciones de gustos y opiniones: solo cambia ese caso.
- Prueba nueva dentro de la app, `harness/headless/ux205.mjs`: 12 de 12 con la 205 y 5 de 12 con la 204. `check-matchrim-205.ts`: 86.

**Estado:** compilada y firmada desde 8cacee5 (`candidate205-r1`, `compile205-r1`, `archive205-r1`), con las cuatro pasadas nativas (r469–r472) bien. Dentro de la app compilada, en el simulador y a los dos tamaños de letra, pasan todas las pruebas de la 204 y la nueva `ux205` (12 de 12). La primera pasada de `buscar`, con la app recién instalada, se paró en el tercer paso, como en la 204; repetida, 18 de 18. No se ha visto en un iPhone.
Servidor: `ai-wine-chat` y `scan-food-pairing` publicadas el 28/12 a las 19:03 desde `main` c05abf7; solo cambia `_shared/matchrim-fit-v4.ts`, el mismo archivo que lleva la app. Huella comprobada, y las dos siguen respondiendo. La web no se ha publicado.
Prueba fija: `check-matchrim-205.ts`. Capturas y guiones de los revisores en `~/ClaudeCode/matchrim-build203/sim/ojos`; herramientas en `~/ClaudeCode/matchrim-build205`.

### La 206 (subida a TestFlight el 29/12 a las 10:14)

Pedido de Goiko: «continua con mejoras, que crees que falta?». Lo que falta, en una frase: la app sabía el gusto de una sola persona y el vino casi siempre se pide para dos.

**Con quién bebes**
- Se añade a alguien en Perfil, en una carta, o en Mis vinos › En bodega: su nombre, qué suele pedir y qué no soporta. O se pega el mensaje que esa persona envía desde su Matchrim («Enviar mis gustos»), y entonces la cifra es la que ve en su propio teléfono. Ocho personas como mucho. Se guarda solo en ese teléfono y por cuenta; no va al servidor. A las ocho horas ya no está «a la mesa», pero sigue en la lista.
- En una carta, con alguien a la mesa, cada vino lleva la cifra de cada uno y manda **quien menos lo disfrutaría**. Primero los vinos seguros que van bien a todos, luego las bodegas cuyos vinos van bien a todos, y después el resto. Si nada encaja, lo dice.
- En la ficha de cualquier vino, «Con quién bebes» dice si le irá bien a cada uno y por qué no. En Mis vinos, «¿Qué abro con Ana?» ordena las botellas de casa.
- Lo que no soporta pesa más que lo que le gusta, y cuanto más tiene de eso el vino, más baja. Un tipo de vino que nadie ha nombrado no pasa de 55. Un vino solo se mide con lo que le gusta de su mismo tipo.
- Los nueve gustos salen de 57 vinos corrientes leídos en la tienda pública el 29/12. Es una suposición: no se ha probado con parejas de verdad.

**Accesos del icono**
- Al mantener pulsado el icono: «Leer una carta», «Fotografiar una botella», «Buscar un vino» y «Mis vinos», con la app abierta o cerrada. El icono de la copa es propio, porque el de Apple pide iOS 16 y la app funciona desde la 15.

**Un vino que ya está, escrito a mano**
- Lo dice debajo de la añada, también si solo se ha escrito el nombre o si se ha elegido la coincidencia de Winerim de otro año, y «Abrir el que tengo» lo abre.

**Las relecturas antes de compilar**
- Primera: un lector del código encontró ocho fallos y otro, mirando la app como tres personas distintas, diez. Los más serios: a un blanco «Reserva» y a un cava les decía «es un tinto»; quien quería «con cuerpo, pero que no raspe» recibía el que más raspaba; «Abrir el que tengo» dejaba el formulario vacío delante; y a quien le gustan los dulces, su único dulce le salía el último.
- Segunda, sobre los arreglos: siete, ninguno grave. Una lista y una ficha con cifras distintas cuando no se sabía el tipo del vino; «Winerim no tiene los datos» cuando en realidad no había contestado; un tinto y un blanco de la misma casa fundidos en una línea.
- Tercera, sobre los arreglos de la segunda: otros siete, tampoco graves (sin conexión salía un error aunque no faltara ningún vino; con tres entradas del mismo nombre, el blanco se sumaba al tinto).
- Cuarta, sobre los de la tercera: cuatro, y el primero lo había metido el propio arreglo: vinos que ya salían dejaban de salir (un tempranillo blanco, un dulce de monastrell, un espumoso rosado y un oporto), porque se descartaba lo que dice Winerim al no coincidir el color. Además, quitar los datos de un vino no quitaba sus cifras de «¿Qué abro?».
- Quinta, sobre los de la cuarta: tres, otra vez de la misma pieza (un oporto partido en dos líneas con cifras distintas, un lambrusco descartado). En vez de añadir excepciones se quitó la regla: las uvas ya no descartan nada y solo separa dos vinos un color dicho que no puede ser el mismo. Se repitieron todos los casos de las cinco lecturas y salen bien; esa simplificación no la ha leído nadie de fuera.

**La lección:** cuando los arreglos de una pieza siguen trayendo fallos, sobra regla, no falta. Y las baterías pasaban todas desde el principio. Las comprobaciones miraban si salía una cifra, no si era sensata: hacía falta probar con sabores de vinos reales y con combinaciones raras de gustos.

**Estado:** compilada y firmada desde 102064f (`candidate206-r5`, `compile206-r5`, `archive206-r5`), con las cuatro pasadas nativas (r473–r476) bien. Dentro de la app compilada, en el simulador y a los dos tamaños de letra, pasan las pruebas de la 205 y la nueva `ux206` (15 y 10). Se compiló cinco veces, una por cada vuelta de arreglos. Dos pruebas fallaban por datos que dejaba la anterior (`buscar` en una segunda pasada y `ux190` detrás de `precios204`; la 205 falla igual en ese orden): se corrigieron las pruebas. Los cuatro accesos del icono se abrieron a mano en el simulador. No se ha visto en un iPhone.
Servidor: sin cambios. La web no se ha publicado.
Prueba fija: `check-matchrim-206.ts`; dentro de la app, `harness/headless/ux206.mjs`. Herramientas y lecturas en `~/ClaudeCode/matchrim-build206`.

### La 207 (subida a TestFlight el 29/12 a las 15:06; fuente 9797616, `candidate207-r5`)

Pedido de Goiko: «continua mejorando la APP, que harías?». Lo elegido, en una frase: cerrar el círculo. La app ayudaba a elegir un vino en la carta y ahí se acababa: nadie le decía cuál se había pedido ni le preguntaba qué tal estaba, y ella solo aprende de los vinos valorados.

**«Hemos pedido este»**
- En la carta, bajo el vino que mejor va y en la ficha de cada línea. Un toque, también sin cobertura; se deshace igual y la fila dice «Pedido». Se guarda en ese teléfono y por cuenta.
- Hasta la 206 eran dos toques en la mesa («Quiero probarlo» desde la ficha) y unos cuatro al día siguiente, buscándolo en Mis vinos, sin que nadie lo recordara. Ahora son uno o dos en la mesa y uno en Inicio (contado en el código, no con personas).
- Si la línea se corrige, por el camino que sea, o su ficha llega después, el pedido va con ella. La misma línea en la carta de otro sitio es otro vino por pedir.

**Inicio pregunta**
- «Anoche, en Asador Uno. ¿Qué te pareció?», con las cuatro caras o con número. Se guarda en Probados con sitio, precio y día. Lo que ya tenía escrito de otra vez no se pisa. «No lo bebí, o no me acuerdo» lo quita.
- «Me he bebido una botella» deja la misma pregunta. Lo valorado en otra pantalla no se pregunta.

**Y a quien estaba en la mesa**
- «¿Le gustó a Ana?». Lo que diga de ese vino manda en ese vino. En los parecidos corrige la cifra que calculábamos para Ana, y solo cuando contradice lo que se esperaba.
- Medido con el código de la app, con 350 personas inventadas y 57 vinos reales: con uno o dos vinos casi no cambia nada; con ocho, el orden de los vinos que esa persona no ha probado mejora un 4 % si estaba bien descrita, un 12 % si regular y un 23 % si mal. No se ha medido con personas de verdad.
- Se ve y se quita en Perfil. Con los gustos traídos de su propio Matchrim, su cifra sigue siendo la de su teléfono.

**El aviso**
- Solo para quien lo pide, y el permiso del iPhone no se pide hasta entonces. De una comida avisa esa tarde a las 19:30; de una cena, al día siguiente a las 12:00. Uno por comida, no por vino. Lo guarda y lo enseña el propio teléfono: no hay servidor ni se envía nada.

**Lo que encontraron las lecturas antes de subirla**
- Primera: doce fallos, cinco serios. Si se decía que no al permiso y se encendía después en Ajustes, la pantalla prometía un aviso que no llegaba. Valorar el tinto de una casa daba por contestado el blanco del mismo nombre. La misma línea en la carta de otro restaurante salía ya pedida y cambiaba el sitio y el precio de la comida.
- Segunda: de los doce arreglos, cuatro no llegaban del todo y dos traían algo nuevo. El pedido saltaba a otra línea sin color de la misma carta, y el sitio donde se había visto un vino quedaba como el sitio donde se bebió. Se quitó la comparación aproximada en vez de afinarla.
- Tercera: cuatro. En Mis vinos salía el precio de la carta vieja con un aviso de incoherencia; un vino pedido otra semana se preguntaba aunque ya estuviera valorado; quien llegaba a la mesa después no entraba en la pregunta; y un fino que la carta pone entre los blancos dejaba de reconocerse. Cada caso es ahora una comprobación con el guardado de verdad (`check-matchrim-207-guardar.ts`). Este último arreglo no lo ha leído nadie más.
- En el simulador: el aviso llega a su hora con la app cerrada y, al tocarlo, abre Inicio. «Abrir Ajustes» abre los Ajustes, pero los del simulador no traen la sección de notificaciones: dónde cae en un iPhone está por ver.

**Estado:** Apple confirma la recepción; no está comprobado que ya se pueda instalar. Baterías completas dentro de la app a los dos tamaños de letra. En un iPhone no se ha visto nada de esto. «He pedido este» no está todavía en el plato, en la página del restaurante ni en la foto de una etiqueta.
Servidor: sin cambios. La web no se ha publicado.
Pruebas fijas: `check-matchrim-207.ts` y `check-matchrim-207-guardar.ts`; dentro de la app, `harness/headless/ux207.mjs`; los avisos reales, `harness/avisos207/paso.mjs`. Medidas y herramientas en `~/ClaudeCode/matchrim-build207`.

### La 208 (en TestFlight desde el 29/12, 18:28)

**El problema.** Inicio pregunta qué tal estaba el vino que pediste. Si se contestaba sin cobertura, que es lo normal en un restaurante, la respuesta se perdía y había que repetirla.

**Ahora.** Lo que se contesta se apunta primero en el iPhone y pasa solo a Mis vinos: al momento si hay red, o al abrir la app, al volver a ella o al volver la conexión.
- Mientras no se ha enviado, Inicio dice «Apuntado en el iPhone. Pasará a Mis vinos cuando vuelva la conexión.», con «Cambiar» y «Quitar».
- Con mala cobertura la tarjeta espera ocho segundos como mucho; el envío sigue por detrás.
- No se guarda dos veces: la entrada lleva el identificador del pedido.
- Manda lo último: si el vino se valoró después en la app, aquí o en otro teléfono, esa valoración no se pisa. Se guarda con la hora en que se contestó, no con la del envío.
- No caduca a los 30 días ni cuenta para el límite de 20 vinos pedidos.
- Lo que el servidor rechaza por otra causa no se reintenta solo: Inicio lo dice.
- Es de su cuenta. Al cerrar sesión, lo no enviado se queda en el teléfono sin verse y solo esa cuenta lo envía; si no vuelve en treinta días, se borra. El resto de lo pedido se borra al cerrar sesión, como antes.

**Lo que no cubre:** una valoración hecha en la web después de contestar no se detecta, porque la web no anota la hora. Si el servidor guardó la respuesta pero la confirmación no llegó, y la persona borra ese vino antes del siguiente intento, vuelve a aparecer.

**También:** con la letra más grande, el botón de la barra «Para mí es un…» crecía a tres veces su tamaño, tapaba «Me encantó» y se salía del recuadro. Venía de la 202; ahora mide siempre 28 puntos.

**Revisar por cable:** las copias instaladas desde TestFlight se dejan mirar y manejar desde un Mac (`AppDelegate.swift`, `matchrimFromTestFlight208`), porque este Mac no puede conducir el iPhone 18 Pro Max de otra forma. Permiso de Goiko del 29/12 («Sí, adelante»), después de explicarle que quien tenga el iPhone desbloqueado, «Inspector web» encendido y un Mac de su confianza vería la cuenta por dentro. La copia del App Store no lo lleva: lo decide el nombre del recibo. Lo vigila `check-matchrim-208-cable.mjs`.

Pruebas fijas: `check-matchrim-208.ts` y, en pantalla, `harness/headless/ux208.mjs`. Falta verlo en un iPhone con el modo avión de verdad.

### La 209 (30/12): «Buen precio», y solo cuando lo es

En TestFlight desde el 30/12 a las 10:48 (candidata r2, `138f99db`). Sin ver en un iPhone.

Goiko, 30/12: «Si, solo si el precio es bueno». Junto a una botella de la carta que cuesta claramente menos que en otros restaurantes sale «Buen precio»: en la fila, en la tarjeta del elegido y en su ficha, que dice cuánto suele costar. **De los demás vinos no se dice nada**: ni que son caros ni cuántos restaurantes hay detrás, porque son clientes de Winerim. Por lo mismo, al elegir entre los vinos de una bodega, «Suele costar unos N €» solo sale si no es menos que el precio de la carta.

**De dónde sale el precio** (`storeListing139.ts`, bloque 209): la búsqueda de la tienda pública da una fila por restaurante. De las 100 primeras se sacan la mediana y el cuarto más barato. La mediana de 60 filas engañaba (Marqués de Riscal: 30 € en vez de 37). Se guarda una semana en el teléfono.

**Cuándo es bueno** (`fairPrice209.ts`): está en el cuarto más barato, un 10 % y 2 € por debajo de lo habitual, y no menos del 60 % (sería otra cosa). Hacen falta ocho restaurantes. Medido con 1.623 precios reales de 21 vinos, comparando cada restaurante con los demás: marca 342, el 21 %, todos claramente por debajo (Muga Crianza, de 19,59 a 28,60 €, cuando suele costar 32).

**Cuándo se calla** (`goodPriceLine209.ts`). Casi todo lo encontró un lector independiente, en dos lecturas y con precios reales:
- media botella, 50 cl o magnum, lo diga el nombre, la sección o el formato;
- media botella elegida a mano;
- el color de la línea no es el del vino, o no se sabe;
- la línea dice algo más («Emilio Moro – Finca Resalso») o algo menos («Mar de Frades Albariño», que se emparejaba con su Finca Valiñas) que el nombre del vino;
- la marca a secas puede ser su vino barato: «Protos» a 20 € es el Roble a su precio. Se compara con el más barato de los dos;
- la línea, su sección o lo impreso dicen otra zona, otra bodega, «roble», «jóvenes», «6 meses» o una uva suelta de una mezcla (salvo la tempranillo);
- es una copa, un precio para llevar, o un nombre o un precio que el lector ha supuesto. Una bodega supuesta no la apaga: viene así en 31 de 86 líneas reales;
- el vino se eligió por su precio («probablemente, por el precio de la carta»): se compararía consigo mismo;
- el teléfono no está en España, o la carta es sobre todo de vinos de fuera.

Se consulta de dos en dos y como mucho 15 vinos por carta: cada respuesta pesa 100 KB, sin comprimir. A Winerim solo van el nombre del vino y la bodega. Si no contesta, no se dice nada. Pedido a Desarrollo (tablón, 1588) que el lote traiga los dos datos que faltan, y así no habría que consultar.

**También:** en la carta leída, un vino sin foto lleva la botella dibujada del color del vino; era una columna de botellitas grises, todas iguales. Con dos vinos de la misma nota, «Comparar 2–5 vinos» elegía el primero por orden alfabético y la tarjeta el primero de la carta; ahora eligen el mismo. Y con la letra más grande un nombre largo se salía de esa comparación.

Pruebas fijas: `check-matchrim-209.ts` (63) y, en pantalla, `harness/headless/ux209.mjs` (con precios reales grabados en `harness/precios209.json`). Falta verlo en un iPhone y con cartas de verdad.

### La 210 (30/12): la carta desde su QR, qué hay en ella y qué pedir con la comida

En TestFlight desde el 30/12 a las 13:54 (candidata r4, `b350c144`). Sin ver en un iPhone.

**La carta desde su QR o su enlace** (`ListLink210.tsx`). En «Carta de vinos», una foto del QR o el enlace pegado abren la carta entera. El QR lo lee el propio iPhone (`readCodes`, en `MatchrimOCRPlugin106.swift`): la foto no sale del teléfono.

- **Si el restaurante usa Winerim** (`web.winerim.com/<nombre>`), los vinos se piden a la misma dirección pública que usa su web (`winerimList210.ts`): `whoami/slugname?s=`, `restaurant/<id>` y `restaurant/<id>/wines?page=&limit=200`. No hace falta clave. Ikili: 98 vinos en 0,7 segundos, con precio de copa y de botella, sin los agotados y sin IA. Cada línea trae su ficha (`tienda210`) y no se busca por el nombre; si la persona corrige el vino, esa ficha deja de valer.
- **Si es otra web**, se lee con las funciones que ya estaban publicadas (`restaurant-import91` y `restaurant-workspace91`). Si la página enlaza varias cartas, pregunta cuál.
- **No son cartas:** `web.winerim.com/matchrim` (la tienda de todos), la biblioteca, Instagram, Google, WhatsApp, un wifi. No ofrecen nada.
- Los precios son los que el restaurante publica en ese momento. Una carta guardada conserva los del día en que se abrió. Al cuarto de hora la cabecera deja de decir «publica ahora» y dice cuándo se abrió (`from210.ts`).
- Un magnum, media botella u otro tamaño lo dice en el nombre («Matsu La Jefa (Magnum)»): sin eso, su precio parecía el de una botella. También las añadas de una mezcla («Único Reserva Especial (2009-2010-2011)»). Ese añadido se quita para buscar el vino y compararlo con los tuyos, y se vuelve a poner al enseñarlo o guardarlo (`lineNote210.ts`).
- Cartas reales leídas con este código el 30/12: once más, de 37 a 686 vinos, todas en alrededor de un segundo. De ahí salieron las botellas de 50 cl sin precio (`botella-pequena`) y los vinos metidos dos veces.
- Mientras se mira un PDF o se eligen sus páginas, no hay otra cosa que tocar: lo que había espera detrás y vuelve con la X.
- Monedas: euro, dólar, libra, franco suizo, peso mexicano y las que la tienda da por su código. Si no se conoce, ese vino sale sin precio: sin decir la moneda se leería como euros.
- Si la carta puede estar incompleta (más de mil vinos, o una web con más de 120 en la página), lo dice.
- Abrir la carta de un enlace quita las fotos sin leer de otra carta. Una foto o un PDF nuevos cancelan el enlace que aún se estaba abriendo.
- En el simulador, el lector de códigos de Vision no funciona: `runCodes210` prueba después con `CIDetector`. En el iPhone falta verlo.

**Un PDF de varias páginas** pregunta en cuáles están los vinos, hasta cuatro. Antes leía solo la primera y no lo decía.

**Qué hay en la carta** (`menuSummary210.ts`). Encima de la lista: «4 muy de tu estilo · 2 a buen precio · 8 tintos · 4 blancos». Cada uno es un filtro, y las cifras no cambian al elegir.

**La ficha** empieza por los datos: bodega, tipo, zona, uva y lo que cuesta en esa carta.

**«¿Qué vais a comer?»** (`listToTable210.ts`) lleva los vinos ya leídos a «Comida y vino», sin otra foto. Se escriben los platos y dice qué vino de esa carta pedir, con la misma nota que tenía en ella. Atrás vuelve a la carta, guardada o no. Lo que se corrige o se quita allí se queda aunque se vuelva a llevar la carta.

**Lo que le falta:** en una carta larga, la mayoría de las fichas originales no se encuentran solas. Winerim admite unas diez preguntas por segundo y la app las hace todas a la vez (medido con 96 vinos: 60 o 61 sin respuesta). Las notas y las fotos casi no lo notan, porque van en grupos. Lo arregla la 211.

**Caben 1.000 vinos por carta** (eran 300): con una de 600, al volver de «¿Qué vais a comer?» quedaban la mitad, sin decirlo. Las líneas de Winerim guardan solo lo que no repiten: 580 letras por vino.

Pruebas fijas: `check-matchrim-210.ts` (38), `check-matchrim-list210.ts` (24) y, en pantalla, `harness/headless/ux210.mjs` y `uxqr210.mjs` (con la carta grabada en `harness/lista210.json` y un QR de verdad en `harness/qr210.jpg`).

**Lecturas independientes:** cuatro, con 12, 7, 4 y 0 fallos. Los de más peso: el PDF de un QR no se veía porque la foto del QR quedaba encima; al abrir una carta por su enlace con otra en pantalla se perdían las notas; un magnum parecía una botella; y elegir un PDF hacía pasar por incompleta la carta que había. Lo que más quitó fue dejar de fingir que se estaba leyendo una carta mientras solo se miraba el PDF.

**Funciones del servidor: las publicadas son las de `main`, no las de esta rama.** **Trampa**: `supabase/functions/_shared/matchrim-master194.ts`
de la rama rechaza `includeUnlisted`, que la app manda siempre: no publicar nunca `matchrim-master-catalog` desde aquí. Para publicar una función se lleva a
`main` solo su archivo, después de compararlo. Si cambia `matchrim-fit-v4.ts` hay que publicar también `ai-wine-chat` y `scan-food-pairing`, que lo usan.
