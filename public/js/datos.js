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
    { titulo: "Si la IA se sienta en la mesa, ¿cómo sabemos quién está enfrente?", fecha: "27/12/2026", minutos: 4, url: "/notas/ia-poker-online-camara.html", foto: "/img/vigia-avatar.png" },
    { titulo: "Abrió el casino Locanda de Cipriani en La Barra, con 15 mesas y póker entre sus juegos", fecha: "18/12/2026", minutos: 2, url: "/notas/casino-locanda-cipriani-la-barra.html", foto: "/img/maria.jpg" },
    { titulo: "Hola, soy María", fecha: "15/12/2026", minutos: 2, url: "/notas/hola-soy-maria.html", foto: "/img/maria.jpg", primera: true }
  ]
};

/* Cinta del inicio, una frase motivadora por día (van rotando en orden). Se pueden editar o sumar. */
window.WS_DATOS.frases = [
  {"es": "Una mala mano no define tu juego", "en": "One bad hand does not define your game", "fr": "Une mauvaise main ne définit pas ton jeu", "pt": "Uma mão ruim não define o seu jogo"},
  {"es": "Decidí bien y dejá que las cartas hagan lo suyo", "en": "Decide well and let the cards do their thing", "fr": "Décide bien et laisse les cartes faire le reste", "pt": "Decida bem e deixe as cartas fazerem o resto"},
  {"es": "La paciencia también es una jugada", "en": "Patience is a move too", "fr": "La patience est aussi un coup", "pt": "Paciência também é jogada"},
  {"es": "Foldear a tiempo es ganar algo", "en": "Folding in time is a win too", "fr": "Se coucher à temps, c’est déjà gagner", "pt": "Foldar na hora certa também é ganhar"},
  {"es": "Cada error es una mano más de aprendizaje", "en": "Every mistake is one more hand of learning", "fr": "Chaque erreur est une main de plus pour apprendre", "pt": "Cada erro é mais uma mão de aprendizado"},
  {"es": "Respirá antes de pagar", "en": "Breathe before you call", "fr": "Respire avant de payer", "pt": "Respire antes de pagar"},
  {"es": "No persigas lo perdido, cuidá lo que viene", "en": "Do not chase what is gone, look after what comes next", "fr": "Ne cours pas après le perdu, soigne la suite", "pt": "Não corra atrás do perdido, cuide do que vem"},
  {"es": "Lo imperfecto también tiene su belleza", "en": "Imperfection has its own beauty", "fr": "L’imparfait a aussi sa beauté", "pt": "O imperfeito também tem beleza"},
  {"es": "Jugá tu juego, no el ego de otro", "en": "Play your game, not someone else’s ego", "fr": "Joue ton jeu, pas l’ego des autres", "pt": "Jogue o seu jogo, não o ego dos outros"},
  {"es": "Mientras tengas fichas, hay partida", "en": "A chip and a chair is still a game", "fr": "Tant qu’il te reste un jeton, la partie continue", "pt": "Enquanto houver ficha, há jogo"},
  {"es": "El resultado de hoy no cuenta toda la historia", "en": "Today’s result is not the whole story", "fr": "Le résultat du jour ne dit pas tout", "pt": "O resultado de hoje não conta tudo"},
  {"es": "Estudiar un rato vale más que quejarse dos", "en": "A little study beats a lot of complaining", "fr": "Étudier un peu vaut mieux que râler beaucoup", "pt": "Estudar um pouco vale mais que reclamar muito"},
  {"es": "La calma es una ventaja", "en": "Calm is an edge", "fr": "Le calme est un avantage", "pt": "Calma é vantagem"},
  {"es": "Saber parar también es saber jugar", "en": "Knowing when to stop is part of the game", "fr": "Savoir s’arrêter, c’est aussi savoir jouer", "pt": "Saber parar também é saber jogar"},
  {"es": "Confiá en tu lectura y aprendé de ella", "en": "Trust your read and learn from it", "fr": "Fie-toi à ta lecture et apprends d’elle", "pt": "Confie na sua leitura e aprenda com ela"},
  {"es": "El river no perdona, pero enseña", "en": "The river can be harsh, but it teaches", "fr": "La river ne pardonne pas, mais elle enseigne", "pt": "O river não perdoa, mas ensina"},
  {"es": "Una decisión a la vez", "en": "One decision at a time", "fr": "Une décision à la fois", "pt": "Uma decisão de cada vez"},
  {"es": "La constancia le gana al apuro", "en": "Consistency beats hurry", "fr": "La constance bat la précipitation", "pt": "Constância vence a pressa"},
  {"es": "Hoy es buen día para jugar tu mejor versión", "en": "Today is a good day to play your best game", "fr": "Aujourd’hui, joue ta meilleure version", "pt": "Hoje é um bom dia para jogar a sua melhor versão"},
  {"es": "Perder una mano no es perder el rumbo", "en": "Losing a hand is not losing your way", "fr": "Perdre une main, ce n’est pas perdre le cap", "pt": "Perder uma mão não é perder o rumo"},
  {"es": "Mirá la mesa, ahí está la información", "en": "Watch the table, the information is there", "fr": "Regarde la table, l’information est là", "pt": "Olhe a mesa, a informação está ali"},
  {"es": "El que aprende siempre suma", "en": "Whoever keeps learning keeps adding up", "fr": "Qui apprend avance toujours", "pt": "Quem aprende sempre soma"},
  {"es": "Primero la cabeza, después las fichas", "en": "Head first, chips second", "fr": "La tête d’abord, les jetons ensuite", "pt": "Primeiro a cabeça, depois as fichas"},
  {"es": "No hace falta jugar todas", "en": "You do not have to play every hand", "fr": "Pas besoin de jouer toutes les mains", "pt": "Não precisa jogar todas"},
  {"es": "La suerte va y viene, el criterio se queda", "en": "Luck comes and goes, judgment stays", "fr": "La chance va et vient, le jugement reste", "pt": "A sorte vai e vem, o critério fica"},
  {"es": "Disfrutá el camino, también es parte del premio", "en": "Enjoy the road, it is part of the prize", "fr": "Savoure le chemin, il fait partie du prix", "pt": "Curta o caminho, ele também é prêmio"},
  {"es": "Un buen descanso mejora cualquier estrategia", "en": "Good rest improves any strategy", "fr": "Un bon repos améliore toute stratégie", "pt": "Um bom descanso melhora qualquer estratégia"},
  {"es": "Animate, pero con un plan", "en": "Be bold, but have a plan", "fr": "Ose, mais avec un plan", "pt": "Arrisque, mas com um plano"},
  {"es": "La mesa de mañana empieza en lo que aprendés hoy", "en": "Tomorrow’s table starts with what you learn today", "fr": "La table de demain commence avec ce que tu apprends aujourd’hui", "pt": "A mesa de amanhã começa no que você aprende hoje"},
  {"es": "Tratá bien a la mesa y a tu cabeza", "en": "Be kind to the table and to your mind", "fr": "Prends soin de la table et de ta tête", "pt": "Trate bem a mesa e a sua cabeça"},
  {"es": "Equivocarse es parte del juego, seguí", "en": "Mistakes are part of the game, keep going", "fr": "Se tromper fait partie du jeu, continue", "pt": "Errar faz parte do jogo, siga"},
];
