# Matchrim: propuestas de servidor pendientes (7-dic-2026)

**Estado a 8-dic-2026.** Goiko dio el OK a las propuestas 1, 2, 3 y 4 («ok a todo»). Están escritas y comprobadas en la
rama (`codex/matchrim82-cloud-integration-20261013`), **sin desplegar**: el servidor de producción sigue igual. Falta su OK
justo antes de desplegar cada función. La 5 queda aparcada: antes hay que decidir qué significa para las recomendaciones.

| Propuesta | Función de servidor | Comprobación (sin red ni modelos) | La app sin el despliegue |
|---|---|---|---|
| 1. Rehacer ideas al corregir un plato | `scan-food-pairing` (versión `…correction179-v12`) | `check-matchrim-food-correction179.ts` | quedan los dos botones de la 176 |
| 2. Precio, copa/botella y «hoy sí lo tienen» | `restaurant-workspace91` (módulo `_shared/matchrim-restaurant91.ts`) | `check-matchrim-restaurant-user179.ts` | compara con lo que pone la carta y lo dice |
| 3. «Región nueva» sin repetir las probadas | `analyze-shop-link` | `check-matchrim-server179.ts` | igual que hoy |
| 4. Historial real en el chat | `ai-wine-chat` | `check-matchrim-server179.ts` | sigue la línea de la 178 dentro del contexto |

Lo que estas comprobaciones no dicen: cómo responde el modelo real. Eso solo se ve tras desplegar.

**Despliegue de la propuesta 1 (9-dic-2026).** Con el OK de Goiko: `index.ts` y `contract.ts` de `scan-food-pairing`
a `main` (commit `9ffbef8`) y un mensaje en Lovable; confirmación 09/12/2026 05:48:48 UTC. Producción responde
`…correction179-v12`. Pruebas reales (5 llamadas, clave pública, sin cuenta):

- Lectura normal con foto: funciona como antes.
- Plato corregido **con** foto: funciona (nombre de la persona, ideas nuevas).
- Plato corregido **sin** foto, que es lo que envía la app 179: falla dos veces con `invalid_model_response`,
  motivo `invalid_json`. La app cae entonces en los dos botones de la 176, así que nadie ve un error, pero la función
  no hace todavía lo prometido. Causa no vista (sin acceso a registros): el camino sin imagen usa el nivel «quality»
  y un texto de instrucciones pensado para una foto.
- Lovable añadió a `main` dos commits propios (`8df538a`, `0610511`) que tocan `package.json`, `bun.lock`,
  `src/integrations/supabase/previewAuthStorage.ts` y `types.ts`. Sin restaurar; la web no se ha publicado.

**Arreglo v13 (9-dic-2026, con el OK de Goiko).** Texto de instrucciones propio y corto para el plato corregido sin
foto, más margen de salida, lectura tolerante del objeto solo en ese camino (las cartas siguen con el analizador
estricto) y un diagnóstico sin contenido si falla. `index.ts` a `main` (`bacca44`), redesplegado por Lovable;
confirmación 09/12/2026 09:41:47 UTC. Producción responde `…correction179-v13`:

- «Pimientos del piquillo rellenos de bacalao» y «Cochinillo asado», sin foto: 200, el nombre es el de la persona y
  llegan dos ideas de vino coherentes.
- Lectura normal con foto: igual que antes.
- Esta vez Lovable no añadió commits a `main`.

Propuesta 1: **desplegada y funcionando**. Falta verla en la app 179 en un iPhone.

**Despliegue de la propuesta 2 (9-dic-2026, con el OK de Goiko).** `restaurant-workspace91/index.ts` y
`_shared/matchrim-restaurant91.ts` a `main` (`f41fa2f`), desplegada por Lovable; confirmación 09/12/2026 09:58:55 UTC
(huella del paquete `0aae0610…fcb9c5c`). Lovable comprobó que el módulo solo lo usa esta función y que sigue exigiendo
sesión. Sin sesión responde 401, como debe. **Sin probar con el modelo real**: exige una cuenta con sesión, así que la
prueba es en el iPhone con la 179 y una carta de platos y otra de vinos. Lovable añadió a `main` `92c014b`
(`.lovable/north-star/north-star.md`, sin efecto en la app).

**Intento de prueba en el iPhone (9-dic).** Cartas públicas en iCloud Drive («Matchrim pruebas»: platos de Goleta,
vinos de Asia Restaurant), cargadas con «Foto o PDF guardado»: 20 platos y 60 vinos leídos. Tres hallazgos:

- La app instalada **no es la 179**: el diálogo «Corregir lectura» no trae precio, copa/botella ni «hoy sí lo tienen».
  Falta que Goiko instale la 179 desde TestFlight.
