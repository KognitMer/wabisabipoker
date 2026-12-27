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
    'alemania': function () { return R(-90, -60, 180, 40, '#111111') + R(-90, -20, 180, 40, '#dd0000') + R(-90, 20, 180, 40, '#ffce00'); },
    'chile': function () { return R(-90, -60, 180, 60, '#ffffff') + R(-90, 0, 180, 60, '#d52b1e') + R(-90, -60, 60, 60, '#0039a6') + '<path d="M-60 -48L-57.3 -39.7H-48.6L-55.6 -34.6L-52.9 -26.3L-60 -31.4L-67.1 -26.3L-64.4 -34.6L-71.4 -39.7H-62.7Z" fill="#ffffff"/>'; },
    'venezuela': function () { var o = R(-90, -60, 180, 40, '#ffcc00') + R(-90, -20, 180, 40, '#00247d') + R(-90, 20, 180, 40, '#cf142b'); for (var i = 0; i < 8; i++) { var a = Math.PI * (1.12 + i * 0.76 / 7); o += '<circle cx="' + (34 * Math.cos(a)).toFixed(1) + '" cy="' + (22 + 34 * Math.sin(a)).toFixed(1) + '" r="3" fill="#ffffff"/>'; } return o; },
    'austria': function () { return R(-90, -60, 180, 40, '#ed2939') + R(-90, -20, 180, 40, '#ffffff') + R(-90, 20, 180, 40, '#ed2939'); },
    'bahamas': function () { return R(-90, -60, 180, 40, '#00abc9') + R(-90, -20, 180, 40, '#ffe900') + R(-90, 20, 180, 40, '#00abc9') + '<path d="M-90 -60L-14 0L-90 60Z" fill="#111111"/>'; },
    'brasil': function () { return R(-90, -60, 180, 120, '#009c3b') + '<path d="M-74 0L0 -46L74 0L0 46Z" fill="#ffdf00"/><circle r="25" fill="#002776"/><path d="M-24 -6Q2 -10 24 8" fill="none" stroke="#ffffff" stroke-width="5"/>'; },
    'canada': function () { return R(-90, -60, 180, 120, '#ffffff') + R(-90, -60, 45, 120, '#d52b1e') + R(45, -60, 45, 120, '#d52b1e') + '<path d="M0 -42L9 -23L19 -28L15 -2L28 -15L32 -6L42 -8L37 8L43 12L18 31L21 40L3 37V50H-3V37L-21 40L-18 31L-43 12L-37 8L-42 -8L-32 -6L-28 -15L-15 -2L-19 -28L-9 -23Z" fill="#d52b1e"/>'; },
    'bulgaria': function () { return R(-90, -60, 180, 40, '#ffffff') + R(-90, -20, 180, 40, '#00966e') + R(-90, 20, 180, 40, '#d62612'); },
    'georgia': function () { var o = R(-90, -60, 180, 120, '#ffffff') + R(-90, -11, 180, 22, '#ff0000') + R(-11, -60, 22, 120, '#ff0000'); [[-50, -35], [50, -35], [-50, 35], [50, 35]].forEach(function (c) { o += R(c[0] - 13, c[1] - 4, 26, 8, '#ff0000') + R(c[0] - 4, c[1] - 13, 8, 26, '#ff0000'); }); return o; },
    'libano': function () { return R(-90, -60, 180, 120, '#ffffff') + R(-90, -60, 180, 30, '#ed1c24') + R(-90, 30, 180, 30, '#ed1c24') + '<path d="M0 -26L14 -12H6L24 2H12L34 18H5V26H-5V18H-34L-12 2H-24L-6 -12H-14Z" fill="#00a651"/>'; },
    'reino unido': function () { return R(-90, -60, 180, 120, '#012169') + '<path d="M-90 -60L90 60M90 -60L-90 60" stroke="#ffffff" stroke-width="24"/><path d="M-90 -60L90 60M90 -60L-90 60" stroke="#c8102e" stroke-width="9"/>' + R(-90, -20, 180, 40, '#ffffff') + R(-20, -60, 40, 120, '#ffffff') + R(-90, -12, 180, 24, '#c8102e') + R(-12, -60, 24, 120, '#c8102e'); },
    'irlanda': function () { return R(-90, -60, 60, 120, '#169b62') + R(-30, -60, 60, 120, '#ffffff') + R(30, -60, 60, 120, '#ff883e'); },
    'italia': function () { return R(-90, -60, 60, 120, '#009246') + R(-30, -60, 60, 120, '#ffffff') + R(30, -60, 60, 120, '#ce2b37'); },
    'francia': function () { return R(-90, -60, 60, 120, '#0055a4') + R(-30, -60, 60, 120, '#ffffff') + R(30, -60, 60, 120, '#ef4135'); },
    'belgica': function () { return R(-90, -60, 60, 120, '#111111') + R(-30, -60, 60, 120, '#fae042') + R(30, -60, 60, 120, '#ed2939'); },
    'malta': function () { return R(-90, -60, 90, 120, '#ffffff') + R(0, -60, 90, 120, '#cf142b'); },
    'monaco': function () { return R(-90, -60, 180, 60, '#ce1126') + R(-90, 0, 180, 60, '#ffffff'); },
    'republica checa': function () { return R(-90, -60, 180, 60, '#ffffff') + R(-90, 0, 180, 60, '#d7141a') + '<path d="M-90 -60L0 0L-90 60Z" fill="#11457e"/>'; },
    'espana': function () { return R(-90, -60, 180, 120, '#aa151b') + R(-90, -30, 180, 60, '#f1bf00'); },
    'camboya': function () { return R(-90, -60, 180, 120, '#032ea1') + R(-90, -30, 180, 60, '#e00025') + '<path d="M-28 18H28V10H20V2L10 -4L4 -16H-4L-10 -4L-20 2V10H-28Z" fill="#ffffff"/>'; },
    'taiwan': function () { return R(-90, -60, 180, 120, '#fe0000') + R(-90, -60, 90, 60, '#000095') + '<circle cx="-45" cy="-30" r="15" fill="#ffffff"/><circle cx="-45" cy="-30" r="9" fill="#000095"/><circle cx="-45" cy="-30" r="7" fill="#ffffff"/>'; },
    'uruguay': function () { var o = ''; for (var i = 0; i < 9; i++) { o += R(-90, -60 + i * 40 / 3, 180, 40 / 3 + 0.4, i % 2 ? '#0038a8' : '#ffffff'); } return o + R(-90, -60, 200 / 3, 200 / 3 + 0.4, '#ffffff') + '<circle cx="-57" cy="-27" r="14" fill="#f6b40e"/>'; },
    'cuba': function () { var o = ''; for (var i = 0; i < 5; i++) o += R(-90, -60 + i * 24, 180, 24.4, i % 2 ? '#ffffff' : '#002a8f'); return o + '<path d="M-90 -60L14 0L-90 60Z" fill="#cf142b"/><path d="M-55 -20L-50.5 -6.2H-36L-47.7 2.3L-43.2 16.2L-55 7.6L-66.8 16.2L-62.3 2.3L-74 -6.2H-59.5Z" fill="#ffffff"/>'; },
    'ecuador': function () { return R(-90, -60, 180, 60, '#ffdd00') + R(-90, 0, 180, 30, '#034ea2') + R(-90, 30, 180, 30, '#ed1c24') + '<path d="M-27 -16Q0 -36 27 -16L17 -11L10 -19H-10L-17 -11Z" fill="#4a3728"/><ellipse cy="3" rx="14" ry="19" fill="#74c3e8" stroke="#c89b3c" stroke-width="4"/><path d="M-12 9Q0 -3 12 9Q7 20 0 21Q-7 20 -12 9Z" fill="#3f7f3a"/><circle cy="-6" r="4" fill="#ffdd00"/>'; },
    'australia': function () { var o = R(-90, -60, 180, 120, '#012169') + '<path d="M-90 -60L0 0M0 -60L-90 0" stroke="#ffffff" stroke-width="12"/><path d="M-90 -60L0 0M0 -60L-90 0" stroke="#e4002b" stroke-width="4"/>' + R(-90, -40, 90, 20, '#ffffff') + R(-55, -60, 20, 60, '#ffffff') + R(-90, -36, 90, 12, '#e4002b') + R(-51, -60, 12, 60, '#e4002b'); [[-45, 30, 13], [45, -38, 7], [45, 36, 7], [20, -5, 7], [68, -14, 7]].forEach(function (e) { o += '<circle cx="' + e[0] + '" cy="' + e[1] + '" r="' + e[2] + '" fill="#ffffff"/>'; }); return o; },
    'peru': function () { return R(-90, -60, 60, 120, '#d91023') + R(-30, -60, 60, 120, '#ffffff') + R(30, -60, 60, 120, '#d91023'); },
    'colombia': function () { return R(-90, -60, 180, 60, '#fcd116') + R(-90, 0, 180, 30, '#003893') + R(-90, 30, 180, 30, '#ce1126'); },
    'mexico': function () { return R(-90, -60, 60, 120, '#006847') + R(-30, -60, 60, 120, '#ffffff') + R(30, -60, 60, 120, '#ce1126') + '<circle r="12" fill="#8c6239"/>'; },
    'costa rica': function () { return R(-90, -60, 180, 20, '#002b7f') + R(-90, -40, 180, 20, '#ffffff') + R(-90, -20, 180, 40, '#ce1126') + R(-90, 20, 180, 20, '#ffffff') + R(-90, 40, 180, 20, '#002b7f'); },
    'china': function () { return R(-90, -60, 180, 120, '#de2910') + '<path d="M-60.0 -48.0L-56.0 -35.6L-42.9 -35.6L-53.5 -27.9L-49.4 -15.4L-60.0 -23.1L-70.6 -15.4L-66.5 -27.9L-77.1 -35.6L-64.0 -35.6Z" fill="#ffde00"/><path d="M-30.0 -54.0L-28.7 -49.9L-24.3 -49.9L-27.8 -47.3L-26.5 -43.1L-30.0 -45.7L-33.5 -43.1L-32.2 -47.3L-35.7 -49.9L-31.3 -49.9Z" fill="#ffde00"/><path d="M-18.0 -42.0L-16.7 -37.9L-12.3 -37.9L-15.8 -35.3L-14.5 -31.1L-18.0 -33.7L-21.5 -31.1L-20.2 -35.3L-23.7 -37.9L-19.3 -37.9Z" fill="#ffde00"/><path d="M-18.0 -25.0L-16.7 -20.9L-12.3 -20.9L-15.8 -18.3L-14.5 -14.1L-18.0 -16.7L-21.5 -14.1L-20.2 -18.3L-23.7 -20.9L-19.3 -20.9Z" fill="#ffde00"/><path d="M-30.0 -13.0L-28.7 -8.9L-24.3 -8.9L-27.8 -6.3L-26.5 -2.1L-30.0 -4.7L-33.5 -2.1L-32.2 -6.3L-35.7 -8.9L-31.3 -8.9Z" fill="#ffde00"/>'; },
    'corea del sur': function () { return R(-90, -60, 180, 120, '#ffffff') + '<g transform="rotate(33.7)"><circle r="30" fill="#0047a0"/><path d="M-30 0A30 30 0 0 1 30 0A15 15 0 0 1 0 0A15 15 0 0 0 -30 0Z" fill="#cd2e3a"/></g><g transform="translate(-51 -34) rotate(-56.3)"><rect x="-15" y="-11" width="30" height="5" fill="#111111"/><rect x="-15" y="-3" width="30" height="5" fill="#111111"/><rect x="-15" y="5" width="30" height="5" fill="#111111"/></g><g transform="translate(51 -34) rotate(56.3)"><rect x="-15" y="-11" width="13.5" height="5" fill="#111111"/><rect x="1.5" y="-11" width="13.5" height="5" fill="#111111"/><rect x="-15" y="-3" width="30" height="5" fill="#111111"/><rect x="-15" y="5" width="13.5" height="5" fill="#111111"/><rect x="1.5" y="5" width="13.5" height="5" fill="#111111"/></g><g transform="translate(-51 34) rotate(56.3)"><rect x="-15" y="-11" width="30" height="5" fill="#111111"/><rect x="-15" y="-3" width="13.5" height="5" fill="#111111"/><rect x="1.5" y="-3" width="13.5" height="5" fill="#111111"/><rect x="-15" y="5" width="30" height="5" fill="#111111"/></g><g transform="translate(51 34) rotate(-56.3)"><rect x="-15" y="-11" width="13.5" height="5" fill="#111111"/><rect x="1.5" y="-11" width="13.5" height="5" fill="#111111"/><rect x="-15" y="-3" width="13.5" height="5" fill="#111111"/><rect x="1.5" y="-3" width="13.5" height="5" fill="#111111"/><rect x="-15" y="5" width="13.5" height="5" fill="#111111"/><rect x="1.5" y="5" width="13.5" height="5" fill="#111111"/></g>'; },
    'suecia': function () { return R(-90, -60, 180, 120, '#006aa7') + R(-33.75, -60, 22.5, 120, '#fecc00') + R(-90, -12, 180, 24, '#fecc00'); },
    'hungria': function () { return R(-90, -60, 180, 40, '#ce2939') + R(-90, -20, 180, 40, '#ffffff') + R(-90, 20, 180, 40, '#477050'); },
    'vietnam': function () { return R(-90, -60, 180, 120, '#da251d') + '<path d="M0.0 -38.0L8.5 -11.7L36.1 -11.7L13.8 4.5L22.3 30.7L0.0 14.5L-22.3 30.7L-13.8 4.5L-36.1 -11.7L-8.5 -11.7Z" fill="#ffff00"/>'; },
    'noruega': function () { return R(-90, -60, 180, 120, '#ba0c2f') + R(-41, -60, 32.8, 120, '#ffffff') + R(-90, -15, 180, 30, '#ffffff') + R(-32.8, -60, 16.4, 120, '#00205b') + R(-90, -7.5, 180, 15, '#00205b'); },
    'filipinas': function () { return R(-90, -60, 180, 60, '#0038a8') + R(-90, 0, 180, 60, '#ce1126') + '<path d="M-90 -60L14 0L-90 60Z" fill="#ffffff"/><circle cx="-55" r="11" fill="#fcd116"/><rect x="-56.5" y="-22" width="3" height="10" fill="#fcd116" transform="rotate(0 -55 0)"/><rect x="-56.5" y="-22" width="3" height="10" fill="#fcd116" transform="rotate(45 -55 0)"/><rect x="-56.5" y="-22" width="3" height="10" fill="#fcd116" transform="rotate(90 -55 0)"/><rect x="-56.5" y="-22" width="3" height="10" fill="#fcd116" transform="rotate(135 -55 0)"/><rect x="-56.5" y="-22" width="3" height="10" fill="#fcd116" transform="rotate(180 -55 0)"/><rect x="-56.5" y="-22" width="3" height="10" fill="#fcd116" transform="rotate(225 -55 0)"/><rect x="-56.5" y="-22" width="3" height="10" fill="#fcd116" transform="rotate(270 -55 0)"/><rect x="-56.5" y="-22" width="3" height="10" fill="#fcd116" transform="rotate(315 -55 0)"/><path d="M-81.0 -51.0L-79.9 -47.5L-76.2 -47.5L-79.2 -45.4L-78.1 -42.0L-81.0 -44.1L-83.9 -42.0L-82.8 -45.4L-85.8 -47.5L-82.1 -47.5Z" fill="#fcd116"/><path d="M-81.0 41.0L-79.9 44.5L-76.2 44.5L-79.2 46.6L-78.1 50.0L-81.0 47.9L-83.9 50.0L-82.8 46.6L-85.8 44.5L-82.1 44.5Z" fill="#fcd116"/><path d="M2.0 -5.0L3.1 -1.5L6.8 -1.5L3.8 0.6L4.9 4.0L2.0 1.9L-0.9 4.0L0.2 0.6L-2.8 -1.5L0.9 -1.5Z" fill="#fcd116"/>'; },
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

  /* Etiqueta de un evento: su campo "etiqueta" o, si no tiene, el nombre hasta el "·" más el año (ej. "WPT World Championship 2026") */
  function temaEvento(e) { return e.etiqueta || String(e.nombre).split(' · ')[0] + ' ' + String(e.inicio).slice(0, 4); }
  function slugTema(s) { return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }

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
  function lupaVivo(x, y, pais, X, nombre, tema) {
    var abajo = y < 90, txt = esc(String(nombre || 'EN VIVO AHORA').toUpperCase()), w = Math.round(txt.length * 8.8 + 28);
    var rect = abajo ? '<rect x="' + (-w) + '" y="56" width="' + w + '" height="26" rx="4" fill="#f2733f"/><text x="' + (-w / 2) + '" y="74"' : '<rect x="' + (-w / 2) + '" y="-92" width="' + w + '" height="26" rx="4" fill="#f2733f"/><text x="0" y="-74"';
    return '<a class="lupa-enlace" href="' + X.pre + '/etiquetas/' + slugTema(tema) + '.html" aria-label="' + esc(X.ui.notiAria + ' ' + tema) + '"><g transform="translate(' + x.toFixed(0) + ' ' + y.toFixed(0) + ')">' +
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
    var o = ordenar(D, ahora), prox = o.prog[0];
    /* el titular da prioridad a Latinoamérica; las lupas muestran todos los que están en vivo y el próximo */
    var lv = o.vivos.filter(esLatam)[0], lp = o.prog.filter(esLatam)[0];
    var ev = lv || lp || prox || o.vivos[0];
    var r = { chip: X.ui.chipSoon, titulo: X.ui.heroVacioT, meta: '', desc: X.ui.heroVacioD, lupas: '', der: false };
    if (ev) {
      var p = partes(ev.e.inicio, X.loc), t = X.ev(ev.e);
      r.chip = ev.est === 'vivo' ? X.ui.estados.vivo : X.ui.estados.prox;
      r.titulo = t.nombre;
      r.meta = X.ciudad(ev.e.ciudad) + ', ' + X.pais(ev.e.pais) + ' · ' + p.fecha;
      r.desc = t.descripcion || '';
    }
    o.vivos.forEach(function (v) { var q = proyectar(v.e.lon, v.e.lat); q[1] = Math.max(52, q[1]); r.lupas += lupaVivo(q[0], q[1], v.e.pais, X, X.ui.lupaVivo + ' · ' + X.ciudad(v.e.ciudad), temaEvento(v.e)); });
    if (prox) { var a = proyectar(prox.e.lon, prox.e.lat); a[1] = Math.max(86, a[1]); r.lupas += lupaGrande(a[0], a[1], prox.e.pais, X, X.ui.lupaProx + ' · ' + X.ciudad(prox.e.ciudad)); }
    var pe = ev ? proyectar(ev.e.lon, ev.e.lat) : null;
    r.der = !!pe && pe[0] < 600;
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

  /* Las notas siempre salen de la más nueva a la más vieja (fecha dd/mm/aaaa); a igual fecha se respeta el orden cargado */
  function porFecha(lista) {
    function t(n) { var m = String(n.fecha || '').match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/); return m ? Date.UTC(+m[3], +m[2] - 1, +m[1]) : 0; }
    return (lista || []).map(function (n, i) { return { n: n, i: i, t: t(n) }; })
      .sort(function (a, b) { return b.t - a.t || a.i - b.i; }).map(function (x) { return x.n; });
  }

  var CLAVES = ['noticias', 'entrevistas', 'eventos', 'river'];
  function secciones(D, ahora, X) {
    X = X || ctx(null, 'es');
    var o = ordenar(D, ahora);
    var listas = { noticias: D.noticias, entrevistas: D.entrevistas, eventos: null, river: D.river };
    return CLAVES.map(function (k) {
      var S = X.ui.secs[k], tag = X.ui.tag[k], items;
      if (listas[k]) {
        items = porFecha(listas[k]).slice(0, 3).map(function (n0) {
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
    return porFecha(lista).map(function (n0) {
      var n = X.nota(n0);
      return '<article class="fila">' + (n0.foto ? '<img class="circ" src="' + esc(n0.foto) + '" alt="" width="84" height="84">' : '<div class="circ"></div>') + '<div class="cuerpo"><span class="etiqueta">' + esc(n0.primera ? X.ui.primera : tag) + '</span><h2>' + esc(n.titulo) + '</h2><span class="meta">' + esc(n0.fecha) + ' · ' + esc(n0.minutos) + ' ' + esc(X.ui.min) + (n.es ? ' · ' + esc(X.ui.soloEs) : '') + '</span></div>' +
        (n.url ? '<a class="leer" href="' + esc(n.url) + '">' + esc(X.ui.leer) + '</a>' : '') + '</article>';
    }).join('');
  }

  /* Banderita suelta para poner al lado de un nombre dentro de una nota */
  function banderita(pais, etiqueta) {
    var f = BANDERAS[clave(pais)];
    return f ? '<svg class="bandera" viewBox="-90 -60 180 120" role="img" aria-label="' + esc(etiqueta) + '"><title>' + esc(etiqueta) + '</title>' + f() + '</svg>' : '';
  }

  /* Frase del día para la cinta del inicio. Cambia al mediodía de Uruguay (12:00, -03:00) */
  function cinta(D, ahora, lg) {
    var L = D.frases || [];
    if (!L.length) return '';
    var f = L[(Math.floor((ahora - 15 * 3600000) / 86400000) + 1) % L.length];
    return '<span class="frase">' + esc(f[lg] || f.es) + '</span>';
  }
  return { cinta: cinta, esc: esc, temaEvento: temaEvento, slugTema: slugTema, banderita: banderita, partes: partes, ordenar: ordenar, hero: hero, secciones: secciones, eventos: eventos, notas: notas, ctx: ctx };
});
