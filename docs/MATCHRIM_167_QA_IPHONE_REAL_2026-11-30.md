# Matchrim — QA en el iPhone real con la build 166 (30-nov-2026)

Encargo del propietario: recorrer la app instalada (166) en su iPhone con un runner, usando fotos de vino de su
fototeca, y corregir lo que falle. Cuenta de pruebas (puede escribirse en ella). Runner: `~/ClaudeCode/vivino-walk/walk.py`
(pasos nuevos `tapc`, `type`, `enter`, `waitfor`), capturas en `~/ClaudeCode/vivino-walk/runs/m01…m22`.

## Recorrido hecho en el iPhone

Inicio, aiRIM, Escanear, Mis vinos, Perfil completo; búsqueda a mano y ficha entera; etiqueta desde la fototeca
(Remelluri Reserva 2017); tres botellas en una foto; una carta real de vinos por copas (21 vinos); guardar como
probado, valorar y «Mejoró con el rato»; una pregunta sugerida de aiRIM; el enlace al mapa.

Tiempos medidos: búsqueda a mano, inmediata; tres botellas, 17 s; carta de 21 vinos, 27 s.

## Fallos encontrados y corregidos en la rama (sin build todavía)

1. **Etiqueta clara, vino «no encontrado».** El teléfono leyó «REMELLURI» como «Remellor». Winerim sí propuso
   Remelluri Reserva, pero la app lo dejó plegado bajo «No vemos tu vino entre los de Winerim» y ofreció guardar
   «Remellor». Ahora una palabra larga mal leída por dos letras cuenta como la misma (`ocrNear166`), tanto al comparar
   la etiqueta con los candidatos como al buscar en la tienda; y si aun así hay dudas, los vinos que Winerim propone
   salen primero y abiertos («No estamos seguros de cuál es. ¿Es alguno de estos?») y guardar la etiqueta tal cual queda debajo.
2. **Entradas repetidas con código** («T92-Remelluri Reserva D.O Rioja», «Remelluri Reserva N269 \*\*»): ceden ante la limpia en esa búsqueda tolerante.
3. **Estilo equivocado.** A Remelluri Reserva, un tinto, la ficha le ponía «Brut Elegante». Un estilo de espumoso ya no se muestra en un vino que no lo es.
4. **Abreviaturas de carta.** «Viña Alberdi CR», «Lopez de Haro RVA.» salían «No lo hemos encontrado»; la tienda los tiene como Crianza y Reserva. CR/CZA, RVA/RSV y G.R. al final del nombre se escriben completos antes de preguntar.
5. **Espera de la carta.** La vista previa enseñaba títulos como vinos con nota («BURBUJAS ≈76–93», «TINTOS RIOJA ≈85») y dejaba el guion o el punto delante del nombre. En una carta cuyos vinos no van en mayúsculas, una línea en mayúsculas sin precio es un título; la viñeta se quita.
6. **aiRIM.** Tocar una pregunta sugerida solo la escribía en la caja; 25 s después no había respuesta. Ahora se envía al tocarla.
7. **Textos de la lista de botellas.** «Pendiente», «Identidad parcial», «Nombre y bodega sin confirmar» y «Perfil ajustado con 1 valoración para este análisis» pasan a «Sin nota todavía», «Bodega sin leer», «Toca para confirmar qué vino es» y «Basado en tu test y en tus valoraciones».

Comprobado: `check-matchrim-ux166.ts` 7/7 y el resto de comprobaciones; `tsc` limpio; simulador j02–j12 85/85,
ux166 13, ux166b 12, ux164 16, ux163 20, ux162 17, ux162b 8, ux161 7, ux159 7, ux158 16. No comprobado en el iPhone:
hace falta una build nueva.

## Encontrado y no corregido

- **Vallegarcía Syrah** (foto de tres botellas) quedó sin nota aunque la tienda lo tiene; por código la fila sí pregunta
  con solo el nombre y en el Mac la consulta lo encuentra. Sin causa confirmada: mirar en el iPhone con la build nueva.
- **El mapa sale de la app.** «Ver Rioja en el mapa» abre el navegador por defecto (en este iPhone, Brave, que pide
  su código). El mapa no admite abrirse dentro de otra página (`x-frame-options: SAMEORIGIN`), y la app no lleva
  navegador interno. Opciones: que el mapa permita incrustarse desde la app, o añadir el navegador interno en una build nativa.
- **«Elegir de galería» pide un paso de más:** iOS muestra «Fototeca / Hacer foto / Seleccionar archivo». Quitarlo exige un selector nativo de fotos.
- **Resultados de búsqueda sin miniatura** en «viña ardanza» (hueco en blanco a la izquierda); con «remelluri» sí salen.
- **Datos de Winerim (servidor):** ficha de añada 2020 con textos de «la añada 2019»; «Vinos parecidos» de Viña Ardanza
  propone un vino mexicano y una botella de 37,5 cl; entradas duplicadas con códigos; Viña Cubillo Crianza, Muga
  fermentado en barrica, Ontañón Tempranillo Blanco no están en la tienda.
- **Perfil:** «ajustados con 1 vino que has valorado» con 12 probados; «Uvas que suelen gustarte» son todas tintas mientras el estilo «que más» es un espumoso.
- **Inicio:** «Tu último escaneo · ¿Lo has probado?» sigue preguntando por un vino ya valorado desde la búsqueda.
- **Menores:** en Mis vinos, «▶ Tu perfil de gustos» con el triángulo sin estilo; valorar dice «Me encantó / No me gustó»
  en la búsqueda y «Me encanta / No va» en Mis vinos; en aiRIM la fila «Tu perfil y privacidad» queda medio tapada por la caja de texto.

## No recorrido en el iPhone

Cámara en vivo, comida y vino, el test de paladar, cartas guardadas, ajustes de cuenta, sin cobertura, giro de
pantalla y letra grande; comparación paso a paso con Vivino.

## Candidata 167 (30-nov-2026) — subida a TestFlight

- `candidate167-r1` en el commit `bafc30f`: preparación y compilación correctas; archivo `archive167-r1` firmado y verificado.
- QA nativo: r266 (añadas, normal), r270 (añadas, máxima), r268 (catálogo, normal) y r269 (catálogo, máxima) pasan a la primera.
  r267 no llegó a correr: lo paró la guarda de disco (3 GB libres). Se liberó espacio borrando intermedios de builds
  antiguas con el sí del propietario («Sí, bórralos») y se repitió. Queda anotado en `qa-artifacts/testflight167-20261130/RELEASE.json`.
- Simulador sobre el binario compile167-r1: j02–j12 85/85, ux166 13, ux166b 12, ux164 16, ux163 20, ux162 17, ux162b 8,
  ux161 7, ux159 7, ux158 16. Los dos primeros intentos de la batería fallaron en el arnés (puente de depuración caído y
  luego una opción de Node que faltaba al lanzarla), no en la app; se repitió entera.
- Subida a TestFlight el 30-nov-2026 con el sí expreso del propietario («Sí, sube la 167»): `upload167-r1`, Apple acusó recibo
  (`appleUploadAcknowledged: true`). No comprobado que ya se pueda instalar (`testFlightInstallableConfirmed: false`). Solo beta interna.
- La 167 no se ha probado todavía en el iPhone real: sus arreglos están comprobados por código y en el simulador.
