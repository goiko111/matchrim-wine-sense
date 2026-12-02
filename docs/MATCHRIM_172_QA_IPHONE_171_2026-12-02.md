# Matchrim 172 — recorrido de la 171 en el iPhone del propietario (2-dic-2026)

Encargo del propietario (goal): «tengo la 171 instalada revísala de arriba a abajo y haz QA intensivo y no pares hasta
que hayas arreglado o mejorado todo o encontrado nuevas funcionalidades».

Recorrido hecho con el runner (XCUITest) sobre el iPhone real, con la 171 de TestFlight y la cuenta de pruebas, por 4G.
Carpetas `~/ClaudeCode/vivino-walk/runs/t01`–`t20`. No se ha tocado el servidor, ni main, ni se ha subido nada.

## Visto en el teléfono y correcto

- Solo vertical: al girar el teléfono la app no gira.
- Inicio: último escaneo con «Ya lo valoraste: te encantó»; recomendaciones; escaneos anteriores; guía de seis pasos.
- Búsqueda «la vizcaina»: dos vinos con su botella; La Vizcaína Las Gundiñas ya tiene nota (82).
- Etiqueta desde la galería: Viña Coqueta 2017 reconocido con nota (74) en menos de un segundo desde que vuelve la foto.
- Carta guardada (Ikili, 22 vinos): «El que más encaja contigo de esta carta», lista ordenada con ≈ y «¿Es otro? Elegir».
- Ficha de un vino guardado: valoración, «¿Cambió en la copa?», «¿Dónde lo tomaste?», nota propia.
- aiRIM: la pregunta de ejemplo se envía al tocarla; la respuesta sale con negrita.
- Perfil, Comida y vino, menú de ajustes de cuenta (sin tocar ninguna acción de cuenta).

## Fallos encontrados y arreglados (rama de trabajo, para la 172)

1. **Mis vinos decía «No hemos podido cargar tus vinos» al entrar** (dos veces seguidas, por 4G); «Reintentar» sí
   cargaba. La lista se daba 10 s. Ahora lo intenta una segunda vez sola, con 20 s, antes de enseñar el aviso.
2. **«Los taninos es como te gusta»** → «Los taninos son como te gustan».
3. **Un vino que encaja en todo repetía cinco líneas iguales** («El cuerpo es como te gusta», «La frescura es como te
   gusta»…). Ahora una sola: «Es como te gusta en todo: cuerpo, frescura, dulzor, taninos y fruta.»
4. **Pestañas de Mis vinos**: con los contadores, «Cartas» y el menú «…» quedaban fuera de la pantalla sin nada que lo
   indicara. Ahora las píldoras bajan a una segunda línea. VoiceOver leía «Probados12»; ahora «Probados, 12».
5. **Foto de «Varias botellas» con una sola botella leída con dudas**: la ficha no dejaba guardarla. Ahora sí.
6. **La lista de esa foto tenía dos botones grandes que hacían lo mismo** («Ver si me gustará» y «Ver el primer
   vino»). Con un solo vino queda «Ver si me gustará», el que usa la prueba nativa.
