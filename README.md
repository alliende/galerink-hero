# Galerink — sitio comercial

Sitio estático de Galerink. Cambios mediante PR, revisiones y validaciones.

- `main`: producción, publicar mediante **integración Git nativa Cloudflare Pages** después de merge autorizado.
- `feature/*`: cambios y previews sin afectar producción.
- GitHub Actions: **solo CI**, sin secretos ni deploy manual a Cloudflare.

Los recursos visuales ya están incluidos en `assets/`. El procedimiento oficial de releases está en [`docs/RELEASE.md`](docs/RELEASE.md). Configurar Cloudflare usando [`docs/CLOUDFLARE.md`](docs/CLOUDFLARE.md). Las tareas comerciales y legales pendientes están en `docs/BACKLOG-LANZAMIENTO.md`.

Para visualizar el PR sin hacer merge, habilitar despliegues de preview para `feature/*` en Cloudflare Pages y abrir la URL generada desde **Deployments**.

## Descarga de la app

La ruta pública es [galerink.com/descargar](https://galerink.com/descargar). El bloque `config` de
`js/stores.js` es la única fuente para las fichas y WhatsApp. Mantener cada URL en `null`
hasta confirmar en un teléfono que la ficha pública corresponde a Galerink en el mercado de destino.
Usar la URL HTTPS de la ficha en `play.google.com/store/apps/details` o `apps.apple.com`.
Para retirar una tienda, volver a `null` por PR. No hay cambios de infraestructura.
El contacto por correo sigue funcionando sin JavaScript.

Antes del merge probar acceso directo y recarga en la preview, los tres enlaces de la portada,
teclado, teléfono, escritorio y los estados sin fichas, con una y con ambas. En un teléfono
sin ficha compatible se prioriza la ayuda. El QR estático de escritorio apunta siempre a
`https://galerink.com/descargar?utm_source=desktop_qr`, incluso en la preview.
Validar su lectura localmente y el recorrido completo tras publicar. No habilitar correos
que prometan la descarga hasta verificar el recorrido real de esa plataforma.

Los distintivos locales provienen de [Apple](https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/es-es?size=250x83)
y [Google](https://play.google.com/intl/en_us/badges/static/images/badges/es-419_badge_web_generic.png).
Los dos QR se generaron localmente. El de la portada usa
`https://galerink.com/descargar?utm_source=hero_qr`. El clic en su tarjeta usa
`utm_source=hero&utm_medium=qr_card` para distinguirlo de la lectura del código.

El check y el build validan el dominio y formato de las fichas. En Google Play dejar solo
el parámetro `id`. En App Store usar la ruta de la ficha acabada en su ID numérico, sin
parámetros. La comprobación de identidad y disponibilidad en la tienda sigue siendo manual.
`npm run check` ejecuta también las pruebas de las cuatro combinaciones de disponibilidad,
prioridad por sistema, enlaces inválidos y filtrado de UTM, sin contactar servicios externos.

## Cabecera y estilos compartidos

La cabecera de las siete rutas se genera desde `partials/header.html`. La portada inserta
`partials/navigation.html`, descarga ofrece iniciar sesión y las demás permiten volver al sitio.
Los enlaces de estas variantes se definen en `scripts/pages.mjs`. Incluir el marcador
`<!-- header -->` en cada página. Los colores, la tipografía, los radios y los espaciados
comunes viven en `css/tokens.css`. La cabecera usa `css/header.css`.

## Footer compartido

Editar el contenido y los enlaces en `partials/footer.html` y los estilos en `css/footer.css`.
Cada página tiene un único marcador `<!-- footer -->`. Al añadir una ruta, registrarla
en `scripts/pages.mjs` y enlazar la hoja de estilos compartida. Ejecutar
`npm run check && npm run build` y revisar el contenido de `dist/`, donde el footer
queda incorporado sin consultas adicionales de JavaScript. Usar rutas desde la raíz
para que los enlaces funcionen desde las páginas internas. El enlace `/#cams`
abre el diálogo de cámaras de la portada.
