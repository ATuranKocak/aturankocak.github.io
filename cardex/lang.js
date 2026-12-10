(function () {
  var params = new URLSearchParams(window.location.search);
  var queryLang = params.get('lang');
  var saved = null;
  try {
    saved = localStorage.getItem('cardex_legal_lang');
  } catch (e) {
    saved = null;
  }
  var initial =
    queryLang === 'en' || queryLang === 'tr'
      ? queryLang
      : saved === 'en' || saved === 'tr'
        ? saved
        : 'tr';

  function applyLang(lang) {
    document.body.classList.remove('lang-tr', 'lang-en');
    document.body.classList.add('lang-' + lang);
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      var active = btn.getAttribute('data-set-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    try {
      localStorage.setItem('cardex_legal_lang', lang);
    } catch (e) {}
  }

  document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLang(btn.getAttribute('data-set-lang'));
    });
  });

  // Mobile navigation drawer
  var menuBtn = document.querySelector('[data-menu-toggle]');
  var navLinks = document.querySelector('[data-nav-links]');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', function () {
      var isOpen = navLinks.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  applyLang(initial);
})();
