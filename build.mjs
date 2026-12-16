// Arma el sitio completo en la carpeta dist/ (Vercel lo ejecuta solo en cada publicación).
// Uso local:  node build.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const R = require('./public/js/render.js');
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync('public/js/datos.js', 'utf8'), sandbox);
const D = sandbox.window.WS_DATOS;
const C = D.config;
const SITIO = C.sitio.replace(/\/$/, '');
const ahora = Date.now();
const esc = R.esc;
const real = (t) => t && !String(t).trim().startsWith('[');

fs.rmSync('dist', { recursive: true, force: true });
fs.cpSync('public', 'dist', { recursive: true });

const NAV = [['noticias', 'Noticias'], ['entrevistas', 'Entrevistas'], ['eventos', 'Eventos'], ['river', 'River']];
const nav = (act) => NAV.map(([k, n]) => `<a href="/${k}.html"${k === act ? ' aria-current="page"' : ''}>${n}</a>`).join('');

function pagina({ ruta, titulo, desc, pag, act, cuerpo, ld = [], tipo = 'website' }) {
  const url = SITIO + ruta;
  const robots = C.indexar ? 'index,follow' : 'noindex,nofollow';
  const ldTxt = ld.map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n');
  const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="${robots}">
<link rel="canonical" href="${url}">
<meta property="og:site_name" content="WABI SABI POKER">
<meta property="og:locale" content="es_UY">
<meta property="og:type" content="${tipo}">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITIO}/img/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="WABI SABI POKER, blog de poker de María">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0f5a73">
<link rel="icon" href="/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Stardos+Stencil:wght@700&family=Inter:wght@400;600&display=swap">
<link rel="stylesheet" href="/css/styles.css">
${ldTxt}
</head>
<body data-pagina="${pag}">
<a class="saltar" href="#contenido">Saltar al contenido</a>
<header class="wrap top">
  <a class="logo" href="/index.html"><img src="/img/logo.svg" width="422" height="96" alt="WABI SABI POKER, inicio"></a>
  <nav aria-label="Secciones">${nav(act)}</nav>
</header>
<div id="contenido">
${cuerpo}
</div>
<footer><div class="wrap"><img class="logo-pie" src="/img/logo.svg" width="211" height="48" alt="WABI SABI POKER"><a href="https://www.instagram.com/${C.instagram}" target="_blank" rel="noopener">@${C.instagram}</a></div></footer>
<script src="/js/datos.js"></script>
<script src="/js/render.js"></script>
<script src="/js/app.js"></script>
</body>
</html>
`;
  const out = path.join('dist', ruta);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
}

const autor = { '@type': 'Person', name: C.autora, sameAs: [`https://www.instagram.com/${C.instagram}`] };
const sitioLD = { '@context': 'https://schema.org', '@type': 'WebSite', name: 'WABI SABI POKER', url: SITIO + '/', inLanguage: 'es', author: autor };
const urls = ['/'];

/* Portada */
const h = R.hero(D, ahora);
pagina({
  ruta: '/index.html', pag: 'inicio',
  titulo: 'WABI SABI POKER · Blog de poker de María',
  desc: 'Noticias de poker, entrevistas y eventos para seguir, y River, la sección libre de María (MER) desde Uruguay.',
  ld: [sitioLD],
  cuerpo: `<h1 class="solo-lectores">WABI SABI POKER, el blog de poker de María</h1>
<section class="hero" id="hero">
  <div class="wrap hero-inner">
    <div class="hero-col">
      <span class="chip" id="hero-chip">${esc(h.chip)}</span>
      <h2 class="hero-titulo" id="hero-titulo">${esc(h.titulo)}</h2>
    </div>
    <div class="hero-col hero-text">
      <span class="hero-meta" id="hero-meta">${esc(h.meta)}</span>
      <p id="hero-desc">${esc(h.desc)}</p>
      <a class="boton" href="/eventos.html">Ver calendario de eventos →</a>
    </div>
  </div>
  <div class="hero-stage">
    <svg viewBox="0 0 1280 550" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Mapamundi con lupas sobre los eventos en vivo y el próximo evento"><image href="/img/mapa.svg" width="1280" height="550"/></svg>
    <svg viewBox="0 0 1280 550" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs><clipPath id="lupaClip"><circle r="92"/></clipPath><clipPath id="lupaLive"><circle r="44"/></clipPath></defs>
      <g id="lupas">${h.lupas}</g>
    </svg>
  </div>
</section>
<div class="palos" aria-hidden="true">
  <svg width="34" height="34" viewBox="0 0 24 24"><path fill="#b30f0f" d="M12 21s-8-5.3-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.7-8 11-8 11z"/></svg><i></i>
  <svg width="34" height="34" viewBox="0 0 24 24"><path fill="#141312" d="M12 2C9 7 4 9.5 4 13.5a4 4 0 0 0 7 2.6c-.2 2-1 3.4-2.5 4.9h7c-1.5-1.5-2.3-2.9-2.5-4.9a4 4 0 0 0 7-2.6C20 9.5 15 7 12 2z"/></svg><i></i>
  <svg width="34" height="34" viewBox="0 0 24 24"><path fill="#b30f0f" d="M12 21s-8-5.3-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.7-8 11-8 11z"/></svg>
</div>
<main class="wrap">
  <div class="secciones" id="secciones">${R.secciones(D, ahora)}</div>
  <section class="kognit">
    <b>KOGNIT</b>
    <span>Mente y rendimiento para jugadores: la app en la que estoy trabajando.</span>
    <a href="https://kognit.in" target="_blank" rel="noopener">Conocer Kognit →</a>
  </section>
  <section class="salas">
    <h2>Salas de poker que recomiendo</h2>
    <div class="salas-links">${(D.salas || []).map((x) => `<a href="${R.esc(x.url)}" target="_blank" rel="sponsored noopener" aria-label="${R.esc(x.nombre)}"${x.fondo ? ` class="con-logo" style="background:${R.esc(x.fondo)}"` : ''}>${x.logo ? `<img src="${R.esc(x.logo)}" alt="" height="30">` : ''}${x.texto || !x.logo ? `<span>${R.esc(x.texto || x.nombre)}</span>` : ''}</a>`).join('')}</div>
    <div class="cinta" role="note"><div class="cinta-pista"><span>SOLO MAYORES DE 18 · JUGÁ CON RESPONSABILIDAD · ENLACES DE REFERIDO · </span><span aria-hidden="true">SOLO MAYORES DE 18 · JUGÁ CON RESPONSABILIDAD · ENLACES DE REFERIDO · </span></div></div>
  </section>
</main>`
});