- **Importar por enlace falla en producción** con «HTTP 404» para dos PDF públicos distintos (neo2.com y
  covermanager.com) que se descargan bien desde fuera, también con la petición exacta del servidor. Causa sin ver.
- **Los 60 vinos salen con «Precio no leído»** aunque la carta trae precio de copa y botella en cada línea
  (formato «6,20 € 23,00 €»). Con eso el filtro de precio máximo no sirve en esta carta. Sin investigar.

**Prueba con la 179 instalada (9-dic, 12:00–12:11): la corrección funciona.** Codorniu Clásico corregido a 15 € ·
Botella → la tarjeta muestra «15,00 € · Botella · precio puesto por ti». Maridaje con máximo 20 € y botella: sale
solo el Codorniu (con el precio puesto por la persona) y aparece la nota «El precio y si es copa o botella los has
puesto tú; no salen de la carta.» Los otros 59 vinos quedan fuera por no tener precio leído (fallo anterior).
«Hoy sí lo tienen» no aparece en este vino porque la carta no dice nada de disponibilidad (correcto).

Fallo nuevo: **el texto del maridaje enseña jerga interna** a la persona: «presupuesto de 20 EUR para bottle»,
«el sourceText muestra…», «Se conservan las exclusiones recibidas: 59 vinos… 9 filas…», «no verificados en los
píxeles». Hay que pedir al modelo lenguaje de cliente o filtrar esas notas antes de mostrarlas.

**Arreglo 180 (desplegado 9-dic 11:53:54 UTC por Lovable, main 81f395c; sin probar aún en el iPhone).** Solo `restaurant-workspace91` (código compartido
`_shared/matchrim-restaurant91.ts`); la app no cambia.

- *Precios por columnas.* Causa: con «Copa/Glass Botella/Bottle» de cabecera y «6,20 € 23,00 €» al final de la línea,
  el servidor solo aceptaba un precio si la palabra copa o botella iba pegada al importe, así que la lectura los omitía.
  Ahora, si la cabecera nombra los dos servicios en dos grupos sin importes propios y la línea trae exactamente un
  importe con moneda por columna, el k-ésimo importe es del k-ésimo servicio. Tres importes, cabeceras mezcladas o
  columna cambiada se siguen rechazando. La lectura pide una fila por importe (mismo vino en copa y en botella).
- *Lenguaje de cliente.* Avisos fijos reescritos («12 vinos no entran porque no sabemos su precio. Si lo ves en la
  carta, ponlo con el lápiz.»); ya no se pasan al modelo, que los repetía; el modelo recibe la orden de escribir para
  el cliente; y un filtro final cambia `sourceText`→«la carta», bottle/glass→botella/copa, EUR→€ y descarta las frases
  que aún traigan jerga.
- Pruebas: `check-matchrim-restaurant-columns180.ts` (8, con la línea real de la carta) y `workspace91` ajustada.

**Prueba de 180 en el iPhone (9-dic, 13:45–13:52, con vídeo): falla.** Al volver a leer la carta de Asia, la
página 1 da «Error» («No se pudo completar un analisis valido») y la 2, 0 vinos. Antes la página 1 daba 60 vinos
(el máximo): al pedir una fila por precio salen ~120, el servidor rechaza la respuesta entera, y además un solo
precio dudoso basta para tumbar toda la página.

**Arreglo 180b (rama, sin desplegar).** Una sola fila por vino con el precio de botella cuando la carta tiene
columnas (el de copa sigue en el texto original). En una lectura, si un precio no cuadra con su línea se quita ese
precio (y su moneda y copa/botella), con aviso a la persona, en vez de perder la página. Lo que la app envía al
pedir maridaje sigue siendo estricto.

**180b desplegado (12:57:05 UTC, main b40b298) y vuelve a fallar en el iPhone (14:05–14:13, con vídeo).** Causa
real: la app 179 vuelve a comprobar cada lectura con su propia copia de estas reglas (la antigua, sin precios por
columnas). El servidor acepta el precio de columna, la app lo rechaza y marca toda la página como error. Confirmado
pasando la salida del servidor por las reglas del commit cc6ee77 (la 179): sin arreglo, la rechaza.

**Arreglo 180c (rama, sin desplegar).** El servidor quita, antes de responder, los precios que las reglas de la 179 no
aceptan, con aviso («N vinos tienen el precio en columnas de copa y botella; esta versión de la app aún no los usa…»).
Así la 179 vuelve a leer la carta como antes (vinos sin precio en cartas por columnas). Los precios por columnas
llegarán con la próxima build de la app (180), que lleva las reglas nuevas; entonces se quita este recorte del servidor.
Lección: cualquier cambio en `_shared/matchrim-restaurant91.ts` que acepte algo nuevo rompe las apps ya publicadas,
porque lo validan con su copia.

