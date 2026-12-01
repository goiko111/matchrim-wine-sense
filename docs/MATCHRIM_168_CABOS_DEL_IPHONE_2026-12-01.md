# Matchrim 168 — lo que el iPhone enseñó y quedó sin arreglar (1-dic-2026)

Encargo del propietario (goal): que quien abre Matchrim con la carta o la botella delante no se encuentre los fallos
vistos en su iPhone con la 166 y no arreglados en la 167, y dejar la 168 lista para subir. Sin servidor, sin el punto 20
y sin tocar el iPhone.

## 1. Foto de varias botellas: el Vallegarcía sin nota

Causa encontrada. La etiqueta dice «Vallegarcía Syrah»; la tienda lo tiene como «Syrah» de «Pago de Vallegarcía». Al
comparar solo se quitaba del nombre el nombre completo de la bodega («Pago de Vallegarcía»), no su forma corta, así que
la línea quedaba dudando entre dos vinos de esa bodega («Syrah» y «Montes de Toledo Syrah») y la fila, que solo enseña
nota cuando el vino es uno, callaba.

- Se quita también el nombre corto de la bodega: «Vallegarcía Syrah» es ya el «Syrah» de Pago de Vallegarcía
  (`matchListing139`). Comprobado contra la tienda pública el 1-dic-2026.
- Cuando la tienda de verdad no puede decir cuál de los vinos de una bodega es, la fila ya no calla: dice «Entre 70 y
  82 de 100 · según cuál de los vinos de esta bodega sea» (`RowEstimate156`, `row-range168`).
- «La Vizcaína La Vitoriana» (Raúl Pérez) sigue sin nota: la tienda no lo tiene (servidor).

## 2. Incoherencias

- **Inicio** preguntaba «¿Lo has probado? ¿Te gustó?» del último escaneo aunque ese vino ya estuviera valorado desde la
  búsqueda o Mis vinos. Ahora dice «Ya lo valoraste: te encantó / correcto / no te gustó» (`ratingFor168`), y se entera
  al momento de una valoración hecha en la misma pantalla (`ratedWinesChanged168`).
- **Perfil, uvas.** El estilo «que más» era un espumoso y las «Uvas que suelen gustarte» eran todas tintas: las uvas se
  contaban sobre los vinos que más encajan, y los tintos son mayoría en cualquier catálogo. Ahora van primero (hasta
  tres) las uvas de los vinos que encajan y son del color del estilo principal (`grapesForStyle168`). No se inventa nada:
  si entre los vinos que encajan no hay ninguno de ese color, la lista es la de antes.
- **Perfil, «ajustados con 1 vino que has valorado»** con 12 probados: la cifra es la de los vinos valorados que tienen
  ficha de sabor completa (los guardados desde la tienda no entrenan el perfil, por decisión anterior). La frase lo dice:
  «ajustados con 1 vino valorado del que conocemos el sabor a fondo».
- **Valorar** decía «Me encantó / No me gustó» en la búsqueda y «Me encanta / No va» en la ficha de Mis vinos: en la app
  es ya «Me encantó / Correcto / No me gustó» en todas partes (la web no cambia).
- En Mis vinos, «Tu perfil de gustos» llevaba el triángulo suelto del sistema: ahora es una fila con su flecha.

## 3. Menos toques y menos salidas (cambio nativo)

- **«Elegir de galería»** abría el menú de iOS (Fototeca / Hacer foto / Seleccionar archivo). Ahora abre las fotos
  directamente con el selector del sistema (`pickPhoto` en `MatchrimOCRPlugin106`, `openGallery168`). No pide permiso
  de acceso a la fototeca: el selector corre fuera de la app y solo devuelve la foto elegida. En la carta de vinos se
  mantiene el menú, porque ahí también se puede elegir un PDF.
- **El mapa** salía al navegador por defecto. Ahora se abre encima de la app, en el navegador interno del sistema, y
  «Cerrar» vuelve al vino (`openMap` en `MatchrimPlacesPlugin162`, `openMap168`). Solo abre `map.winerim.wine`;
  cualquier otra dirección se rechaza.
