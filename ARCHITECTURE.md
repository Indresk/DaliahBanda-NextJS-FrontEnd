# Arquitectura

Dónde va cada cosa y qué puede importar a qué. Si dudas dónde poner código nuevo, sigue
la regla de la capa: cada archivo tiene **una** responsabilidad.

## Carpetas

```
app/                      Rutas (App Router). Solo orquestan: leen la petición, llaman a un
│                         servicio y devuelven la respuesta. Sin reglas de negocio.
├── (admin)/dashboard/    Dashboard protegido. `_components/` (específicos del dashboard),
│                         `_lib/` (config y helpers de vista), `<sección>/_lib/` (helpers de esa página)
├── api/                  Rutas API: webhooks, OAuth de Kick, API REST con API key
└── _components/          Componentes de página pública

src/
├── backend/              Solo servidor (`import 'server-only'`)
│   ├── actions/          Server Actions: un guard de rol + una llamada a un servicio
│   ├── config/           Variables de entorno (validadas al arrancar), base de datos, Auth.js
│   ├── errors/           AppError
│   ├── integrations/     Clientes de APIs externas (Kick, Cloudflare R2). Solo HTTP/SDK
│   ├── middlewares/      Autenticación de peticiones (API key, webhook de Kick, proxy)
│   ├── models/           Modelos de Sequelize
│   ├── repositories/     Acceso a datos (Postgres y R2). Sin reglas de negocio
│   ├── services/         Reglas de negocio. Usan repositorios, integraciones y utils
│   └── utils/            Funciones sin estado de negocio (cifrado, validación, firmas, CSV)
├── frontend/             Solo navegador/UI
│   ├── components/       `ui/` (Card, Badge...), `buttons/`, `util/`
│   ├── hooks/            Hooks (estado y flujos de cliente)
│   ├── seo/              Metadata y datos estructurados (ver "Metadata y SEO")
│   ├── stores/           Zustand
│   └── utils/            Utilidades de navegador (XHR con progreso...)
├── shared/               Importable desde servidor y navegador
│   ├── constants/        Un archivo por dominio (kick.js, assets.js...) + index.js
│   ├── errors/           Códigos y diccionario de errores
│   ├── schemas/          Schemas de zod por dominio. TODA validación de entrada va aquí
│   └── utils/            Funciones puras (fechas, formato)
└── database/             Migraciones y seeders de Sequelize
```

## Flujo de una operación

`Server Action / ruta API` → `servicio` → `repositorio` / `integración`

- La **action** solo comprueba el rol (`guardedRequest`) y llama al servicio.
- El **servicio** valida la entrada con un schema (`parseOrThrow(schema, valor)`), aplica
  las reglas y devuelve `successResponseWrapper(...)` o lanza `AppError`.
- El **repositorio** habla con Postgres o R2 y no conoce las reglas.
- Los **errores** salen siempre como `AppError(ERROR_CODES.X)`; el mensaje por defecto está
  en `shared/errors/error.dictionary.js`.

## Reglas

- **Validación**: nada de `typeof`/`Number.isInteger`/regex en línea dentro de servicios. Se
  define un schema en `shared/schemas/` y se usa `parseOrThrow`. Una regla puede indicar su
  código de error con `params: { code: ERROR_CODES.X }`.
- **Cifrado**: una sola `ENCRYPTION_KEY`, pero cada uso pasa un propósito
  (`ENCRYPTION_PURPOSES`) y deriva su propia clave. Un uso nuevo = un propósito nuevo.
- **Roles**: el proxy filtra con el rol del token; páginas y acciones vuelven a comprobarlo
  contra la base de datos (`requirePageRole` / `requireRole` / `guardedRequest`).
  Las rutas protegidas están en `PROTECTED_PATHS` (`middlewares/auth.middleware.js`) y además en
  el `matcher` de `proxy.js`. Sin sesión, el proxy manda a `/login?callbackUrl=<ruta>`, y el login
  vuelve ahí después (`localPath` descarta destinos externos). Excepción: la Guía web es estática
  y solo la protege el proxy.
- **Caché del estado en vivo**: se lee con `getLiveStatus()` y solo se invalida con
  `invalidateLiveStatus()` (ambos en `services/liveStatus.cache.js`).
