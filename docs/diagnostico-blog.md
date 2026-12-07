# Diagnóstico del blog de ricardoaya.com

Fecha: 6 de diciembre de 2026. Este reporte no modifica ningún artículo. Las búsquedas sugeridas son frases que una persona escribiría en Google. No tengo datos de volumen de búsqueda, así que antes de priorizar conviene validarlas en Google Search Console o en el Planificador de palabras clave de Google Ads.

## 1. Palabras por post e idioma

El conteo excluye el frontmatter, las URL, las imágenes y la sintaxis de markdown. El umbral de referencia es de 600 palabras.

| Post | es | en | pt | Publicado |
|---|---:|---:|---:|---|
| La SIC sanciona a Sayco | 532 | 489 | 504 | 2025-11-24 |
| ¿Qué pasa cuando usas música en tu negocio? | 578 | 545 | 566 | 2025-04-23 |
| Cuando la música de fondo se convierte en commodity | 469 | 414 | 484 | 2026-01-19 |
| El futuro de la música ambiental en la era de la IA | 463 | 385 | 449 | 2025-11-04 |
| Más que un pasatiempo (autos a escala) | 461 | 425 | 440 | 2025-04-21 |
| Música sin autores, ganancias sin intermediarios | 426 | 398 | 418 | 2026-02-23 |
| **Por qué las sociedades de gestión colectiva no pueden cobrar...** | **339** | **307** | **341** | 2025-04-22 |
| **El Conejo Dorado y la música de fondo de la discordia** | **338** | **321** | **328** | 2026-02-05 |

Los 24 textos (8 posts en 3 idiomas) están por debajo de 600 palabras. Los dos más cortos son los que mencionaste, con poco más de la mitad del umbral. Las versiones en inglés son entre un 5 % y un 17 % más cortas que las de español.

## 2. Hallazgos generales

- **Sin enlaces entre posts.** Ningún artículo enlaza a otro. Los posts de Sayco, gestión colectiva y "¿Qué pasa cuando usas música en tu negocio?" tratan el mismo tema y deberían enlazarse entre sí. Desde la Fase 2, las cuatro páginas de Playlist enlazan a tres de estos posts, pero los posts no enlazan de vuelta a ellas.
- **Resúmenes (meta description).** Google suele mostrar unos 155 caracteres. Cinco posts tienen resúmenes de 250 a 464 caracteres, que se cortan en los resultados. Otros tres son demasiado breves para describir el artículo: "Los Grammy y la música de fondo." (32 caracteres), el de gestión colectiva (72) y el de "¿Qué pasa cuando usas música...?" (62).
- **Estructura de subtítulos.** Tres posts no tienen ningún subtítulo `##`: el de la SIC, el del Conejo Dorado y "Música sin autores". El de gestión colectiva empieza con un `###` antes de su único `##`, lo que desordena la jerarquía.
- **Cifras sin fuente enlazada.** "Música sin autores" cita entre 50.000 y 60.000 canciones con IA por día y "una de cada tres canciones"; "Commodity" cita estudios de KPMG; "Más que un pasatiempo" cita una revalorización de entre 5 % y 25 % anual. Enlazar la fuente de cada cifra mejora la confianza del lector y la de Google.
- **Slugs.** El de "¿Qué pasa cuando usas música...?" tiene un error (`what-happenes`) y el de la SIC tiene 120 caracteres. Cambiarlos exige redirecciones 301; si los cambias, avísame y las agrego al proxy.
- **Enlace a Troly.** "Más que un pasatiempo" enlaza a `troly.autos`, mientras que el About y el caso de estudio usan `troly.club`. Conviene confirmar cuál es el correcto.

## 3. Secciones sugeridas por post

Para cada post, dos o tres secciones que podrías agregar y la búsqueda que respondería cada una. Están ordenados de más corto a más largo.

### El Conejo Dorado y la música de fondo de la discordia (338 / 321 / 328 palabras)

El texto es una columna de opinión sin subtítulos y con un título que nadie busca. Las secciones ayudan a que responda preguntas concretas sin perder el tono.

1. **"¿Se puede poner música de Bad Bunny en un negocio?"** Explicar qué licencia necesita un local para usar música comercial de una disquera y quién cobra por ella.
   Búsqueda: *puedo poner música de Bad Bunny en mi negocio*.
