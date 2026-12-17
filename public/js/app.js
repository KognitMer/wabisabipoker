/* En el navegador: vuelve a armar las listas con la fecha y hora de ahora,
   así "EN VIVO AHORA" y "PRÓXIMO" siempre están al día. */
(function () {
  var D = window.WS_DATOS, R = window.WS_RENDER;
  if (!D || !R) return;
  var X = R.ctx(window.WS_I18N, document.documentElement.lang || 'es');
  function $(s) { return document.querySelector(s); }
  var ahora = Date.now(), pag = document.body.getAttribute('data-pagina');
  if (pag === 'inicio') {
    var h = R.hero(D, ahora, X);
    $('#cinta-dia').innerHTML = R.cinta(D, ahora, document.documentElement.lang || 'es');
    $('#hero-chip').textContent = h.chip;
    $('#hero-titulo').textContent = h.titulo;
    $('#hero-meta').textContent = h.meta;
    $('#hero-desc').textContent = h.desc;
    $('#lupas').innerHTML = h.lupas;
    $('#hero').classList.toggle('der', h.der);
    $('#secciones').innerHTML = R.secciones(D, ahora, X);
  } else if (pag === 'eventos') $('#lista').innerHTML = R.eventos(D, ahora, X);
})();
