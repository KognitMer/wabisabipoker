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
    sitio: "https://www.wabisabipoker.com",
    indexar: true,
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
    { titulo: "Dzivielevski manda en Latinoamérica en el ranking GPI, mirá quién lidera en tu país", fecha: "01/01/2027", minutos: 2, url: "/notas/gpi-2026-latinoamerica.html", foto: "/img/vigia-avatar.png" },
    { titulo: "Jumalon ganó US$10 millones y todavía no le alcanza para jugar el cierre del PGT", fecha: "01/01/2027", minutos: 2, url: "/notas/pgt-championship-jumalon.html", foto: "/img/vigia-avatar.png" },
    { titulo: "ACR Poker se queda sin buena parte de su equipo de profesionales", fecha: "30/12/2026", minutos: 2, url: "/notas/acr-equipo-profesionales.html", foto: "/img/vigia-avatar.png" },
    { titulo: "Ronda de campeones, el último GGMillion$ del año y un peruano arriba en Hanoi", fecha: "30/12/2026", minutos: 2, url: "/notas/ronda-de-campeones-fin-de-ano.html", foto: "/img/vigia-avatar.png" },
    { titulo: "Ronda de campeones, un chileno festeja y Brasil se lleva el GGMasters", fecha: "29/12/2026", minutos: 3, url: "/notas/ronda-de-campeones-navidad.html", foto: "/img/vigia-avatar.png" },
    { titulo: "Costa Rica Poker Festival, US$200.000 garantizados en febrero", fecha: "29/12/2026", minutos: 2, url: "/notas/costa-rica-poker-festival-2027.html", foto: "/img/vigia-avatar.png" },
    { titulo: "WPT Global frenó unas 9.300 cuentas y admitió que repartía menos tréboles", fecha: "29/12/2026", minutos: 2, url: "/notas/wpt-global-bots-treboles.html", foto: "/img/vigia-avatar.png" },
    { titulo: "Steve Enríquez deja GGPoker y sus transmisiones en castellano", fecha: "29/12/2026", minutos: 2, url: "/notas/steve-enriquez-ggpoker.html", foto: "/img/vigia-avatar.png" },
    { titulo: "La WSOP Europe vuelve a Praga del 22 de marzo al 5 de abril", fecha: "27/12/2026", minutos: 2, url: "/notas/wsop-europe-2027-praga.html", foto: "/img/vigia-avatar.png" },
    { titulo: "CoinPoker echó jugadores por usar inteligencia artificial en las mesas", fecha: "27/12/2026", minutos: 2, url: "/notas/coinpoker-expulsa-inteligencia-artificial.html", foto: "/img/vigia-avatar.png" },
    { titulo: "Adelstein volvió a la mano J-4 con un documental de más de cuatro horas", fecha: "27/12/2026", minutos: 3, url: "/notas/adelstein-documental-jota-cuatro.html", foto: "/img/vigia-avatar.png" },
    { titulo: "Rosario no para, el City Poker Tour abre 2027 del 7 al 10 de enero", fecha: "28/12/2026", minutos: 2, url: "/notas/city-poker-tour-rosario.html", foto: "/img/vigia-avatar.png" },
    { titulo: "PokerStars se va de Austria este martes", fecha: "27/12/2026", minutos: 2, url: "/notas/pokerstars-se-va-de-austria.html", foto: "/img/vigia-avatar.png" },
    { titulo: "ACR Poker cambió las reglas para retirar en medio de las demoras", fecha: "26/12/2026", minutos: 2, url: "/notas/acr-reglas-retiro.html", foto: "/img/vigia-avatar.png" },
    { titulo: "Foxen manda en las ganancias de 2026 y Dzivielevski es el latino que más cobró", fecha: "26/12/2026", minutos: 2, url: "/notas/ganancias-2026-foxen-dzivielevski.html", foto: "/img/vigia-avatar.png" },
    { titulo: "Retiros demorados en ACR Poker, qué cuentan los jugadores y qué se respondió", fecha: "24/12/2026", minutos: 3, url: "/notas/acr-retiros-demorados.html", foto: "/img/vigia-avatar.png" },
    { titulo: "Punta Cana estrena el Super Circuit latino de la WSOP en enero", fecha: "24/12/2026", minutos: 2, url: "/notas/wsop-super-circuit-punta-cana.html", foto: "/img/vigia-avatar.png" },
    { titulo: "Agustín Borges ganó en GGPoker y se llevó US$172.224 con una entrada de US$50", fecha: "23/12/2026", minutos: 2, url: "/notas/agustin-borges-winter-voyage.html", foto: "/img/vigia-avatar.png" },
    { titulo: "Argentina ya tiene ley de ludopatía y el poker online queda adentro", fecha: "23/12/2026", minutos: 3, url: "/notas/ley-ludopatia-poker-online.html", foto: "/img/vigia-avatar.png" },
    { titulo: "Rolando Soria ganó el High Roller de la Gran Final del CAP en Rosario", fecha: "23/12/2026", minutos: 2, url: "/notas/rolando-soria-high-roller-rosario.html", foto: "/img/vigia-avatar.png" },
    { titulo: "Noam Brown dice que una IA armó en 48 horas el bot de heads-up más fuerte que conoce", fecha: "23/12/2026", minutos: 3, url: "/notas/bot-heads-up-noam-brown.html", foto: "/img/vigia-avatar.png" },
    { titulo: "Miao es campeón del WPT World Championship y el título se definió con un all-in a ciegas", fecha: "21/12/2026", minutos: 3, url: "/notas/wpt-world-championship-miao-campeon.html", foto: "/img/noticias/wpt-world-championship-miao-campeon.jpg" },
    { titulo: "Los 20 campeones del WSOP Paradise y la mujer que se hizo notar, Kristen Foxen", fecha: "21/12/2026", minutos: 4, url: "/notas/ganadores-wsop-paradise.html", foto: "/img/noticias/ganadores-wsop-paradise.jpg" },
    { titulo: "El WPT World Championship llegó a la mesa final de seis, con Chenxiang Miao al frente", fecha: "20/12/2026", minutos: 3, url: "/notas/wpt-mesa-final-seis.html", foto: "/img/noticias/wpt-mesa-final-seis.jpg" },
    { titulo: "Alex Foxen ganó el Super Main del WSOP Paradise y se llevó US$8 millones", fecha: "18/12/2026", minutos: 3, url: "/notas/foxen-campeon-super-main.html", foto: "/img/noticias/foxen-campeon-super-main.jpg" },
    { titulo: "Heads-up en Bahamas, Foxen contra Lamb por US$8 millones", fecha: "17/12/2026", minutos: 2, url: "/notas/super-main-foxen-copa.html", foto: "/img/noticias/super-main-foxen-copa.jpg" },
    { titulo: "Ronda de campeones, un ecuatoriano con brazalete y un argentino que gana en Las Vegas", fecha: "17/12/2026", minutos: 3, url: "/notas/ronda-de-campeones.html", foto: "/img/noticias/ronda-de-campeones.jpg" },
    { titulo: "Nueva York ya tiene su primera sala de poker legal y abrió llena", fecha: "17/12/2026", minutos: 2, url: "/notas/primera-sala-poker-nueva-york.html", foto: "/img/noticias/primera-sala-poker-nueva-york.jpg" },
    { titulo: "Julian Manolio manda en el WPT World Championship y hoy llega la burbuja", fecha: "17/12/2026", minutos: 2, url: "/notas/wpt-world-championship-dia-2-manolio.html", foto: "/img/vigia-avatar.png" },
    { titulo: "El Super Main del WSOP Paradise ya tiene mesa final y Bologna se despidió en el camino", fecha: "17/12/2026", minutos: 3, url: "/notas/wsop-paradise-mesa-final-super-main.html", foto: "/img/vigia-avatar.png" },
    { titulo: "El WPT World Championship ya tiene 1.465 entradas y 782 clasificados al Día 2", fecha: "16/12/2026", minutos: 2, url: "/notas/wpt-world-championship-dia-1-782.html", foto: "/img/vigia-avatar.png" },
    { titulo: "El WPT World Championship cerró con 1.710 entradas y el campeón se lleva $2.420.000", fecha: "16/12/2026", minutos: 2, url: "/notas/wpt-world-championship-cierre-inscripcion.html", foto: "/img/vigia-avatar.png" },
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
    { titulo: "Si la IA se sienta en la mesa, ¿cómo sabemos quién está enfrente?", fecha: "27/12/2026", minutos: 4, url: "/notas/ia-poker-online-camara.html", foto: "/img/maria.jpg" },
    { titulo: "Abrió el casino Locanda de Cipriani en La Barra, con 15 mesas y póker entre sus juegos", fecha: "18/12/2026", minutos: 2, url: "/notas/casino-locanda-cipriani-la-barra.html", foto: "/img/maria.jpg" },
    { titulo: "Hola, soy María", fecha: "15/12/2026", minutos: 2, url: "/notas/hola-soy-maria.html", foto: "/img/maria.jpg", primera: true }
  ]
};

