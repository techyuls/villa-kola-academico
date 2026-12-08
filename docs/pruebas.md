# Tres pruebas funcionales

Ejecutadas localmente el 8 de diciembre de 2026 con Node.js 24.22.0, contra las mismas funciones de validación que usa la interfaz (`src/core.js`). Resultado: **3 de 3 PASS**.

| Caso | Entrada | Resultado observado |
|---|---|---|
| Habitual | Entrada de 3 unidades para BEB-001 en Central, con stock inicial 5 | Aceptada; existencia 5 → 8; se añadió un movimiento; el estado inicial quedó intacto. |
| Inválido | Salida de 6 unidades para BEB-001 en Central, con stock 5 | Rechazada por stock insuficiente; existencia permaneció en 5 y no se creó kardex. |
| Mejora V2 | Revisar reposición para BEB-002 en Sur (stock 2, mínimo 5, objetivo 9) y cantidad fraccionaria 1.5 | Una alerta con sugerencia de 7 unidades; entrada fraccionaria rechazada por regla de entero positivo. |

La salida exacta queda en `resultados-pruebas.json`. Para repetir, ejecute `node tests/run-tests.js` desde la raíz de la entrega. Esto verifica la lógica local y no constituye una prueba de Apps Script, Google Sheets o n8n.
