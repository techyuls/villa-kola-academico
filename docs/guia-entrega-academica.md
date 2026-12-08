# Guía de entrega académica: Villa Kola Logistics 360

## Decisión de publicación

**Modalidad elegida:** repositorio de código en GitHub y aplicación estática en GitHub Pages. El repositorio y el sitio ya están publicados. **Vercel no se usa:** no es necesario para esta demo estática.

## Qué va a cada lugar

| Lugar | Qué subir o compartir | Estado |
|---|---|---|
| Repositorio GitHub | Código de la aplicación, portal, datos sintéticos, pruebas, documentos y commits V1/V2. | Publicado en `techyuls/villa-kola-academico`. |
| GitHub Pages | La raíz del repositorio publica la demo (`index.html`). El portal está en `/portal/`. | Publicado y verificado; ambos enlaces abren. |
| Vercel | Nada. No se requiere para esta modalidad. | No usado. |
| Aula virtual | URL pública de GitHub Pages, URL del repositorio, ficha PDF y captura real de la aplicación. Se puede adjuntar también el ZIP como respaldo. | Enlaces disponibles; falta adjuntar la captura PNG de la aplicación. |
| Google Apps Script | Solo una implementación académica independiente, si se prepara y autoriza. La URL debe terminar en `/exec`. | Sin URL; el botón del portal queda desactivado. |

## Enlaces publicados y alcance de Apps Script

El repositorio y GitHub Pages ya están publicados en los enlaces siguientes. No necesita crear otro repositorio ni configurar Vercel. Si existe y está autorizada una implementación académica de Apps Script, coloque su URL `/exec` en `portal/config.js` y vuelva a publicar. Sin URL, el botón permanece desactivado.

No suba el Excel original, el RAR original ni el JSON original de n8n. El flujo n8n contiene referencias de credenciales y una URL de Apps Script; la demo no necesita esos datos.

## 1. Aplicación, usuario objetivo y problema

**Nombre:** Villa Kola Logistics 360, versión académica.

**Usuario objetivo:** estudiante/docente que evalúa una solución logística y personal de almacén que necesita consultar existencias y registrar movimientos.

**Problema:** detectar tarde un faltante y no tener un registro claro de cómo cambió el inventario dificulta decidir qué reponer y verificar entradas o salidas.

**Solución:** demo web con productos y almacenes ficticios, indicadores, filtros, estados normal/bajo/agotado, sugerencia de reposición al stock objetivo, validación de entradas/salidas, kardex y exportación CSV. Los cambios quedan solo en el almacenamiento local del navegador; no se conecta a la operación real.

## 2. Enlaces que deben entregarse

- **Repositorio GitHub:** https://github.com/techyuls/villa-kola-academico
- **Aplicación GitHub Pages:** https://techyuls.github.io/villa-kola-academico/
- **Portal GitHub Pages:** https://techyuls.github.io/villa-kola-academico/portal/
- **Vercel:** no aplica a la modalidad elegida.
- **Apps Script académico `/exec`:** no disponible. No inventar URL. Si no se despliega una copia aislada, entregar la demo de Pages y dejar desactivado el botón del portal.

## 3. Prompts y cambio entre versiones

Los prompts siguientes se registraron en el desarrollo de esta sesión con Codex. El historial Git local conserva V1 y V2.

**Prompt inicial, V1:** «Construye una demostración logística académica en español, aislada de producción, usando únicamente datos sintéticos. Incluye indicadores básicos, una tabla filtrable de existencias por SKU y almacén y estados normal/bajo/agotado. No inventes conexiones ni credenciales.»

**Instrucción de mejora, V2:** «Sobre V1, agrega flujo de entrada/salida con SKU y almacén, valida cantidad entera positiva y existencia suficiente antes de una salida, conserva el kardex en el navegador, actualiza los indicadores y la reposición en el mismo estado, añade exportación CSV y mensajes claros. Mantén el aislamiento y no conectes producción.»

**Qué cambió:** V1 era de consulta. V2 permite registrar entradas/salidas, bloquea una salida mayor que el stock, registra el movimiento, actualiza indicadores/alertas y permite exportar CSV. La mejora se comprueba en `src/core.js`, `src/app.js` y `tests/run-tests.js`.

## 4. Tres pruebas y captura de la función principal

Las pruebas locales se ejecutaron con Node.js 24.22.0 el 8 de diciembre de 2026; pasaron 3 de 3. No son pruebas de Apps Script ni de n8n.

| Tipo | Entrada | Resultado observado |
|---|---|---|
| Habitual | Registrar entrada de 3 unidades para `BEB-001` en Central; saldo inicial de prueba 5. | Aceptada. El saldo pasa de 5 a 8, se agrega un movimiento y el estado inicial no se altera. |
| Inválida | Registrar salida de 6 para `BEB-001` con saldo 5. | Rechazada por stock insuficiente. El saldo sigue en 5 y no se agrega movimiento. |
| Mejora V2 | `BEB-002` en Sur tiene saldo 2, mínimo 5 y objetivo 9; probar además una cantidad 1.5. | Aparece alerta para reponer 7 unidades; 1.5 se rechaza porque la cantidad debe ser entera. |

El resultado está en `docs/resultados-pruebas.json`; para repetirlo, ejecutar `node tests/run-tests.js` en la carpeta del proyecto.

**Evidencia verificada en la aplicación publicada:** se registró una entrada sintética de 3 unidades para `BEB-001` en Central; el saldo visible cambió de 48 a 51 y se agregó el movimiento al kardex. Falta guardar esa vista como `docs/captura-app.png`, añadirla al repositorio y adjuntarla en el aula virtual. No use una imagen conceptual como evidencia.

## Lista final antes de enviar al docente

- [x] Repositorio GitHub creado y accesible para el docente.
- [x] GitHub Pages publicado; enlaces reales escritos en esta guía.
- [ ] Captura real `docs/captura-app.png` agregada al repo y al aula.
- [ ] Ficha académica PDF de dos páginas adjunta.
- [ ] ZIP entregado como respaldo si el aula acepta archivos.
- [ ] Verificado que no se subieron Excel original, RAR, JSON n8n, credenciales ni datos reales.
- [ ] Si se ofrece acceso Apps Script, comprobado que es una implementación académica aislada y que la URL termina en `/exec`.
