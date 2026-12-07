# Matchrim: propuestas de servidor pendientes (7-dic-2026)

Nada de esto está aplicado. Cada una necesita el OK de Goiko, y otro OK justo antes de desplegar.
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
