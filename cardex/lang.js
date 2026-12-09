(function () {
  var params = new URLSearchParams(window.location.search);
  var queryLang = params.get('lang');
  var saved = localStorage.getItem('cardex_legal_lang');
  var initial = queryLang === 'en' || queryLang === 'tr' ? queryLang : (saved === 'en' || saved === 'tr' ? saved : 'tr');

  function applyLang(lang) {
    document.body.classList.remove('lang-tr', 'lang-en');
    document.body.classList.add('lang-' + lang);
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-set-lang') === lang);
    });
    localStorage.setItem('cardex_legal_lang', lang);
  }

  document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLang(btn.getAttribute('data-set-lang'));
    });
  });

  applyLang(initial);
})();
