// RESOURCES — nav, mobile menu, entry animations and the article contents list
(function () {
  var nav = document.getElementById('main-nav');
  window.addEventListener('scroll', function () {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  // Mobile menu
  var burger = document.getElementById('nav-hamburger');
  var menu = document.getElementById('mobile-menu');
  function closeMenu() {
    menu.classList.remove('open');
    nav.classList.remove('menu-open');
    document.body.style.overflow = '';
  }
  burger.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    nav.classList.toggle('menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  document.getElementById('mobile-menu-close').addEventListener('click', closeMenu);
  document.querySelectorAll('.mobile-nav-link').forEach(function (l) {
    l.addEventListener('click', closeMenu);
  });

  // Fade-up on entry
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.fade-up').forEach(function (el) { observer.observe(el); });
  setTimeout(function () {
    document.querySelectorAll('.fade-up').forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('visible');
    });
  }, 80);

  // Index: filter articles by topic (?topic=gas keeps the choice in the link)
  var filters = Array.prototype.slice.call(document.querySelectorAll('.resource-filter'));
  if (filters.length) {
    var cards = document.querySelectorAll('#resource-grid .resource-card');
    var show = function (topic, keepUrl) {
      if (!filters.some(function (b) { return b.dataset.topic === topic; })) topic = 'all';
      filters.forEach(function (b) {
        var on = b.dataset.topic === topic;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      cards.forEach(function (c) {
        c.hidden = topic !== 'all' && c.dataset.topic !== topic;
        if (!c.hidden) c.classList.add('visible');
      });
      if (!keepUrl) {
        var url = topic === 'all' ? location.pathname : location.pathname + '?topic=' + topic;
        history.replaceState(null, '', url);
      }
    };
    filters.forEach(function (b) {
      b.addEventListener('click', function () { show(b.dataset.topic); });
    });
    var initial = new URLSearchParams(location.search).get('topic');
    if (initial) show(initial, true);
  }

  // Article contents: mark the section being read
  var links = Array.prototype.slice.call(document.querySelectorAll('.article-toc a'));
  if (!links.length) return;
  var headings = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  function update() {
    var current = -1;
    headings.forEach(function (h, i) {
      if (h && h.getBoundingClientRect().top < 160) current = i;
    });
    links.forEach(function (a, i) { a.classList.toggle('active', i === current); });
  }
  window.addEventListener('scroll', update, { passive: true });
  update();
})();
