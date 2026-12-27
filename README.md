# Galerink — sitio comercial

Sitio estático de Galerink. Cambios mediante PR, revisiones y validaciones.

- `main`: producción, publicar mediante **integración Git nativa Cloudflare Pages** después de merge autorizado.
- `feature/*`: cambios y previews sin afectar producción.
- GitHub Actions: **solo CI**, sin secretos ni deploy manual a Cloudflare.

Los 14 recursos visuales ya están incluidos en `assets/`. El procedimiento oficial de releases está en [`docs/RELEASE.md`](docs/RELEASE.md). Configurar Cloudflare usando [`docs/CLOUDFLARE.md`](docs/CLOUDFLARE.md). Las tareas comerciales y legales pendientes están en `docs/BACKLOG-LANZAMIENTO.md`.

Para visualizar el PR sin hacer merge, habilitar despliegues de preview para `feature/*` en Cloudflare Pages y abrir la URL generada desde **Deployments**.

## Descarga de la app

La ruta pública es [galerink.com/descargar](https://galerink.com/descargar). El bloque `config` de
`js/download.js` es la única fuente para las fichas y WhatsApp. Mantener cada URL en `null`
hasta confirmar en un teléfono que la ficha pública corresponde a Galerink en el mercado de destino.
Usar la URL HTTPS de la ficha en `play.google.com/store/apps/details` o `apps.apple.com`.
Para retirar una tienda, volver a `null` por PR. No hay cambios de infraestructura.
El contacto por correo sigue funcionando sin JavaScript.

Antes del merge probar acceso directo y recarga en la preview, ambos enlaces de la portada,
teclado, teléfono, escritorio y los estados sin fichas, con una y con ambas. En un teléfono
sin ficha compatible se prioriza la ayuda. El QR estático de escritorio apunta siempre a
`https://galerink.com/descargar?utm_source=desktop_qr`, incluso en la preview.
Validar su lectura localmente y el recorrido completo tras publicar. No habilitar correos
que prometan la descarga hasta verificar el recorrido real de esa plataforma.

Los distintivos locales provienen de [Apple](https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/es-es?size=250x83)
y [Google](https://play.google.com/intl/en_us/badges/static/images/badges/es-419_badge_web_generic.png).
El QR se generó localmente y no requiere servicios ni paquetes en el sitio.
