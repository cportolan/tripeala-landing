// Genera el sitio estático de Tripeala en la carpeta /docs (lista para GitHub Pages).
// Uso: node src/build.js   (sin dependencias, solo Node 18+)

const fs = require('fs');
const path = require('path');
const brandIcons = require('./icons.js');

// ---------- Configuración: lo único que hay que completar ----------
// Pegá cada link entre comillas. Lo que quede en null se muestra como "Muy pronto".
const config = {
  links: {
    playStore: null, // 'https://play.google.com/store/apps/details?id=com.tripeala.app'
    appStore: null, // 'https://apps.apple.com/app/idXXXXXXXXX'
    instagram: 'https://www.instagram.com/tripeala.app/',
    tiktok: null, // 'https://tiktok.com/@tripeala'
    threads: null, // 'https://threads.net/@tripeala'
    x: null, // 'https://x.com/tripeala'
    facebook: null // 'https://facebook.com/tripeala'
  },
  // App de Android que abre los enlaces de invitación (https://tripeala.com/invite/).
  // Huellas SHA-256 de las claves que la firman: si falta una, en los teléfonos que usan esa clave
  // el enlace abre la web en vez de la app.
  android: {
    package: 'com.tripeala.app',
    fingerprints: [
      '43:DA:60:FC:7C:82:EF:FB:2E:CF:FE:6B:97:65:47:4D:32:D9:9B:EB:C7:9A:C5:C6:7B:65:EC:10:A4:CA:A7:A2', // Google Play, clásica
      'D3:07:44:8F:6B:9B:19:D4:4E:C7:55:42:E4:2B:9D:9C:4E:5F:25:81:47:E8:62:BF:D7:93:A9:46:B2:1F:A6:7B', // Google Play, poscuántica
      'B0:EA:64:ED:F8:BA:3A:CA:32:88:6C:3E:89:8B:8D:84:A5:F1:2D:3E:95:DF:E2:94:1E:33:B3:92:F8:BD:2B:37', // Google Play, original (Android anteriores)
      'C1:20:11:98:6D:4B:F4:F5:E6:5E:B9:A3:7F:06:3F:39:81:F6:34:FF:2C:EF:5B:35:39:D3:7D:22:5D:1E:52:71' // EAS, para las compilaciones de prueba
    ]
  },
  handle: '@tripeala.app', // usuario que se muestra junto a las redes
  email: 'tripeala.app@gmail.com',
  // Dirección pública del sitio. Sin ella no salen canonical, sitemap ni la vista previa al compartir.
  siteUrl: process.env.SITE_URL || 'https://tripeala.com/',
  updated: { es: '23 de diciembre de 2026', pt: '23 de dezembro de 2026', en: 'December 23, 2026' },
  isDraft: false // false oculta el aviso de "borrador" en las páginas legales
};
// ---------------------------------------------------------------------

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'docs');
const langs = ['es', 'pt', 'en'].map((l) => require(`./content/${l}.js`));

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slug = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const prefixFor = (p) => '../'.repeat(p.split('/').filter(Boolean).length);

function fill(html, t, pre) {
  return html
    .replace(/\{\{email\}\}/g, config.email)
    .replace(/\{\{privacyUrl\}\}/g, pre + t.paths.privacy)
    .replace(/\{\{termsUrl\}\}/g, pre + t.paths.terms)
    .replace(/\{\{deletionUrl\}\}/g, pre + t.paths.deletion);
}

// Tríscele de alas: las tres alas toman los colores del tema por CSS (.w1, .w2, .w3)
const WING = 'M32 32C29 21 34 10 47 6C46 17 41 27 32 32Z';
const tri = (cls = '') => `<svg class="tri ${cls}" viewBox="0 0 64 64" aria-hidden="true"><g><path class="w1" d="${WING}"/><path class="w2" d="${WING}" transform="rotate(120 32 32)"/><path class="w3" d="${WING}" transform="rotate(240 32 32)"/></g></svg>`;