2. **"Cómo elegir la música de fondo según el tipo de tienda"** Bajar a la práctica la pregunta de la tienda de lujo, con enlaces a las programaciones de Playlist.
   Búsqueda: *qué música poner en una tienda de ropa*.
3. **"Qué dicen los estudios sobre la música y las compras"** Resumir investigaciones sobre el tempo y el tiempo de permanencia en tienda, con las fuentes enlazadas.
   Búsqueda: *cómo influye la música en las ventas de una tienda*.

### Por qué las sociedades de gestión colectiva no pueden cobrar por obras que no representan (339 / 307 / 341 palabras)

Es el post con más potencial comercial para Bido y uno de los más cortos. Además conviene corregir la jerarquía de subtítulos y enlazarlo con el de la SIC.

1. **"Cómo saber si una sociedad de gestión representa la música que usas"** Explicar cómo pedir o consultar el repertorio y qué documento esperar como respuesta.
   Búsqueda: *cómo saber si una canción está registrada en Sayco*.
2. **"Qué hacer si te cobran por música que no está en su repertorio"** Pasos concretos para un comerciante que recibe un cobro, usando tu caso como ejemplo.
   Búsqueda: *Sayco Acinpro me está cobrando qué hago*.
3. **"Cómo usar el derecho de petición para pedir esta certificación"** Describir la petición que hizo Bido, sin dar asesoría legal, y enlazar el PDF que ya publicaste.
   Búsqueda: *derecho de petición a Sayco*.

### Música sin autores, ganancias sin intermediarios (426 / 398 / 418 palabras)

1. **"Qué dicen las oficinas de derechos de autor sobre la música creada con IA"** Citar las posiciones oficiales que existan en Colombia, México y Estados Unidos, con enlaces.
   Búsqueda: *se puede registrar una canción hecha con inteligencia artificial*.
2. **"Qué revisar en los términos de Suno y Udio antes de usar su música en un local"** Qué cubre cada plan y qué no.
   Búsqueda: *puedo usar música de Suno en mi negocio*.
3. **"De dónde salen las cifras"** Enlazar la fuente de las 50.000 a 60.000 canciones diarias y de "una de cada tres".
   Búsqueda: *cuántas canciones hechas con IA se suben a Spotify al día*.

### Más que un pasatiempo: el coleccionismo de autos a escala (461 / 425 / 440 palabras)

Este post no trata de música, así que atrae otro público. Sirve como contenido de Troly.

1. **"Cómo saber cuánto vale un auto a escala"** Factores de precio y dónde consultar ventas recientes.
   Búsqueda: *cuánto vale mi Hot Wheels*.
2. **"Cómo guardar y exhibir una colección"** Cuidado del empaque, la luz y la humedad.
   Búsqueda: *cómo guardar autos a escala sin dañar la caja*.
3. **"Dónde comprar autos a escala en Colombia y México"** Tiendas, ferias y marketplaces, incluido Troly.
   Búsqueda: *dónde comprar Mini GT en México*.

### El futuro de la música ambiental en la era de la IA (463 / 385 / 449 palabras)

1. **"Qué cambia para los negocios si las disqueras se asocian con Suno y Udio"** Consecuencias prácticas para quien pone música en un local.
   Búsqueda: *acuerdo Universal Suno Udio qué significa*.
2. **"Cómo funciona la música adaptativa en tiendas y hoteles"** Ejemplos de música que cambia según la hora o la afluencia.
   Búsqueda: *música adaptativa para tiendas*.
3. **"¿Quién cobra por la música creada con IA?"** Puente hacia "Música sin autores", enlazándolo.
   Búsqueda: *música hecha con IA quién cobra derechos de autor*.

### Cuando la música de fondo se convierte en commodity (469 / 414 / 484 palabras)

1. **"Cuánto cuesta la música para un negocio"** Comparar el costo de una licencia comercial con el de un catálogo propio, con cifras que tú aportes.
   Búsqueda: *cuánto cuesta poner música en un negocio*.
2. **"Cómo cambiar de catálogo sin afectar a los clientes"** Pasos para una transición gradual en una tienda o cadena.
   Búsqueda: *cómo cambiar la música de mi tienda*.
3. **"Qué dicen los datos de adopción de IA en América Latina"** Enlazar el estudio de KPMG que ya mencionas y resumir lo que dice.
   Búsqueda: *adopción de inteligencia artificial en América Latina KPMG*.

