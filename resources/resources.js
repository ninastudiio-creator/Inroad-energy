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
