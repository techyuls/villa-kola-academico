# Villa Kola Logistics 360 — versión académica

Demo web estática y aislada para presentar conceptos de control de inventario, reposición y trazabilidad. Se construyó tomando como referencia los nombres de columnas de la hoja compartida; no contiene filas, usuarios, ubicaciones reales ni integraciones de producción.

## Abrir la demostración

Abra `index.html` desde el explorador de archivos o publique la carpeta del repositorio con GitHub Pages. No requiere instalación, servidor, claves ni inicio de sesión. Los cambios se guardan únicamente en el almacenamiento local del navegador; use **Restablecer demo** para volver a los datos sintéticos.

## Componentes

- `src/`: aplicación estática con resumen, filtros, estado de existencias, reposición sugerida, registro de entrada/salida validado, kardex y exportación CSV.
- `portal/`: portada de acceso. El botón a Apps Script permanece desactivado hasta configurar una URL académica autorizada terminada en `/exec`. La portada no pide ni maneja contraseñas.
- `data/`: ejemplos enteramente sintéticos, con las columnas derivadas del esquema observado en `PRODUCTOS`, `ALMACENES`, `MOVIMIENTOS` y `ALERTAS`.
- `history/v1/`: versión inicial de solo consulta y prompts registrados para comparar V1 con V2.
- `docs/`: auditoría de los archivos recibidos, pruebas, arquitectura y ficha académica.

## Repositorio y publicación web

El repositorio académico separado es [techyuls/villa-kola-academico](https://github.com/techyuls/villa-kola-academico). Para publicar el portal con GitHub Pages, abra **Settings → Pages → Deploy from a branch**, seleccione `main` y `/ (root)`. La demo se abrirá en la raíz del sitio y el portal en `/portal/` cuando Pages termine de desplegar.

No se configuró Vercel ni se inventó un enlace de sitio publicado. Si existe y está autorizada una implementación académica de Apps Script, coloque su URL `/exec` en `portal/config.js` y vuelva a publicar. Sin URL, el botón permanece desactivado de forma intencional.

No publique el Excel original, el RAR recibido ni el JSON de n8n original. El archivo de n8n hace referencia a credenciales y a un despliegue de Apps Script; este paquete conserva solo una descripción de alto nivel. Los archivos Apps Script del RAR recibidos tienen tamaño cero, por lo que no permiten auditar ni reutilizar su código.

## Validar las tres pruebas documentadas

Con Node.js instalado, ejecute `node tests/run-tests.js`. El script imprime los tres resultados y guarda `docs/resultados-pruebas.json`. `docs/pruebas.md` explica entradas, resultados esperados y observados.

## Alcance y límites

Esta entrega es una demostración de interfaz independiente. No llama a Google Sheets, Apps Script, n8n, Telegram, correo, Calendar ni proveedores de IA. No simula autenticación. Para una prueba en vivo se necesita una implementación académica aislada, su URL `/exec` y credenciales de servicio configuradas fuera del repositorio.

## Historial V1 y V2

El historial local registra V1 (consulta de inventario) y V2 (movimientos validados, reposición y mejora de la demostración). `history/v1/` conserva el código de la primera versión y `docs/historial-prompts.md` documenta los prompts y el cambio verificable. `docs/git-history.txt` registra los commits locales reales; el ZIP incluye los códigos V1/V2 y los prompts, sin la carpeta interna de Git.

## Paquete para la tarea

La guía separa qué subir a GitHub Pages y qué adjuntar en el aula virtual. Revise `docs/guia-entrega-academica.pdf` (para entregar) o `docs/guia-entrega-academica.docx` (editable), y la versión Markdown dentro de `docs/`.
