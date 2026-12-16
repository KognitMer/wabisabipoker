/* Funciones que arman el HTML de eventos, notas y portada.
   Las usan el navegador (js/app.js) y la publicación (build.mjs). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.WS_RENDER = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  var TZ = 'America/Montevideo';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* Proyección Natural Earth del mapa (mismas medidas que img/mapa.svg) */
  function proyectar(lon, lat) {
    var r = Math.PI / 180, l = lon * r, p = lat * r, p2 = p * p, p4 = p2 * p2;
    var x = l * (0.8707 - 0.131979 * p2 + p4 * (-0.013791 + p4 * (0.003971 * p2 - 0.001529 * p4)));
    var y = p * (1.007226 + p2 * (0.015085 + p4 * (-0.044475 + 0.028874 * p2 - 0.005916 * p4)));
    return [640 + 233.97074 * x, 312.82716 - 233.97074 * y];
  }
  function estado(e, ahora) {
    var ini = Date.parse(e.inicio);
    var fin = e.fin ? Date.parse(e.fin) : ini + 12 * 3600e3;
    if (e.enVivo === true) return 'vivo';
    if (e.enVivo !== false && ini <= ahora && ahora <= fin) return 'vivo';
    if (fin < ahora) return 'fin';
    return 'prog';
  }
  function partes(iso, loc) {
    loc = loc || 'es-UY';
    var f = new Intl.DateTimeFormat(loc, { timeZone: TZ, day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false });
    var o = {};
    f.formatToParts(new Date(iso)).forEach(function (p) { o[p.type] = p.value; });
    var mes = new Intl.DateTimeFormat(loc, { timeZone: TZ, month: 'short' }).format(new Date(iso)).replace('.', '').toUpperCase();
    return { dia: o.day, mes: mes, fecha: o.day + '/' + o.month + '/' + o.year, hora: (o.hour === '24' ? '00' : o.hour) + ':' + o.minute };
  }
  function ordenar(D, ahora) {
    var lista = D.eventos.map(function (e) { return { e: e, est: estado(e, ahora), t: Date.parse(e.inicio) }; });
    var vivos = lista.filter(function (x) { return x.est === 'vivo'; }).sort(function (a, b) { return a.t - b.t; });
    var prog = lista.filter(function (x) { return x.est === 'prog'; }).sort(function (a, b) { return a.t - b.t; });
    var fin = lista.filter(function (x) { return x.est === 'fin'; }).sort(function (a, b) { return b.t - a.t; });
    if (prog.length) prog[0].est = 'prox';
    return { vivos: vivos, prog: prog, fin: fin, todos: vivos.concat(prog, fin) };
  }


  /* Banderas dentro de la lupa. Cada una se dibuja en una caja de 180x120 centrada en 0,0. */
  function R(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c + '"/>'; }
  var BANDERAS = {
    'francia': function () { return R(-90, -60, 60, 120, '#0055a4') + R(-30, -60, 60, 120, '#ffffff') + R(30, -60, 60, 120, '#ef4135'); },
    'belgica': function () { return R(-90, -60, 60, 120, '#111111') + R(-30, -60, 60, 120, '#fae042') + R(30, -60, 60, 120, '#ed2939'); },
    'malta': function () { return R(-90, -60, 90, 120, '#ffffff') + R(0, -60, 90, 120, '#cf142b'); },
    'monaco': function () { return R(-90, -60, 180, 60, '#ce1126') + R(-90, 0, 180, 60, '#ffffff'); },
    'republica checa': function () { return R(-90, -60, 180, 60, '#ffffff') + R(-90, 0, 180, 60, '#d7141a') + '<path d="M-90 -60L0 0L-90 60Z" fill="#11457e"/>'; },
    'espana': function () { return R(-90, -60, 180, 120, '#aa151b') + R(-90, -30, 180, 60, '#f1bf00'); },
    'camboya': function () { return R(-90, -60, 180, 120, '#032ea1') + R(-90, -30, 180, 60, '#e00025') + '<path d="M-28 18H28V10H20V2L10 -4L4 -16H-4L-10 -4L-20 2V10H-28Z" fill="#ffffff"/>'; },
    'taiwan': function () { return R(-90, -60, 180, 120, '#fe0000') + R(-90, -60, 90, 60, '#000095') + '<circle cx="-45" cy="-30" r="15" fill="#ffffff"/><circle cx="-45" cy="-30" r="9" fill="#000095"/><circle cx="-45" cy="-30" r="7" fill="#ffffff"/>'; },
    'uruguay': function () { var o = ''; for (var i = 0; i < 9; i++) { o += R(-90, -60 + i * 40 / 3, 180, 40 / 3 + 0.4, i % 2 ? '#0038a8' : '#ffffff'); } return o + R(-90, -60, 200 / 3, 200 / 3 + 0.4, '#ffffff') + '<circle cx="-57" cy="-27" r="14" fill="#f6b40e"/>'; },
    'argentina': function () { return R(-90, -60, 180, 40, '#74acdf') + R(-90, -20, 180, 40, '#ffffff') + R(-90, 20, 180, 40, '#74acdf') + '<circle r="9" fill="#f6b40e"/>'; },
    'estados unidos': function () {
      var o = '', i;
      for (i = 0; i < 13; i++) o += R(-90, -60 + i * 120 / 13, 180, 120 / 13 + 0.4, i % 2 ? '#ffffff' : '#b22234');
      o += R(-90, -60, 72, 64.6, '#3c3b6e');
      for (i = 0; i < 12; i++) o += '<circle cx="' + (-80 + (i % 4) * 16) + '" cy="' + (-50 + Math.floor(i / 4) * 16) + '" r="2.6" fill="#ffffff"/>';
      return o;
    }
  };
  function clave(p) { return String(p || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim(); }
  function bandera(pais, rad, color) {
    var f = BANDERAS[clave(pais)];
    if (!f) return '<circle r="' + rad + '" fill="#fdf6e6" fill-opacity="0.92"/><path d="M0 -30C18 -8 34 4 34 18C34 30 22 36 12 32C15 40 17 46 20 52L-20 52C-17 46 -15 40 -12 32C-22 36 -34 30 -34 18C-34 4 -18 -8 0 -30Z" fill="' + color + '" transform="translate(0 -2) scale(' + (rad / 80).toFixed(3) + ')"/>';
    var k = (rad / 60).toFixed(4);
    return '<g transform="scale(' + k + ')">' + f() + '</g>';
  }

  function lupaGrande(x, y, pais, X, nombre) {
    var abajo = y < 120, txt = esc(String(nombre || 'PRÓXIMO EN VIVO').toUpperCase()), w = Math.round(txt.length * 8.8 + 28);
    var rect = abajo ? '<rect x="' + (-w / 2) + '" y="110" width="' + w + '" height="26" rx="4" fill="#ffd36a"/><text x="0" y="128"' : '<rect x="' + (-w / 2) + '" y="-132" width="' + w + '" height="26" rx="4" fill="#ffd36a"/><text x="0" y="-114"';
    return '<a class="lupa-enlace" href="' + X.pre + '/eventos.html" aria-label="' + esc(X.ui.calAria) + '"><g transform="translate(' + x.toFixed(0) + ' ' + y.toFixed(0) + ') scale(.8)">' +
      '<line x1="67" y1="67" x2="142" y2="142" stroke="#0a4659" stroke-opacity="0.55" stroke-width="31" stroke-linecap="round"/>' +
      '<line x1="67" y1="67" x2="142" y2="142" stroke="#ffd36a" stroke-width="25" stroke-linecap="round"/>' +
      '<g clip-path="url(#lupaClip)">' + bandera(pais, 92, '#0a2f3c') + '</g>' +
      '<circle r="92" fill="none" stroke="#ffd36a" stroke-width="14"/><circle r="101" fill="none" stroke="#0a4659" stroke-opacity="0.5" stroke-width="2"/>' +
      '<path d="M-57 -28A64 64 0 0 1 -18 -61" fill="none" stroke="#fdf6e6" stroke-opacity="0.65" stroke-width="6" stroke-linecap="round"/>' +
      '<g class="lupa-etq">' + rect + ' text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="12" font-weight="600" letter-spacing="1" fill="#0a2f3c">' + txt + '</text></g></g></a>';
  }
  function lupaVivo(x, y, pais, X, nombre) {
    var abajo = y < 90, txt = esc(String(nombre || 'EN VIVO AHORA').toUpperCase()), w = Math.round(txt.length * 8.8 + 28);
    var rect = abajo ? '<rect x="' + (-w) + '" y="56" width="' + w + '" height="26" rx="4" fill="#f2733f"/><text x="' + (-w / 2) + '" y="74"' : '<rect x="' + (-w / 2) + '" y="-92" width="' + w + '" height="26" rx="4" fill="#f2733f"/><text x="0" y="-74"';
    return '<a class="lupa-enlace" href="' + X.pre + '/eventos.html" aria-label="' + esc(X.ui.calAria) + '"><g transform="translate(' + x.toFixed(0) + ' ' + y.toFixed(0) + ')">' +
      '<circle class="ws-ping" r="50" fill="none" stroke="#f2733f" stroke-width="6"/>' +
      '<line x1="33" y1="33" x2="69" y2="69" stroke="#0a4659" stroke-opacity="0.55" stroke-width="18" stroke-linecap="round"/>' +
      '<line x1="33" y1="33" x2="69" y2="69" stroke="#f2733f" stroke-width="12" stroke-linecap="round"/>' +
      '<g clip-path="url(#lupaLive)">' + bandera(pais, 44, '#f2733f') + '</g>' +
      '<circle r="44" fill="none" stroke="#f2733f" stroke-width="7"/><circle r="49" fill="none" stroke="#0a4659" stroke-opacity="0.5" stroke-width="2"/>' +
      '<path d="M-27 -13A31 31 0 0 1 -9 -29" fill="none" stroke="#fdf6e6" stroke-opacity="0.65" stroke-width="3" stroke-linecap="round"/>' +
      '<g class="lupa-etq">' + rect + ' text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="12" font-weight="600" letter-spacing="1" fill="#0a2f3c">' + txt + '</text></g></g></a>';
  }

  /* Latinoamérica tiene prioridad en el titular y en las lupas de la portada */
  var LATAM = ['argentina','uruguay','chile','brasil','paraguay','bolivia','peru','colombia','ecuador','venezuela','mexico','panama','costa rica','republica dominicana','guatemala','el salvador','honduras','nicaragua','cuba','puerto rico'];
  function esLatam(x) { return LATAM.indexOf(clave(x.e.pais)) >= 0; }
  function primeroLatam(lista) { return lista.filter(esLatam)[0] || lista[0]; }

  /* Contexto de idioma: textos de la interfaz y traducciones de lugares, eventos y notas */
  function ctx(I, lg) {
    I = I || (typeof window !== 'undefined' && window.WS_I18N) || {};
    lg = I[lg] ? lg : 'es';
    var B = I[lg], pre = lg === 'es' ? '' : '/' + lg;
    return {
      lg: lg, loc: B.loc, ui: B.ui, pre: pre,
      pais: function (p) { return (B.paises && B.paises[clave(p)]) || p; },
      ciudad: function (c) { return (B.ciudades && B.ciudades[c]) || c; },
      ev: function (e) { var t = (B.eventos && B.eventos[e.nombre]) || {}; return { nombre: t.nombre || e.nombre, formato: t.formato || e.formato, descripcion: t.descripcion || e.descripcion }; },
      nota: function (n) {
        var t = lg !== 'es' && B.notas && B.notas[n.url];
        return t ? { titulo: t.titulo, url: pre + n.url, es: false } : { titulo: n.titulo, url: n.url, es: lg !== 'es' };
      }
    };
  }

  /* Datos de la portada: texto del héroe y lupas */
  function hero(D, ahora, X) {
    X = X || ctx(null, 'es');
    var o = ordenar(D, ahora), prox = primeroLatam(o.prog), vivo = primeroLatam(o.vivos);
    var ev = (vivo && esLatam(vivo)) ? vivo : (prox && esLatam(prox)) ? prox : (prox || vivo);
    var r = { chip: X.ui.chipSoon, titulo: X.ui.heroVacioT, meta: '', desc: X.ui.heroVacioD, lupas: '', der: false };
    if (ev) {
      var p = partes(ev.e.inicio, X.loc), t = X.ev(ev.e);
      r.chip = ev.est === 'vivo' ? X.ui.estados.vivo : X.ui.estados.prox;
      r.titulo = t.nombre;
      r.meta = X.ciudad(ev.e.ciudad) + ', ' + X.pais(ev.e.pais) + ' · ' + p.fecha;
      r.desc = t.descripcion || '';
    }
    var xs = [];
    /* si los dos eventos caen casi en el mismo punto del mapa, se muestra solo el principal */
    if (prox && vivo) { var pa = proyectar(prox.e.lon, prox.e.lat), pb = proyectar(vivo.e.lon, vivo.e.lat); if (Math.hypot(pa[0] - pb[0], pa[1] - pb[1]) < 160) { if (ev === vivo) prox = null; else vivo = null; } }
    if (prox) { var a = proyectar(prox.e.lon, prox.e.lat); a[1] = Math.max(86, a[1]); r.lupas += lupaGrande(a[0], a[1], prox.e.pais, X, X.ui.lupaProx + ' · ' + X.ciudad(prox.e.ciudad)); xs.push(a[0]); }
    if (vivo) { var b = proyectar(vivo.e.lon, vivo.e.lat); b[1] = Math.max(52, b[1]); r.lupas += lupaVivo(b[0], b[1], vivo.e.pais, X, X.ui.lupaVivo + ' · ' + X.ciudad(vivo.e.ciudad)); if (!prox) xs.push(b[0]); }
    r.der = xs.length > 0 && xs[0] < 600;
    return r;
  }

  function vacio(msg) {
    return '<div class="vacio"><span class="vacio-palos" aria-hidden="true">♥ · ♠ · ♣</span><p>' + esc(msg) + '</p></div>';
  }
  var nDisco = 0;
  function disco(n, X) {
    if (n && n.pais) {
      var id = 'dc' + (nDisco++);
      return '<svg class="disco" viewBox="-60 -60 120 120" role="img" aria-label="' + esc(X.ui.bandera) + ' ' + esc(X.pais(n.pais)) + '"><defs><clipPath id="' + id + '"><circle r="60"/></clipPath></defs><g clip-path="url(#' + id + ')">' + bandera(n.pais, 60, '#0a2f3c') + '</g></svg>';
    }
    return n && n.foto ? '<img class="disco" src="' + esc(n.foto) + '" alt="" width="84" height="84">' : '<div class="disco"></div>';
  }

  var CLAVES = ['noticias', 'entrevistas', 'eventos', 'river'];
  function secciones(D, ahora, X) {
    X = X || ctx(null, 'es');
    var o = ordenar(D, ahora);
    var listas = { noticias: D.noticias, entrevistas: D.entrevistas, eventos: null, river: D.river };
    return CLAVES.map(function (k) {
      var S = X.ui.secs[k], tag = X.ui.tag[k], items;
      if (listas[k]) {
        items = listas[k].slice(0, 3).map(function (n0) {
          var n = X.nota(n0), t = esc(n.titulo);
          if (n.url) t = '<a href="' + esc(n.url) + '" style="color:inherit">' + t + '</a>';
          return { t: t, m: esc(n0.fecha) + ' · ' + esc(n0.minutos) + ' ' + X.ui.min + (n.es ? ' · ' + esc(X.ui.soloEs) : ''), foto: n0.foto };
        });
      } else {
        items = o.todos.filter(function (x) { return x.est !== 'fin'; }).slice(0, 3).map(function (x) {
          return { t: esc(X.ev(x.e).nombre), m: partes(x.e.inicio, X.loc).fecha + ' · ' + esc(X.ciudad(x.e.ciudad)), foto: '', pais: x.e.pais };
        });
      }
      return '<section class="tarjeta" id="' + k + '"><div class="tarjeta-cab"><h2>' + esc(S.n) + '</h2><a class="todo" href="' + X.pre + '/' + k + '.html">' + esc(X.ui.verTodo) + '</a></div>' +
        '<p class="lema">' + esc(S.lema) + '</p>' +
        (items.length ? items.map(function (i) { return '<article class="item">' + disco(i, X) + '<div><span class="etiqueta">' + esc(tag) + '</span><h3>' + i.t + '</h3><small>' + i.m + '</small></div></article>'; }).join('') : vacio(S.vacio)) + '</section>';
    }).join('');
  }

  function eventos(D, ahora, X) {
    X = X || ctx(null, 'es');
    var todos = ordenar(D, ahora).todos;
    if (!todos.length) return vacio(X.ui.vacioEventos);
    return todos.map(function (x) {
      var e = x.e, p = partes(e.inicio, X.loc), t = X.ev(e);
      var nombre = e.link ? '<a href="' + esc(e.link) + '" target="_blank" rel="noopener" style="color:inherit">' + esc(t.nombre) + '</a>' : esc(t.nombre);
      return '<article class="fila ' + (x.est === 'fin' ? 'fin' : '') + '">' +
        '<div class="fecha ' + (x.est === 'vivo' ? 'vivo' : x.est === 'prox' ? 'prox' : '') + '"><b>' + p.dia + '</b><span>' + p.mes + '</span></div>' +
        '<div class="cuerpo"><h2>' + nombre + '</h2><span class="meta">' + esc(X.ciudad(e.ciudad)) + ', ' + esc(X.pais(e.pais)) + (t.formato ? ' · ' + esc(t.formato) : '') + '</span></div>' +
        '<span class="estado ' + x.est + '">' + (x.est === 'vivo' ? '<span class="punto ws-blink"></span>' : '') + esc(X.ui.estados[x.est]) + '</span></article>';
    }).join('');
  }

  function notas(lista, tag, X) {
    X = X || ctx(null, 'es');
    if (!lista || !lista.length) return vacio(X.ui.vacioNotas);
    return lista.map(function (n0) {
      var n = X.nota(n0);
      return '<article class="fila">' + (n0.foto ? '<img class="circ" src="' + esc(n0.foto) + '" alt="" width="84" height="84">' : '<div class="circ"></div>') + '<div class="cuerpo"><span class="etiqueta">' + esc(n0.primera ? X.ui.primera : tag) + '</span><h2>' + esc(n.titulo) + '</h2><span class="meta">' + esc(n0.fecha) + ' · ' + esc(n0.minutos) + ' ' + esc(X.ui.min) + (n.es ? ' · ' + esc(X.ui.soloEs) : '') + '</span></div>' +
        (n.url ? '<a class="leer" href="' + esc(n.url) + '">' + esc(X.ui.leer) + '</a>' : '') + '</article>';
    }).join('');
  }

  return { esc: esc, partes: partes, ordenar: ordenar, hero: hero, secciones: secciones, eventos: eventos, notas: notas, ctx: ctx };
});
