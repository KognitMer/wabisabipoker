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
// Google Analytics 4 (ID de medición de la propiedad Wabi Sabi Poker).
const GA_ID = 'G-PY7VW10DMM';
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

/* Fichas que caen por los bordes, solo en pantallas de escritorio (ver .fichas-caen en styles.css) */
const ficha = (c) => `<svg viewBox="-65 -65 130 130"><circle r="60" fill="${c}" stroke="#071f2a" stroke-width="5"/><circle r="50" fill="none" stroke="#fdf6e6" stroke-width="18" stroke-dasharray="20 19.3"/><circle r="30" fill="#fdf6e6"/><path fill="#0a2f3c" transform="translate(-18 -19) scale(1.5)" d="M12 2C9 7 4 9.5 4 13.5a4 4 0 0 0 7 2.6c-.2 2-1 3.4-2.5 4.9h7c-1.5-1.5-2.3-2.9-2.5-4.9a4 4 0 0 0 7-2.6C20 9.5 15 7 12 2z"/></svg>`;
const FICHAS = `<div class="fichas-caen" aria-hidden="true">${['#00abc9', '#9ad08f', '#ffd36a', '#9ad08f', '#00abc9', '#ffd36a'].map(ficha).join('')}</div>`;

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
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');</script>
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
<meta name="theme-color" content="#0b3056">
<link rel="icon" href="/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Stardos+Stencil:wght@700&family=Inter:wght@400;600&family=Gochi+Hand&display=swap">
<link rel="stylesheet" href="/css/styles.css">
${ldTxt}
</head>
<body data-pagina="${pag}">
<a class="saltar" href="#contenido">${esc(u.skip)}</a>
<header class="wrap top">
  <div class="marca-sitio"><a class="logo" href="${x.pre}/index.html"><img src="/img/logo.svg" width="422" height="96" alt="${esc(u.logoAlt)}"></a><img class="dealer" src="/img/dealer3d.webp" width="368" height="340" alt="" aria-hidden="true"></div>
  <nav aria-label="${esc(u.navLabel)}">${nav(lg, act, alts, fallback)}</nav>
</header>
${FICHAS}
<div id="contenido">
${cuerpo}
</div>
<footer><div class="wrap"><img class="logo-pie" src="/img/logo.svg" width="211" height="48" alt="WABI SABI POKER"><div class="pie-links"><a href="https://www.instagram.com/${C.instagram}" target="_blank" rel="noopener">@${C.instagram}</a><a href="https://clubgg.app.link/xg5zPtuNl9b" target="_blank" rel="sponsored noopener">Club GG</a></div></div></footer>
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
<div class="cinta-dia" role="note"><p class="liston" id="cinta-dia">${R.cinta(D, ahora, lg)}</p></div>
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

/* Etiquetas y banderitas: se cargan solo en la primera línea de la nota en español y valen para todos los idiomas.
   "etiquetas": ["WSOP Paradise 2026"]   "banderas": { "Juan Bologna": "argentina" } */