### La SIC sanciona a Sayco (532 / 489 / 504 palabras)

1. **"Qué significa la sanción para los comerciantes que pagan a Sayco y Acinpro"** La pregunta que se hace el dueño de un local al leer la noticia.
   Búsqueda: *sanción SIC Sayco qué significa para los comerciantes*.
2. **"Cronología del caso, de la queja de 2020 a la Resolución 90629 de 2025"** Hechos ordenados con enlace a la resolución.
   Búsqueda: *Resolución 90629 de 2025 SIC Sayco*.
3. **"Qué es la gestión individual de derechos y cómo funciona"** Explicar el concepto que la SIC protegió.
   Búsqueda: *gestión individual de derechos de autor en Colombia*.

### ¿Qué pasa cuando usas música en tu negocio? (578 / 545 / 566 palabras)

Está cerca del umbral. Con una sección más lo supera.

1. **"Quién cobra en Colombia y en México"** Nombrar las entidades de cada país y qué derechos gestiona cada una.
   Búsqueda: *quién cobra derechos de autor por poner música en un negocio*.
2. **"¿Puedo poner la radio, Spotify o YouTube en mi local?"** Preguntas frecuentes con respuestas cortas, enlazando a las páginas de Playlist.
   Búsqueda: *puedo poner la radio en mi negocio*.
3. **"Qué documentos guardar para demostrar el origen de tu música"** Lista práctica para el comerciante.
   Búsqueda: *cómo demostrar que tengo licencia de música en mi local*.

## 4. Diez ideas de artículos nuevos

Todas apuntan a dueños de negocios en Colombia o México. Donde el artículo necesite tarifas, artículos de ley o cifras, habría que tomarlos de la fuente oficial y enlazarla.

| # | Artículo | Búsqueda que ataca | País |
|---|---|---|---|
| 1 | ¿Puedo usar Spotify en mi negocio? Lo que dicen sus términos de uso | *se puede usar Spotify en un negocio* | Ambos |
| 2 | Poner música de YouTube en un restaurante: qué riesgos tiene | *es legal poner YouTube en un restaurante* | Ambos |
| 3 | Qué es la OSA (Sayco Acinpro) y quién tiene que pagarle | *qué es OSA Sayco Acinpro* | Colombia |
| 4 | Cómo se calcula lo que cobra la OSA a un establecimiento | *cuánto cobra Sayco Acinpro a un negocio* | Colombia |
| 5 | Certificado de no uso de música: qué es y cuándo pedirlo | *certificado de no uso de música Sayco* | Colombia |
| 6 | ¿Tengo que pagarle a la SACM por poner música en mi negocio? | *pagar SACM por música en mi negocio* | México |
| 7 | Comunicación pública de música en México: qué dice la Ley Federal del Derecho de Autor | *comunicación pública de música ley México* | México |
| 8 | Música libre de derechos para negocios: qué significa y qué no | *música libre de derechos para negocios* | Ambos |
| 9 | Música para gimnasio: cómo elegirla y qué licencia necesitas | *música para gimnasio sin derechos de autor* | Ambos |
| 10 | Requisitos para abrir un restaurante en Colombia: dónde entra la música | *requisitos para abrir un restaurante en Colombia* | Colombia |

Notas sobre las ideas:

- Las ideas 1, 2, 8 y 9 pueden enlazar a las páginas de Playlist. La 9 también podría convertirse en una nueva programación de Bido.
- Las ideas 3, 4, 5 y 10 forman un grupo con los posts de la SIC y de gestión colectiva. Si se enlazan entre sí, Google puede entender el sitio como una referencia sobre el tema en Colombia.
- Las ideas 6 y 7 abren el mismo tema para México, donde hoy el blog no tiene contenido específico.
- La idea 5 se relaciona con la función de certificado de no uso que ya tiene Bido.

## 5. Siguiente paso sugerido

Por impacto y esfuerzo, el orden que propondría es:

1. Ampliar "Por qué las sociedades de gestión colectiva no pueden cobrar...", corregir sus subtítulos y enlazarlo con el post de la SIC.
2. Acortar los resúmenes largos y ampliar los demasiado breves.
3. Agregar enlaces entre los posts de Sayco, gestión colectiva y "¿Qué pasa cuando usas música...?", y desde ellos hacia Playlist.
4. Escribir las ideas 1 y 3, que responden preguntas directas de comerciantes.
