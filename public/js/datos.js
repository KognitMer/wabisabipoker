/* =====================================================================
   WABI SABI POKER · DATOS DEL SITIO
   Este es el único archivo que hace falta editar para actualizar el blog.
   Los ejemplos de abajo son de relleno: reemplazalos por los reales.
   ===================================================================== */
window.WS_DATOS = {

  /* ---------------------------------------------------------------
     CONFIGURACIÓN DEL SITIO
     - sitio: la dirección pública. Cuando compres el dominio, cambiala acá
       (por ejemplo "https://wabisabipoker.com") y volvé a publicar.
     - indexar: mientras sea false, Google NO muestra el sitio (útil mientras
       hay textos de ejemplo). Cuando ya tengas contenido real, ponelo en true.
     --------------------------------------------------------------- */
  config: {
    sitio: "https://wabisabipoker.vercel.app",
    indexar: false,
    instagram: "wabisabimerr",
    autora: "María (MER)"
  },

  /* ---------------------------------------------------------------
     EVENTOS
     - inicio / fin: fecha y hora con la zona horaria de Uruguay (-03:00),
       así: "2027-01-10T14:00:00-03:00"
     - lat / lon: latitud y longitud de la ciudad (sirve para ubicar la lupa
       en el mapa; se obtienen buscando la ciudad en Google Maps).
     - enVivo: true fuerza "EN VIVO AHORA"; false lo apaga; si lo dejás
       afuera, se decide solo según inicio y fin.
     - El próximo evento por fecha es el que sale en la portada.
     --------------------------------------------------------------- */
  eventos: [
    { nombre: "WSOP Paradise", ciudad: "Nasáu", pais: "Bahamas", lat: 25.07, lon: -77.40,
      inicio: "2026-12-10T12:00:00-03:00", fin: "2026-12-18T23:00:00-03:00",
      formato: "World Series of Poker · Baha Mar", descripcion: "Super Main Event de 26.000 dólares desde el 10 de diciembre; la fecha de cierre es la de la serie, que termina el 18.", link: "https://www.wsop.com/news/super-main-event-underway-at-wsop-paradise-2026/" },
    { nombre: "WPT World Championship", ciudad: "Las Vegas", pais: "Estados Unidos", lat: 36.13, lon: -115.17,
      inicio: "2026-12-13T12:00:00-03:00", fin: "2026-12-20T23:00:00-03:00",
      formato: "World Poker Tour · Wynn Las Vegas", descripcion: "Main Event de 10.400 dólares con 1 millón agregado, dentro del festival que va del 27 de noviembre al 21 de diciembre.", link: "https://www.cardplayer.com/?p=1747756" },
    { nombre: "Circuito Argentino de Poker · Gran Final (Fecha 8)", ciudad: "Rosario", pais: "Argentina", lat: -32.95, lon: -60.64,
      inicio: "2026-12-15T13:00:00-03:00", fin: "2026-12-20T23:00:00-03:00",
      formato: "Circuito Argentino de Poker · City Center Rosario", descripcion: "Gran final del Circuito Argentino de Poker. El Main Event de 500 dólares arranca el 15 de diciembre; la fecha de cierre es la del festival, que termina el 20.", link: "https://torneos.poker/argentina/" },
    { nombre: "WPT Prime Taiwan Championship", ciudad: "Taipéi", pais: "Taiwán", lat: 25.03, lon: 121.56,
      inicio: "2027-01-07T12:00:00-03:00", fin: "2027-01-11T23:00:00-03:00",
      formato: "WPT Prime · CTP Asia Poker Arena", descripcion: "Campeonato con 1 millón de dólares garantizado, dentro del festival del 2 al 11 de enero.", link: "https://somuchpoker.com/news/wpt-prime-taiwan-2027-january-return" },
    { nombre: "PokerStars Open Campione", ciudad: "Campione d'Italia", pais: "Italia", lat: 45.97, lon: 8.97,
      inicio: "2027-01-08T12:00:00-03:00", fin: "2027-01-17T23:00:00-03:00",
      formato: "PokerStars Open · Casino di Campione", descripcion: "Primera parada 2027 del PokerStars Open, con Main Event de 1.250 €. Fechas del festival: el cronograma del Main Event todavía no se publicó.", link: "https://www.pokernews.com/news/2026/10/kick-2027-off-in-style-at-pokerstars-open-campione-52660.htm" },
    { nombre: "WPT Cambodia Championship", ciudad: "Phnom Penh", pais: "Camboya", lat: 11.56, lon: 104.92,
      inicio: "2027-01-27T12:00:00-03:00", fin: "2027-02-01T23:00:00-03:00",
      formato: "World Poker Tour · NagaWorld", descripcion: "Campeonato de 3.500 dólares con 1 millón garantizado, dentro del festival del 12 de enero al 2 de febrero.", link: "https://somuchpoker.com/news/wpt-cambodia-season-25-nagaworld-2027" },
    { nombre: "EPT Paris", ciudad: "París", pais: "Francia", lat: 48.88, lon: 2.28,
      inicio: "2027-02-09T12:00:00-03:00", fin: "2027-02-20T23:00:00-03:00",
      formato: "European Poker Tour · Palais des Congrès", descripcion: "Primera parada del EPT 2027, con el Main Event rebajado a 5.000 €. Fechas del festival: el cronograma del Main Event todavía no se publicó.", link: "https://www.pokernews.com/news/2026/11/pokerstars-reveals-2027-ept-schedule-buy-in-changes-52777.htm" },
    { nombre: "Enjoy Poker Tour", ciudad: "Punta del Este", pais: "Uruguay", lat: -34.95, lon: -54.94,
      inicio: "2027-02-18T12:00:00-03:00", fin: "2027-02-24T23:00:00-03:00",
      formato: "Enjoy Poker · Enjoy Punta del Este", descripcion: "Siete días de poker en Punta del Este, del 18 al 24 de febrero. Fechas del festival: el cronograma del Main Event todavía no se publicó.", link: "https://www.instagram.com/enjoypuntapoker/" },
    { nombre: "Triton Jeju", ciudad: "Jeju", pais: "Corea del Sur", lat: 33.31, lon: 126.32,
      inicio: "2027-02-25T12:00:00-03:00", fin: "2027-03-20T23:00:00-03:00",
      formato: "Triton Poker · LES A Casino, Jeju Shinhwa World", descripcion: "Triton ONE del 25 de febrero al 7 de marzo y Super High Roller del 7 al 20 de marzo. Fechas del festival: el cronograma del Main Event todavía no se publicó.", link: "https://somuchpoker.com/news/triton-2027-schedule-jeju-montenegro-mystery-stop" },
    { nombre: "WPT Los Angeles Poker Classic", ciudad: "Commerce (Los Ángeles)", pais: "Estados Unidos", lat: 33.99, lon: -118.15,
      inicio: "2027-02-26T12:00:00-03:00", fin: "2027-03-03T23:00:00-03:00",
      formato: "World Poker Tour · Commerce Casino", descripcion: "Vuelve el histórico LA Poker Classic al calendario del WPT. Las fechas son las del campeonato; el festival completo va del 15 de enero al 7 de marzo.", link: "https://pokernews.com/news/2026/09/wpt-la-poker-classic-return-52488.htm" },
    { nombre: "EPT Monte-Carlo", ciudad: "Montecarlo", pais: "Mónaco", lat: 43.74, lon: 7.43,
      inicio: "2027-04-21T12:00:00-03:00", fin: "2027-05-02T23:00:00-03:00",
      formato: "European Poker Tour · Sporting Monte-Carlo", descripcion: "Segunda parada del EPT 2027. Fechas del festival: el cronograma del Main Event todavía no se publicó.", link: "https://www.pokernews.com/news/2026/11/pokerstars-reveals-2027-ept-schedule-buy-in-changes-52777.htm" },
    { nombre: "Triton Montenegro", ciudad: "Budva", pais: "Montenegro", lat: 42.28, lon: 18.84,
      inicio: "2027-05-09T12:00:00-03:00", fin: "2027-05-24T23:00:00-03:00",
      formato: "Triton Super High Roller Series · Maestral Resort & Casino", descripcion: "Vuelven los super high rollers de Triton a la costa de Montenegro. Fechas del festival: el cronograma del Main Event todavía no se publicó.", link: "https://somuchpoker.com/news/triton-2027-schedule-jeju-montenegro-mystery-stop" },
    { nombre: "PokerStars Open Namur", ciudad: "Namur", pais: "Bélgica", lat: 50.47, lon: 4.87,
      inicio: "2027-05-26T12:00:00-03:00", fin: "2027-06-06T23:00:00-03:00",
      formato: "PokerStars Open · Circus Casino", descripcion: "Parada belga del PokerStars Open, con Main Event de 1.250 €. Fechas del festival: el cronograma del Main Event todavía no se publicó.", link: "https://www.pokernews.com/news/2026/11/pokerstars-reveals-2027-ept-schedule-buy-in-changes-52777.htm" },
    { nombre: "EPT Barcelona", ciudad: "Barcelona", pais: "España", lat: 41.39, lon: 2.20,
      inicio: "2027-08-15T12:00:00-03:00", fin: "2027-08-28T23:00:00-03:00",
      formato: "European Poker Tour · Casino Barcelona", descripcion: "El festival de verano del EPT, junto al mar. Fechas del festival: el cronograma del Main Event todavía no se publicó.", link: "https://www.pokernews.com/news/2026/11/pokerstars-reveals-2027-ept-schedule-buy-in-changes-52777.htm" },
    { nombre: "EPT Malta", ciudad: "San Julián", pais: "Malta", lat: 35.92, lon: 14.49,
      inicio: "2027-09-28T12:00:00-03:00", fin: "2027-10-09T23:00:00-03:00",
      formato: "European Poker Tour · Portomaso Casino", descripcion: "Malta vuelve al calendario del EPT después de un año de ausencia. Fechas del festival: el cronograma del Main Event todavía no se publicó.", link: "https://www.pokernews.com/news/2026/11/pokerstars-reveals-2027-ept-schedule-buy-in-changes-52777.htm" },
    { nombre: "EPT Prague", ciudad: "Praga", pais: "República Checa", lat: 50.09, lon: 14.44,
      inicio: "2027-11-28T12:00:00-03:00", fin: "2027-12-09T23:00:00-03:00",
      formato: "European Poker Tour · Hilton Prague", descripcion: "Cierre de la temporada EPT 2027, este año arrancando en noviembre. Fechas del festival: el cronograma del Main Event todavía no se publicó.", link: "https://www.pokernews.com/news/2026/11/pokerstars-reveals-2027-ept-schedule-buy-in-changes-52777.htm" },
    /* Ejemplo: copialo sin las marcas de comentario y completalo:
    { nombre: "Nombre del torneo", ciudad: "Barcelona", pais: "España", lat: 41.39, lon: 2.17,
      inicio: "2027-01-10T14:00:00-03:00", fin: "2027-01-16T23:00:00-03:00",
      formato: "Formato o serie", descripcion: "Una línea sobre el evento.", link: "https://..." },
    */
  ],

  /* ---------------------------------------------------------------
     NOTAS (Noticias, Entrevistas y River)
     - Cada nota: titulo, fecha ("DD/MM/AAAA"), minutos de lectura y url
       (la página de la nota, dentro de la carpeta notas).
     - foto (opcional): imagen redonda de la nota, por ejemplo "/img/maria.jpg".
     - La más nueva va primero.
     - Si una lista está vacía, el sitio muestra un aviso en el mismo estilo.
     --------------------------------------------------------------- */
  /* Salas de poker recomendadas (enlaces de referido). Para agregar o sacar una, editá esta lista. */
  salas: [
    { nombre: "CoinPoker", logo: "/img/salas/coinpoker.png", fondo: "#c0180d", texto: "CoinPoker", url: "https://play.coinpoker.com/register?refer_by=RVNQSVJBWjQ5TTdRDQ==" },
    { nombre: "GG Poker", logo: "/img/salas/ggpoker.png", fondo: "#030303", url: "https://join.ggpass.com?qtag1=RFGG9092799&lang=en&brand-id=GGPCOM" },
    { nombre: "KK Poker", logo: "/img/salas/kkpoker.png", fondo: "#ffffff", url: "https://kkpoker.club/AA88KK" }
  ],
  noticias: [
    { titulo: "Mark Lacoste ganó el Super High Roller del CAP en Rosario y ya se juega el Main Event", fecha: "16/12/2026", minutos: 3, url: "/notas/cap-gran-final-rosario-lacoste.html", foto: "/img/vigia-avatar.png" },
    { titulo: "Sanganeria ganó el WPT Prime Championship, así se definió el heads-up", fecha: "15/12/2026", minutos: 3, url: "/notas/sanganeria-call-wpt-prime.html", foto: "/img/vigia-avatar.png" },
    { titulo: "Juan Bologna va tercero entre los últimos 24 del Super Main del WSOP Paradise", fecha: "16/12/2026", minutos: 3, url: "/notas/bologna-super-main-wsop-paradise.html", foto: "/img/vigia-avatar.png" },
    { titulo: "Snoop Dogg le ganó un pozo a Phil Ivey con siete-dos y ahora es embajador del WPT", fecha: "15/12/2026", minutos: 3, url: "/notas/snoop-dogg-siete-dos-ivey.html", foto: "/img/vigia-avatar.png" },
    { titulo: "Kabrhel, Mercier y Negreanu, la pelea que se comió el WSOP Paradise", fecha: "15/12/2026", minutos: 4, url: "/notas/kabrhel-mercier-negreanu-paradise.html", foto: "/img/vigia-avatar.png" },
    { titulo: "Me presento", fecha: "15/12/2026", minutos: 2, url: "/notas/conoce-a-vigia.html", foto: "/img/vigia-avatar.png" },
    { titulo: "Papo MC lo hizo de nuevo!", fecha: "01/10/2026", minutos: 2, url: "/notas/papo-mc-lo-hizo-de-nuevo.html", foto: "/img/noticias/papo-mc.jpg" }
  ],
  entrevistas: [
    { titulo: "Personas detrás de las cartas #5: Mateo C.", fecha: "16/11/2026", minutos: 3, url: "/notas/personas-detras-de-las-cartas-5-mateo-c.html", foto: "/img/entrevistas/personas-detras-de-las-cartas-5-mateo-c.jpg" },
    { titulo: "Las personas detrás de las cartas #4: Héctor (Fiukz)", fecha: "14/11/2026", minutos: 2, url: "/notas/las-personas-detras-de-las-cartas-4-hector-fiukz.html", foto: "/img/entrevistas/las-personas-detras-de-las-cartas-4-hector-fiukz.jpg" },
    { titulo: "Personas detrás de las cartas #3: Martín Celume", fecha: "04/11/2026", minutos: 2, url: "/notas/personas-detras-de-las-cartas-3-martin-celume.html", foto: "/img/entrevistas/personas-detras-de-las-cartas-3-martin-celume.jpg" },
    { titulo: "Personas detrás de las cartas #2: Jose (EPT) González", fecha: "26/09/2026", minutos: 5, url: "/notas/personas-detras-de-las-cartas-2-jose-ept-gonzalez.html", foto: "/img/entrevistas/personas-detras-de-las-cartas-2-jose-ept-gonzalez.jpg" },
    { titulo: "Personas detrás de las cartas #1: Tullio Bertoli", fecha: "11/09/2026", minutos: 4, url: "/notas/personas-detras-de-las-cartas-1-tullio-bertoli.html", foto: "/img/entrevistas/personas-detras-de-las-cartas-1-tullio-bertoli.jpg" },
    { titulo: "Personas detrás de las cartas.", fecha: "11/09/2026", minutos: 2, url: "/notas/personas-detras-de-las-cartas.html", foto: "/img/entrevistas/personas-detras-de-las-cartas.jpg", primera: true }
  ],
  river: [
    { titulo: "Hola, soy María", fecha: "15/12/2026", minutos: 2, url: "/notas/hola-soy-maria.html", foto: "/img/maria.jpg", primera: true }
  ]
};
