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
vm.runInNewContext(fs.readFileSync('public/js/idiomas.js', 'utf8'), sandbox);
const D = sandbox.window.WS_DATOS;
const I = sandbox.window.WS_I18N;
const LANGS = ['es', 'en', 'fr', 'pt'];
const X = {}; for (const l of LANGS) X[l] = R.ctx(I, l);
const SECC = ['noticias', 'entrevistas', 'eventos', 'river'];
const C = D.config;
const SITIO = C.sitio.replace(/\/$/, '');
const ahora = Date.now();
const esc = R.esc;
const real = (t) => t && !String(t).trim().startsWith('[');

fs.rmSync('dist', { recursive: true, force: true });
fs.cpSync('public', 'dist', { recursive: true });

/* Notas traducidas: cada archivo notas/<idioma>/*.html se registra solo (título para las listas),
   también en el js que usa el navegador. */
const leerNota = (archivo) => {
  const txt = fs.readFileSync(archivo, 'utf8');
  const m = txt.match(/^<!--(\{.*?\})-->\s*/s);
  return { meta: m ? JSON.parse(m[1]) : { titulo: path.basename(archivo), descripcion: '' }, cuerpo: m ? txt.slice(m[0].length) : txt };
};
const archivos = (lg) => {
  const dir = lg === 'es' ? 'notas' : path.join('notas', lg);
  return fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.html')) : [];
};
let extraJs = '';
for (const l of ['en', 'fr', 'pt']) {
  for (const f of archivos(l)) I[l].notas['/notas/' + f] = { titulo: leerNota(path.join('notas', l, f)).meta.titulo };
  extraJs += `\nwindow.WS_I18N.${l}.notas = ${JSON.stringify(I[l].notas)};`;
}
fs.appendFileSync('dist/js/idiomas.js', extraJs + '\n');

const nav = (lg, act, alts, fallback) => {
  const u = X[lg].ui, pre = X[lg].pre;
  const links = SECC.map((k) => `<a href="${pre}/${k}.html"${k === act ? ' aria-current="page"' : ''}>${esc(u.nav[k])}</a>`).join('');
  const globo = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c2.6 2.6 4 5.9 4 9.5s-1.4 6.9-4 9.5c-2.6-2.6-4-5.9-4-9.5s1.4-6.9 4-9.5z"/></svg>';
  const items = LANGS.map((l) => {
    const href = alts[l] || fallback(l);
    return `<li><a href="${href}" lang="${l}" hreflang="${l}"${l === lg ? ' aria-current="true"' : ''}>${esc(I[l].nombre)}</a></li>`;
  }).join('');
  return `${links}<details class="idioma"><summary aria-label="${esc(u.langLabel)}: ${esc(I[lg].nombre)}">${globo}<span>${lg.toUpperCase()}</span></summary><ul>${items}</ul></details>`;
};