/* Secciones */
const LEY = '<div class="leyenda"><span class="estado vivo"><span class="punto ws-blink"></span>EN VIVO AHORA</span><span class="estado prox">PRÓXIMO EN VIVO</span><span class="estado prog en-fondo">PROGRAMADO</span></div>';
function seccion(clave, nombre, sub, lista, extra = '', ld = []) {
  urls.push(`/${clave}.html`);
  pagina({
    ruta: `/${clave}.html`, pag: clave, act: clave,
    titulo: `${nombre} · WABI SABI POKER`, desc: sub, ld,
    cuerpo: `<section class="titulo-pagina"><div class="wrap"><h1>${nombre}</h1><p>${sub}</p>${extra}</div></section>
<main class="wrap"><div class="lista" id="lista">${lista}</div></main>`
  });
}
const eventosLD = D.eventos.filter((e) => real(e.nombre)).map((e) => ({
  '@context': 'https://schema.org', '@type': 'Event', name: e.nombre,
  startDate: e.inicio, ...(e.fin ? { endDate: e.fin } : {}),
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  location: { '@type': 'Place', name: e.ciudad, address: { '@type': 'PostalAddress', addressLocality: e.ciudad, addressCountry: e.pais } },
  ...(e.descripcion ? { description: e.descripcion } : {}), ...(e.link ? { url: e.link } : {})
}));
seccion('eventos', 'Eventos', 'Calendario de torneos de poker en vivo: WPT, EPT, Circuito Argentino y Enjoy Poker Tour, con fechas, ciudad y sede de cada evento.', R.eventos(D, ahora), LEY, eventosLD);
seccion('noticias', 'Noticias', 'Noticias de poker contadas por María: resultados, torneos y momentos clave de las mesas, con fuentes citadas y mirada propia.', R.notas(D.noticias, 'NOTICIA'));
seccion('entrevistas', 'Entrevistas', 'Entrevistas a jugadores y gente del ambiente del poker: la serie Personas detrás de las cartas, historias de adentro y afuera de la mesa.', R.notas(D.entrevistas, 'ENTREVISTA'));
seccion('river', 'River', 'River: la sección libre de María (MER) sobre poker, mente y todo lo que se le cruza entre mano y mano.', R.notas(D.river, 'LIBRE'));

/* Notas individuales: notas/*.html (primera línea: datos de la nota en JSON) */
fs.mkdirSync('notas', { recursive: true });
for (const f of fs.readdirSync('notas').filter((x) => x.endsWith('.html'))) {
  const txt = fs.readFileSync(path.join('notas', f), 'utf8');
  const m = txt.match(/^<!--(\{.*?\})-->\s*/s);
  const meta = m ? JSON.parse(m[1]) : { titulo: f, descripcion: '' };
  const cuerpo = m ? txt.slice(m[0].length) : txt;
  const ruta = '/notas/' + f;
  urls.push(ruta);
  const fm = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(meta.fecha || '');
  const ld = [{
    '@context': 'https://schema.org', '@type': 'Article', headline: meta.titulo, description: meta.descripcion,
    inLanguage: 'es', author: autor, image: SITIO + '/img/og.png', mainEntityOfPage: SITIO + ruta,
    ...(fm ? { datePublished: `${fm[3]}-${fm[2]}-${fm[1]}` } : {})
  }];
  pagina({ ruta, titulo: `${meta.titulo} · ${meta.seccion ? meta.seccion.toUpperCase() + ' · ' : ''}WABI SABI POKER`, desc: meta.descripcion, pag: 'nota', act: meta.seccion, cuerpo, ld, tipo: 'article' });
}

/* robots.txt y sitemap.xml */
if (C.indexar) {
  fs.writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITIO}/sitemap.xml\n`);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((u) => `  <url><loc>${SITIO}${u === '/' ? '/' : u}</loc></url>`).join('\n') + '\n</urlset>\n';
  fs.writeFileSync('dist/sitemap.xml', xml);
} else {
  fs.writeFileSync('dist/robots.txt', 'User-agent: *\nDisallow: /\n');
}
console.log(`Sitio armado en dist/ (${urls.length} páginas, indexar: ${C.indexar})`);
