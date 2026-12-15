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
  noticias: [],
  entrevistas: [],
  river: [
    { titulo: "Hola, soy María", fecha: "15/12/2026", minutos: 2, url: "/notas/hola-soy-maria.html", foto: "/img/maria.jpg", primera: true }
  ]
};