- Ambos caen al comportamiento anterior si el binario no lleva el método o algo falla.

## 4. Pantallas no recorridas en el iPhone, medidas en el simulador

Comida y vino, test de paladar, Escanear, carta, etiqueta, Perfil, Eliminar cuenta, Mis vinos (Por probar, En bodega) y
Usar Matchrim, con letra normal y con la más grande del iPhone (50 px de base). Con letra normal, sin fallos salvo un
enlace de 42 pt. Con letra máxima, fallos reales encontrados y arreglados:

- **Eliminar cuenta:** el aviso «Antes de continuar» quedaba a una letra por línea (tres cajas anidadas y un margen de
  icono medidos en tamaños de letra). Márgenes fijos con letra grande; el enlace a la política de privacidad mide 44 pt.
- **Mis vinos (lista):** el tercer botón de valorar se salía de la pantalla y el nombre del vino se partía por sílabas
  junto a la foto. Con letra grande la tarjeta se apila y los tres botones caben.
- **Etiqueta:** el texto de «Fotografía una etiqueta» quedaba en media pantalla por un icono de 150 pt. Se apila.
- **Comida y vino:** los tres pasos y las pestañas «1 · Platos / 2 · Vinos / 3 · Maridajes» quedaban estrechos. Los
  pasos ganan ancho y las pestañas van una por línea.

La primera medición con letra máxima no valía (el arnés recargaba la página y la recarga pierde el tamaño de letra);
se repitió relanzando la app. No medido: rotación (la app solo trabaja en vertical), y los recorridos interactivos
de esas pantallas con letra máxima más allá de su primera vista.

## Comprobado

- `check-matchrim-ux168.ts` 6/6; `tsc` limpio. De las 245 comprobaciones del repo, las que fallan son las mismas que
  ya fallaban en la 167 (históricas); dos que describían el código antiguo se han puesto al día
  (`consumer95-native-recommendation`, `ux148`).

## No hecho / no comprobado

- iPhone real: nada de esto se ha visto en el teléfono. El selector de fotos y el mapa interno son código nativo nuevo:
  se compilan y pasan el QA nativo, pero su comportamiento real solo se ve en un iPhone.
- Resultados de la búsqueda sin miniatura en algunos vinos; en aiRIM la fila «Tu perfil y privacidad» medio tapada.
- Servidor: fichas con textos de otra añada, vinos que faltan, similares raros, entradas duplicadas con código.
- Punto 20.

## Candidata 168-r3 (1-dic-2026) — construida; sustituida después por la r4

- `candidate168-r3` en el commit `2377781`: preparación y compilación correctas; archivo `archive168-r3` firmado y verificado.
- QA nativo: r277 (añadas, normal), r276 (añadas, máxima), r278 (catálogo, normal) y r279 (catálogo, máxima) pasan a la primera.
- Simulador sobre el binario compile168-r3: j02–j12 85/85, ux168 14, ux166 13, ux166b 12 (también con letra máxima),
  ux164 16, ux163 20, ux162 17, ux162b 8, ux161 7, ux159 7, ux158 16. Con letra máxima la medición de pantallas deja
  tres avisos que no son fallos: un botón que solo existe en la copia de pruebas y dos títulos a todo el ancho.
- **Selector de fotos y mapa, vistos en el simulador con este binario:** «Elegir de galería» abre las fotos sin menú y
  la foto elegida llega a la app y se lee; «Ver Rioja en el mapa» abre el mapa encima de la app con su ✕.
- Dos candidatas anteriores descartadas (anotadas en `qa-artifacts/testflight168-20261201/RELEASE.json`): en la r1 el
  selector se abría pero la foto elegida se perdía, porque la comprobación «si no se ve en 1,5 s, error» que usa la
  cámara salta en falso con la fototeca (iOS no deja saber desde la app si está en pantalla); la r2 probó otra forma de
  comprobarlo y tampoco valía. En la r3 esa comprobación no existe para la fototeca. El QA nativo y la batería no lo
  veían: se encontró probando el selector a mano en el simulador.
