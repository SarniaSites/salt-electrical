/* SALT Electrical: menu, header, hero entrance, circuit explorer, rocker, steps, rail, form */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;

  /* ---- Hero entrance: panel wipes in, bar slides, fuse drops into its slot ---- */
  function loaded() { requestAnimationFrame(function () { root.classList.add('is-loaded'); }); }
  if (document.fonts && document.fonts.ready) {
    var done = false; var go = function () { if (!done) { done = true; loaded(); } };
    document.fonts.ready.then(go); setTimeout(go, 900);
  } else loaded();

  /* ---- Header ---- */
  var header = $('.site-header');
  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 24); }
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  /* ---- Mobile menu ---- */
  var burger = $('[data-burger]');
  function setMenu(open) { root.classList.toggle('menu-open', open); burger.setAttribute('aria-expanded', open ? 'true' : 'false'); }
  burger.addEventListener('click', function () { setMenu(!root.classList.contains('menu-open')); });
  $$('[data-close]').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  /* ---- Generic in-view ---- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { threshold: 0.25 });
  $$('.rise, .slide-l, [data-steps]').forEach(function (el) { io.observe(el); });

  /* ---- Active nav + rail ---- */
  var ids = ['services', 'december', 'how', 'contact'];
  var sections = ids.map(function (id) { return document.getElementById(id); });
  var navLinks = $$('[data-nav]');
  var railFill = $('.rail-fill');
  var nodes = $$('[data-rail-node]');
  function track() {
    var y = window.scrollY + window.innerHeight * 0.4, current = 'top';
    sections.forEach(function (s, i) { if (s.offsetTop <= y) current = ids[i]; });
    navLinks.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + current); });
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    if (railFill) railFill.style.setProperty('--p', p.toFixed(3));
    var order = ['top'].concat(ids), idx = order.indexOf(current);
    nodes.forEach(function (n, i) { n.classList.toggle('is-on', i <= idx); });
  }
  track(); window.addEventListener('scroll', track, { passive: true }); window.addEventListener('resize', track);

  /* ---- Circuit explorer (tabs drawn as switches) ---- */
  var circuit = $('[data-circuit]');
  var panel = $('[data-svc-panel]');
  var tabs = $$('[data-tab]');
  function select(key, focus) {
    tabs.forEach(function (t) {
      var on = t.getAttribute('data-tab') === key;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.setAttribute('tabindex', on ? '0' : '-1');
      if (on && focus) t.focus();
    });
    circuit.classList.add('is-live');
    var show = function () {
      $$('[data-svc]', panel).forEach(function (p) { p.hidden = p.getAttribute('data-svc') !== key; });
      panel.classList.remove('is-swapping');
    };
    if (reduced) { show(); return; }
    panel.classList.add('is-swapping');
    setTimeout(show, 150);
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(t.getAttribute('data-tab')); });
    t.addEventListener('keydown', function (e) {
      var k = e.key, n = null;
      if (k === 'Enter' || k === ' ') { e.preventDefault(); select(t.getAttribute('data-tab')); return; }
      if (k === 'ArrowDown' || k === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
      if (k === 'ArrowUp' || k === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (n) { e.preventDefault(); select(n.getAttribute('data-tab'), true); }
    });
  });
  // First switch closes itself when the drawing comes into view
  tabs[0].setAttribute('aria-selected', 'false');
  $$('[data-svc]', panel).forEach(function (p, i) { p.hidden = i !== 0; });
  var cio = new IntersectionObserver(function (es) {
    if (es[0].isIntersecting) { setTimeout(function () { if (!tabs.some(function (t) { return t.getAttribute('aria-selected') === 'true'; })) select('lights'); }, reduced ? 0 : 450); cio.disconnect(); }
  }, { threshold: 0.45 });
  cio.observe(circuit);
  // Pause the flowing current when the drawing is off screen
  new IntersectionObserver(function (es) { circuit.style.setProperty('--play', es[0].isIntersecting ? 'running' : 'paused'); $$('.flow, .supply-flow', circuit).forEach(function (f) { f.style.animationPlayState = es[0].isIntersecting ? 'running' : 'paused'; }); }).observe(circuit);

  /* "Get a quote for X" pre-fills the form */
  var select$ = $('#f-service');
  $$('[data-pick]').forEach(function (a) {
    a.addEventListener('click', function () { if (select$) { select$.value = a.getAttribute('data-pick'); select$.closest('.field').classList.remove('is-bad'); } });
  });

  /* ---- Rocker switch on the December band ---- */
  var rocker = $('[data-rocker]');
  if (rocker) {
    var r = $('.rocker', rocker);
    r.style.transform = 'perspective(400px) rotateX(0deg)';
    var rio = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) { setTimeout(function () { r.style.transform = 'translateY(60px) scaleY(1)'; }, reduced ? 0 : 400); rio.disconnect(); }
    }, { threshold: 0.6 });
    rio.observe(rocker);
  }

  /* ---- Form: inline validation, loading state, the last switch closes ---- */
  var form = $('[data-form]');
  if (form) {
    var lamp = $('[data-lamp]');
    var fields = $$('input[required], select[required], textarea[required]', form);
    function check(el) {
      var ok = el.checkValidity() && el.value.trim() !== '';
      var f = el.closest('.field');
      f.classList.toggle('is-bad', !ok);
      f.classList.toggle('is-good', ok);
      el.setAttribute('aria-invalid', ok ? 'false' : 'true');
      return ok;
    }
    fields.forEach(function (el) {
      el.addEventListener('blur', function () { if (el.value) check(el); });
      el.addEventListener('input', function () { if (el.closest('.field').classList.contains('is-bad')) check(el); });
      el.addEventListener('change', function () { check(el); });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = fields.filter(function (el) { return !check(el); });
      if (bad.length) { bad[0].focus(); return; }
      var btn = $('[data-submit]', form);
      btn.disabled = true; btn.setAttribute('aria-busy', 'true');
      $('[data-submit-label]', form).textContent = 'Sending…';
      if (lamp) lamp.classList.add('is-on');
      setTimeout(function () { form.submit(); }, reduced ? 50 : 900);
    });
  }
})();
