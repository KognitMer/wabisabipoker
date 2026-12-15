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
    { nombre: "[Torneo en vivo de ejemplo]", ciudad: "Bangkok", pais: "Tailandia", lat: 13.75, lon: 100.5,
      inicio: "2026-12-14T08:00:00-03:00", fin: "2026-12-20T23:00:00-03:00", enVivo: true,
      formato: "[Formato o serie]", descripcion: "[Una línea sobre el evento.]", link: "" },

    { nombre: "[Nombre del torneo]", ciudad: "Barcelona", pais: "España", lat: 41.39, lon: 2.17,
      inicio: "2027-01-10T14:00:00-03:00", fin: "2027-01-16T23:00:00-03:00",
      formato: "[Formato o serie]",
      descripcion: "[Una línea sobre el evento: formato, premios, por qué vale la pena seguirlo.]", link: "" },

    { nombre: "[Nombre del torneo]", ciudad: "Las Vegas", pais: "Estados Unidos", lat: 36.17, lon: -115.14,
      inicio: "2027-02-03T16:00:00-03:00", fin: "2027-02-10T23:00:00-03:00",
      formato: "[Formato o serie]", descripcion: "[Una línea sobre el evento.]", link: "" },

    { nombre: "[Nombre del torneo]", ciudad: "Montreal", pais: "Canadá", lat: 45.5, lon: -73.57,
      inicio: "2027-02-20T15:00:00-03:00", fin: "2027-02-25T23:00:00-03:00",
      formato: "[Formato o serie]", descripcion: "[Una línea sobre el evento.]", link: "" },

    { nombre: "[Nombre del torneo]", ciudad: "Punta del Este", pais: "Uruguay", lat: -34.96, lon: -54.95,
      inicio: "2027-03-12T18:00:00-03:00", fin: "2027-03-15T23:00:00-03:00",
      formato: "[Formato o serie]", descripcion: "[Una línea sobre el evento.]", link: "" },

    { nombre: "[Nombre del torneo]", ciudad: "Londres", pais: "Reino Unido", lat: 51.5, lon: -0.12,
      inicio: "2027-04-05T12:00:00-03:00", fin: "2027-04-09T23:00:00-03:00",
      formato: "[Formato o serie]", descripcion: "[Una línea sobre el evento.]", link: "" }
  ],

  /* ---------------------------------------------------------------
     NOTAS (Noticias, Entrevistas y River)
     - Cada nota: titulo, fecha ("DD/MM/AAAA"), minutos de lectura y url
       (la página de la nota; si todavía no existe, dejala vacía "").
     - La más nueva va primero.
     --------------------------------------------------------------- */
  noticias: [
    { titulo: "[Título de la nota]", fecha: "DD/MM/AAAA", minutos: 3, url: "" },
    { titulo: "[Título de la nota]", fecha: "DD/MM/AAAA", minutos: 3, url: "" },
    { titulo: "[Título de la nota]", fecha: "DD/MM/AAAA", minutos: 3, url: "" }
  ],
  entrevistas: [
    { titulo: "[Título de la nota]", fecha: "DD/MM/AAAA", minutos: 3, url: "" },
    { titulo: "[Título de la nota]", fecha: "DD/MM/AAAA", minutos: 3, url: "" },
    { titulo: "[Título de la nota]", fecha: "DD/MM/AAAA", minutos: 3, url: "" }
  ],
  river: [
    { titulo: "Hola, soy María", fecha: "DD/MM/AAAA", minutos: 2, url: "/notas/hola-soy-maria.html", primera: true },
    { titulo: "[Título de la nota]", fecha: "DD/MM/AAAA", minutos: 3, url: "" },
    { titulo: "[Título de la nota]", fecha: "DD/MM/AAAA", minutos: 3, url: "" }
  ]
};
