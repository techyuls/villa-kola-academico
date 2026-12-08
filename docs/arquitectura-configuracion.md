# Arquitectura y configuración

## Recorrido

Docente → GitHub Pages (demo/portal) → opcionalmente URL `/exec` de Apps Script académico.

La demo funciona directamente en el navegador con información ficticia y almacenamiento local. No llama a servicios externos. El sistema original y el flujo n8n no se modifican.

## Conectar botón del portal

1. Publique y verifique una implementación separada de Apps Script, alimentada solo con datos de prueba.
2. Copie su URL pública terminada exactamente en `/exec`.
3. En `portal/config.js`, reemplace la cadena vacía por la URL entre comillas simples.
4. Vuelva a publicar Pages y confirme que el botón abre ese host en una nueva pestaña.
5. Antes de compartir, compruebe que la aplicación no permite acceder a la hoja real y que los permisos de despliegue son adecuados al curso.

No coloque contraseñas, tokens, IDs privados de hojas ni secretos en este archivo. Si no hay despliegue académico, conserve la URL vacía: el botón indicará que requiere configuración y el acceso a la demo local seguirá funcionando.