- **Imágenes públicas**: se usa `ui/FadeImage` (misma API que `next/image`) en vez de `next/image`: fondo oscuro mientras
  descarga y aparición con fundido; las `priority` no se funden. El `Hero` (usa `getImageProps`) y el admin no lo usan.
  No ocultar con `display: none` imágenes que deban estar listas: el navegador no las descarga hasta mostrarlas.
- **Componentes**: lo genérico va a `src/frontend/components/ui`; lo de una sola sección
  se queda en su carpeta `_components`. La lógica de cliente reutilizable va en un hook.
- **Constantes**: en `shared/constants/<dominio>.js` y re-exportadas en `index.js`.
- **Nombres**: `x.service.js`, `x.reposity.js`, `x.actions.js`, `x.middleware.js`, `x.client.js`,
  `x.schema.js`.

## Galería

Datos en tres tablas: `gallery-images`, `gallery-events` y `gallery-people`.

- **Integrantes como arreglo** (`memberSlugs TEXT[]` con índice GIN) y evento como clave
  foránea. Una sola tabla para filtrar y editar en lote; no hay clave foránea hacia
  `gallery-people`, así que el servicio valida los slugs (`assertPeopleExist`) y bloquea
  borrar una persona en uso.
- **Fecha de la foto** en `takenAt` (DATEONLY). El `createdAt` de Sequelize es la fecha de la fila.
- **Paginación por cursor** `(takenAt, id)` con comparación de filas: nunca `OFFSET`. Las
  columnas del cursor llevan el nombre de la tabla (el listado del dashboard hace JOIN).
- **Cada filtro nuevo** debe poder servirse por un índice: antes de añadirlo, revisar con
  `EXPLAIN` que no hay `Seq Scan` ni `Sort` (los índices están en la migración de imágenes).
- **Cambios masivos** en una sola sentencia (`WHERE id = ANY($1)`); publicar solo afecta a las
  imágenes con `alt`.
- **Lectura pública cacheada**: `gallery.cache.js` (`getGalleryPage`, `getGalleryEvents`...) con
  la etiqueta `gallery`; toda acción que modifique la galería llama a `invalidateGallery()`.
- **URLs de cualquier dominio https**: `isOptimizedImageUrl` decide si `next/image` optimiza o
  sirve sin optimizar (con un dominio no configurado `next/image` rompe la página).
- **Formularios**: `useFormAction` en vez de la prop `action` del `<form>`, porque React 19
  vacía los campos tras cada acción, incluso si falló.

- **Export y seed**: Dashboard > Galería > "Exportar JSON" (`galleryExport.service.js`, formato
  vía `jsonDownloadResponse`) referencia por slug, no por id. Se guarda en
  `src/database/seed-data/` y `pnpm db:seed:gallery` lo siembra con el seeder de
  `src/database/seeders-manual/` (idempotente y fuera de `db:seed:all`/`db:build`, para no
  reinsertar lo que se borre en producción).

## Miembros y flyers

- **Miembros** (`members`, `member-links`, `member-images`): una página personal por miembro. Son la
  entidad principal; `gallery-people` sigue siendo solo una etiqueta con estado para organizar fotos y
  se vincula con `gallery-people.memberId` (opcional, único, `ON DELETE SET NULL`).
- **Flyers** (`flyers`): url, alt, orden y activo (el carrusel usa `fill`, no guarda dimensiones).
- Lectura pública cacheada con `members.cache.js` / `flyers.cache.js` (etiquetas `members` y `flyers`);
  toda acción que los modifique invalida su etiqueta.
- Enlaces e imágenes de apoyo comparten operaciones (`childOperations` en el servicio,
  `childRepository` en el repositorio, `childActions` en las acciones).
- Todas las secciones exportables usan `createExportRoute(sección, build)` y los seeders de
  `seeders-manual/` comparten `seed-helpers.js`. La carga inicial de flyers y miembros es un seeder normal
  (se ejecuta una vez) que reutiliza el manual.

## Música

- Tablas: `albums` (incluye sencillos: `type` = album | ep | single; un sencillo es un álbum de una
  canción), `songs` (`albumId` obligatorio, `RESTRICT`), `album-links` / `song-links` (plataforma + URL,
  una por plataforma) y `song-resources` (stem | score | lyrics | video, con instrumento para los stems).
