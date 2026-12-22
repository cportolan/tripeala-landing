// Movimiento de la landing de tripeala, sin librerías.
// Sin JavaScript todo se ve igual de completo: esto solo suma animaciones y el selector de temas.
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Recordar el idioma elegido en el selector
  $$('[data-lang]').forEach(function (a) {
    a.addEventListener('click', function () { try { localStorage.setItem('tripeala-lang', a.dataset.lang); } catch (e) {} });
  });

  // Borde del header al bajar
  var top = $('.top');
  var onScroll = function () { if (top) top.classList.toggle('scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Aparición al entrar en pantalla
  if ('IntersectionObserver' in window && !reduce) {
    document.documentElement.classList.add('js');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    $$('.reveal').forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
  }

  // Cómo funciona: el teléfono fijo muestra la pantalla del paso que está en el centro
  var steps = $$('.step');
  var shots = $$('.how-sticky img');
  if (steps.length && 'IntersectionObserver' in window) {
    var pick = function (step) {
      steps.forEach(function (s) { s.classList.toggle('on', s === step); });
      shots.forEach(function (img) { img.classList.toggle('on', img.dataset.shot === step.dataset.shot); });
    };
    pick(steps[0]);
    // Se activa el paso cuyo título está más cerca del centro de la pantalla
    var ticking = false;
    var near = function () {
      ticking = false;
      var mid = window.innerHeight / 2, best = null, bd = Infinity;
      steps.forEach(function (s) {
        var r = (s.querySelector('h3') || s).getBoundingClientRect();
        var d = Math.abs(r.top + r.height / 2 - mid);
        if (d < bd) { bd = d; best = s; }
      });
      if (best && !best.classList.contains('on')) pick(best);
    };
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(near); } }, { passive: true });
    window.addEventListener('resize', near);
    near();
  }

  // Selector de temas
  var soft = { atardecer: '#FDE3D6', oceano: '#D5ECEF', selva: '#DFE9D3', lavanda: '#E5DFF8', noche: '#2A303C' };
  var stage = $('.theme-stage');
  var sws = $$('.sw');
  var setTheme = function (k) {
    sws.forEach(function (b) { b.setAttribute('aria-checked', String(b.dataset.theme === k)); });
    $$('.theme-stage img').forEach(function (img) { img.classList.toggle('on', img.dataset.theme === k); });
    if (stage) stage.style.setProperty('--theme-soft', soft[k]);
  };
  sws.forEach(function (b, i) {
    b.addEventListener('click', function () { setTheme(b.dataset.theme); auto = false; });
    b.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      var n = sws[(i + d + sws.length) % sws.length];
      n.focus(); n.click();
    });
  });
  // Mientras nadie toca, los temas van rotando solos cuando la sección está a la vista
  var auto = !reduce;
  var idx = 0;
  var visible = false;
  if (stage && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(stage);
  }
  setInterval(function () {
    if (!auto || !visible || !sws.length) return;
    idx = (idx + 1) % sws.length;
    setTheme(sws[idx].dataset.theme);
  }, 2600);

  // Preguntas: abrir y cerrar con animación de altura
  $$('.qa details').forEach(function (d) {
    var s = d.querySelector('summary');
    if (!s) return;
    s.addEventListener('click', function (e) {
      if (reduce || !d.animate) return;
      e.preventDefault();
      var start = d.offsetHeight;
      if (d._a) d._a.cancel();
      var opts = { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' };
      if (d.open && !d._closing) {
        d._closing = true;
        d.classList.add('closing');
        d._a = d.animate({ height: [start + 'px', s.offsetHeight + 'px'] }, opts);
        d._a.onfinish = function () { d.open = false; d._closing = false; d.classList.remove('closing'); d._a = null; };
      } else {
        d._closing = false;
        d.classList.remove('closing');
        d.open = true;
        d._a = d.animate({ height: [start + 'px', d.offsetHeight + 'px'] }, opts);
        d._a.onfinish = function () { d._a = null; };
      }
    });
  });

  // Barra de lectura e índice activo en páginas legales
  var bar = $('.read-progress');
  if (bar) {
    var upd = function () {
      var h = document.documentElement;
      var p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      bar.style.transform = 'scaleX(' + p + ')';
    };
    window.addEventListener('scroll', upd, { passive: true });
    upd();
  }
  var heads = $$('.prose h2[id]');
  if (heads.length && 'IntersectionObserver' in window) {
    var to = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        $$('.toc a.active').forEach(function (a) { a.classList.remove('active'); });
        var l = $('.toc a[href="#' + e.target.id + '"]');
        if (l) l.classList.add('active');
      });
    }, { rootMargin: '0px 0px -60% 0px' });
    heads.forEach(function (h) { to.observe(h); });
  }
})();