const TXT = {
  es: { mas: 'Más sobre este tema', temas: 'Temas', desc: 'Todas las notas sobre', vacio: 'Todavía no hay noticias de este evento.', paises: {} },
  en: { mas: 'More on this', temas: 'Topics', desc: 'All posts about', vacio: 'No news about this event yet.', paises: { 'francia': 'France', 'austria': 'Austria', 'alemania': 'Germany', 'chile': 'Chile', 'venezuela': 'Venezuela', 'argentina': 'Argentina', 'brasil': 'Brazil', 'canada': 'Canada', 'bulgaria': 'Bulgaria', 'georgia': 'Georgia', 'libano': 'Lebanon', 'reino unido': 'United Kingdom', 'irlanda': 'Ireland', 'estados unidos': 'United States', 'republica checa': 'Czechia', 'china': 'China', 'corea del sur': 'South Korea', 'suecia': 'Sweden', 'hungria': 'Hungary', 'vietnam': 'Vietnam', 'noruega': 'Norway', 'filipinas': 'Philippines' } },
  fr: { mas: 'À lire aussi', temas: 'Sujets', desc: 'Tous les articles sur', vacio: 'Pas encore d’actualités sur cet événement.', paises: { 'francia': 'France', 'austria': 'Autriche', 'alemania': 'Allemagne', 'chile': 'Chili', 'venezuela': 'Venezuela', 'argentina': 'Argentine', 'brasil': 'Brésil', 'canada': 'Canada', 'bulgaria': 'Bulgarie', 'georgia': 'Géorgie', 'libano': 'Liban', 'reino unido': 'Royaume-Uni', 'irlanda': 'Irlande', 'estados unidos': 'États-Unis', 'republica checa': 'Tchéquie', 'china': 'Chine', 'corea del sur': 'Corée du Sud', 'suecia': 'Suède', 'hungria': 'Hongrie', 'vietnam': 'Vietnam', 'noruega': 'Norvège', 'filipinas': 'Philippines' } },
  pt: { mas: 'Mais sobre este assunto', temas: 'Assuntos', desc: 'Todas as matérias sobre', vacio: 'Ainda não há notícias deste evento.', paises: { 'francia': 'França', 'austria': 'Áustria', 'alemania': 'Alemanha', 'chile': 'Chile', 'venezuela': 'Venezuela', 'argentina': 'Argentina', 'brasil': 'Brasil', 'canada': 'Canadá', 'bulgaria': 'Bulgária', 'georgia': 'Geórgia', 'libano': 'Líbano', 'reino unido': 'Reino Unido', 'irlanda': 'Irlanda', 'estados unidos': 'Estados Unidos', 'republica checa': 'Tchéquia', 'china': 'China', 'corea del sur': 'Coreia do Sul', 'suecia': 'Suécia', 'hungria': 'Hungria', 'vietnam': 'Vietnã', 'noruega': 'Noruega', 'filipinas': 'Filipinas' } }
};
const PAIS_ES = { 'canada': 'Canadá', 'libano': 'Líbano', 'brasil': 'Brasil', 'reino unido': 'Reino Unido', 'estados unidos': 'Estados Unidos', 'republica checa': 'República Checa', 'china': 'China', 'corea del sur': 'Corea del Sur', 'suecia': 'Suecia', 'hungria': 'Hungría', 'vietnam': 'Vietnam', 'noruega': 'Noruega', 'filipinas': 'Filipinas' };
const TEMAS_TR = { 'Personas detrás de las cartas': { en: 'The people behind the cards', fr: 'Les personnes derrière les cartes', pt: 'As pessoas por trás das cartas' } };
const nombreTema = (n, lg) => (TEMAS_TR[n] && TEMAS_TR[n][lg]) || n;
const slugTema = R.slugTema;
const metas = {}, temas = {};
const publicadas = new Set(['noticias', 'entrevistas', 'river'].flatMap((k) => D[k].map((n) => path.basename(n.url))));
for (const f of archivos('es')) {
  metas[f] = leerNota(path.join('notas', f)).meta;
  if (!publicadas.has(f)) continue;
  for (const n of metas[f].etiquetas || []) (temas[slugTema(n)] ||= { nombre: n, archivos: [] }).archivos.push(f);
}

/* Cada evento tiene su página de noticias (a donde lleva la lupa en vivo), aunque todavía esté vacía */
for (const e of D.eventos) temas[slugTema(R.temaEvento(e))] ||= { nombre: R.temaEvento(e), archivos: [] };

/* Pone la banderita después de la primera vez que aparece cada nombre en el texto (no en títulos ni enlaces) */
function conBanderas(cuerpo, banderas, lg) {
  const faltan = new Map(Object.entries(banderas || {}));
  let fuera = 0;
  return cuerpo.split(/(<[^>]+>)/).map((parte) => {
    if (parte.startsWith('<')) {
      if (/^<(a|h1)[\s>]/.test(parte)) fuera++;
      else if (/^<\/(a|h1)>/.test(parte)) fuera--;
      return parte;
    }
    if (fuera) return parte;
    const marcas = [];
    for (const [nombre, pais] of faltan) {
      const i = parte.indexOf(nombre);
      if (i < 0) continue;
      faltan.delete(nombre);
      marcas.push([i + nombre.length, R.banderita(pais, TXT[lg].paises[pais] || PAIS_ES[pais] || pais[0].toUpperCase() + pais.slice(1))]);
    }
    for (const [i, svg] of marcas.sort((a, b) => b[0] - a[0])) parte = parte.slice(0, i) + (svg ? ' ' + svg : '') + parte.slice(i);
    return parte;
  }).join('');
}