- Rutas públicas: `/discografia` (álbumes y sencillos), `/discografia/[album]` (pistas), `/discografia/[album]/[song]`
  y `/discografia/[album]/[song]/(stems|partituras|letra-y-acordes)`. Una canción es pública solo si ella y
  su álbum están activos.
- Consultas: el álbum se lee con 3 consultas (álbum + pistas + enlaces; las hijas con `separate`, sin
  producto cartesiano) y cada pista trae `resourceKinds` con una subconsulta (sin consultas por pista).
  Todas se cachean en `music.cache.js` (etiqueta `music`) y el layout y la página del álbum comparten
  la misma entrada. "Otros de nuestros trabajos" son 1 álbum + 2 canciones más recientes, automático.
- La canción recomendada del inicio es la `featured` más reciente. El reproductor recibe pistas con
  `toPlayerTrack` (`audioUrl`); `song.coverUrl` es opcional y si falta se usa la del álbum.
- Enlaces, imágenes y recursos usan `childRepository` / `childOperations` / `childActions`.
- Export: `/dashboard/music/export` (álbumes con canciones, enlaces y recursos anidados, por slug) y
  `pnpm db:seed:music`.

## Manifiestos (artículos)

Sección pública `/manifiestos` (landing y listado paginado), `/manifiestos/pagina/[n]`, `/manifiestos/etiqueta/[slug]` (y su
`/pagina/[n]`), `/manifiestos/[slug]` y `/manifiestos/feed.xml` (RSS). Se gestionan en `/dashboard/articles`.

- Tablas: `articles` (imagen principal con alt, sinopsis, contenido HTML, `displayDate` editable, `status`
  draft | published, `publishedAt`, `readingMinutes`), `article-tags` + `article-tag-links` (etiquetas con página
  propia) y `article-authors` (un miembro con enlace a su página o un nombre escrito a mano, persona u
  organización; sin autores = anónimo).
- Dos fechas: **`displayDate`** es la que ve el público y se puede editar; **`publishedAt`** se fija la primera vez que
  se publica y ordena el listado y los botones anterior/siguiente (pasar a borrador y volver a publicar conserva su lugar).
- La imagen principal se recorta con `object-cover` en dos ratios fijos: masthead 3:1 (con el título encima) y miniatura
  16:9 (con el título al lado). Para redes sociales se usa la imagen original sin recortar.
- El slug no se edita y no puede ser `pagina`, `etiqueta`, `feed` ni `feed.xml` (`ARTICLES.RESERVED_SLUGS`).
- Las etiquetas se crean al escribirlas en el artículo (deduplicadas por slug) y se borran solas cuando se quedan sin
  artículos. Guardar un artículo con sus etiquetas y autores va en una transacción.
- El listado usa `OFFSET` (excepción a la regla de no usar `OFFSET` de la galería): las páginas llevan número en la URL y la
  tabla es pequeña; el índice `(status, publishedAt DESC, id DESC)` evita ordenar. Los listados traen etiquetas y autores
  con 2 consultas (no una por artículo) y sin el contenido.
- Los 3 recomendados son aleatorios entre los publicados pero fijos entre regeneraciones de la caché (máx. 15 min): la página
  sigue siendo estática y los enlaces internos no cambian en cada visita. Si un miembro cambia de nombre, el autor lo
  refleja en ese plazo.
- SEO: `<title>` = título, `description` = sinopsis, `keywords` = etiquetas, canonical, Open Graph `article` y Twitter
  `summary_large_image`, JSON-LD `Article` (con `author` Person/Organization, `datePublished` = la fecha visible) +
  `CollectionPage` en los listados + `BreadcrumbList`, `rel` prev/next en las páginas del listado, enlace al RSS y sitemap
  (landing, artículos y etiquetas; las páginas numeradas no). `/manifiestos/pagina/1` redirige (308) a `/manifiestos`.
- Compartir: Facebook, X, WhatsApp y Reddit con su enlace de compartir; Instagram no tiene uno, así que usa la hoja nativa
  del móvil (Web Share API) o copia el enlace; y «Copiar enlace».
- Export y seed: `/dashboard/articles/export` y `pnpm db:seed:articles` (etiquetas por slug y autores miembros por slug).

## Sobre nosotros, integrantes y migas

