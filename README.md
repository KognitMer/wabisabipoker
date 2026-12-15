# WABI SABI · POKER

Sitio estático. Vercel lo arma solo en cada publicación con `node build.mjs`
(la carpeta `dist/` se genera sola y no se sube a GitHub).

## Qué editar
- `public/js/datos.js`: configuración, eventos, noticias, entrevistas y notas de River. Es el archivo del día a día.
  - `config.sitio`: la dirección pública. Cuando compres el dominio, cambiala acá.
  - `config.indexar`: está en `false` (Google NO muestra el sitio). Cuando tengas contenido real, ponelo en `true`.
- `notas/`: cada nota es un archivo `.html`. Para una nueva, copiá `hola-soy-maria.html`, cambiá el texto y la primera línea
  (título, descripción, fecha `DD/MM/AAAA`), y agregala en `datos.js` con su `url` (`/notas/nombre.html`).
- `public/img/`: `logo.svg` (logo), `maria.jpg` (foto), `og.png` (imagen al compartir el enlace), `mapa.svg`.

## Publicar
1. Subí todo esto a un repositorio de GitHub.
2. Vercel → Add New → Project → elegí el repositorio → Deploy (no hace falta cambiar nada).
3. Cada cambio que subas a GitHub se publica solo.

## Google
Con `indexar: true` el sitio genera `sitemap.xml`, `robots.txt` y datos estructurados de eventos y notas.
Después, en Google Search Console, agregá el sitio y enviá `/sitemap.xml`.
Nota: los eventos de ejemplo (nombre entre corchetes) no se informan a Google.

## Probar en tu computadora
`node build.mjs` y abrí la carpeta `dist/` con un servidor local (por ejemplo `npx serve dist`).