- Fallo propio encontrado por la batería y arreglado antes de construir: al leer Inicio los vinos valorados al abrir,
  esa lectura quedaba guardada un minuto y la ficha no veía una nota de copa recién puesta («dale tiempo» no salía).
  Guardar una valoración, una nota de copa o borrar un vino refresca ahora esa lectura.
- No se subió: la sustituyó la r4 (abajo).

## Segunda pasada (1-dic-2026): lo que la primera dejó sin hacer

- **Rotación.** Dije que la app solo trabaja en vertical y no era verdad: admite horizontal. Girado el simulador
  (956 × 440): las diez pantallas medidas caben, y la búsqueda, la ficha y la ficha de Mis vinos se desplazan dentro de
  su hoja. Sin fallos.
- **Recorridos completos con letra máxima** (no solo la primera vista): test de paladar (portada, preguntas, pausa,
  salir), cartas guardadas (lista y carta abierta) y ajustes de cuenta. Fallos reales, arreglados:
  - «¿Salir del test?» era más ancho que la pantalla y sus botones quedaban fuera.
  - En «Cartas guardadas», Apple Maps, Google Maps y «Quitar» se salían por la derecha.
  - En una carta leída, el nombre de cada vino quedaba en una columna de 65 pt junto a la nota: la fila se apila.
  - La portada del test y el aviso «Guardar los cambios en la carta de…» perdían media pantalla en márgenes e iconos.
  - Con letra normal, los filtros de la carta medían 40 pt: 44.
