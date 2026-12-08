# Historial de desarrollo

## V1 — Inventario de consulta

Prompt utilizado en esta sesión: «Construye una demostración logística académica en español, aislada de producción, usando únicamente datos sintéticos. Incluye indicadores básicos, una tabla filtrable de existencias por SKU y almacén y estados normal/bajo/agotado. No inventes conexiones ni credenciales.»

Resultado guardado en `history/v1/`: catálogo de muestra, tres indicadores y búsqueda de productos. No podía registrar movimientos, mantener un kardex ni explicar una sugerencia de reposición. La captura funcional puede regenerarse abriendo ese `index.html`.

## V2 — Movimiento validado y trazable

Prompt de mejora utilizado: «Sobre V1, agrega flujo de entrada/salida con SKU y almacén, valida cantidad entera positiva y existencia suficiente antes de una salida, conserva el kardex en el navegador, actualiza los indicadores y la reposición en el mismo estado, añade exportación CSV y mensajes claros. Mantén el aislamiento y no conectes producción.»

Mejora verificable en `src/core.js` y `src/app.js`: función `validateMovement`, aplicación inmutable de `applyMovement`, rechazo de stock negativo, registro del movimiento, cálculo de reposición a stock objetivo, exportación CSV y persistencia local. Las pruebas automatizadas en `tests/run-tests.js` comprueban tanto rechazo sin cambios como el efecto registrado.

## Alcance de la evidencia

Las dos versiones y estos prompts se crearon y registraron en esta conversación con Codex. Esto demuestra una iteración documentada del desarrollo, pero no sustituye una grabación del IDE, una captura del historial del producto ni una verificación por parte del docente. No se afirma ejecución de pruebas dentro de Google Apps Script o n8n.
