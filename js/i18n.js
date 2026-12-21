// Language switcher for the portfolio site.
//
// How it works:
//   - Japanese is the original text and stays written in the HTML.
//   - Every element that has text to translate carries data-i18n="key".
//   - js/lang/en.js, zh-Hans.js, zh-Hant.js each add one table: key -> HTML.
//   - On switch, each tagged element's HTML is replaced with the table entry.
//     The Japanese HTML is remembered the first time, so switching back restores it.
//   - A key missing from a table keeps the Japanese text (nothing breaks).
//   - The chosen language is saved in localStorage, so every page opens in it.
(function () {
  var STORAGE_KEY = 'site-lang';
  var DEFAULT_LANG = 'ja';
  var LANGS = ['ja', 'en', 'zh-Hans', 'zh-Hant'];
  var dict = window.I18N_DICT || {};
  var original = {};   // key -> Japanese HTML, filled on first switch

  function apply(lang) {
    if (LANGS.indexOf(lang) < 0) lang = DEFAULT_LANG;
    var table = dict[lang] || {};
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (!(key in original)) original[key] = el.innerHTML;
      el.innerHTML = (lang !== DEFAULT_LANG && key in table) ? table[key] : original[key];
    });
    // The page title is not an element with children, so it is handled by key too.
    var titleKey = document.documentElement.getAttribute('data-i18n-title');
    if (titleKey) {
      if (!('__title' in original)) original.__title = document.title;
      document.title = (lang !== DEFAULT_LANG && titleKey in table) ? table[titleKey] : original.__title;
    }
    document.documentElement.lang = lang;
    document.querySelectorAll('.lang-select').forEach(function (s) { s.value = lang; });
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* private mode: just do not remember */ }
  }

  var saved = DEFAULT_LANG;
  try { saved = localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG; } catch (e) { /* ignore */ }

  document.querySelectorAll('.lang-select').forEach(function (s) {
    s.addEventListener('change', function () { apply(s.value); });
  });
  apply(saved);
})();