- **aiRIM:** la fila «Tu perfil y privacidad» quedaba cortada por la caja de texto en la portada; la portada es más
  compacta y la fila entra entera (iPhone de 6,9"). En pantallas más pequeñas el corte cae en otro sitio.
- **Búsqueda sin miniatura:** el hueco blanco era la foto aún en camino o una imagen vacía del servidor. La botella
  dibujada se queda hasta que la foto ha llegado de verdad, y una imagen vacía cuenta como «sin foto».
- El medidor automático no vio dos de estos fallos (columnas estrechas que aún «caben»); se vieron mirando las capturas.
  Con letra máxima no está revisado todo: Comida y vino más allá de la primera pestaña, aiRIM conversando y las hojas de
  vino completas quedaron medidas en builds anteriores (166), no en esta pasada.

## Candidata 168-r4 (1-dic-2026) — subida a TestFlight

- `candidate168-r4` en el commit `03bcbf4` (lleva la segunda pasada): preparación y compilación correctas; archivo
  `archive168-r4` firmado y verificado.
- QA nativo: r281 (añadas, normal), r280 (añadas, máxima), r282 (catálogo, normal) y r283 (catálogo, máxima) pasan a la primera.
- Simulador sobre el binario compile168-r4: j02–j12 85/85, ux168 14, ux168b 9 (letra normal y máxima), ux166 13,
  ux166b 12 (normal y máxima), ux164 16, ux163 20, ux162 17, ux162b 8, ux161 7, ux159 7, ux158 16. La medición de
  pantallas con letra máxima deja los mismos tres avisos que no son fallos.
- Selector de fotos y mapa comprobados a mano en este binario: la foto elegida llega y se lee; el mapa abre Rioja
  encima de la app.
- Subida a TestFlight el 1-dic-2026 con el sí expreso del propietario («Sí, sube la 168»): `upload168-r1`, Apple acusó
  recibo (`appleUploadAcknowledged: true`). No comprobado que ya se pueda instalar
  (`testFlightInstallableConfirmed: false`). Solo beta interna. No probada en el iPhone real.

## Tercera pasada (1-dic-2026) — después de subir la 168; queda en la rama para la build siguiente

Lo que la 168 subida NO lleva y sí está ya en la rama (commit posterior a `03bcbf4`):

- **Medidor más exigente.** El de las dos primeras pasadas no veía columnas estrechas que aún «cabían». Ahora marca
  todo texto de 12 letras o más metido en menos del 55 % del ancho y partido en tres líneas o más.
- **Recorridos con letra máxima que faltaban**, con ese medidor: Comida y vino entero (platos, vinos, maridajes, vinos
  para un plato), aiRIM (portada y tras preguntar), Inicio, la búsqueda, la ficha de la búsqueda entera, Mis vinos y
  su ficha entera. Fallos reales, arreglados (todos solo con letra máxima):
  - Inicio: «¿Lo has probado? ¿Te gustó?» quedaba en 26 pt de ancho junto a los dos pulgares; la tarjeta del último
    escaneo y la barra de búsqueda, en menos de media pantalla.
  - Comida y vino: el nombre de cada plato en media pantalla. aiRIM: «Elegir con las cartas del restaurante» igual.
  - Ficha de un vino: la cabecera (botella | nota) pasa a una columna; los datos del vino ganan ancho.
  - Ficha de Mis vinos: «¿Dónde lo tomaste?» y «Ver cómo ha cambiado tu afinidad».
  - Cartas guardadas (fila), resultado del test («Qué hace Matchrim con esto») y «Elegir vino en un restaurante».
- **«Recientes» en Inicio** enseñaba todavía la jerga del escáner («1 referencia confirmada · 3 objetos · 1 dudosos ·
  0 sin reconocer») que la pantalla Escanear limpió en la 146: ahora dice lo mismo que allí («1 vino guardado»).
- **Miniaturas de la búsqueda: causa confirmada.** En la captura del iPhone (m04) las tres filas de «viña ardanza»
  tenían su imagen puesta pero en blanco, y la tienda da para ellas una foto válida de 64 KB: era la imagen aún
  descargándose por 4G, no un dato vacío. El arreglo que lleva la 168 (botella dibujada hasta que la foto llega) es el
  que corresponde. En el simulador, sin red, las filas muestran la botella dibujada.

Comprobado: `tsc` limpio; las comprobaciones del repo fallan las mismas que en la 167 (una más puesta al día, `ux148`);
simulador con el binario de la 168-r4 y la web nueva: j02–j12 85/85, ux166 13, ux166b 12, ux164 16, ux163 20, ux162 17,
ux162b 8, ux161 7, ux159 7, ux158 16; con letra máxima ux168b 9/9 y ux168c 11/11.

Lo que el medidor sigue marcando y no es fallo: con letra normal, las tarjetas del carrusel de estilos y la rejilla de
dos columnas de preguntas de aiRIM (diseño); con letra máxima, un botón que solo existe en la copia de pruebas y dos
títulos a todo el ancho. El interruptor «usar para entrenar el perfil» mide 24 pt de alto (el estándar del sistema).

No hecho: QA nativo ni build de esta tercera pasada (no hay build 169 pedida); aiRIM con respuesta real (el simulador
no tiene red: se midió el estado tras preguntar, que allí es el aviso de error); iPhone real.

## Candidata 169 (1-dic-2026) — subida a TestFlight

Encargo del propietario («Sí, prepara la 169»): lleva la tercera pasada, que la 168 subida no tiene.

- `candidate169-r1` en el commit `c723ff9`: preparación y compilación correctas; archivo `archive169-r1` firmado y verificado.
- QA nativo: r285 (añadas, normal), r284 (añadas, máxima), r286 (catálogo, normal) y r287 (catálogo, máxima) pasan a la primera.
- Simulador sobre el binario compile169-r1: j02–j12 85/85, ux166 13, ux166b 12 (normal y máxima), ux164 16, ux163 20,
  ux162 17, ux162b 8, ux161 7, ux159 7, ux158 16, ux168b 9 (normal y máxima), ux168c 11/11 con letra máxima. Lo que el
  medidor sigue marcando es lo ya descrito como «no es fallo» (carrusel y rejilla de dos columnas con letra normal,
  interruptor de 24 pt, botón de la copia de pruebas y dos títulos a todo el ancho).
- Subida a TestFlight el 1-dic-2026 con el sí expreso del propietario («sube a la 169 a testflight»): `upload169-r1`,
  Apple acusó recibo (`appleUploadAcknowledged: true`). No comprobado que ya se pueda instalar
  (`testFlightInstallableConfirmed: false`). Solo beta interna.
- Selector de fotos y mapa repetidos a mano en este binario antes de subir: la foto elegida llega y se lee; el mapa
  abre Rioja encima de la app.
- No comprobado: iPhone real.

## En el iPhone del propietario (1-dic-2026, con el runner; cuenta de pruebas; recorridos q01–q13)

El propietario avisó de que la build estaba instalada y pidió revisarla en su móvil. Visto en el teléfono real, con 4G:

| Qué | Resultado en el iPhone |
| --- | --- |
| Foto de tres botellas (la misma del 30-nov) | Leída en 16 s. **Vallegarcía Syrah: ≈71/100, «Probablemente te guste»**, con la foto de la tienda. Viña Coqueta ≈75. La Vizcaína La Vitoriana sigue «Sin nota todavía» (la tienda no la tiene). |
| «Elegir de galería» | Abre las fotos directamente, sin el menú de iOS; la foto elegida llega a la app y se lee. |
| Mapa | «Ver Rioja en el mapa» abre el mapa encima de la app (ya no salta a Brave), carga Rioja y «Cerrar» devuelve a la ficha en el mismo punto. |
| Miniaturas de la búsqueda | «viña ardanza»: las tres filas con su botella nada más salir los resultados; ningún hueco en blanco. |
| Inicio | «Tu último escaneo · Remelluri Reserva» dice «Ya lo valoraste: te encantó»; ya no pregunta. |
| Valorar | Lista y ficha de Mis vinos: «Me encantó / Correcto / No me gustó». |
| aiRIM | «Tu perfil y privacidad» se ve entera sobre la caja de texto; tocar un ejemplo envía la pregunta; la respuesta llega. |

**Fallo nuevo, visto solo en el teléfono** (el simulador no tiene red y nunca enseñó una respuesta): aiRIM muestra las
marcas de formato tal cual («**tinto de cuerpo medio…**», «**Dato:**», «**Confianza: media**»). Arreglado en la rama
(`richParts169`): lo marcado sale en negrita y las marcas sueltas se quitan. No va en la 169 subida.
Además, la respuesta usa «Dato / Inferencia / Confianza: media», que es vocabulario del servidor, no de quien no sabe de
vino: es texto que escribe el modelo (servidor), no la app.

No recorrido en el teléfono en esta sesión: cámara en vivo, Comida y vino, test de paladar, cartas guardadas, ajustes de
cuenta, sin conexión, rotación y letra grande (cambiar el tamaño de letra o girar el teléfono no lo puede hacer el
runner: el propietario ofreció grabar vídeo de lo que no se pueda).

### Segundo recorrido en el iPhone (1-dic-2026, runs q14–q30): lo que el runner sí puede hacer

| Qué | Resultado en el iPhone |
| --- | --- |
| Carta de vinos real (foto de la fototeca) | La app nota sola que la foto es una carta. Tras «Analizar la carta», a los 5 s la espera ya enseña 26 vinos con nota; la lista completa (21 vinos, el recomendado arriba, horquillas donde la carta solo da la bodega) llega en unos 20 s. «Lopez de Haro RVA.» y «Viña Alberdi CR» encuentran su vino (arreglo de la 167). |
| Ficha de un vino de la carta | 84/100, «por qué encaja contigo» y lo que podría gustar menos. |
| Guardar la carta y «Cartas guardadas» | El buscador de restaurantes propone sitios reales; guardada como «Prueba QA», aparece en Mis vinos › Cartas con Apple Maps, Google Maps y «Quitar». Quitada al terminar (era la prueba). |
| Comida y vino | Primera pantalla y las tres pestañas, vacías, correctas. No recorrido con cartas reales de platos. |
| Ajustes de cuenta | Abre el menú (Privacidad, Eliminar cuenta, Cerrar sesión). No se pulsó ninguna de esas acciones. |
| Test de paladar | Portada, primera pregunta, «¿Salir del test?» con sus dos botones; al salir vuelve a Inicio y el perfil no cambia. |
| Teléfono girado en horizontal | La app gira y se recoloca (956 × 440): Inicio, Mis vinos y aiRIM se usan. |
| Perfil | La frase nueva («…del que conocemos el sabor a fondo») está. |

**Fallos nuevos vistos solo en el teléfono, arreglados en la rama (no van en la 169):**

- **Test de paladar: «No hemos podido cargar tu test guardado».** Una lectura falló por 4G y bastó pulsar «Reintentar
  carga». La app hace ahora ese segundo intento sola, una vez, antes de enseñar el aviso.
- **aiRIM girado:** la conversación quedaba en una franja de dos líneas. En horizontal se oculta la fila de privacidad y
  la caja de texto es de una línea.
- (Del primer recorrido) aiRIM mostraba los asteriscos del formato.

Visto y no tocado: bajo «Vinos de la carta» hay un texto solo para VoiceOver, «34 s · 4 solicitudes de lectura», que es
jerga; lo usan comprobaciones antiguas. No se ve en pantalla.

Lo que el runner no puede hacer y queda para vídeo del propietario: letra grande del iPhone y cámara en vivo sobre una
botella o una carta.

## Candidata 170 (1-dic-2026) — subida a TestFlight

Encargo del propietario («Sí, prepara la 170»). Lleva lo visto en su iPhone con la 169: aiRIM sin asteriscos, el
reintento automático del test guardado, aiRIM en horizontal y «Escaneos anteriores» con letra máxima.

- `candidate170-r2` en el commit `23e926e`: preparación y compilación correctas; archivo `archive170-r2` firmado y verificado.
- QA nativo: r295 (añadas, normal), r294 (añadas, máxima) y r296 (catálogo, normal) pasan a la primera. **Catálogo con
  letra máxima necesitó tres intentos:** r297 y r298 fallaron (855 > 853, «Control hidden behind the fixed footer», tras
  los 24 desplazamientos que la prueba se permite) y r299 pasó. Es el mismo fallo de convergencia de la 164 (r254) y la
  166 (r261, r263), pero aquí ha salido más veces: en la primera candidata de la 170 también fallaron una vez las dos
  pasadas de letra máxima (r288, r291) antes de pasar (r292, r293). En la 168-r4 y la 169 no falló ninguna. No he
  encontrado en los cambios de la 170 nada que toque esas pantallas, pero **no he investigado por qué ahora falla más**;
  la prueba no se ha tocado. Todo anotado en `qa-artifacts/testflight170-20261201/RELEASE.json`.
- Simulador sobre el binario compile170-r2 con la web del mismo commit: j02–j12 85/85, ux166 13, ux166b 12 (normal y
  máxima), ux164 16, ux163 20, ux162 17, ux162b 8, ux161 7, ux159 7, ux158 16, ux168b 9 (normal y máxima), ux168c 11/11
  con letra máxima. aiRIM con el simulador girado: la conversación tiene 183 pt de alto (antes una franja de dos
  líneas), la fila de privacidad se oculta y la caja de texto mide 44 pt.
- Una pasada anterior de la batería no valía: el arnés instala la web desde una carpeta aparte y no la había
  regenerado tras el último arreglo, así que medía la web vieja. Se regeneró y se repitió entera.
- Subida a TestFlight el 1-dic-2026 con el sí expreso del propietario («Sí, sube la 170»): `upload170-r1`, Apple acusó
  recibo (`appleUploadAcknowledged: true`). No comprobado que ya se pueda instalar
  (`testFlightInstallableConfirmed: false`). Solo beta interna.
- No comprobado: la 170 en el iPhone real (lo visto en el teléfono fue la 169); la respuesta de aiRIM en negrita solo
  está comprobada por código (el simulador no tiene red).

### Por qué falla más la pasada de letra máxima (investigado el 1-dic-2026)

Leído en el registro de actividad de las propias pasadas (r288, r291, r297, r298 fallidas; r283, r287, r293, r299
correctas): el control es siempre el botón **«Corregir identificación»** de la ficha de una etiqueta. Con letra máxima
queda muy abajo, y la rutina `tap()` de la prueba se da **24 desplazamientos** para traerlo a la vista. Las pasadas
correctas necesitaron 16 (169), 20 (168), 21 y 24 (170, justo el límite); la que necesita uno más se queda a 2–3 pt y
falla con «Control hidden behind the fixed footer». En la app el botón se alcanza desplazando: no hay un control
tapado, hay un margen de la prueba que se ha quedado corto porque la ficha con letra máxima es hoy más larga (entre
otras cosas, la cabecera de la ficha en una columna de la tercera pasada). No se ha tocado la prueba en la 170.
Pendiente para la build siguiente, a decidir por el propietario: subir ese margen (de 24 a, por ejemplo, 36), que no
relaja lo que la prueba exige (el control visible y fuera del pie), o acortar la ficha con letra máxima.

## La 170 en el iPhone del propietario (1-dic-2026, runs s01–s04)

El propietario avisó de que la 170 estaba instalada. Visto en el teléfono real, con 4G:

| Qué | Resultado en la 170 |
| --- | --- |
| aiRIM, respuesta real | Sin asteriscos: «Dato disponible:», la recomendación y «confianza media» salen en negrita. |
| aiRIM con el teléfono girado | La caja de texto ocupa una línea, la fila de privacidad se oculta y la conversación tiene sitio. |
| Foto de tres botellas | Leída en 15 s. Vallegarcía Syrah ≈71 **con «Bodega sin leer»** (el caso exacto que fallaba el 30-nov); Viña Coqueta ≈75; La Vizcaína sin nota (servidor). |
| «Elegir de galería» | Abre las fotos directamente; la elegida se lee. |
| Búsqueda «viña ardanza» | Las filas salen con su botella al segundo de escribir. |
| Mapa | Abre Rioja encima de la app; cerrar vuelve a la ficha. |
| Inicio | «Ya lo valoraste: te encantó» en el último escaneo. |

No visto en el teléfono con la 170: el reintento automático del test guardado (no se puede provocar un fallo de red a
voluntad) y «Escaneos anteriores» con la letra grande del sistema. En el teléfono no se guardó ni valoró nada; solo una
pregunta a aiRIM y la lectura de la foto de tres botellas.

## Candidata 171 (1-dic-2026) — construida, sin subir

Encargo del propietario: «sube el margen de la prueba y prepara la 171 con todo lo que has detectado corregido y creo
que tb deberíamos hacer que solo se pueda manejar en formato vertical como vivino».

- **Solo vertical en el iPhone.** `Info.plist`: las orientaciones del iPhone quedan en vertical. Comprobado en el
  simulador con el binario de la 171: girado, la app sigue en 440 × 956. En el iPad se mantienen las cuatro
  orientaciones (Apple las exige en iPad salvo que la app se declare de pantalla completa); no se ha tocado.
- **Margen de la prueba nativa:** `tap()` se da 36 desplazamientos en vez de 24; lo que la prueba exige no cambia.
- El texto «34 s · 4 solicitudes de lectura» de la carta ya no lo lee VoiceOver.
- Lleva todo lo de la 170.

- `candidate171-r1` en el commit `5cbd635`: preparación y compilación correctas; archivo `archive171-r1` firmado y verificado.
- QA nativo: r301 (añadas, normal), r300 (añadas, máxima), r302 (catálogo, normal) y r303 (catálogo, máxima) pasan a
  la primera con el margen nuevo.
- Simulador sobre el binario compile171-r1 con la web del mismo commit: j02–j12 85/85, ux166 13, ux166b 12 (normal y
  máxima), ux164 16, ux163 20, ux162 17, ux162b 8, ux161 7, ux159 7, ux158 16, ux168b 9 (normal y máxima), ux168c 11/11
  con letra máxima. Lo que el medidor marca con letra normal es lo ya descrito como diseño.
- Subida a TestFlight el 1-dic-2026 con el sí expreso del propietario («Sí, sube la 171»): `upload171-r1`, Apple acusó
  recibo (`appleUploadAcknowledged: true`). No comprobado que ya se pueda instalar. Solo beta interna.
- No comprobado: la 171 en el iPhone real.

Correo para las probadoras (Alba y Sofía), redactado y sin enviar: `~/ClaudeCode/matchrim-build171/CORREO_ALBA_SOFIA.md`.
