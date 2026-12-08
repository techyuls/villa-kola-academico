# Auditoría de los adjuntos

**Revisión realizada:** 8 de diciembre de 2026. Se revisaron localmente el libro Excel compartido, el RAR de Apps Script y el JSON n8n adicional. El análisis separa el esquema de los datos y no copia registros reales a la demo.

## Libro Excel

El libro contiene 28 hojas. Los encabezados muestran un sistema logístico estructurado, con:

- catálogo (`PRODUCTOS`: SKU, categoría, unidad, stock mínimo/objetivo, plazo, proveedor y estado);
- sedes y almacenes (`SEDES`, `ALMACENES`);
- lotes y vencimientos (`LOTES`);
- kardex (`MOVIMIENTOS`: tipo, SKU, lote, origen/destino, cantidad, costo, referencia y responsable);
- compras, órdenes, proveedores, producción y recetas;
- tareas y plan logístico;
- bitácora (`AUDITORIA`), ejecuciones, alertas, cola n8n, reportes y memoria del asistente;
- usuarios con roles y un campo `password_hash`.

Este esquema respalda una función concreta para la demo: existencias por almacén, umbrales mínimos, movimientos y alertas de reposición. Las filas, nombres personales, contactos, RUC, hash de contraseñas, costos y datos empresariales no se reutilizaron. Los registros del demo fueron escritos de cero.

## Código Apps Script dentro del RAR

El RAR enumera siete archivos (`appsscript.json`, cinco archivos `.gs`, `Index.html` y una migración). Todos aparecen con longitud **0 bytes** en el listado verificable del archivo. No fue posible leer ni auditar lógica, credenciales, validaciones o integración Apps Script desde este adjunto. La hoja contiene el esquema, pero no sustituye el código.

## Flujo n8n JSON

El JSON sí es legible y declara 244 nodos: 69 nodos de código, 51 condiciones, 45 herramientas HTTP, 20 solicitudes HTTP, además de rutas de agentes de IA, Telegram, Calendar, Gmail, tareas, compras, reportes, PDF y voz. Incluye cuatro disparadores programados, entradas Telegram y webhook, un disparador de subflujo y rutas de coordinación con OpenAI, Gemini y Ollama. El archivo declara el flujo como activo.

El export no incluye definiciones de credenciales, pero contiene **92 referencias a credenciales**, una URL de despliegue Apps Script y direcciones de correo. No se inspeccionaron ni ejecutaron servicios externos, no se validó conectividad, no se abrió el endpoint ni se generó un PDF/audio en vivo. El nombre del archivo y la configuración de nodos no demuestran una ejecución real. Por estas referencias, el JSON original no se copia al repositorio/ZIP.

## Decisión académica

Se entrega una web estática con datos sintéticos, sin conexión a producción, Apps Script, Sheets ni n8n. Permite demostrar una parte verificable del proceso logístico (consulta, mínimo/reposición y kardex). El portal ofrece un botón a `/exec`, pero queda desactivado hasta que se configure una implementación **académica autorizada**. No se inventa URL ni se reciben contraseñas en GitHub Pages.

Para auditar/reutilizar Apps Script y desplegar un backend de prueba hace falta un RAR con archivos no vacíos y una URL `/exec` académica, desplegada con acceso apropiado. Para acreditar el funcionamiento real de n8n hacen falta registros de ejecución, separados de este JSON exportado.

