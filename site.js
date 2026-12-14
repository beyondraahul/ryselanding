(function () {
  var d = document, body = d.body;

  // header background after scroll
  var hdr = d.querySelector('.hdr');
  function onScroll() { if (hdr) hdr.classList.toggle('scrolled', window.scrollY > 8); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // mobile menu
  var burger = d.querySelector('.burger');
  if (burger) burger.addEventListener('click', function () {
    var open = body.classList.toggle('nav-open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // dropdowns: hover on desktop, tap everywhere
  var desktop = window.matchMedia('(min-width: 1025px)');
  d.querySelectorAll('.menu > li.has-dd').forEach(function (li) {
    var btn = li.querySelector('button'), t;
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var was = li.classList.contains('open');
      d.querySelectorAll('.menu > li.open').forEach(function (o) { o.classList.remove('open'); });
      if (!was) li.classList.add('open');
      btn.setAttribute('aria-expanded', !was ? 'true' : 'false');
    });
    li.addEventListener('mouseenter', function () { if (desktop.matches) { clearTimeout(t); li.classList.add('open'); } });
    li.addEventListener('mouseleave', function () { if (desktop.matches) { t = setTimeout(function () { li.classList.remove('open'); }, 120); } });
  });
  d.addEventListener('click', function (e) {
    if (!e.target.closest('.menu')) d.querySelectorAll('.menu > li.open').forEach(function (o) { o.classList.remove('open'); });
  });
  d.querySelectorAll('.menu a').forEach(function (a) {
    a.addEventListener('click', function () { body.classList.remove('nav-open'); });
  });

  // module tabs
  d.querySelectorAll('[data-tabs]').forEach(function (root) {
    var tabs = root.querySelectorAll('.tab'), panels = root.querySelectorAll('.tab-panel');
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (t) { t.classList.remove('on'); t.setAttribute('aria-selected', 'false'); });
        panels.forEach(function (p) { p.classList.remove('on'); });
        tab.classList.add('on'); tab.setAttribute('aria-selected', 'true');
        if (panels[i]) panels[i].classList.add('on');
      });
    });
  });

  // reveal on scroll
  var els = d.querySelectorAll('.rv, .stage');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }

  // footer year
  var yr = d.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  // demo form -> WhatsApp
  var form = d.getElementById('demo-form');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements;
    var msg = 'Hi Ryse team, I would like a demo.\n' +
      'Name: ' + f.name.value + '\n' +
      'Phone: ' + f.phone.value + '\n' +
      'Business: ' + f.business.value + '\n' +
      'City: ' + f.city.value + '\n' +
      'Type: ' + f.type.value +
      (f.message.value ? '\nNote: ' + f.message.value : '');
    window.open('https://wa.me/919838483048?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  });
})();