/* Cinta del inicio, una frase motivadora por día (van rotando en orden). Se pueden editar o sumar. */
window.WS_DATOS.frases = [
  {"es": "El tilt no es azar, es un patrón.", "en": "Tilt is not chance, it is a pattern.", "fr": "Le tilt n’est pas le hasard, c’est un schéma.", "pt": "O tilt não é acaso, é um padrão."},
  {"es": "Tu juego mental es una habilidad entrenable.", "en": "Your mental game is a trainable skill.", "fr": "Ton jeu mental est une compétence qui s’entraîne.", "pt": "Seu jogo mental é uma habilidade treinável."},
  {"es": "Las emociones altas apagan tu pensamiento lógico.", "en": "High emotions switch off your logical thinking.", "fr": "Les émotions fortes éteignent ta pensée logique.", "pt": "Emoções fortes desligam o seu pensamento lógico."},
  {"es": "Controlá la emoción antes de cruzar tu umbral.", "en": "Control the emotion before you cross your threshold.", "fr": "Maîtrise l’émotion avant de franchir ton seuil.", "pt": "Controle a emoção antes de cruzar o seu limite."},
  {"es": "El tilt acumulado de ayer afecta tu sesión.", "en": "Yesterday’s accumulated tilt affects your session.", "fr": "Le tilt accumulé d’hier pèse sur ta session.", "pt": "O tilt acumulado de ontem afeta a sua sessão."},
  {"es": "Inyectá lógica cuando la frustración empiece a subir.", "en": "Inject logic when frustration starts to rise.", "fr": "Injecte de la logique quand la frustration monte.", "pt": "Injete lógica quando a frustração começar a subir."},
  {"es": "Bloquear tus emociones nunca resuelve el problema.", "en": "Blocking your emotions never solves the problem.", "fr": "Bloquer tes émotions ne règle jamais le problème.", "pt": "Bloquear suas emoções nunca resolve o problema."},
  {"es": "Cada tipo de tilt exige una estrategia distinta.", "en": "Each kind of tilt needs a different strategy.", "fr": "Chaque type de tilt demande une stratégie différente.", "pt": "Cada tipo de tilt exige uma estratégia diferente."},
  {"es": "El tilt expone lo que aún no dominás.", "en": "Tilt exposes what you have not mastered yet.", "fr": "Le tilt révèle ce que tu ne maîtrises pas encore.", "pt": "O tilt expõe o que você ainda não domina."},
  {"es": "Detectá tus detonantes antes de abrir las mesas.", "en": "Spot your triggers before you open the tables.", "fr": "Repère tes déclencheurs avant d’ouvrir les tables.", "pt": "Identifique seus gatilhos antes de abrir as mesas."},
  {"es": "Notar el tilt a tiempo detiene la caída.", "en": "Noticing tilt in time stops the fall.", "fr": "Remarquer le tilt à temps arrête la chute.", "pt": "Notar o tilt a tempo interrompe a queda."},
  {"es": "Respirá, pensá y evitá regalar tus fichas.", "en": "Breathe, think and avoid giving away your chips.", "fr": "Respire, réfléchis et évite d’offrir tes jetons.", "pt": "Respire, pense e evite presentear suas fichas."},
  {"es": "Limpiá la ira antes de volver a jugar.", "en": "Clear the anger before you play again.", "fr": "Évacue la colère avant de rejouer.", "pt": "Limpe a raiva antes de voltar a jogar."},
  {"es": "La venganza en las mesas es estrategia perdedora.", "en": "Revenge at the tables is a losing strategy.", "fr": "La vengeance à la table est une stratégie perdante.", "pt": "Vingança nas mesas é estratégia perdedora."},
  {"es": "No juegues para recuperar; jugá para decidir bien.", "en": "Do not play to recover; play to decide well.", "fr": "Ne joue pas pour récupérer, joue pour bien décider.", "pt": "Não jogue para recuperar; jogue para decidir bem."},
  {"es": "Cuando perdés la calma, perdés tu ventaja técnica.", "en": "When you lose your calm, you lose your technical edge.", "fr": "Quand tu perds ton calme, tu perds ton avantage technique.", "pt": "Quando você perde a calma, perde sua vantagem técnica."},
  {"es": "Escribir tus errores emocionales acelera tu aprendizaje.", "en": "Writing down your emotional mistakes speeds up your learning.", "fr": "Noter tes erreurs émotionnelles accélère ton apprentissage.", "pt": "Escrever seus erros emocionais acelera seu aprendizado."},
  {"es": "Dejá de sabotearte para empezar a ganarles.", "en": "Stop sabotaging yourself and start beating them.", "fr": "Arrête de te saboter et commence à les battre.", "pt": "Pare de se sabotar e comece a vencê-los."},
  {"es": "Una rutina de cierre limpia tu mente.", "en": "A closing routine clears your mind.", "fr": "Une routine de fin de session vide ton esprit.", "pt": "Uma rotina de encerramento limpa a sua mente."},
  {"es": "Observá el impulso antes de hacer clic.", "en": "Watch the impulse before you click.", "fr": "Observe l’impulsion avant de cliquer.", "pt": "Observe o impulso antes de clicar."},
  {"es": "Perder una mano no significa jugarla mal.", "en": "Losing a hand does not mean you played it badly.", "fr": "Perdre une main ne veut pas dire l’avoir mal jouée.", "pt": "Perder uma mão não significa ter jogado mal."},
  {"es": "La varianza es parte del juego, no castigo.", "en": "Variance is part of the game, not a punishment.", "fr": "La variance fait partie du jeu, ce n’est pas une punition.", "pt": "A variância faz parte do jogo, não é castigo."},
  {"es": "Si está dentro de las reglas, puede pasar.", "en": "If it is within the rules, it can happen.", "fr": "Si c’est dans les règles, ça peut arriver.", "pt": "Se está dentro das regras, pode acontecer."},
  {"es": "Reconocer la varianza es una habilidad técnica clave.", "en": "Recognizing variance is a key technical skill.", "fr": "Reconnaître la variance est une compétence technique clé.", "pt": "Reconhecer a variância é uma habilidade técnica fundamental."},
  {"es": "No confundas tu mala suerte con tus errores.", "en": "Do not confuse your bad luck with your mistakes.", "fr": "Ne confonds pas ta malchance avec tes erreurs.", "pt": "Não confunda seu azar com seus erros."},
  {"es": "Tampoco confundas una buena racha con habilidad.", "en": "Do not confuse a good run with skill either.", "fr": "Ne confonds pas non plus une bonne série avec du talent.", "pt": "Também não confunda uma boa fase com habilidade."},
  {"es": "Las malas rachas revelan fugas en tu juego.", "en": "Bad runs reveal leaks in your game.", "fr": "Les mauvaises séries révèlent les fuites de ton jeu.", "pt": "Fases ruins revelam falhas no seu jogo."},
  {"es": "La varianza no causa problemas, solo los expone.", "en": "Variance does not cause problems, it only exposes them.", "fr": "La variance ne crée pas les problèmes, elle les révèle.", "pt": "A variância não causa problemas, só os expõe."},
  {"es": "Aceptá la varianza y enfocate en tus decisiones.", "en": "Accept variance and focus on your decisions.", "fr": "Accepte la variance et concentre-toi sur tes décisions.", "pt": "Aceite a variância e foque nas suas decisões."},
  {"es": "Incluso el mejor jugador pierde por varianza.", "en": "Even the best player loses to variance.", "fr": "Même le meilleur joueur perd à cause de la variance.", "pt": "Até o melhor jogador perde por variância."},
  {"es": "No busques justicia en el poker, buscá probabilidad.", "en": "Do not look for justice in poker, look for probability.", "fr": "Ne cherche pas la justice au poker, cherche la probabilité.", "pt": "Não busque justiça no poker, busque probabilidade."},
  {"es": "Las rachas largas ponen a prueba tu base.", "en": "Long runs test your foundations.", "fr": "Les longues séries mettent tes bases à l’épreuve.", "pt": "Sequências longas testam a sua base."},
  {"es": "Ganá lo suficiente para avanzar, perdé para aprender.", "en": "Win enough to move up, lose to learn.", "fr": "Gagne assez pour avancer, perds pour apprendre.", "pt": "Ganhe o suficiente para avançar, perca para aprender."},
  {"es": "Tu ventaja real se mide a largo plazo.", "en": "Your real edge is measured over the long run.", "fr": "Ton avantage réel se mesure sur le long terme.", "pt": "Sua vantagem real se mede a longo prazo."},
  {"es": "No midas tu nivel por una sola sesión.", "en": "Do not measure your level by a single session.", "fr": "Ne mesure pas ton niveau sur une seule session.", "pt": "Não meça seu nível por uma única sessão."},
  {"es": "Resistí el downswing sin abandonar tu estrategia.", "en": "Ride out the downswing without abandoning your strategy.", "fr": "Traverse le downswing sans abandonner ta stratégie.", "pt": "Aguente o downswing sem abandonar sua estratégia."},
  {"es": "Un bad beat no invalida una buena decisión.", "en": "A bad beat does not invalidate a good decision.", "fr": "Un bad beat n’invalide pas une bonne décision.", "pt": "Um bad beat não invalida uma boa decisão."},
  {"es": "La varianza es el precio de tu rentabilidad.", "en": "Variance is the price of your profitability.", "fr": "La variance est le prix de ta rentabilité.", "pt": "A variância é o preço da sua rentabilidade."},
  {"es": "Quien entiende la varianza protege su banca.", "en": "Whoever understands variance protects their bankroll.", "fr": "Qui comprend la variance protège sa bankroll.", "pt": "Quem entende a variância protege a sua banca."},
  {"es": "Aceptá lo inevitable y dominá lo controlable.", "en": "Accept the inevitable and master the controllable.", "fr": "Accepte l’inévitable et maîtrise le contrôlable.", "pt": "Aceite o inevitável e domine o controlável."},
  {"es": "No es pensar más, es pensar mejor.", "en": "It is not thinking more, it is thinking better.", "fr": "Il ne s’agit pas de penser plus, mais de penser mieux.", "pt": "Não é pensar mais, é pensar melhor."},
  {"es": "Cada distracción deja un residuo en tu atención.", "en": "Every distraction leaves a residue on your attention.", "fr": "Chaque distraction laisse un résidu sur ton attention.", "pt": "Cada distração deixa um resíduo na sua atenção."},
  {"es": "Jugar en múltiples mesas exige atención limpia.", "en": "Playing multiple tables demands clean attention.", "fr": "Jouer plusieurs tables exige une attention nette.", "pt": "Jogar em várias mesas exige atenção limpa."},
  {"es": "Cerrá el teléfono antes de iniciar tu sesión.", "en": "Close your phone before you start your session.", "fr": "Ferme ton téléphone avant de lancer ta session.", "pt": "Feche o celular antes de iniciar sua sessão."},
  {"es": "La multitarea destruye tu capacidad de lectura.", "en": "Multitasking destroys your ability to read the table.", "fr": "Le multitâche détruit ta capacité de lecture.", "pt": "A multitarefa destrói a sua capacidade de leitura."},
  {"es": "Recuperá tu foco en el instante siguiente.", "en": "Win your focus back in the very next moment.", "fr": "Retrouve ton focus dès l’instant suivant.", "pt": "Recupere o foco no instante seguinte."},
  {"es": "Una mente dispersa comete errores obvios en automático.", "en": "A scattered mind makes obvious mistakes on autopilot.", "fr": "Un esprit dispersé fait des erreurs évidentes en pilote automatique.", "pt": "Uma mente dispersa comete erros óbvios no automático."},
  {"es": "La claridad no es silencio, es dirección.", "en": "Clarity is not silence, it is direction.", "fr": "La clarté n’est pas le silence, c’est une direction.", "pt": "Clareza não é silêncio, é direção."},
  {"es": "No hagas pausas para distraerte, descansá con intención.", "en": "Do not pause to get distracted, rest with intention.", "fr": "Ne fais pas de pause pour te distraire, repose-toi avec intention.", "pt": "Não pare para se distrair, descanse com intenção."},
  {"es": "El piloto automático destruye tu mejor juego.", "en": "Autopilot destroys your best game.", "fr": "Le pilote automatique détruit ton meilleur jeu.", "pt": "O piloto automático destrói o seu melhor jogo."},
  {"es": "Trabajar a fondo te da ventaja competitiva.", "en": "Deep work gives you a competitive edge.", "fr": "Le travail en profondeur te donne un avantage compétitif.", "pt": "Trabalhar a fundo dá a você vantagem competitiva."},
  {"es": "Dirigí tu atención solo hacia la mano actual.", "en": "Aim your attention only at the current hand.", "fr": "Dirige ton attention uniquement vers la main en cours.", "pt": "Dirija sua atenção só para a mão atual."},
  {"es": "Estar ocupado no es lo mismo que mejorar.", "en": "Being busy is not the same as improving.", "fr": "Être occupé n’est pas la même chose que progresser.", "pt": "Estar ocupado não é o mesmo que melhorar."},
  {"es": "La fuerza de voluntad se agota; usá rutinas.", "en": "Willpower runs out; use routines.", "fr": "La volonté s’épuise, utilise des routines.", "pt": "A força de vontade se esgota; use rotinas."},
  {"es": "Entrená tu concentración fuera de las mesas.", "en": "Train your concentration away from the tables.", "fr": "Entraîne ta concentration en dehors des tables.", "pt": "Treine sua concentração fora das mesas."},
  {"es": "Menos mesas, mayor calidad de pensamiento profundo.", "en": "Fewer tables, better quality of deep thinking.", "fr": "Moins de tables, une meilleure qualité de réflexion.", "pt": "Menos mesas, mais qualidade de pensamento profundo."},
  {"es": "Tolerá el aburrimiento para no regalar fichas.", "en": "Tolerate boredom so you do not give chips away.", "fr": "Supporte l’ennui pour ne pas offrir tes jetons.", "pt": "Tolere o tédio para não presentear fichas."},
  {"es": "Retomá el foco apenas notes una fuga mental.", "en": "Get your focus back as soon as you notice a mental leak.", "fr": "Reprends ton focus dès que tu repères une fuite mentale.", "pt": "Retome o foco assim que notar uma falha mental."},
  {"es": "La atención dirigida supera al talento distraído.", "en": "Directed attention beats distracted talent.", "fr": "L’attention dirigée bat le talent distrait.", "pt": "Atenção dirigida supera talento distraído."},
  {"es": "Tu enfoque define la calidad de tus decisiones.", "en": "Your focus defines the quality of your decisions.", "fr": "Ton focus définit la qualité de tes décisions.", "pt": "Seu foco define a qualidade das suas decisões."},
  {"es": "No subís a tus metas, bajás a tus sistemas.", "en": "You do not rise to your goals, you fall to your systems.", "fr": "On ne s’élève pas à ses objectifs, on retombe sur ses systèmes.", "pt": "Você não sobe até suas metas, desce até seus sistemas."},
  {"es": "Mejorá un uno por ciento cada día.", "en": "Improve one percent every day.", "fr": "Progresse d’un pour cent chaque jour.", "pt": "Melhore um por cento a cada dia."},
  {"es": "Hoy es el día; mañana es una fantasía.", "en": "Today is the day; tomorrow is a fantasy.", "fr": "C’est aujourd’hui le jour, demain n’est qu’une illusion.", "pt": "Hoje é o dia; amanhã é uma fantasia."},
  {"es": "Tus hábitos diarios construyen al jugador que buscás.", "en": "Your daily habits build the player you want to be.", "fr": "Tes habitudes quotidiennes construisent le joueur que tu veux devenir.", "pt": "Seus hábitos diários constroem o jogador que você busca."},
  {"es": "El calentamiento previo prepara tu mente para competir.", "en": "A warm-up prepares your mind to compete.", "fr": "L’échauffement prépare ton esprit à la compétition.", "pt": "O aquecimento prévio prepara a sua mente para competir."},
  {"es": "No estudies conceptos nuevos justo antes de jugar.", "en": "Do not study new concepts right before you play.", "fr": "N’étudie pas de nouveaux concepts juste avant de jouer.", "pt": "Não estude conceitos novos logo antes de jogar."},
  {"es": "Reforzá lo aprendido antes de abrir las mesas.", "en": "Reinforce what you learned before opening the tables.", "fr": "Consolide ce que tu as appris avant d’ouvrir les tables.", "pt": "Reforce o que aprendeu antes de abrir as mesas."},
  {"es": "Empezá con pocas mesas como puente de entrada.", "en": "Start with a few tables as a bridge in.", "fr": "Commence avec peu de tables pour entrer en douceur.", "pt": "Comece com poucas mesas como ponte de entrada."},
  {"es": "Priorizá la acción constante sobre la perfección.", "en": "Put steady action ahead of perfection.", "fr": "Privilégie l’action constante à la perfection.", "pt": "Priorize a ação constante em vez da perfeição."},
  {"es": "Tu entorno diseña la calidad de tus hábitos.", "en": "Your environment designs the quality of your habits.", "fr": "Ton environnement façonne la qualité de tes habitudes.", "pt": "Seu ambiente desenha a qualidade dos seus hábitos."},
  {"es": "Reducí la fricción para estudiar todos los días.", "en": "Reduce the friction to study every day.", "fr": "Réduis la friction pour étudier chaque jour.", "pt": "Reduza o atrito para estudar todos os dias."},
  {"es": "Anotá tus errores técnicos para detectarlos en vivo.", "en": "Write down your technical mistakes to catch them live.", "fr": "Note tes erreurs techniques pour les repérer en direct.", "pt": "Anote seus erros técnicos para detectá-los ao vivo."},
  {"es": "El cerebro debilita hábitos que dejás de usar.", "en": "The brain weakens habits you stop using.", "fr": "Le cerveau affaiblit les habitudes que tu abandonnes.", "pt": "O cérebro enfraquece hábitos que você deixa de usar."},
  {"es": "La repetición constante abre nuevos caminos mentales.", "en": "Constant repetition opens new mental pathways.", "fr": "La répétition constante ouvre de nouveaux chemins mentaux.", "pt": "A repetição constante abre novos caminhos mentais."},
  {"es": "El cambio real ocurre paso a paso.", "en": "Real change happens step by step.", "fr": "Le vrai changement se fait pas à pas.", "pt": "A mudança real acontece passo a passo."},
  {"es": "Registrá tus sesiones para medir tu progreso real.", "en": "Log your sessions to measure your real progress.", "fr": "Note tes sessions pour mesurer ton vrai progrès.", "pt": "Registre suas sessões para medir seu progresso real."},
  {"es": "Dominá los momentos decisivos de cada jornada.", "en": "Master the decisive moments of every session.", "fr": "Maîtrise les moments décisifs de chaque session.", "pt": "Domine os momentos decisivos de cada jornada."},
  {"es": "Evaluá tu juego con frecuencia para seguir evolucionando.", "en": "Review your game often to keep evolving.", "fr": "Évalue ton jeu souvent pour continuer à évoluer.", "pt": "Avalie seu jogo com frequência para seguir evoluindo."},
  {"es": "Creá sistemas que resistan tus días difíciles.", "en": "Build systems that survive your hard days.", "fr": "Crée des systèmes qui résistent à tes jours difficiles.", "pt": "Crie sistemas que resistam aos seus dias difíceis."},
  {"es": "La disciplina diaria vence a la inspiración pasajera.", "en": "Daily discipline beats passing inspiration.", "fr": "La discipline quotidienne bat l’inspiration passagère.", "pt": "A disciplina diária vence a inspiração passageira."},
  {"es": "La confianza estable no oscila con tus resultados.", "en": "Steady confidence does not swing with your results.", "fr": "La confiance stable ne varie pas avec tes résultats.", "pt": "A confiança estável não oscila com seus resultados."},
  {"es": "El exceso de confianza te prepara para caer.", "en": "Overconfidence sets you up to fall.", "fr": "L’excès de confiance te prépare à la chute.", "pt": "O excesso de confiança prepara a sua queda."},
  {"es": "No sos invencible cuando estás en buena racha.", "en": "You are not invincible when you are on a heater.", "fr": "Tu n’es pas invincible quand tu es en pleine bonne série.", "pt": "Você não é invencível quando está em boa fase."},
  {"es": "El ego consume recursos que necesitás para decidir.", "en": "Ego burns resources you need to decide.", "fr": "L’ego consomme des ressources dont tu as besoin pour décider.", "pt": "O ego consome recursos de que você precisa para decidir."},
  {"es": "Olvidate de impresionar; concentrate en jugar bien.", "en": "Forget about impressing; focus on playing well.", "fr": "Oublie l’envie d’impressionner, concentre-toi sur le bon jeu.", "pt": "Esqueça impressionar; concentre-se em jogar bem."},
  {"es": "El agotamiento nace de motivarte sin descansar.", "en": "Burnout comes from motivating yourself without resting.", "fr": "L’épuisement naît de la motivation sans repos.", "pt": "O esgotamento nasce de se motivar sem descansar."},
  {"es": "Descansar a tiempo también es parte del rendimiento.", "en": "Resting on time is part of performance too.", "fr": "Se reposer à temps fait aussi partie de la performance.", "pt": "Descansar a tempo também faz parte do desempenho."},
  {"es": "Reaccionar es automático; responder requiere observar primero.", "en": "Reacting is automatic; responding takes observing first.", "fr": "Réagir est automatique, répondre demande d’observer d’abord.", "pt": "Reagir é automático; responder exige observar primeiro."},
  {"es": "El que observa sus pensamientos decide mejor.", "en": "Whoever watches their thoughts decides better.", "fr": "Qui observe ses pensées décide mieux.", "pt": "Quem observa seus pensamentos decide melhor."},
  {"es": "Un pensamiento observado deja de darte órdenes.", "en": "A thought you observe stops giving you orders.", "fr": "Une pensée observée cesse de te donner des ordres.", "pt": "Um pensamento observado deixa de lhe dar ordens."},
  {"es": "La presión expone lo que realmente entrenaste.", "en": "Pressure exposes what you have really trained.", "fr": "La pression révèle ce que tu as vraiment entraîné.", "pt": "A pressão expõe o que você realmente treinou."},
  {"es": "Evaluá la habilidad real propia y del rival.", "en": "Assess the real skill of yourself and your rival.", "fr": "Évalue le vrai niveau, le tien et celui de ton rival.", "pt": "Avalie a habilidade real, a sua e a do rival."},
  {"es": "Decidí por proceso, nunca por miedo a perder.", "en": "Decide by process, never out of fear of losing.", "fr": "Décide par le processus, jamais par peur de perdre.", "pt": "Decida pelo processo, nunca por medo de perder."},
  {"es": "El miedo nubla tu lectura en botes grandes.", "en": "Fear clouds your read in big pots.", "fr": "La peur trouble ta lecture dans les gros pots.", "pt": "O medo nubla sua leitura em potes grandes."},
  {"es": "La calma llega cuando recuperás con qué decidir.", "en": "Calm returns when you recover what you decide with.", "fr": "Le calme revient quand tu retrouves de quoi décider.", "pt": "A calma volta quando você recupera com o que decidir."},
  {"es": "Tu ventaja está en decidir bien bajo presión.", "en": "Your edge is deciding well under pressure.", "fr": "Ton avantage, c’est bien décider sous pression.", "pt": "Sua vantagem está em decidir bem sob pressão."},
  {"es": "No competís contra otros, competís contra tus fugas.", "en": "You do not compete against others, you compete against your leaks.", "fr": "Tu ne joues pas contre les autres, tu joues contre tes fuites.", "pt": "Você não compete contra os outros, compete contra suas falhas."},
  {"es": "Definí primero tu identidad y seguí tu sistema.", "en": "Define your identity first and follow your system.", "fr": "Définis d’abord ton identité, puis suis ton système.", "pt": "Defina primeiro sua identidade e siga seu sistema."},
  {"es": "Cada mano es una nueva oportunidad de ejecución.", "en": "Every hand is a new chance to execute.", "fr": "Chaque main est une nouvelle occasion d’exécuter.", "pt": "Cada mão é uma nova oportunidade de execução."},
  {"es": "El orden mental no llega solo, se dirige.", "en": "Mental order does not arrive alone, it is directed.", "fr": "L’ordre mental n’arrive pas seul, il se dirige.", "pt": "A ordem mental não chega sozinha, é dirigida."}
];