function conTemas(cuerpo, f, lg) {
  const x = X[lg], t = TXT[lg], tags = publicadas.has(f) ? metas[f]?.etiquetas || [] : [];
  if (!tags.length) return cuerpo;
  const chips = `<nav class="temas" aria-label="${esc(t.temas)}">${tags.map((n) => `<a href="${x.pre}/etiquetas/${slugTema(n)}.html">${esc(nombreTema(n, lg))}</a>`).join('')}</nav>`;
  const otras = [...new Set(tags.flatMap((n) => temas[slugTema(n)].archivos))].filter((o) => o !== f).slice(0, 4);
  const lista = otras.map((o) => {
    const tr = lg !== 'es' && I[lg].notas['/notas/' + o];
    return `<li><a href="${tr ? x.pre : ''}/notas/${o}">${esc(tr ? tr.titulo : metas[o].titulo)}</a></li>`;
  }).join('');
  const mas = lista ? `<aside class="relacionadas"><h2>${esc(t.mas)}</h2><ul>${lista}</ul></aside>\n    ` : '';
  return cuerpo.replace('<h1>', () => chips + '\n    <h1>').replace('<a class="volver"', () => mas + '<a class="volver"');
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
    pagina({ lg, ruta, alts, seccion: meta.seccion, titulo: `${meta.titulo} · ${sec}WABI SABI POKER`, desc: meta.descripcion, pag: 'nota', act: meta.seccion, cuerpo: conTemas(conBanderas(cuerpo, metas[f]?.banderas, lg), f, lg), ld, tipo: 'article' });
  }
}

/* Páginas de cada etiqueta: juntan las notas publicadas sobre un mismo tema */
for (const lg of LANGS) {
  const x = X[lg], t = TXT[lg];
  for (const [slug, tag] of Object.entries(temas)) {
    const lista = [];
    for (const k of ['noticias', 'entrevistas', 'river']) for (const n of D[k]) {
      if (tag.archivos.includes(path.basename(n.url))) lista.push(R.notas([n], x.ui.tag[k], x));
    }
    const ruta = `/etiquetas/${slug}.html`, nombre = nombreTema(tag.nombre, lg);
    urls.push(x.pre + ruta);
    pagina({
      lg, ruta, pag: 'etiqueta',
      titulo: `${nombre} · WABI SABI POKER`, desc: `${t.desc} ${nombre}.`,
      cuerpo: `<section class="titulo-pagina"><div class="wrap"><h1>${esc(nombre)}</h1><p>${esc(t.desc)} ${esc(nombre)}.</p></div></section>
<main class="wrap"><div class="lista">${lista.join('') || `<div class="vacio"><p>${esc(t.vacio)} <a href="${x.pre}/eventos.html">${esc(x.ui.btnCal)}</a></p></div>`}</div></main>`
    });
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
/* Control: toda nota publicada en notas/ tiene que estar en las listas de datos.js, que es lo que arma la portada. */
{
  const enListas = new Set([...D.noticias, ...D.entrevistas, ...D.river].map((n) => n.url));
  const sueltas = fs.readdirSync('notas').filter((f) => f.endsWith('.html') && !enListas.has('/notas/' + f));
  if (sueltas.length) console.warn(`\n⚠ ATENCIÓN: estas notas no están en datos.js y NO aparecen en la portada ni en las listas:\n  ${sueltas.join('\n  ')}\n`);
}
console.log(`Sitio armado en dist/ (${urls.length} páginas, indexar: ${C.indexar})`);
