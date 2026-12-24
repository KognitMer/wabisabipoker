/* Textos del sitio en cada idioma (es, en, fr, pt).
   - ui: todo lo que dice la interfaz.
   - paises / ciudades: cómo se escribe cada lugar (si falta, queda en español).
   - eventos: traducción de cada evento, por su nombre en español (si falta, queda en español).
   - notas: traducción del título de cada nota, por su dirección en español. Solo va
     una nota acá cuando ya existe su versión traducida en notas/<idioma>/. */
window.WS_I18N = {
  es: {
    loc: 'es-UY', og: 'es_UY', nombre: 'Español',
    ui: {
      nav: { noticias: 'Noticias', entrevistas: 'Entrevistas', eventos: 'Eventos', river: 'River' },
      skip: 'Saltar al contenido', logoAlt: 'WABI SABI POKER, inicio', navLabel: 'Secciones', langLabel: 'Idioma', pie: 'WABI SABI POKER',
      estados: { vivo: 'EN VIVO AHORA', prox: 'PRÓXIMO EN VIVO', prog: 'PROGRAMADO', fin: 'FINALIZADO' },
      chipSoon: 'PRÓXIMAMENTE', heroVacioT: 'Nuevo evento en camino', heroVacioD: 'Todavía no hay un evento cargado. Pronto vuelvo con el calendario.',
      btnCal: 'Ver calendario de eventos →', calAria: 'Ver el calendario de eventos', notiAria: 'Ver las noticias de',
      mapAria: 'Mapamundi con lupas sobre los eventos en vivo y el próximo evento',
      lupaVivo: 'EN VIVO', lupaProx: 'PRÓXIMO', bandera: 'Bandera de',
      verTodo: 'Ver todo →', leer: 'Leer →', min: 'min', primera: 'PRIMERA NOTA', soloEs: 'Disponible en español',
      tag: { noticias: 'NOTICIA', entrevistas: 'ENTREVISTA', eventos: 'EVENTO', river: 'LIBRE' },
      vacioNotas: 'Todavía no hay notas acá. La primera aparece pronto.', vacioEventos: 'Todavía no hay eventos cargados. El calendario llega pronto.',
      home: { titulo: 'WABI SABI POKER · Blog de poker de María', desc: 'Noticias de poker, entrevistas y eventos para seguir, y River, la sección libre de María (MER) desde Uruguay.', h1: 'WABI SABI POKER, el blog de poker de María' },
      secs: {
        noticias: { n: 'Noticias', lema: 'Lo que pasa en las mesas y en la industria', vacio: 'Todavía no hay noticias. Las primeras aparecen pronto.', desc: 'Noticias de poker contadas por VigIA: resultados, torneos y momentos clave de las mesas, con fuentes citadas y mirada propia.' },
        entrevistas: { n: 'Entrevistas', lema: 'Charlas con jugadores y gente del ambiente', vacio: 'Todavía no hay entrevistas. Las primeras aparecen pronto.', desc: 'Entrevistas a jugadores y gente del ambiente del poker: la serie Personas detrás de las cartas, historias de adentro y afuera de la mesa.' },
        eventos: { n: 'Eventos', lema: 'Torneos, fechas y cobertura', vacio: 'Todavía no hay eventos cargados. El calendario llega pronto.', desc: 'Calendario de torneos de poker en vivo: WPT, EPT, Circuito Argentino y Enjoy Poker Tour, con fechas, ciudad y sede de cada evento.' },
        river: { n: 'River', lema: 'Modo libre: lo que quiera, cuando quiera', vacio: 'Todavía no hay notas. La primera aparece pronto.', desc: 'River: la sección libre de María (MER) sobre poker, mente y todo lo que se le cruza entre mano y mano.' }
      },
      kognit: { texto: 'Mente y rendimiento para jugadores: la app en la que estoy trabajando.', link: 'Conocer Kognit →' },
      salas: { h2: 'Salas de poker que recomiendo', cinta: 'SOLO MAYORES DE 18 · JUGÁ CON RESPONSABILIDAD · ENLACES DE REFERIDO · ' }
    },
    paises: {}, ciudades: {}, eventos: {}, notas: {}
  },

  en: {
    loc: 'en-GB', og: 'en_US', nombre: 'English',
    ui: {
      nav: { noticias: 'News', entrevistas: 'Interviews', eventos: 'Events', river: 'River' },
      skip: 'Skip to content', logoAlt: 'WABI SABI POKER, home', navLabel: 'Sections', langLabel: 'Language', pie: 'WABI SABI POKER',
      estados: { vivo: 'LIVE NOW', prox: 'NEXT LIVE', prog: 'SCHEDULED', fin: 'FINISHED' },
      chipSoon: 'COMING SOON', heroVacioT: 'A new event is on its way', heroVacioD: 'No event has been added yet. I will be back with the calendar soon.',
      btnCal: 'See the events calendar →', calAria: 'See the events calendar', notiAria: 'See the news about',
      mapAria: 'World map with magnifying glasses over the live event and the next event',
      lupaVivo: 'LIVE', lupaProx: 'NEXT', bandera: 'Flag of',
      verTodo: 'See all →', leer: 'Read →', min: 'min', primera: 'FIRST POST', soloEs: 'Available in Spanish',
      tag: { noticias: 'NEWS', entrevistas: 'INTERVIEW', eventos: 'EVENT', river: 'FREESTYLE' },
      vacioNotas: 'No posts here yet. The first one is coming soon.', vacioEventos: 'No events added yet. The calendar is coming soon.',
      home: { titulo: 'WABI SABI POKER · María’s poker blog', desc: 'Poker news, interviews and events to follow, plus River, the free-form section by María (MER) from Uruguay.', h1: 'WABI SABI POKER, María’s poker blog' },
      secs: {
        noticias: { n: 'News', lema: 'What is happening at the tables and in the industry', vacio: 'No news yet. The first stories are coming soon.', desc: 'Poker news told by VigIA: results, tournaments and key moments from the tables, with cited sources and a point of view.' },
        entrevistas: { n: 'Interviews', lema: 'Conversations with players and people from the scene', vacio: 'No interviews yet. The first ones are coming soon.', desc: 'Interviews with players and people from the poker world: the series People Behind the Cards, stories from both sides of the table.' },
        eventos: { n: 'Events', lema: 'Tournaments, dates and coverage', vacio: 'No events added yet. The calendar is coming soon.', desc: 'Live poker tournament calendar: WPT, EPT, the Argentine Circuit and the Enjoy Poker Tour, with dates, city and venue for each event.' },
        river: { n: 'River', lema: 'Free mode: whatever I want, whenever I want', vacio: 'No posts yet. The first one is coming soon.', desc: 'River: the free-form section by María (MER) about poker, the mind and whatever crosses her path between hands.' }
      },
      kognit: { texto: 'Mind and performance for players: the app I am working on.', link: 'Discover Kognit →' },
      salas: { h2: 'Poker rooms I recommend', cinta: 'ADULTS ONLY (18+) · PLAY RESPONSIBLY · REFERRAL LINKS · ' }
    },
    paises: { 'estados unidos': 'United States', 'taiwan': 'Taiwan', 'camboya': 'Cambodia', 'francia': 'France', 'monaco': 'Monaco', 'belgica': 'Belgium', 'espana': 'Spain', 'republica checa': 'Czech Republic', 'china': 'China', 'corea del sur': 'South Korea', 'suecia': 'Sweden', 'hungria': 'Hungary', 'vietnam': 'Vietnam', 'noruega': 'Norway', 'filipinas': 'Philippines' },
    ciudades: { 'Nasáu': 'Nassau', 'Taipéi': 'Taipei', 'París': 'Paris', 'Commerce (Los Ángeles)': 'Commerce (Los Angeles)', 'Montecarlo': 'Monte Carlo', 'San Julián': 'St. Julian’s', 'Praga': 'Prague' },
    eventos: {
      'WSOP Paradise': { descripcion: 'US$26,000 Super Main Event from 10 December; the closing date is that of the series, which ends on the 18th.' },
      'WPT World Championship': { descripcion: 'US$10,400 Main Event with $1 million added, part of the festival running from 27 November to 21 December.' },
      'Circuito Argentino de Poker · Gran Final (Fecha 8)': { nombre: 'Argentine Poker Circuit · Grand Final (Leg 8)', formato: 'Argentine Poker Circuit · City Center Rosario', descripcion: 'Grand final of the Argentine Poker Circuit. The US$500 Main Event starts on 15 December; the dates shown are those of the festival, which ends on the 20th.' },
      'WPT Prime Taiwan Championship': { descripcion: 'Championship with $1 million guaranteed, part of the festival from 2 to 11 January.' },
      'WPT Cambodia Championship': { descripcion: 'US$3,500 championship with $1 million guaranteed, part of the festival from 12 January to 2 February.' },
      'EPT Paris': { descripcion: 'First stop of EPT 2027, with the Main Event lowered to €5,000. Festival dates: the Main Event schedule has not been published yet.' },
      'Enjoy Poker Tour': { descripcion: 'Seven days of poker in Punta del Este, from 18 to 24 February. Festival dates: the Main Event schedule has not been published yet.' },
      'WPT Los Angeles Poker Classic': { descripcion: 'The historic LA Poker Classic returns to the WPT calendar. The dates are those of the championship; the full festival runs from 15 January to 7 March.' },
      'EPT Monte-Carlo': { descripcion: 'Second stop of EPT 2027. Festival dates: the Main Event schedule has not been published yet.' },
      'PokerStars Open Namur': { descripcion: 'Belgian stop of the PokerStars Open, with a €1,250 Main Event. Festival dates: the Main Event schedule has not been published yet.' },
      'EPT Barcelona': { descripcion: 'The EPT summer festival, by the sea. Festival dates: the Main Event schedule has not been published yet.' },
      'EPT Malta': { descripcion: 'Malta returns to the EPT calendar after a year away. Festival dates: the Main Event schedule has not been published yet.' },
      'EPT Prague': { descripcion: 'Closing stop of the 2027 EPT season, this year starting in November. Festival dates: the Main Event schedule has not been published yet.' }
    },
    notas: {}
  },

  fr: {
    loc: 'fr-FR', og: 'fr_FR', nombre: 'Français',
    ui: {
      nav: { noticias: 'Actualités', entrevistas: 'Entretiens', eventos: 'Événements', river: 'River' },
      skip: 'Aller au contenu', logoAlt: 'WABI SABI POKER, accueil', navLabel: 'Rubriques', langLabel: 'Langue', pie: 'WABI SABI POKER',
      estados: { vivo: 'EN DIRECT', prox: 'PROCHAIN EN DIRECT', prog: 'PROGRAMMÉ', fin: 'TERMINÉ' },
      chipSoon: 'BIENTÔT', heroVacioT: 'Un nouvel événement arrive', heroVacioD: 'Aucun événement n’a encore été ajouté. Je reviens bientôt avec le calendrier.',
      btnCal: 'Voir le calendrier des événements →', notiAria: 'Voir les actualités de', calAria: 'Voir le calendrier des événements',
      mapAria: 'Planisphère avec des loupes sur l’événement en direct et le prochain événement',
      lupaVivo: 'EN DIRECT', lupaProx: 'PROCHAIN', bandera: 'Drapeau :',
      verTodo: 'Tout voir →', leer: 'Lire →', min: 'min', primera: 'PREMIER ARTICLE', soloEs: 'Disponible en espagnol',
      tag: { noticias: 'ACTU', entrevistas: 'ENTRETIEN', eventos: 'ÉVÉNEMENT', river: 'LIBRE' },
      vacioNotas: 'Pas encore d’articles ici. Le premier arrive bientôt.', vacioEventos: 'Aucun événement ajouté pour le moment. Le calendrier arrive bientôt.',
      home: { titulo: 'WABI SABI POKER · Le blog poker de María', desc: 'Actualités poker, entretiens et événements à suivre, plus River, la rubrique libre de María (MER) depuis l’Uruguay.', h1: 'WABI SABI POKER, le blog poker de María' },
      secs: {
        noticias: { n: 'Actualités', lema: 'Ce qui se passe aux tables et dans l’industrie', vacio: 'Pas encore d’actualités. Les premières arrivent bientôt.', desc: 'L’actualité poker racontée par VigIA : résultats, tournois et moments clés des tables, avec sources citées et regard personnel.' },
        entrevistas: { n: 'Entretiens', lema: 'Discussions avec des joueurs et des gens du milieu', vacio: 'Pas encore d’entretiens. Les premiers arrivent bientôt.', desc: 'Entretiens avec des joueurs et des gens du monde du poker : la série Les personnes derrière les cartes, des histoires de l’intérieur et de l’extérieur de la table.' },
        eventos: { n: 'Événements', lema: 'Tournois, dates et couverture', vacio: 'Aucun événement ajouté pour le moment. Le calendrier arrive bientôt.', desc: 'Calendrier des tournois de poker live : WPT, EPT, Circuit argentin et Enjoy Poker Tour, avec dates, ville et lieu de chaque événement.' },
        river: { n: 'River', lema: 'Mode libre : ce que je veux, quand je veux', vacio: 'Pas encore d’articles. Le premier arrive bientôt.', desc: 'River : la rubrique libre de María (MER) sur le poker, l’esprit et tout ce qui lui passe par la tête entre deux mains.' }
      },
      kognit: { texto: 'Mental et performance pour les joueurs : l’application sur laquelle je travaille.', link: 'Découvrir Kognit →' },
      salas: { h2: 'Salles de poker que je recommande', cinta: 'RÉSERVÉ AUX MAJEURS (18+) · JOUEZ AVEC MODÉRATION · LIENS DE PARRAINAGE · ' }
    },
    paises: { 'estados unidos': 'États-Unis', 'argentina': 'Argentine', 'taiwan': 'Taïwan', 'camboya': 'Cambodge', 'francia': 'France', 'monaco': 'Monaco', 'belgica': 'Belgique', 'espana': 'Espagne', 'malta': 'Malte', 'republica checa': 'République tchèque', 'china': 'Chine', 'corea del sur': 'Corée du Sud', 'suecia': 'Suède', 'hungria': 'Hongrie', 'vietnam': 'Vietnam', 'noruega': 'Norvège', 'filipinas': 'Philippines' },
    ciudades: { 'Nasáu': 'Nassau', 'Taipéi': 'Taipei', 'París': 'Paris', 'Commerce (Los Ángeles)': 'Commerce (Los Angeles)', 'Montecarlo': 'Monte-Carlo', 'San Julián': 'Saint-Julien', 'Praga': 'Prague' },
    eventos: {
      'WSOP Paradise': { descripcion: 'Super Main Event à 26 000 $ à partir du 10 décembre ; la date de fin est celle de la série, qui se termine le 18.' },
      'WPT World Championship': { descripcion: 'Main Event à 10 400 $ avec 1 million ajouté, dans le cadre du festival qui court du 27 novembre au 21 décembre.' },
      'Circuito Argentino de Poker · Gran Final (Fecha 8)': { nombre: 'Circuit argentin de poker · Grande finale (étape 8)', formato: 'Circuit argentin de poker · City Center Rosario', descripcion: 'Grande finale du Circuit argentin de poker. Le Main Event à 500 $ commence le 15 décembre ; les dates indiquées sont celles du festival, qui se termine le 20.' },
      'WPT Prime Taiwan Championship': { descripcion: 'Championnat avec 1 million de dollars garantis, dans le cadre du festival du 2 au 11 janvier.' },
      'WPT Cambodia Championship': { descripcion: 'Championnat à 3 500 $ avec 1 million garanti, dans le cadre du festival du 12 janvier au 2 février.' },
      'EPT Paris': { descripcion: 'Première étape de l’EPT 2027, avec un Main Event ramené à 5 000 €. Dates du festival : le programme du Main Event n’est pas encore publié.' },
      'Enjoy Poker Tour': { descripcion: 'Sept jours de poker à Punta del Este, du 18 au 24 février. Dates du festival : le programme du Main Event n’est pas encore publié.' },
      'WPT Los Angeles Poker Classic': { descripcion: 'Le mythique LA Poker Classic revient au calendrier du WPT. Les dates sont celles du championnat ; le festival complet va du 15 janvier au 7 mars.' },
      'EPT Monte-Carlo': { descripcion: 'Deuxième étape de l’EPT 2027. Dates du festival : le programme du Main Event n’est pas encore publié.' },
      'PokerStars Open Namur': { descripcion: 'Étape belge du PokerStars Open, avec un Main Event à 1 250 €. Dates du festival : le programme du Main Event n’est pas encore publié.' },
      'EPT Barcelona': { descripcion: 'Le festival d’été de l’EPT, au bord de la mer. Dates du festival : le programme du Main Event n’est pas encore publié.' },
      'EPT Malta': { descripcion: 'Malte revient au calendrier de l’EPT après un an d’absence. Dates du festival : le programme du Main Event n’est pas encore publié.' },
      'EPT Prague': { descripcion: 'Clôture de la saison EPT 2027, qui démarre cette année en novembre. Dates du festival : le programme du Main Event n’est pas encore publié.' }
    },
    notas: {}
  },

  pt: {
    loc: 'pt-BR', og: 'pt_BR', nombre: 'Português',
    ui: {
      nav: { noticias: 'Notícias', entrevistas: 'Entrevistas', eventos: 'Eventos', river: 'River' },
      skip: 'Ir para o conteúdo', logoAlt: 'WABI SABI POKER, início', navLabel: 'Seções', langLabel: 'Idioma', pie: 'WABI SABI POKER',
      estados: { vivo: 'AO VIVO AGORA', prox: 'PRÓXIMO AO VIVO', prog: 'PROGRAMADO', fin: 'ENCERRADO' },
      chipSoon: 'EM BREVE', heroVacioT: 'Um novo evento a caminho', heroVacioD: 'Ainda não há nenhum evento cadastrado. Logo volto com o calendário.',
      btnCal: 'Ver o calendário de eventos →', notiAria: 'Ver as notícias de', calAria: 'Ver o calendário de eventos',
      mapAria: 'Mapa-múndi com lupas sobre o evento ao vivo e o próximo evento',
      lupaVivo: 'AO VIVO', lupaProx: 'PRÓXIMO', bandera: 'Bandeira de',
      verTodo: 'Ver tudo →', leer: 'Ler →', min: 'min', primera: 'PRIMEIRA NOTA', soloEs: 'Disponível em espanhol',
      tag: { noticias: 'NOTÍCIA', entrevistas: 'ENTREVISTA', eventos: 'EVENTO', river: 'LIVRE' },
      vacioNotas: 'Ainda não há notas aqui. A primeira aparece em breve.', vacioEventos: 'Ainda não há eventos cadastrados. O calendário chega em breve.',
      home: { titulo: 'WABI SABI POKER · O blog de poker da María', desc: 'Notícias de poker, entrevistas e eventos para acompanhar, e River, a seção livre da María (MER) desde o Uruguai.', h1: 'WABI SABI POKER, o blog de poker da María' },
      secs: {
        noticias: { n: 'Notícias', lema: 'O que acontece nas mesas e na indústria', vacio: 'Ainda não há notícias. As primeiras aparecem em breve.', desc: 'Notícias de poker contadas pelo VigIA: resultados, torneios e momentos-chave das mesas, com fontes citadas e olhar próprio.' },
        entrevistas: { n: 'Entrevistas', lema: 'Conversas com jogadores e gente do meio', vacio: 'Ainda não há entrevistas. As primeiras aparecem em breve.', desc: 'Entrevistas com jogadores e gente do mundo do poker: a série Pessoas por trás das cartas, histórias de dentro e de fora da mesa.' },
        eventos: { n: 'Eventos', lema: 'Torneios, datas e cobertura', vacio: 'Ainda não há eventos cadastrados. O calendário chega em breve.', desc: 'Calendário de torneios de poker ao vivo: WPT, EPT, Circuito Argentino e Enjoy Poker Tour, com datas, cidade e local de cada evento.' },
        river: { n: 'River', lema: 'Modo livre: o que eu quiser, quando eu quiser', vacio: 'Ainda não há notas. A primeira aparece em breve.', desc: 'River: a seção livre da María (MER) sobre poker, mente e tudo o que passa pela cabeça dela entre uma mão e outra.' }
      },
      kognit: { texto: 'Mente e desempenho para jogadores: o app em que estou trabalhando.', link: 'Conhecer o Kognit →' },
      salas: { h2: 'Salas de poker que eu recomendo', cinta: 'SOMENTE MAIORES DE 18 · JOGUE COM RESPONSABILIDADE · LINKS DE INDICAÇÃO · ' }
    },
    paises: { 'camboya': 'Camboja', 'francia': 'França', 'uruguay': 'Uruguai', 'monaco': 'Mônaco', 'belgica': 'Bélgica', 'espana': 'Espanha', 'republica checa': 'República Tcheca', 'china': 'China', 'corea del sur': 'Coreia do Sul', 'suecia': 'Suécia', 'hungria': 'Hungria', 'vietnam': 'Vietnã', 'noruega': 'Noruega', 'filipinas': 'Filipinas' },
    ciudades: { 'Nasáu': 'Nassau', 'Taipéi': 'Taipé', 'París': 'Paris', 'Commerce (Los Ángeles)': 'Commerce (Los Angeles)', 'Montecarlo': 'Monte Carlo', 'San Julián': 'São Julião', 'Praga': 'Praga' },
    eventos: {
      'WSOP Paradise': { descripcion: 'Super Main Event de US$ 26.000 a partir de 10 de dezembro; a data de encerramento é a da série, que termina no dia 18.' },
      'WPT World Championship': { descripcion: 'Main Event de US$ 10.400 com 1 milhão adicionado, dentro do festival que vai de 27 de novembro a 21 de dezembro.' },
      'Circuito Argentino de Poker · Gran Final (Fecha 8)': { nombre: 'Circuito Argentino de Poker · Grande Final (Etapa 8)', formato: 'Circuito Argentino de Poker · City Center Rosario', descripcion: 'Grande final do Circuito Argentino de Poker. O Main Event de US$ 500 começa em 15 de dezembro; as datas são as do festival, que termina no dia 20.' },
      'WPT Prime Taiwan Championship': { descripcion: 'Campeonato com 1 milhão de dólares garantidos, dentro do festival de 2 a 11 de janeiro.' },
      'WPT Cambodia Championship': { descripcion: 'Campeonato de US$ 3.500 com 1 milhão garantido, dentro do festival de 12 de janeiro a 2 de fevereiro.' },
      'EPT Paris': { descripcion: 'Primeira parada do EPT 2027, com o Main Event reduzido para € 5.000. Datas do festival: o cronograma do Main Event ainda não foi publicado.' },
      'Enjoy Poker Tour': { descripcion: 'Sete dias de poker em Punta del Este, de 18 a 24 de fevereiro. Datas do festival: o cronograma do Main Event ainda não foi publicado.' },
      'WPT Los Angeles Poker Classic': { descripcion: 'O histórico LA Poker Classic volta ao calendário do WPT. As datas são as do campeonato; o festival completo vai de 15 de janeiro a 7 de março.' },
      'EPT Monte-Carlo': { descripcion: 'Segunda parada do EPT 2027. Datas do festival: o cronograma do Main Event ainda não foi publicado.' },
      'PokerStars Open Namur': { descripcion: 'Parada belga do PokerStars Open, com Main Event de € 1.250. Datas do festival: o cronograma do Main Event ainda não foi publicado.' },
      'EPT Barcelona': { descripcion: 'O festival de verão do EPT, à beira-mar. Datas do festival: o cronograma do Main Event ainda não foi publicado.' },
      'EPT Malta': { descripcion: 'Malta volta ao calendário do EPT depois de um ano de ausência. Datas do festival: o cronograma do Main Event ainda não foi publicado.' },
      'EPT Prague': { descripcion: 'Encerramento da temporada EPT 2027, que este ano começa em novembro. Datas do festival: o cronograma do Main Event ainda não foi publicado.' }
    },
    notas: {}
  }
};
