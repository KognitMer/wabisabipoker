# Leer antes de escribir o cambiar cualquier borrador (pedidos de María)

- Ninguna nota termina con un mensaje para María (nada de "avisame" ni de pedidos de corrección). Se cierra con una idea propia sobre la noticia.
- Los ganadores de brazaletes van en listado.
- Antes de cerrar cada borrador, repasarlo con el skill de redacción marketing:content-creation si está disponible, sin perder la voz de VigIA.
- No usar "me quedo con" ni otras frases hechas para cerrar (tampoco "felicitaciones a todos"). El final es un dato o una idea concreta, sin fórmula.

- Poner siempre las banderitas (pedido de María, 24/12). Si la fuente de la noticia no dice el país de un jugador, buscarlo en su ficha (PokerNews, The Hendon Mob u otra) antes de dejarlo sin bandera. Revisar también las notas ya publicadas, donde muchos países ya están confirmados. Nunca deducirlo del nombre.

- Al publicar una nota, siempre sumar su entrada al principio de la lista que corresponda en public/js/datos.js (noticias, entrevistas o river). La portada se arma de esas listas y se republica sola con el push; `node build.mjs` avisa con una advertencia si una nota queda afuera.
- Carrusel (pedido de María, 28/12). Las láminas "dato" no llevan título suelto tipo "El aviso" o "El problema" con un dato gigante abajo. Usar el campo "frase", una sola oración dentro del círculo, como se habla, que explique la sigla ("El problema es un programa RTA, que ayuda en tiempo real...").
- El título suelto queda raro (pedido de María, 28/12). Vale para todos los carruseles, la idea va dentro de la frase. En el caption se explica toda sigla o palabra de jerga (por ejemplo RTA), sumándola a instagram/glosario.py si falta.