/* ruta: dirección sin idioma (ej. /index.html). alts: { idioma: dirección } de las versiones que existen. */
function pagina({ lg = 'es', ruta, titulo, desc, pag, act, cuerpo, ld = [], tipo = 'website', alts, seccion }) {
  const x = X[lg], u = x.ui;
  alts = alts || Object.fromEntries(LANGS.map((l) => [l, X[l].pre + ruta]));
  const url = SITIO + (alts[lg] || x.pre + ruta);
  const robots = C.indexar ? 'index,follow' : 'noindex,nofollow';
  const ldTxt = ld.map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n');
  const hreflangs = Object.entries(alts).map(([l, h]) => `<link rel="alternate" hreflang="${l}" href="${SITIO}${h}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${SITIO}${alts.es || Object.values(alts)[0]}">`;
  const fallback = (l) => X[l].pre + (seccion ? `/${seccion}.html` : '/index.html');
  const html = `<!doctype html>
<html lang="${lg}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="${robots}">
<link rel="canonical" href="${url}">
${hreflangs}
<meta property="og:site_name" content="WABI SABI POKER">
<meta property="og:locale" content="${I[lg].og}">
<meta property="og:type" content="${tipo}">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITIO}/img/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="WABI SABI POKER">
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
<a class="saltar" href="#contenido">${esc(u.skip)}</a>
<header class="wrap top">
  <a class="logo" href="${x.pre}/index.html"><img src="/img/logo.svg" width="422" height="96" alt="${esc(u.logoAlt)}"></a>
  <nav aria-label="${esc(u.navLabel)}">${nav(lg, act, alts, fallback)}</nav>
</header>
<div id="contenido">
${cuerpo}
</div>
<footer><div class="wrap"><img class="logo-pie" src="/img/logo.svg" width="211" height="48" alt="WABI SABI POKER"><a href="https://www.instagram.com/${C.instagram}" target="_blank" rel="noopener">@${C.instagram}</a></div></footer>
<script src="/js/datos.js"></script>
<script src="/js/idiomas.js"></script>
<script src="/js/render.js"></script>
<script src="/js/app.js"></script>
</body>
</html>
`;
  const out = path.join('dist', alts[lg] || x.pre + ruta);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
}

const autor = { '@type': 'Person', name: C.autora, sameAs: [`https://www.instagram.com/${C.instagram}`] };
const sitioLD = (lg) => ({ '@context': 'https://schema.org', '@type': 'WebSite', name: 'WABI SABI POKER', url: SITIO + X[lg].pre + '/', inLanguage: lg, author: autor });
const urls = [];
const PALOS = `<div class="palos" aria-hidden="true">
  <svg width="34" height="34" viewBox="0 0 24 24"><path fill="#b30f0f" d="M12 21s-8-5.3-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.7-8 11-8 11z"/></svg><i></i>
  <svg width="34" height="34" viewBox="0 0 24 24"><path fill="#141312" d="M12 2C9 7 4 9.5 4 13.5a4 4 0 0 0 7 2.6c-.2 2-1 3.4-2.5 4.9h7c-1.5-1.5-2.3-2.9-2.5-4.9a4 4 0 0 0 7-2.6C20 9.5 15 7 12 2z"/></svg><i></i>
  <svg width="34" height="34" viewBox="0 0 24 24"><path fill="#b30f0f" d="M12 21s-8-5.3-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.7-8 11-8 11z"/></svg>
</div>`;

/* Portada */
for (const lg of LANGS) {
  const x = X[lg], u = x.ui, h = R.hero(D, ahora, x);
  urls.push(x.pre + '/index.html');
  pagina({
    lg, ruta: '/index.html', pag: 'inicio',
    titulo: u.home.titulo, desc: u.home.desc, ld: [sitioLD(lg)],
    cuerpo: `<h1 class="solo-lectores">${esc(u.home.h1)}</h1>
<section class="hero" id="hero">
  <div class="wrap hero-inner">
    <div class="hero-col">
      <span class="chip" id="hero-chip">${esc(h.chip)}</span>
      <h2 class="hero-titulo" id="hero-titulo">${esc(h.titulo)}</h2>
    </div>
    <div class="hero-col hero-text">
      <span class="hero-meta" id="hero-meta">${esc(h.meta)}</span>
      <p id="hero-desc">${esc(h.desc)}</p>
      <a class="boton" href="${x.pre}/eventos.html">${esc(u.btnCal)}</a>
    </div>
  </div>
  <div class="hero-stage">
    <svg viewBox="0 0 1280 550" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${esc(u.mapAria)}"><image href="/img/mapa.svg" width="1280" height="550"/></svg>
    <svg viewBox="0 0 1280 550" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs><clipPath id="lupaClip"><circle r="92"/></clipPath><clipPath id="lupaLive"><circle r="44"/></clipPath></defs>
      <g id="lupas">${h.lupas}</g>
    </svg>
  </div>
</section>
${PALOS}
<main class="wrap">
  <div class="secciones" id="secciones">${R.secciones(D, ahora, x)}</div>
  <section class="kognit">
    <div class="kognit-marca"><img src="/img/kognit-claro.png" width="154" height="40" alt="Kognit"></div>
    <span>${esc(u.kognit.texto)}</span>
    <a href="https://kognit.in" target="_blank" rel="noopener">${esc(u.kognit.link)}</a>
  </section>
  <section class="salas">
    <h2>${esc(u.salas.h2)}</h2>
    <div class="salas-links">${(D.salas || []).map((s) => `<a href="${R.esc(s.url)}" target="_blank" rel="sponsored noopener" aria-label="${R.esc(s.nombre)}"${s.fondo ? ` class="con-logo" style="background:${R.esc(s.fondo)}"` : ''}>${s.logo ? `<img src="${R.esc(s.logo)}" alt="" height="30">` : ''}${s.texto || !s.logo ? `<span>${R.esc(s.texto || s.nombre)}</span>` : ''}</a>`).join('')}</div>
    <div class="cinta" role="note"><div class="cinta-pista"><span>${esc(u.salas.cinta)}</span><span aria-hidden="true">${esc(u.salas.cinta)}</span></div></div>
  </section>
</main>`
  });
}

/* Secciones */
const eventosLD = (lg) => D.eventos.filter((e) => real(e.nombre)).map((e) => {
  const x = X[lg], t = x.ev(e);
  return {
    '@context': 'https://schema.org', '@type': 'Event', name: t.nombre,
    startDate: e.inicio, ...(e.fin ? { endDate: e.fin } : {}),
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: { '@type': 'Place', name: x.ciudad(e.ciudad), address: { '@type': 'PostalAddress', addressLocality: x.ciudad(e.ciudad), addressCountry: x.pais(e.pais) } },
    ...(t.descripcion ? { description: t.descripcion } : {}), ...(e.link ? { url: e.link } : {})
  };
});
const leyenda = (u) => `<div class="leyenda"><span class="estado vivo"><span class="punto ws-blink"></span>${esc(u.estados.vivo)}</span><span class="estado prox">${esc(u.estados.prox)}</span><span class="estado prog en-fondo">${esc(u.estados.prog)}</span></div>`;
const LISTAS = { noticias: D.noticias, entrevistas: D.entrevistas, river: D.river };
for (const lg of LANGS) {
  const x = X[lg], u = x.ui;
  for (const k of SECC) {
    const S = u.secs[k];
    urls.push(`${x.pre}/${k}.html`);
    const lista = k === 'eventos' ? R.eventos(D, ahora, x) : R.notas(LISTAS[k], u.tag[k], x);
    pagina({
      lg, ruta: `/${k}.html`, pag: k, act: k, seccion: k,
      titulo: `${S.n} · WABI SABI POKER`, desc: S.desc, ld: k === 'eventos' ? eventosLD(lg) : [],
      cuerpo: `<section class="titulo-pagina"><div class="wrap"><h1>${esc(S.n)}</h1><p>${esc(S.desc)}</p>${k === 'eventos' ? leyenda(u) : ''}</div></section>
<main class="wrap"><div class="lista" id="lista">${lista}</div></main>`
    });
  }
}

/* Notas individuales: notas/*.html (español) y notas/<idioma>/*.html (traducidas).
   La primera línea de cada archivo trae sus datos en JSON. */
fs.mkdirSync('notas', { recursive: true });
const hay = {}; // hay[slug] = idiomas con esa nota
for (const lg of LANGS) for (const f of archivos(lg)) (hay[f] = hay[f] || []).push(lg);
for (const [f, ls] of Object.entries(hay)) if (!ls.includes('es')) console.warn(`Aviso: ${f} está traducida pero no existe la nota en español.`);
for (const lg of LANGS) {
  const x = X[lg], dir = lg === 'es' ? 'notas' : path.join('notas', lg);
  for (const f of archivos(lg)) {
    const { meta, cuerpo } = leerNota(path.join(dir, f));
    const alts = Object.fromEntries(hay[f].map((l) => [l, X[l].pre + '/notas/' + f]));
    const ruta = '/notas/' + f;
    urls.push(alts[lg]);
    const fm = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(meta.fecha || '');
    const ld = [{
      '@context': 'https://schema.org', '@type': 'Article', headline: meta.titulo, description: meta.descripcion,
      inLanguage: lg, author: autor, image: SITIO + '/img/og.png', mainEntityOfPage: SITIO + alts[lg],
      ...(fm ? { datePublished: `${fm[3]}-${fm[2]}-${fm[1]}` } : {})
    }];
    const sec = meta.seccion && x.ui.secs[meta.seccion] ? x.ui.secs[meta.seccion].n.toUpperCase() + ' · ' : '';
    pagina({ lg, ruta, alts, seccion: meta.seccion, titulo: `${meta.titulo} · ${sec}WABI SABI POKER`, desc: meta.descripcion, pag: 'nota', act: meta.seccion, cuerpo, ld, tipo: 'article' });
  }
}

/* robots.txt y sitemap.xml */
if (C.indexar) {
  fs.writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITIO}/sitemap.xml\n`);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((u) => `  <url><loc>${SITIO}${u}</loc></url>`).join('\n') + '\n</urlset>\n';
  fs.writeFileSync('dist/sitemap.xml', xml);
} else {
  fs.writeFileSync('dist/robots.txt', 'User-agent: *\nDisallow: /\n');
}
console.log(`Sitio armado en dist/ (${urls.length} páginas, indexar: ${C.indexar})`);
