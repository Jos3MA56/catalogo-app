# Catálogo y carrito para Android

Ejemplo académico con MySQL 8.4 LTS, Express y React Native con Expo SDK 58.
La guía en los videos explica cómo instalar las herramientas, ejecutar el ejemplo y
preparar un lanzamiento de prueba interna en Google Play.

- `database/01_catalogo.sql` crea y carga el catálogo.
- `api/` expone `GET /api/productos`.
- `mobile/` muestra el catálogo y mantiene el carrito durante la sesión.
- `.github/workflows/ci.yml` automatiza la prueba unitaria y los controles de release.
- `publicar-android.yml.plantilla` se activa al preparar la versión para main.

Usa Node.js 24. Cada carpeta tiene su propio `package-lock.json`. Instala las
dependencias con `npm ci` dentro de `api` y `mobile`. Para ejecutar la prueba
unitaria, usa `npm test` dentro de `mobile`.

El catalogo consulta MySql desde Express en /api/productos