const brand = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${brandIcons[name]}"/></svg>`;
const line = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const icons = {
  offline: line('<path d="M2 2l20 20"/><path d="M8.5 16.5a5 5 0 0 1 7 0"/><path d="M5 12.9a10 10 0 0 1 5.2-2.8"/><path d="M19 12.9a10 10 0 0 0-2.3-1.6"/><path d="M2 8.8a15 15 0 0 1 4.2-2.6"/><path d="M22 8.8A15 15 0 0 0 11 5"/><path d="M12 20h.01"/>'),
  fx: line('<circle cx="8" cy="8" r="5"/><path d="M18.1 10.4A5 5 0 1 1 10.4 18"/><path d="M7 6h1.5v4"/><path d="M16.7 14.5H15v4"/>'),
  group: line('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8"/><path d="M18.5 14.3A6.5 6.5 0 0 1 21.5 20"/>'),
  bell: line('<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>'),
  pdf: line('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/>'),
  lang: line('<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19"/><path d="M12 2.5c2.6 2.6 3.8 5.8 3.8 9.5s-1.2 6.9-3.8 9.5c-2.6-2.6-3.8-5.8-3.8-9.5S9.4 5.1 12 2.5z"/>'),
  check: line('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  plus: line('<path d="M12 5v14M5 12h14"/>'),
  arrow: line('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  download: line('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>')
};

function storeButtons(t, withNote = true) {
  const btn = (url, icon, store, cls) => {
    const label = url ? t.home.getOn : t.home.soonOn;
    const attrs = url ? `href="${esc(url)}" rel="noopener" target="_blank"` : 'aria-disabled="true"';
    const tag = url ? 'a' : 'span';
    return `<${tag} class="store ${cls}" ${attrs}>${icon}<span><small>${esc(label)}</small><b>${store}</b></span></${tag}>`;
  };
  const live = config.links.playStore || config.links.appStore;
  return `<div class="stores">${btn(config.links.playStore, brand('play'), 'Google Play', '')}${btn(config.links.appStore, brand('apple'), 'App Store', '')}</div>${live || !withNote ? '' : `<p class="soon">${esc(t.home.soon)}</p>`}`;
}

const SOCIALS = [['instagram', 'Instagram'], ['tiktok', 'TikTok'], ['threads', 'Threads'], ['x', 'X'], ['facebook', 'Facebook']];
function socialLinks(t, cls = '') {
  return `<div class="socials ${cls}">${SOCIALS.map(([k, name]) => {
    const url = config.links[k];
    return url
      ? `<a class="social" href="${esc(url)}" target="_blank" rel="noopener" aria-label="${name}${k === 'instagram' ? ' ' + config.handle : ''}">${brand(k)}<span>${name}</span></a>`
      : `<span class="social off" aria-label="${name} · ${esc(t.home.socialSoon)}" title="${esc(t.home.socialSoon)}">${brand(k)}<span>${name}</span></span>`;
  }).join('')}</div>`;
}

const phone = (pre, shot, alt, cls = '') => `<div class="phone ${cls}"><img src="${pre}assets/img/${shot}.webp" alt="${esc(alt)}" width="390" height="844" loading="lazy" decoding="async"></div>`;


// Pantalla de carga (solo en la home): globo de la app girando y un avión que le da la vuelta.
function loaderMarkup(t, pre) {
  const ell = 'M32 200A168 46 0 0 1 368 200A168 46 0 0 1 32 200';
  return `<div id="loader" aria-hidden="true">
    <svg class="ld-svg" viewBox="0 0 400 400">
      <defs>
        <radialGradient id="ld-oc" cx="36%" cy="30%" r="78%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#FDE3D6"/></radialGradient>
        <radialGradient id="ld-sh" cx="36%" cy="30%" r="72%"><stop offset="60%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity=".18"/></radialGradient>
        <clipPath id="ld-clip-f" clipPathUnits="userSpaceOnUse"><rect x="0" y="200" width="400" height="200"/></clipPath>
      </defs>
      <g id="ld-back"><g transform="rotate(-16 200 200)"><path id="ld-trail-b" class="ld-trail" d="${ell}"/></g></g>
      <g class="ld-globe">
        <circle cx="200" cy="200" r="120" fill="url(#ld-oc)"/>
        <path id="ld-grat" fill="none" stroke="rgba(0,0,0,.07)" stroke-width="0.7"/>
        <path id="ld-land" fill="#EAD7CC" stroke="#FFFFFF" stroke-width="0.6" stroke-linejoin="round"/>
        <path id="ld-want" fill="#E9A21C" stroke="#FFFFFF" stroke-width="0.6" stroke-linejoin="round"/>
        <path id="ld-been" fill="#C9472E" stroke="#FFFFFF" stroke-width="0.6" stroke-linejoin="round"/>
        <circle cx="200" cy="200" r="120" fill="url(#ld-sh)"/>
      </g>
      <g id="ld-front"><g transform="rotate(-16 200 200)"><path id="ld-trail-f" class="ld-trail" d="${ell}" clip-path="url(#ld-clip-f)"/></g>
        <g id="ld-plane" transform="translate(32 200)"><path d="M13 0c0-1.4-1.1-2.2-2.4-2.2H4.2L-2.6-11.6h-3.2l3.4 9.4h-6.4l-2.6-3.4h-2.6l1.8 5.6-1.8 5.6h2.6l2.6-3.4h6.4l-3.4 9.4h3.2L4.2 2.2h6.4C11.9 2.2 13 1.4 13 0Z" fill="#C9472E" stroke="#FFFFFF" stroke-width="1.4" stroke-linejoin="round"/></g>
      </g>
    </svg>
    <div class="ld-brand">${tri()}<span>tripeala</span></div>
  </div>
  <script src="${pre}assets/loader.js"></script>`;
}

const BASE = config.siteUrl ? config.siteUrl.replace(/\/*$/, '/') : null;
const locale = (t) => ({ es: 'es_AR', pt: 'pt_BR', en: 'en_US' })[t.lang];
const ogFile = (t) => (t.lang === 'es' ? 'og.jpg' : `og-${t.lang}.jpg`);

// Datos estructurados (schema.org) de la home
function jsonLd(t) {
  const url = BASE + t.paths.home;
  const sameAs = SOCIALS.map(([k]) => config.links[k]).filter(Boolean);
  const stores = [config.links.playStore, config.links.appStore].filter(Boolean);
  const graph = [
    { '@type': 'Organization', '@id': BASE + '#org', name: 'Tripeala', url: BASE, logo: BASE + 'assets/icon-512.png', email: config.email, sameAs },
    { '@type': 'WebSite', '@id': BASE + '#web', name: 'tripeala', url: BASE, publisher: { '@id': BASE + '#org' }, inLanguage: langs.map((l) => l.htmlLang || l.lang) },
    { '@type': 'MobileApplication', name: 'tripeala', url, description: t.home.description, image: BASE + 'assets/img/' + ogFile(t), applicationCategory: 'TravelApplication', operatingSystem: 'Android, iOS', inLanguage: t.htmlLang || t.lang, publisher: { '@id': BASE + '#org' }, ...(stores.length ? { installUrl: stores } : {}) },
    { '@type': 'FAQPage', inLanguage: t.htmlLang || t.lang, mainEntity: t.home.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }
  ];
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`;
}

function seoTags(t, pageKey, { title, shareTitle = title, description }) {
  const meta = (attr, name, content) => `<meta ${attr}="${name}" content="${esc(content)}">`;
  const tags = [
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', 'tripeala'),
    meta('property', 'og:title', shareTitle),
    meta('property', 'og:description', description),
    meta('property', 'og:locale', locale(t)),
    ...langs.filter((l) => l !== t).map((l) => meta('property', 'og:locale:alternate', locale(l))),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', shareTitle),
    meta('name', 'twitter:description', description)
  ];
  if (BASE) {
    const url = BASE + t.paths[pageKey];
    const image = BASE + 'assets/img/' + ogFile(t);
    const alt = t.home.title;
    tags.push(
      `<link rel="canonical" href="${url}">`,
      ...langs.map((l) => `<link rel="alternate" hreflang="${l.htmlLang || l.lang}" href="${BASE + l.paths[pageKey]}">`),
      `<link rel="alternate" hreflang="x-default" href="${BASE + langs[0].paths[pageKey]}">`,
      meta('property', 'og:url', url),
      meta('property', 'og:image', image),
      meta('property', 'og:image:type', 'image/jpeg'),
      meta('property', 'og:image:width', '1600'),
      meta('property', 'og:image:height', '900'),
      meta('property', 'og:image:alt', alt),
      meta('name', 'twitter:image', image),
      meta('name', 'twitter:image:alt', alt)
    );
    if (pageKey === 'home') tags.push(jsonLd(t));
  }
  return tags.join('\n  ');
}

function layout(t, pageKey, { title, shareTitle, description, body, bodyClass = '', head = '' }) {
  const p = t.paths[pageKey];
  const pre = prefixFor(p);
  const switcher = langs
    .map((l) => (l.lang === t.lang ? `<strong aria-current="true">${l.lang.toUpperCase()}</strong>` : `<a href="${pre}${l.paths[pageKey]}" hreflang="${l.lang}" data-lang="${l.lang}" lang="${l.lang}">${l.lang.toUpperCase()}</a>`))
    .join('');
  const isHome = pageKey === 'home';
  const n = t.home.nav;
  const navLinks = isHome
    ? `<a class="hide-md" href="#como-funciona">${esc(n.how)}</a><a class="hide-md" href="#temas">${esc(n.themes)}</a><a class="hide-md" href="#planes">${esc(n.plans)}</a><a class="hide-md" href="#preguntas">${esc(n.faq)}</a>`
    : `<a class="hide-sm" href="${pre}${t.paths.home}">${t.ui.back}</a>`;
  // En la home en español (raíz del sitio) se redirige al idioma del teléfono la primera vez.
  const autoLang = isHome && t.lang === 'es'
    ? `<script>(function(){try{if(/bot|crawl|spider|lighthouse|facebookexternalhit/i.test(navigator.userAgent))return;if(localStorage.getItem('tripeala-lang'))return;}catch(e){}var l=(navigator.language||'es').slice(0,2);if(l==='pt')location.replace('${pre}pt/');else if(l!=='es')location.replace('${pre}en/');})();</script>`
    : '';
  return `<!doctype html>
<html lang="${t.htmlLang || t.lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  ${seoTags(t, pageKey, { title, shareTitle, description })}
  <meta name="theme-color" content="#FFF7F0">
  <link rel="icon" href="${pre}assets/icon-32.png" sizes="32x32" type="image/png">
  <link rel="icon" href="${pre}assets/icono-app.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="${pre}assets/apple-touch-icon.png">
  <link rel="manifest" href="${pre}assets/site.webmanifest">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${pre}assets/styles.css">
  ${head}${autoLang}
  ${isHome ? `<script>(function(){try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('is-loading')}catch(e){}})();</script>` : ''}
</head>
<body class="${bodyClass}">
  ${isHome ? loaderMarkup(t, pre) : ''}
  <a class="skip" href="#main">${esc(t.lang === 'en' ? 'Skip to content' : t.lang === 'pt' ? 'Pular para o conteúdo' : 'Ir al contenido')}</a>
  <header class="top"><div class="wrap">
    <a class="brand" href="${pre}${t.paths.home}" aria-label="tripeala">${tri()}<span>tripeala</span></a>
    <nav class="nav">${navLinks}<span class="langs" aria-label="${esc(t.ui.langSwitch)}">${switcher}</span>${isHome ? `<a class="btn btn-sm" href="#descargar">${esc(n.cta)}</a>` : ''}</nav>
  </div></header>
  <main id="main">
${body}
  </main>
  <footer><div class="wrap">
    <div class="foot-brand"><a class="brand" href="${pre}${t.paths.home}">${tri()}<span>tripeala</span></a>${socialLinks(t, 'mini')}</div>
    <nav>
      <a href="${pre}${t.paths.terms}">${t.ui.footer.terms}</a>
      <a href="${pre}${t.paths.privacy}">${t.ui.footer.privacy}</a>
      <a href="${pre}${t.paths.deletion}">${t.ui.footer.deletion}</a>
      <a href="mailto:${config.email}">${t.ui.footer.contact}</a>
    </nav>
    <span class="copy">© ${new Date().getFullYear()} tripeala. ${t.ui.footer.rights}</span>
  </div></footer>
  <script src="${pre}assets/main.js" defer></script>
</body>
</html>
`;
}

// Ruta roja con línea punteada, como en el feed de Instagram
const ROAD = 'M -100 190 C 260 190 420 70 760 90 S 1180 210 1620 110';
const road = (id) => `<svg class="road" viewBox="0 0 1520 280" preserveAspectRatio="none" aria-hidden="true"><path class="road-shadow" d="${ROAD}"/><path class="road-base" d="${ROAD}"/><path class="road-dash" id="${id}" d="${ROAD}"/></svg>`;

function homePage(t) {
  const h = t.home;
  const pre = prefixFor(t.paths.home);
  const themeKeys = ['atardecer', 'oceano', 'selva', 'lavanda', 'noche'];
  const body = `
    <section class="hero">
      ${road('r1')}
      <div class="blob b1"></div><div class="blob b2"></div>
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <h1 class="reveal">${h.h1}</h1>
          <p class="lead reveal">${esc(h.lead)}</p>
          <div class="reveal">${storeButtons(t)}</div>
          <ul class="perks reveal">${h.perks.map((x) => `<li>${icons.check}${esc(x)}</li>`).join('')}</ul>
        </div>
        <div class="hero-stage">
          ${phone(pre, 'enviaje_atardecer', h.steps[0].title, 'hero-phone')}
          <div class="float f-offline"><span class="f-ic">${icons.offline}</span><span><b>${esc(h.floatOffline[0])}</b><small>${esc(h.floatOffline[1])}</small></span></div>
          <div class="float f-budget"><small>${esc(h.floatBudget[0])}</small><b>${esc(h.floatBudget[1])}</b><small>${esc(h.floatBudget[2])}</small></div>
          <div class="float f-fx">${['USD', 'ARS', 'EUR', 'BRL'].map((c) => `<span>${c}</span>`).join('')}</div>
        </div>
      </div>
    </section>

    <div class="ticker" aria-hidden="true"><div class="ticker-track">${[...h.ticker, ...h.ticker].map((x) => `<span>${esc(x)}</span><i>${tri()}</i>`).join('')}</div></div>

    <section class="section how" id="como-funciona"><div class="wrap">
      <div class="sec-head reveal"><span class="kicker">${esc(h.howKicker)}</span><h2>${esc(h.howTitle)}</h2></div>
      <div class="how-grid">
        <ol class="steps-list">
          ${h.steps.map((s, i) => `<li class="step" data-shot="${s.shot}"><span class="num">${String(i + 1).padStart(2, '0')} · ${esc(s.label)}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p>${phone(pre, s.shot, s.title, 'inline-phone')}</li>`).join('\n          ')}
        </ol>
        <div class="how-sticky" aria-hidden="true"><div class="phone stack">${h.steps.map((s, i) => `<img src="${pre}assets/img/${s.shot}.webp" alt="" width="390" height="844" loading="lazy" decoding="async" data-shot="${s.shot}"${i === 0 ? ' class="on"' : ''}>`).join('')}</div></div>
      </div>
    </div></section>

    <section class="section feats"><div class="wrap">
      <div class="sec-head reveal"><span class="kicker">${esc(h.featKicker)}</span><h2>${esc(h.featTitle)}</h2></div>
      <div class="bento">
        ${h.features.map((f, i) => `<article class="card reveal c${i + 1}"><span class="ic">${icons[f.icon]}</span><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p>${f.icon === 'fx' ? `<div class="chips">${['USD', 'ARS', 'EUR', 'BRL'].map((c) => `<span>${c}</span>`).join('')}</div>` : ''}</article>`).join('\n        ')}
      </div>
    </div></section>

    <section class="section map dark"><div class="wrap map-grid">
      <div class="map-copy">
        <div class="sec-head reveal"><span class="kicker">${esc(h.mapKicker)}</span><h2>${esc(h.mapTitle)}</h2><p>${esc(h.mapText)}</p></div>
        <ol class="levels">${h.mapLevels.map(([a, b], i) => `<li class="reveal"><span class="lv">${i + 1}</span><span><b>${esc(a)}</b><small>${esc(b)}</small></span></li>`).join('')}</ol>
      </div>
      <div class="map-stage">${phone(pre, 'mapa_noche', h.mapTitle, 'tilt-r')}<div class="glow"></div></div>
    </div></section>

    <section class="section themes" id="temas"><div class="wrap themes-grid">
      <div>
        <div class="sec-head reveal"><span class="kicker">${esc(h.themesKicker)}</span><h2>${esc(h.themesTitle)}</h2><p>${esc(h.themesText)}</p></div>
        <div class="swatches" role="radiogroup" aria-label="${esc(h.themesKicker)}">${themeKeys.map((k, i) => `<button type="button" role="radio" class="sw sw-${k}" data-theme="${k}" aria-checked="${i === 0}"><i></i>${esc(h.themes[i])}</button>`).join('')}</div>
      </div>
      <div class="theme-stage" aria-live="polite"><div class="phone stack">${themeKeys.map((k, i) => `<img src="${pre}assets/img/enviaje_${k}.webp" alt="${esc(h.themes[i])}" width="390" height="844" loading="lazy" decoding="async" data-theme="${k}"${i === 0 ? ' class="on"' : ''}>`).join('')}</div></div>
    </div></section>

    <section class="section" id="planes"><div class="wrap">
      <div class="sec-head center reveal"><span class="kicker">${esc(h.plansKicker)}</span><h2>${esc(h.plansTitle)}</h2><p>${esc(h.plansSub)}</p></div>
      <div class="plans">
        ${h.plans.map((pl) => `<div class="plan reveal${pl.featured ? ' featured' : ''}">${pl.featured ? `<span class="badge">${esc(h.popular)}</span>` : ''}<span class="tag">${esc(pl.tag)}</span><h3>${esc(pl.name)}</h3><div class="price"><sup>USD</sup>${esc(pl.price)}<small>${esc(h.perMonth)}</small></div><ul>${pl.items.map((i) => `<li>${icons.check}<span>${esc(i)}</span></li>`).join('')}</ul></div>`).join('\n        ')}
      </div>
      <p class="note">${esc(h.plansNote)}</p>
    </div></section>

    <section class="section faq" id="preguntas"><div class="wrap faq-grid">
      <div class="sec-head reveal"><span class="kicker">${esc(h.faqKicker)}</span><h2>${esc(h.faqTitle)}</h2></div>
      <div class="qa">${h.faq.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(q)}<span class="pm">${icons.plus}</span></summary><p>${esc(a)}${i === h.faq.length - 1 ? ` <a href="${pre}${t.paths.privacy}">${esc(t.ui.footer.privacy)}</a>.` : ''}</p></details>`).join('')}</div>
    </div></section>

    <section class="section follow"><div class="wrap">
      <div class="social-head">
        <div class="sec-head reveal"><span class="kicker">${esc(h.socialKicker)} · ${esc(config.handle)}</span><h2>${esc(h.socialTitle)}</h2><p>${esc(h.socialText)}</p></div>
        ${socialLinks(t)}
      </div>
      <div class="posts" aria-hidden="true">${['iggasto', 'como1', 'errores1', 'tipos1', 'igcarrusel1', 'feedplaya'].map((n) => `<img src="${pre}assets/img/post-${n}.webp" alt="" width="540" height="675" loading="lazy" decoding="async">`).join('')}</div>
    </div></section>

    <section class="cta" id="descargar">
      ${road('r2')}
      <div class="wrap">
        <span class="cta-logo">${tri()}</span>
        <h2>${esc(h.ctaTitle)}</h2>
        <p>${esc(h.ctaText)}</p>
        ${storeButtons(t, false)}
        <p class="contact">${esc(h.contactText)} <a href="mailto:${config.email}">${config.email}</a></p>
      </div>
    </section>`;
  return layout(t, 'home', { title: h.seoTitle, shareTitle: h.title, description: h.description, body, bodyClass: 'home' });
}

function legalShell(t, title, inner, toc = '') {
  return `
    <div class="read-progress" aria-hidden="true"></div>
    <section class="legal-hero"><div class="wrap">${tri()}
      <h1>${esc(title)}</h1>
      <p class="meta">${esc(t.ui.updated)}: ${esc(config.updated[t.lang])}</p>
    </div></section>
    <article class="legal"><div class="wrap ${toc ? 'legal-grid' : ''}">
      ${toc}
      <div class="prose">${inner}</div>
    </div></article>`;
}

function legalPage(t, key) {
  const d = t[key];
  const pre = prefixFor(t.paths[key]);
  const summary = d.summary ? `<div class="callout"><strong>${esc(d.summaryTitle)}</strong><ul>${d.summary.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>` : '';
  const toc = `<nav class="toc" aria-label="${esc(t.ui.toc)}"><strong>${esc(t.ui.toc)}</strong><ol>${d.sections.map(([h]) => `<li><a href="#${slug(h)}">${esc(h)}</a></li>`).join('')}</ol></nav>`;
  const sections = d.sections.map(([h, html], i) => `<h2 id="${slug(h)}">${i + 1}. ${esc(h)}</h2>\n${fill(html, t, pre)}`).join('\n');
  const inner = `${config.isDraft ? `<div class="callout warn">${esc(t.ui.draftBanner)}</div>` : ''}<p>${esc(d.intro)}</p>${summary}${sections}`;
  return layout(t, key, { title: `${d.title} · Tripeala`, description: d.description, body: legalShell(t, d.title, inner, toc) });
}

function deletionPage(t) {
  const d = t.deletion;
  const pre = prefixFor(t.paths.deletion);
  const inner = `
      <p>${esc(d.intro)}</p>
      <h2>${esc(d.appTitle)}</h2>
      <ol class="steps">${d.appSteps.map((s) => `<li>${s}</li>`).join('')}</ol>
      <h2>${esc(d.webTitle)}</h2>
      <p>${fill(d.webText, t, pre)}</p>
      <h2>${esc(d.whatTitle)}</h2>
      <ul>${d.what.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
      <div class="callout warn"><strong>${esc(d.subTitle)}</strong><br>${esc(d.subText)}</div>
      <p><a href="${pre}${t.paths.privacy}">${esc(t.ui.footer.privacy)}</a></p>`;
  return layout(t, 'deletion', { title: d.title, description: d.description, body: legalShell(t, d.title, inner) });
}

// Invitación a un grupo: https://tripeala.com/invite/?c=<token>. Con la app instalada, Android la
// abre directo y esta página no se ve. assets/invite.js arma el botón y elige qué mostrar.
function invitePage(t) {
  const d = t.invite;
  const playUrl = `https://play.google.com/store/apps/details?id=${config.android.package}`;
  const body = `
    <section class="invite" data-package="${config.android.package}"><div class="invite-card">
      ${tri()}
      <h1>${esc(d.title)}</h1>
      <p class="lead">${esc(d.lead)}</p>
      <p class="callout warn" data-show="broken" hidden>${esc(d.broken)}</p>
      <p class="callout" data-show="ios" hidden>${esc(d.ios)}</p>
      <p class="callout" data-show="desktop" hidden>${esc(d.desktop)}</p>
      <div data-show="android" hidden>
        <h2>${esc(d.have)}</h2>
        <a class="btn" data-open href="#main">${esc(d.open)}${icons.arrow}</a>
      </div>
      <div data-show="download">
        <h2>${esc(d.missing)}</h2>
        <ol class="steps">${d.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
        <a class="store" href="${playUrl}" rel="noopener">${brand('play')}<span><small>${esc(d.store)}</small><b>Google Play</b></span></a>
        ${config.links.playStore ? '' : `<p class="note">${esc(d.testing)}</p>`}
      </div>
      <p class="note">${esc(d.expiry)}</p>
    </div></section>
    <script src="${prefixFor(t.paths.invite)}assets/invite.js"></script>`;
  // El enlace es personal: fuera de los buscadores y sin pasarlo a otros sitios.
  const head = '<meta name="robots" content="noindex">\n  <meta name="referrer" content="no-referrer">';
  return layout(t, 'invite', { title: `${d.title}`, description: d.description, body, head });
}

function write(rel, html) {
  const file = path.join(OUT, rel, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  console.log('✓', path.relative(ROOT, file));
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
fs.cpSync(path.join(__dirname, 'assets'), path.join(OUT, 'assets'), { recursive: true });
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
fs.copyFileSync(path.join(__dirname, 'CNAME'), path.join(OUT, 'CNAME'));

for (const t of langs) {
  write(t.paths.home, homePage(t));
  write(t.paths.terms, legalPage(t, 'terms'));
  write(t.paths.privacy, legalPage(t, 'privacy'));
  write(t.paths.deletion, deletionPage(t));
  write(t.paths.invite, invitePage(t));
}

fs.writeFileSync(path.join(OUT, 'assets', 'site.webmanifest'), JSON.stringify({ name: 'tripeala', short_name: 'tripeala', start_url: '../', display: 'browser', background_color: '#FFF7F0', theme_color: '#FFF7F0', icons: [192, 512].map((n) => ({ src: `icon-${n}.png`, sizes: `${n}x${n}`, type: 'image/png' })) }, null, 2));

// Le confirma a Android que la app y la web son del mismo dueño (App Links).
fs.mkdirSync(path.join(OUT, '.well-known'), { recursive: true });
fs.writeFileSync(path.join(OUT, '.well-known', 'assetlinks.json'), JSON.stringify([{
  relation: ['delegate_permission/common.handle_all_urls'],
  target: { namespace: 'android_app', package_name: config.android.package, sha256_cert_fingerprints: config.android.fingerprints }
}], null, 2) + '\n');

// Sitemap y robots.txt: necesitan la dirección pública
if (BASE) {
  const urls = Object.keys(langs[0].paths).filter((key) => key !== 'invite').flatMap((key) => langs.map((t) => `  <url><loc>${BASE + t.paths[key]}</loc>${langs.map((l) => `<xhtml:link rel="alternate" hreflang="${l.htmlLang || l.lang}" href="${BASE + l.paths[key]}"/>`).join('')}</url>`));
  fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`);
  fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${BASE}sitemap.xml\n`);
} else {
  console.warn('! Falta config.siteUrl: sin canonical, sitemap, robots.txt ni imagen al compartir.');
}

// 404 simple para GitHub Pages
fs.writeFileSync(path.join(OUT, '404.html'), `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Tripeala · 404</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#1E120E;color:#FFF4EA;font:18px/1.5 system-ui,sans-serif;text-align:center;padding:16px}h1{font-size:96px;margin:0;color:#F2B33D}a{color:#F2B33D;font-weight:700}</style></head><body><div><h1>404</h1><p>Esta página no existe · Esta página não existe · This page doesn't exist</p><p><a href="${BASE || '/'}">tripeala</a></p></div></body></html>`);
console.log('Listo: docs/');