- `/sobre-nosotros` (info general), `/sobre-nosotros/integrantes` (miembros activos + línea del tiempo de la
  formación) y `/sobre-nosotros/integrantes/[slug]` (página personal; 404 si no está activo). Lecturas
  cacheadas en `members.cache.js` (`getActiveMembers`, `getMember`, `getLineupTimeline`).
- **Baja de un miembro** (`MembersService.deactivate`, botón «Dar de baja» en su ficha): en una transacción lo
  despublica, cierra con la fecha de salida sus entradas abiertas de la formación y quita `isMember` de su
  etiqueta de galería (las fotos conservan la etiqueta). No hay página de ex integrante.
- La formación es la tabla `lineup-entries` (persona, `role` de una lista fija —`LINEUP_ROLES`—, año y
  mes de inicio y de fin opcionales, nota libre y `memberId` opcional que enlaza a su página) editable
  en `/dashboard/lineup`, con export y `pnpm db:seed:lineup`. En `/sobre-nosotros/integrantes` se ve como gráfico
  (`LineupChart`: una fila por persona, barras por rol, líneas de lanzamientos; los cálculos están en
  `app/sobre-nosotros/_lib/timeline.js`) y como lista, en pestañas (`ui/Tabs`, ambos paneles en el HTML).
- `/sobre-nosotros/prensa` (sala de prensa): biografía, logos, fotos (enlazan a `/galeria`), formación
  activa y último lanzamiento (la canción destacada). El contenido fijo y los enlaces pendientes (`PENDING_LINKS`:
  press kit, rider y stage plot) están en `prensa/_lib/press.js`.
- **Guías de marca** (`/sobre-nosotros/prensa/[guia]`: manual de marca, guía de estilo y guía web) en
  MDX con `@next/mdx` + `remark-gfm` (tablas y listas de tareas; con Turbopack el plugin va por nombre en
  `next.config.ts`). El registro está en `prensa/_lib/guides.js` (`GUIDES`: slug, título, fecha y
  `load()` del `.mdx`); de ahí salen las rutas estáticas, metadatos, migas, sitemap y tarjetas de
  Prensa. El contenido vive en `prensa/_content/*.mdx` y cada archivo exporta `sections` (índice
  lateral) junto a los bloques `<Section id n title>`. Los componentes (`prensa/_components/guides`) se
  pasan por la prop `components`, no por el `mdx-components.jsx` raíz, que queda vacío para no dar
  estilos globales. Guía nueva: su `.mdx` + una entrada en `GUIDES` (la carpeta
  `@breadcrumb/prensa/[guia]` ya la cubre).
  `internal: true` en `GUIDES` (hoy solo la Guía web): solo para admin y member (añádela también a
  `PROTECTED_PATHS` y al matcher), con noindex, fuera del sitemap y con candado (`assets/icons/LockIcon`) en
  sus enlaces.
- **PDF de una página** = `buttons/PrintButton` (`window.print()`). Lo que no debe salir en el
  papel lleva `print:hidden` (ya lo llevan header, footer, migas, reproductor y el propio botón), y
  `globals.css` mantiene los colores al imprimir.
- Copiar y compartir: un solo botón, `buttons/ShareButton` con `action` = `link` (copia un enlace; completa
  rutas internas con el dominio), `text` (copia un texto tal cual) o `share` (panel nativo; si no existe, copia el
  enlace). Todas confirman dentro del propio botón ("Enlace copiado", con `aria-live`) y comparten valores por
  defecto (outline · xs · con texto); quien quiera solo el icono pasa `showLabel={false}` y su estilo. Se apoya
  en `hooks/useClipboard` (`copy` / `copyText` / `absoluteUrl`). Una acción nueva se añade a `ACTIONS`.
- **Migas de pan** con rutas paralelas: `app/discografia/@breadcrumb` y `app/sobre-nosotros/@breadcrumb`
  pintan `ui/Breadcrumb` en el servidor con los títulos reales. La lógica de las migas está en
  `_lib/breadcrumbs.js` de cada sección y la reutiliza el JSON-LD (`BreadcrumbList`). Una ruta
  nueva bajo esas secciones necesita su carpeta en `@breadcrumb` (si no, no muestra migas).

## En vivo

