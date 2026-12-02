# Matchrim 174 — QA general de la 173 en el simulador (2-dic-2026)

Encargo del propietario: «Antes de subir la TestFlight, pásala por el simulador, la 173, y revisa absolutamente todo,
haz un QA general de todo, busca mejoras, busca fallos, corrige errores, todo. Luego lo que tú no puedas hacer te
enchufo yo el móvil y desde el móvil lo haces con la 173 o la 174 si hay que actualizar.»

La 173 quedó construida y sin subir. Este QA se hizo sobre su binario en el simulador (copia de pruebas, sin red
exterior) y sus arreglos están en la rama de trabajo, para una 174.

## Cómo se ha revisado

- **Todas las rutas de la app (27)**, con un guion nuevo (`harness/qa173.mjs`) que en cada pantalla lee el texto y
  busca: elementos fuera de pantalla, texto cortado, botones pequeños o sin nombre, letra de menos de 11 pt e imágenes
  rotas. Con letra normal y, en las pantallas cambiadas, con la letra máxima del sistema (49,9 px de base).
- **Pantallas que hay que tocar para ver (15)**, con `harness/qa173b.mjs`, que además mide el contraste del texto:
  ficha de un vino recomendado, ficha de un vino guardado, menú «…» de Mis vinos, consultas guiadas de aiRIM, código
  Matchrim, portada del test, privacidad.
- **Capturas** de las baterías sobre el binario de la 173 (115), vistas de tres en tres.
- Lectura de los textos de cada pantalla, como alguien que no sabe de vino.

## Fallos encontrados y arreglados

1. **«Elige vino en un restaurante» no se podía leer**: título, etiqueta y texto en blanco sobre el fondo claro de iOS
   (contraste 1,1). Ahora van en oscuro.
2. **«Reintentar recomendaciones» abría la pantalla del restaurante** en vez de reintentar. Ahora reintenta.
3. **La construcción de la web del arnés falló una vez por un comentario mío mal colocado**; corregido antes de seguir.
   De paso: mi comprobación rápida de tipos (`tsc -p .`) no miraba nada; la buena es `tsc -p tsconfig.app.json`, que es
   la que usa la build y pasa limpia.

## Mejoras

1. **Añadir un vino a mano** hablaba con otras palabras y en mayúsculas («Añadir Vino», «Nombre del Vino \*»,
   «Bodega/Productor», «Grado Alcohólico (%)», «Mi Bodega / Quiero Probar / Ya Probado»). Ahora: «Añadir un vino a
   mano», «Con el nombre basta; el resto es opcional», y los tres destinos de siempre: «Lo tengo en casa / Quiero
   probarlo / Ya lo he probado».
2. **Menú de comida** tenía arriba una caja vacía llamada «Vino para este menú», sin explicación. Ahora: «¿Ya has
   elegido el vino? (opcional)», con ejemplo y «Si lo escribes, te decimos qué platos del menú van mejor con él».
   Textos de ayuda de «Menú de comida» y «Plato» reescritos («según tu Matchrim», «imagen/PDF claro», «Subir archivo
   permite elegir biblioteca o archivo» ya no salen).
3. **Encontrar vino**: el título salía dos veces y el botón «Encontrar mi vino» quedaba bajo el pliegue. Ahora el
   título es «¿Qué botella buscas?», las dos cajas opcionales (tienda y presupuesto) se pliegan y el botón queda a la
   vista. Los precios llevan su espacio («20 €»).
4. **Estilos de vino** (Perfil › «Estilos que te van» › «Ver todos») era la página de ventas de la web: tres títulos
   con «16 Estilos Visibles», «Precisión Total», «Algoritmo que identifica el estilo perfecto», «tipo físico», una
   calculadora técnica, y cada estilo ocupaba una pantalla entera; «Ver detalles» solo aparecía al pasar el ratón y
   las tarjetas no eran botones para VoiceOver. En iOS es ahora una lista corta y pulsable bajo un título llano.
5. **Consultas guiadas de aiRIM**: «Servicio solicitado» → «Copa o botella»; «Carta de comida (texto aportado)» →
   «(pega aquí el texto)»; «El texto aportado no confirma stock, precio actual ni servicio por copa» → «No sabemos si
   el restaurante tiene hoy esos vinos, a qué precio ni si los sirve por copa».
6. **Acceso**: «Iniciar Sesión» → «Iniciar sesión»; «Email» → «Correo electrónico».
7. **Página 404**: el enlace «Volver a Inicio» medía 20 pt de alto; ahora 44.

8. **«Elige vino en un restaurante»**: «Tu código se mantiene estable. Las recomendaciones ya incorporan 16 vinos
   puntuados. Confianza del ajuste: 79 %» → «Lo que te recomendamos ya tiene en cuenta los 16 vinos que has valorado.
   Tu código no cambia.» El aviso de que compartir con Winerim es opcional se mantiene.
9. **Perfil › «Vinos para probar»**: «Estos salen de Winerim para tu perfil y no aparecen ya en Mis Vinos. Son
   candidatos para guardar en Por probar» → «Vinos del catálogo de Winerim que encajan contigo y aún no tienes. Si te
   apetece alguno, guárdalo en Por probar.»
10. **Términos**: el enlace de vuelta decía «Volver a Winerim»; ahora «Volver a Matchrim», como Privacidad.

## Visto y no tocado

- La ficha de un estilo concreto (p. ej. «Tinto Versátil») sale en el simulador con las cinco barras a cero: sus datos
  de prueba no traen valores. Hay que mirarla en el teléfono. Su texto es de la web («El compañero perfecto para cada
  ocasión») y usa «Potencia / Acidez / Dulzura».
- «Elige vino en un restaurante» sigue llamando «Pasaporte Matchrim» al código.
- El texto legal de Términos habla de «la app Winerim»; no lo he tocado por ser texto legal.
- En la ficha de un vino recomendado la nota sale dos veces (junto a la botella y en grande debajo).
- Las fotos de fila de la foto de varias botellas no corresponden al vino en el simulador: es el montaje de la prueba.

## Lo que el simulador no puede comprobar (para el teléfono)

- aiRIM con respuestas reales: vinos del catálogo, lenguaje llano y que al tocar un vino se abra su ficha (arreglo de la 173).
- La ficha de un estilo con datos reales.
- Lectura real de una etiqueta, de varias botellas y de una carta; «Encontrar vino» y «Menú de comida» con respuesta real.
- Cámara en vivo, letra grande del sistema del iPhone, test guardado con la red caída.

## Comprobado

- `check-matchrim-ux174.ts` 8/8, `check-matchrim-ux172.ts` 12/12; el resto de comprobaciones sin fallos nuevos; `tsc -p tsconfig.app.json` limpio.
- Simulador (binario compile173-r1 con la web de este commit): j02–j12 85/85; ux166 13, ux166b 12, ux164 16, ux163 20,
  ux162 17, ux162b 8, ux161 7, ux159 7, ux158 16, ux168b 9; con letra máxima ux166b 12, ux168b 9, ux168c 11; ux172 8/8.
- Recorrido de las 27 rutas tras los cambios: nada fuera de pantalla, cortado ni con poco contraste; las pantallas
  cambiadas, también con la letra máxima. Quedan dos enlaces dentro de un párrafo legal de 18 pt de alto.
- Tres textos cambiaron después de la batería completa; tras ellos se repitieron el recorrido de rutas y los 85 recorridos.
- En el arnés se adaptó una prueba al nombre nuevo del botón «Ya lo he probado».
- No hay build 174: nada de esto está en un binario ni en el teléfono.