Orden de despliegue recomendado: las cuatro funciones son independientes y cada una es compatible con la app de hoy
(178) y con la siguiente (179), así que se pueden desplegar una a una y en cualquier orden.

Todas nacen de la misma regla: lo que la IA lee o deduce, la persona debe poder corregirlo y lo corregido debe usarse.

## 1. Rehacer las ideas de vino al corregir un plato

Ya escrita: `docs/MATCHRIM_176_PROPUESTA_SERVIDOR_CORREGIR_PLATO_2026-12-03.md` (`dishCorrection` en `scan-food-pairing`).
Hoy la app, tras corregir, manda a la persona a aiRIM con el plato corregido (desde la 177 pregunta sola).

## 2. Restaurante: precio, copa/botella y disponibilidad corregidos por la persona

**Qué pasa hoy.** En «Corregir lectura» (`src/pages/Restaurant.tsx`) se pueden cambiar nombre, bodega, añada y
descripción. El precio, la moneda, copa/botella y la disponibilidad no, aunque `editRestaurantRow91` ya los admite.
No se han añadido al diálogo porque el servidor los rechazaría:

- `supabase/functions/_shared/matchrim-restaurant91.ts`: un `service` que no aparece en el texto original falla con
  `service_without_source`; un precio que no está en el texto original falla con `ambiguous_price_context`.
- La disponibilidad se recalcula siempre desde el texto original (`row.availability = restaurantRowPolicy91(row).availability`)
  y las filas no disponibles salen de los maridajes (`restaurantRankCandidates91`).

**Daño.** Un precio mal leído decide el filtro «Precio máximo del vino». Un «agotado» o «próximamente» mal leído
quita un vino o un plato de los maridajes sin que la persona pueda decir «sí lo tienen».

**Cambio propuesto (servidor).** Solo para filas con `reviewed: true` o `manual: true` en una petición de la app:

1. Aceptar `price` (número > 0, ≤ 100000), `currency` (lista ya admitida) y `service` (`glass` | `bottle` | `unknown`)
   sin exigir que estén en `sourceText`. Marcar la fila con `priceByUser: true` para que la respuesta pueda decir
   «precio indicado por ti».
2. Aceptar `availability: 'available'` como valor nuevo y respetarlo en `restaurantRowPolicy91` cuando la fila está
   revisada; sin ese valor, todo sigue como hoy.
3. Lo que venga del modelo (lectura) sigue con las reglas actuales: nada de esto relaja la lectura automática.

**Cambio en la app después (ya localizado, sin hacer).** Añadir al diálogo «Precio», «Copa / Botella / No lo pone» y,
si la lectura dice no disponible, el botón «Sí lo tienen hoy». Las pruebas de `check-matchrim-restaurant84.ts` y de la
sesión 91 cubren el resto.

## 3. «Encontrar vino»: no llamar «región nueva» a una que ya ha probado

**Qué pasa hoy.** `analyze-shop-link` recibe `intent`, `url`, `budget` y el perfil de gustos, pero no los vinos que la
persona ha valorado. Con «probar una región nueva» propuso Navarra a una cuenta que ya tiene vinos de Navarra valorados.

**Cambio propuesto.** Que la función lea (con el token de la persona, como ya hace `ai-wine-chat` con el perfil) las
regiones y países de sus vinos valorados, y los pase al modelo como dato: «Regiones ya probadas: …; si pide algo nuevo,
propón otras». Máximo 30 regiones, sin nombres de vino. No hace falta cambiar la app.

Alternativa sin leer en servidor: que la app mande `triedRegions: string[]` (≤ 30, ≤ 60 caracteres cada una) y el
servidor lo trate como dato, no como instrucción.

## 4. Chat de aiRIM: historial de verdad

**Qué pasa hoy.** `ai-wine-chat` recibe una sola `message`. En la rama (178) la app ya añade al `context` la pregunta y
la respuesta anteriores, recortadas, para que «no, era un blanco» se entienda. Es un apaño: va dentro del contexto y
compite con el límite de 8.000 caracteres.

**Cambio propuesto.** Campo opcional `history: Array<{ role: 'user' | 'assistant'; text: string }>` (máx. 6 turnos,
≤ 1.200 caracteres cada uno), pasado al modelo como turnos reales. La app dejaría de meterlo en `context`.

## 5. Perfil: decir «este estilo no soy yo»

**Qué pasa hoy.** El perfil deducido solo se puede rehacer entero («Repetir el test de gustos»). No hay forma de decir
que un estilo o un rasgo concreto no representa a la persona.