- `/en-vivo` (cartelera): estado, próximo ensayo (domingos 2:00–4:00 p. m., `shared/utils/dates.js`; los formatos
  de fecha de la página están en `app/en-vivo/_lib/schedule.js`), reproductor, repertorio, qué esperar, la banda y
  apoyo. Se regenera cada hora (`revalidate`) para que avance la fecha, y antes si cambia el estado o el repertorio.
- **Plataformas**: el ensayo sale a la vez en Kick, YouTube, Twitch y TikTok. Kick es la principal: de ahí vienen el
  reproductor y el estado (webhook). Las demás salen en "También en" (`_lib/live.js`, enlaces de `SITE.social`).
- **Sin transmisión**: un panel reemplaza al reproductor y, si hay un directo terminado, se muestra la tarjeta "Último
  live" (`lastStream` de `getPublicStatus`: título y fin del último directo de Kick) con portada fija y enlace a los
  directos guardados en YouTube (`/streams`).
- **Repertorio** (`stream-setlist`, una fila con el texto, y `stream-setlist-items`, canción **o** álbum en orden,
  `CHECK` de exactamente uno, `ON DELETE CASCADE`): se edita en Dashboard > Transmisión > Repertorio (admin y member)
  y se guarda entero en una transacción. En el sitio solo aparece lo publicado, enlazado a su página en
  `/discografia`. Su caché (`streamSetlist.cache.js`) tiene su etiqueta y depende de la de música (`dependsOn` de
  `createTaggedCache`): cambiar un título o despublicar una canción también la refresca.

## Contacto

- `/sobre-nosotros/contacto`: un solo correo para todo (`SITE.email`), redes con icono (`_lib/contact.js`,
  `assets/icons/PlatformIcon`) y enlace al press kit. El formulario (`ContactForm`, campos con `Field`/`controlClass`)
  **no envía correos**: guarda el mensaje en `contact-messages` (motivo y estado con `CHECK`; constantes en
  `shared/constants/contact.js`).
- **Anti-spam**: campo trampa `website` (si llega lleno se responde éxito sin guardar) y límite de
  `CONTACT.RATE_LIMIT` mensajes por correo por hora, contado en la base de datos (`CONTACT_RATE_LIMITED`, 429).
- **Dashboard > Mensajes** (admin y member): bandeja (nuevos y leídos) y archivados, filtro por motivo
  (`?bandeja=archived&motivo=press`). Por mensaje: responder (abre `mailto:` y lo marca leído), leído/no leído,
  archivar y eliminar. El Resumen muestra los sin leer.

## Texto enriquecido

`src/frontend/components/inputs/TextEditor/` (SunEditor): `TextEditorLoader` (carga diferida, solo en el navegador),
`BaseTextEditor` (el editor dentro de un `<form>`: un `<input type="hidden" name="…">` con el HTML) y `editorConfig`
(plugins y botones). Lo usan el campo `story` de la canción y `longBio` del miembro (límite común `RICH_TEXT.MAX_LENGTH`); la página `/dashboard/test-editor` sirve para probarlo.

- Datos estructurados (`description`) y metadatos llevan texto plano: usa `htmlToText` sobre el HTML del editor.
- Imágenes solo por URL (con texto alternativo); iframes: URL de YouTube o código `<iframe>` de cualquier origen https.
- El campo se sincroniza con un `MutationObserver` y justo antes de enviar el formulario: `onChange` de SunEditor no
  se dispara al insertar un iframe.
- Al mostrar el contenido (página pública) hay que pasarlo por `toEditorHtml` (`frontend/utils/richText.js`): las
  historias guardadas antes del editor son texto plano con saltos de línea. Se muestra dentro de un contenedor con la
  clase `rich-text` (`globals.css`), que da estilo con los colores y la tipografía del sitio a listas, títulos H2/H3,
  citas, enlaces e iframes (16:9); no usa los estilos de contenido de SunEditor. La alineación y las leyendas de las
  imágenes del modal no tienen estilo. SunEditor limpia el HTML en el navegador; el servidor no lo sanea (solo
  escriben admins).

## Fuentes

Las tres fuentes están en `public/fonts` en woff2 y se generan con scripts de `src/scripts/` (se ejecutan en
local, con red, y el resultado se commitea):

