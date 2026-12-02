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
