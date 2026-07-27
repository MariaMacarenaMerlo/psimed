# PSIMED · Sitio institucional

Landing institucional desarrollada con Vue 3, Vite y Tailwind CSS.

## Desarrollo local

1. Instalá las dependencias con `npm install`.
2. Ejecutá `npm run dev`.

## Build y SEO

El build genera HTML prerenderizado para la portada y la página 404. Para que
las etiquetas canónicas, Open Graph, `sitemap.xml` y la referencia al sitemap
en `robots.txt` usen el dominio definitivo, configurá la URL pública antes de
compilar:

```bash
VITE_SITE_URL=https://www.tudominio.com.ar npm run build
```

La URL debe usar HTTPS y no debe terminar con una barra.