7. **VoiceOver leía «Afinidad pendiente: Sin nota todavía»** en una fila que enseñaba ≈74. Ahora lee la nota que se ve.
8. **Historial de tests** seguía con las palabras antiguas («Potente, Acidez, Dulce, Tánico, Afrutado», «Test #1»).
   Ahora usa las del resto de la app (Cuerpo, Frescura, Dulzor, Taninos, Fruta) y explica la escala.
9. **«Aprendizaje: 1 vino valorado»** con 12 vinos valorados. Ahora dice «…valorado con datos de sabor».
10. VoiceOver leía «3.9 de 5»; ahora «3,9 de 5».

## Mejoras y funciones nuevas

1. **La búsqueda enseña la nota en cada resultado.** Antes había que abrir cada vino para saber si te gustará.
2. **aiRIM enseña vinos concretos.** A «Quiero un blanco fresco por menos de 25 €» respondía con un estilo y tres uvas,
   sin ningún vino. Ahora, bajo la respuesta, salen hasta tres vinos del catálogo de Winerim del color pedido que más
   encajan con la persona (los mismos que Inicio ya conoce), con su nota; al tocar uno se abre su ficha. Avisa de que
   no sabemos su precio ni si los tiene el sitio donde está. Solo sale en preguntas sobre elegir vino.
3. **aiRIM deja la pregunta arriba cuando llega la respuesta.** Antes una respuesta larga aparecía por su final.
4. **Carta de vinos: «Elegir de galería» abre las fotos directamente**, sin el menú de iOS (Fototeca / Hacer foto /
   Seleccionar archivo), como ya hacía la etiqueta desde la 168. «Subir archivo» sigue para PDF.
5. **Las recomendaciones de Inicio dicen de dónde es el vino y sus uvas.** Tres tarjetas seguidas decían la misma frase
   con la misma nota.

6. **Las recomendaciones empatadas se ordenan por lo que la persona ha valorado.** Las veinte de «Para tu paladar»
   salían con 93. La nota no cambia; entre vinos con la misma nota va primero el de una zona o una uva que le encantó
   y último el de una que no le gustó, y la tarjeta lo dice («De Rioja, una zona que te encantó»).
7. **aiRIM da entrada a «Encontrar vino»** («Encontrar una botella para comprar o regalar»), que vivía en Escanear ›
   Más y responde con estilos, zonas, uvas y precio orientativo teniendo en cuenta lo valorado.

8. **aiRIM habla llano.** Las etiquetas «Dato aportado / Preferencia del perfil / Límite / La confianza es media» no
   las ponía el servidor por su cuenta: la app le pedía «separa explícitamente dato aportado, inferencia…». En iOS se
   le pide ahora lo mismo con frases normales, empezando por la recomendación y en 120 palabras como mucho. Las reglas
   de no inventar precio, añada ni identidad siguen igual. No comprobado con una respuesta real.

## Visto y no arreglado (no es de la app o pide decisión)

- Textos del servidor que se contradicen en la misma ficha: Pago de Valdoneje («sin crianza en barrica» y «doce meses
  en barrica»); Remelluri Reserva («17 meses» y «20-21 meses», y habla de la añada 2016 en la ficha de 2018).
- En «Encontrar vino» el botón «Encontrar mi vino» queda bajo el pliegue de la pantalla (hay que desplazar).
- En la ficha de la foto de botellas, la nota grande de una estimación sale sin «≈» (la fila sí lo lleva).

## No comprobado

- Estos cambios en el iPhone real: están en la rama y en el simulador, no en una build instalada.
- aiRIM con vinos del catálogo no se ve en el simulador con una respuesta real (la copia de pruebas no tiene red
  exterior); está comprobado por código (`check-matchrim-ux172.ts`).
- Lo que el runner no puede: letra grande del sistema, cámara en vivo, test guardado con la red caída.

## Comprobado

- `check-matchrim-ux172.ts` 8/8; `check-matchrim-ux158.ts` actualizado; el resto de comprobaciones sin fallos nuevos
  respecto a la base; `tsc` limpio.
- Simulador (binario compile171-r1 con la web de este commit): recorridos j02–j12 85/85; ux166 13, ux166b 12, ux164 16,
  ux163 20, ux162 17, ux162b 8, ux161 7, ux159 7, ux158 16, ux168b 9; con letra máxima ux166b 12, ux168b 9, ux168c 11.
  Una primera pasada de ux168b a letra máxima falló por no resembrar los datos y se repitió.
- `ux172.mjs` (arnés): la búsqueda enseña la nota y es la misma que la de la ficha (67 y 67); las píldoras de Mis
  vinos caben (segunda línea para «Cartas» y «…»); la ficha que encaja en todo dice una sola línea.
- En el arnés se adaptaron dos pruebas a la etiqueta nueva de las píldoras («Probados, 16»).
- No hay build 172: nada de esto está instalado en el teléfono.

## Candidata 172 (2-dic-2026) — subida a TestFlight

- Encargo del propietario: «Sí, prepara la 172».
- `candidate172-r2` en el commit `22c4511`: preparación y compilación correctas; archivo `archive172-r2` firmado y verificado.
- QA nativo: r309 (añadas, normal), r308 (añadas, máxima), r310 (catálogo, normal) y r311 (catálogo, máxima) pasan a la primera.
- Simulador sobre el binario compile172-r2 con la web del mismo commit, todo a la primera: j02–j12 85/85, ux166 13,
  ux166b 12, ux164 16, ux163 20, ux162 17, ux162b 8, ux161 7, ux159 7, ux158 16, ux168b 9; con letra máxima ux166b 12,
  ux168b 9, ux168c 11; ux172 6/6.
- Antes se construyó `candidate172-r1` (commit `762eb59`, QA nativo r304–r307 a la primera), sin la instrucción de
  lenguaje llano para aiRIM; no se subió. En su batería ux168b a letra máxima falló porque la prueba anterior borraba
  los datos sembrados; el guion ya siembra en ese punto.
- Subida a TestFlight el 2-dic-2026 con el sí expreso del propietario («Sí, sube la 172»): `upload172-r1`, Apple acusó
  recibo (`appleUploadAcknowledged: true`). No comprobado que ya se pueda instalar. Solo beta interna. Un primer
  intento no llegó a exportar ni a subir: el guion buscaba la carpeta con la fecha del día anterior.
- No comprobado: la 172 en el iPhone real; aiRIM (vinos del catálogo y lenguaje llano) con una respuesta real.

## La 172 en el iPhone del propietario (2-dic-2026, tarde)

Instalada por el propietario («Ya instalada»); recorrida con el runner (`runs/v01`–`v04`), por 4G.

Visto y correcto:
- Mis vinos carga a la primera; las píldoras caben («Cartas» y «…» en la segunda línea).
- Inicio: las tarjetas dicen zona y uvas; la primera es «Clarete» con «De Rioja, una zona que te encantó» (antes iba segunda).
- La búsqueda («remelluri») enseña ≈74 en cada resultado.
- aiRIM, con una respuesta real a «Quiero un blanco fresco por menos de 25 €»: la pregunta queda arriba, la respuesta
  va en frases normales sin etiquetas («No sé qué opciones ni precios hay en tu tienda…»), y debajo salen dos blancos
  del catálogo con su nota. La fila «Encontrar una botella para comprar o regalar» está.
- Historial con las palabras nuevas; carta de vinos con «Elegir de galería».

Fallo encontrado y arreglado en la rama (para la 173):
- **Al tocar un vino sugerido por aiRIM se iba a Inicio y no se abría su ficha.** Inicio vuelve a cargar su lista un
  momento después de enseñarla y cada recarga cierra lo abierto, cuando la petición ya se había dado por atendida.
  Ahora la petición se mantiene hasta que la ficha está abierta sobre la lista definitiva, o la persona la cierra.
  Comprobado en el simulador (`ux172.mjs`: abre la ficha y al cerrarla no se reabre) y recorridos j02–j12 85/85.

No comprobado en el teléfono: guardar una sola botella leída con dudas en «Varias botellas»; letra grande del
sistema, cámara en vivo y test guardado con la red caída.

## Candidata 173 (2-dic-2026) — construida, sin subir

- Encargo del propietario: «Sí, prepara la 173». Respecto a la 172 lleva solo el arreglo de la ficha que no se abría
  al tocar un vino sugerido por aiRIM.
- `candidate173-r1` en el commit `0758660`: preparación y compilación correctas; archivo `archive173-r1` firmado y verificado.
- QA nativo: r313 (añadas, normal), r312 (añadas, máxima), r314 (catálogo, normal) y r315 (catálogo, máxima) pasan a la primera.
- Simulador sobre el binario compile173-r1 con la web del mismo commit, todo a la primera: j02–j12 85/85, ux166 13,
  ux166b 12, ux164 16, ux163 20, ux162 17, ux162b 8, ux161 7, ux159 7, ux158 16, ux168b 9; con letra máxima ux166b 12,
  ux168b 9, ux168c 11; ux172 8/8 (incluye abrir la ficha desde aiRIM y que no se reabra al cerrarla).
- No subida: falta el sí expreso del propietario. `~/ClaudeCode/matchrim-build173/upload173.sh` preparado.
- No comprobado: la 173 en el iPhone real (el arreglo, con la recarga real de Inicio).
