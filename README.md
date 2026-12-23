# Landing de Tripeala (prueba)

Sitio estático en español, portugués e inglés con página principal, términos y condiciones, política de privacidad y página de eliminación de cuenta (Google Play la exige con URL propia).

## Estructura
- `src/content/es.js`, `pt.js`, `en.js`: todos los textos. Editá acá.
- `src/assets/`: estilos (`styles.css`), movimiento y selector de temas (`main.js`, sin librerías), logos e imágenes (`img/`: pantallas de la app renderizadas desde los mockups, posteos de redes y `og.jpg` para cuando se comparte el link).
- `src/icons.js`: íconos de Google Play, App Store y redes (Simple Icons, CC0).
- `src/build.js`: genera el sitio en `docs/`. Arriba está **toda la configuración**: links de Google Play, App Store, Instagram, TikTok, Threads, X y Facebook, usuario, email, dominio, fecha y aviso de borrador. Lo que quede en `null` se muestra como "Muy pronto".

- `docs/`: el sitio listo para publicar. No lo edites a mano: corré `node src/build.js`.

## Rutas
| | Español | Português | English |
|---|---|---|---|
| Inicio | `/` | `/pt/` | `/en/` |
| Términos | `/terminos/` | `/pt/termos/` | `/en/terms/` |
| Privacidad | `/privacidad/` | `/pt/privacidade/` | `/en/privacy/` |
| Eliminar cuenta | `/eliminar-cuenta/` | `/pt/excluir-conta/` | `/en/delete-account/` |
| Invitación (`?c=<token>`) | `/invite/` | `/invite/pt/` | `/invite/en/` |

Las invitaciones cuelgan todas de `/invite` porque esa es la ruta que abre la app de Android (`intentFilters` en su `app.json`). `docs/.well-known/assetlinks.json` lo autoriza: sale de `config.android` en `src/build.js`.

La raíz detecta el idioma del navegador la primera vez (pt → `/pt/`, otro que no sea español → `/en/`) y recuerda la elección del selector.

## Publicar gratis en GitHub Pages
1. Subí esta carpeta a un repositorio de GitHub.
2. Settings → Pages → Source: "Deploy from a branch", rama `master`, carpeta `/docs`.
3. Queda en `https://<usuario>.github.io/<repo>/`. Los enlaces son relativos, así que funciona igual en esa ruta y en un dominio propio.
4. Con dominio propio: Settings → Pages → Custom domain, y un registro CNAME en tu proveedor de DNS.

## Antes de publicar la app
- Pegar los enlaces en `config.links` de `src/build.js` (los botones se activan solos). Opcional: cambiar a los badges oficiales de las tiendas.
- Cargar las URLs de privacidad y eliminación de cuenta en Play Console y App Store Connect.