**Por qué no está hecho en la app.** Ocultar un estilo en pantalla sin que cambien las recomendaciones sería una
corrección falsa. Hace falta decidir qué significa para el modelo de aprendizaje: ¿una valoración negativa sintética?,
¿un ajuste del rasgo?, ¿una exclusión en las recomendaciones? Es una decisión de producto antes que de código.

**Propuesta mínima.** En cada estilo de «Estilos que más te van», «No me representa»: guarda la exclusión en la cuenta
y `matchrim-recommendations` deja de proponer ese estilo; el perfil lo muestra aparte como «Quitado por ti», con
deshacer. No toca los rasgos aprendidos.

## Ya resuelto en la app (no necesita servidor)

- Línea «Confianza media…» en la respuesta guiada de aiRIM: la app pide ahora frases normales en cada motivo (178).
  Sin verificar con el servidor real.
- «Taninos» en la ficha de un blanco: con el tanino al mínimo la app habla de suavidad en boca (178).


## 180d (9/12, desplegado 15:16:05 UTC, main 2b1312b)

- Mensajes de error del servidor con tildes.
- `clientRules180`: la app 180 avisa de que entiende precios por columnas; a esas peticiones el servidor no les quita precios. La 179 no lo envía y sigue recibiendo la lectura recortada (`restaurantLegacyPrices180`).
- Sin probar aún en el iPhone.


## 180e (9/12, desplegado 18:43:16 UTC, main 6181c29; rama 1eada41)

- Una línea con un solo importe bajo la cabecera «Copa … Botella» conserva el precio (sin decir copa o botella).
- Maridajes: el modelo usa lo que se sabe de uva, zona y tipo de vino; reparte entre platos; una pareja con texto no permitido se deja fuera en vez de tirar toda la respuesta.
- Nombres sin punto final ni añada repetida. Páginas de hasta 120 líneas solo si la app envía `rowLimit181` (build 181).
- Probado en el iPhone con la 180 (carta de Asia, 9/12 19:50–20:00): de 53 vinos sin precio a 0; de 2 maridajes en unos 2 minutos a 12 en menos de 30 segundos, todos «Muy buena pareja», con una frase concreta cada uno.
- Queda: los 12 salen con la misma etiqueta; la frase repite plato y vino al empezar (el servidor exige los dos nombres literales); los platos leídos antes del despliegue conservan el punto final hasta que se vuelva a leer la página; la página sigue cortada en 60 vinos hasta la 181.


## 182 — pendiente de OK (9/12 noche, sin desplegar)

Dos funciones, ninguna toca la web, secretos ni migraciones.

**restaurant-workspace91** (`_shared/matchrim-restaurant91.ts`):
- Maridajes: `strong` solo para los mejores (con seis o más parejas, como mucho la mitad); el resto `possible`. En el
  iPhone los 12 salieron «Muy buena pareja».
- La frase que empieza con «Plato. Con Vino: …» NO se toca en el servidor: las apps instaladas exigen los dos nombres
  literales y pedir al modelo que los meta dentro de la frase arriesga que los cambie y se pierdan parejas. La app 182
  quita ese título al mostrarla.
- Lectura: se descartan los comentarios del modelo sobre su propia lectura («Limite de 60 filas alcanzado; la cobertura
  de la pagina no esta confirmada», «No se han leido filas con evidencia suficiente»). Se conservan los avisos de la
  carta («los arroces son para dos personas») y los nuestros.
- Compatible con las apps 179, 180 y 181: solo cambian textos y se envían menos avisos.
- Sin verificar: cómo responde el modelo real a las instrucciones nuevas.

**restaurant-import91** (`_shared/matchrim-restaurant-url-transport91.ts`, `_shared/matchrim-restaurant-import91.ts`):
- Importar por enlace daba «HTTP 404» en producción con dos PDF públicos (neo2.com y covermanager.com). El mismo código
  del servidor, ejecutado en el Mac con Deno contra esos dos enlaces, los descarga bien. La diferencia que queda es
  desde dónde se pide: una dirección de nube y una petición sin `User-Agent`, que es lo que muchos cortafuegos de webs
  rechazan. Ahora la petición se identifica (`User-Agent: Mozilla/5.0 (compatible; Matchrim/1.0; …)`).
- Si la web se niega igualmente, el mensaje dice qué hacer («Abre el enlace en el navegador, guarda el PDF y súbelo con
  «Foto o PDF guardado»») y la función deja en su registro el código y el host, para ver la causa la próxima vez.
- Sin verificar: que con esto la web deje de responder 404 desde producción. Si sigue, el registro dirá por qué.

**Siguen sin desplegar de antes:** `ai-wine-chat` (historial de la conversación, 179) y `analyze-shop-link` (no proponer
como nueva una región ya valorada, 179).