- `pnpm fonts:icons` genera `mso-variable.woff2` solo con los iconos Material Symbols que usa el código (detecta
  `<MSOIcon>` e `icon:`; guarda la lista en `src/scripts/mso-icons.json`). **Al añadir un icono hay que volver a
  ejecutarlo**; `pnpm fonts:icons --check` comprueba que el archivo cubre los iconos usados. Un nombre de icono
  armado dinámicamente no se detecta: escríbelo completo en alguna parte. La fuente completa pesaba 10,6 MB.
- `pnpm fonts:text` genera Space Grotesk y Manrope en woff2 con el subconjunto latino de Google (~22 y ~24 KB).
  Los caracteres fuera de ese rango (por ejemplo las flechas ← →) se dibujan con la fuente del sistema.
- La fuente de iconos usa `display: 'block'` para que no se vea el nombre del icono como texto mientras carga.

## Metadata y SEO

Todo vive en `src/frontend/seo/`.

- `site.js`: datos del sitio (URL, nombre, @usuario, redes, imagen por defecto). Se escriben una vez.
- `pages/*.meta.js`: el contenido de cada página (título, descripción, ruta, keywords).
- `buildMetadata.js`: convierte ese contenido en el `metadata` de Next (canonical, robots,
  Open Graph y Twitter completos) y define `rootMetadata` (`metadataBase`, plantilla de título).
- `schema/*.js` + `JsonLd.jsx`: datos estructurados (schema.org) como JSON-LD: `MusicGroup` (home, con
  miembros, álbumes y canciones de la base), `MusicAlbum`, `MusicRecording`, `Person` y `BreadcrumbList`.
  Se enlazan entre sí con `@id` (`schema/ids.js`).

Reglas: una página pública **no** escribe `metadata` a mano; hace
`export const metadata = buildMetadata(xxxMeta)` (o `generateMetadata` si depende de la ruta).
Una página sin contenido real lleva `indexable: false` hasta publicarla. Las páginas privadas
solo declaran `export const metadata = { title }`. Los constructores de JSON-LD reciben los
datos ya calculados (fechas, estado en vivo) y no leen nada del servidor.

## Base de datos

- **Conexión** (`config/db.js`): una sola instancia de Sequelize por proceso (`globalThis`) con el pool
  acotado (`DB_POOL_MAX`, 10 por defecto). Solo funciona porque `next.config.ts` declara `sequelize`,
  `pg` y `pg-hstore` en `serverExternalPackages`: empaquetados quedan copias por ruta, la instancia
  compartida no reconoce el `literal()` de otra copia y `next build` falla.
- **Repositorios**: extienden `baseRepository(Model, errorRules)` (`findById`, `create`, `update`,
  `delete`) y añaden solo sus consultas; `childRepository` lo extiende para enlaces, imágenes y recursos.
  Los errores de Postgres se traducen con `translatePgError` (`utils/pgErrors.js`): `unique`,
  `uniqueByConstraint` (para distinguir restricciones por nombre) y `foreignKey`. No se escribe `23505`
  a mano. Órdenes comunes en `baseRepository.js` (`BY_DISPLAY_ORDER`).
- **Joins**: los `hasMany` que se leen juntos van con `separate: true` (un JOIN de dos relaciones
  multiplica las filas). Datos derivados van en subconsultas del `SELECT` (`songCount`,
  `resourceKinds`, `memberSince`), no en consultas por fila.
- **Transacciones**: una operación de varias sentencias usa `withTransaction` y pasa `{ transaction }`
  al repositorio (`galleryImages.bulkUpdate`, destacar una canción).
- **Caché pública**: `createTaggedCache` (`utils/taggedCache.js`) es el único lugar que usa
  `unstable_cache`. Migrarlo a `use cache` exige activar `cacheComponents` en todo el proyecto (cambia
  cómo se renderiza cada ruta), así que es una tarea aparte. Las acciones usan `refreshOnSuccess`.
- **Integridad**: un solo lugar para cada dato (la fecha de ingreso de un miembro sale de
  `lineup-entries`; el nombre mostrado en la formación, del miembro vinculado). Una sola canción
  destacada (índice único parcial) y un solo número de pista por álbum.

## Migraciones

Producción solo tiene las migraciones hasta `20261021100200` (galería). Las posteriores aún no se han
desplegado y se pueden editar; **desde que se desplieguen no se editan** y cada cambio es una migración
nueva. Para aplicar un cambio en desarrollo: `pnpm db:migrate`, o recrear la base con `pnpm dev:db`.
