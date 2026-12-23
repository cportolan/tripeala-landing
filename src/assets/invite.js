// Página de invitación: https://tripeala.com/invite/?c=<token>
(function () {
  var root = document.querySelector('.invite');
  var match = /[?&]c=([0-9a-f]{48})(?:[&#]|$)/.exec(location.search);
  var show = function (name, on) { root.querySelector('[data-show="' + name + '"]').hidden = !on; };

  // Al cambiar de idioma se conserva la invitación
  document.querySelectorAll('.langs a').forEach(function (a) { a.href += location.search; });

  if (!match) {
    show('broken', true);
    show('download', false);
    return;
  }

  var ua = navigator.userAgent;
  if (/Android/i.test(ua)) {
    // intent:// abre la app; si no está instalada, el navegador va a Google Play.
    var pkg = root.dataset.package;
    root.querySelector('[data-open]').href = 'intent:///invite/' + match[1] +
      '#Intent;scheme=tripeala;package=' + pkg + ';S.browser_fallback_url=' +
      encodeURIComponent('https://play.google.com/store/apps/details?id=' + pkg) + ';end';
    show('android', true);
  } else {
    var ios = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    show(ios ? 'ios' : 'desktop', true);
    show('download', false);
  }
})();
