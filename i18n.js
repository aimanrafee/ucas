(function () {
  'use strict';

  var LANG_KEY = 'ucas_lang';
  var DEFAULT_LANG = 'en';
  var currentLang = DEFAULT_LANG;
  var translations = {};

  try { currentLang = localStorage.getItem(LANG_KEY) || DEFAULT_LANG; } catch (e) {}

  function resolvePath(obj, path) {
    return path.split('.').reduce(function (acc, key) {
      return acc && acc[key] !== undefined ? acc[key] : null;
    }, obj);
  }

  function hasElementChildren(el) {
    for (var i = 0; i < el.childNodes.length; i++) {
      if (el.childNodes[i].nodeType === 1) return true;
    }
    return false;
  }

  function applyTranslations() {
    if (!translations || Object.keys(translations).length === 0) return;

    var elements = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < elements.length; i++) {
      var el = elements[i];
      var key = el.getAttribute('data-i18n');
      var attr = el.getAttribute('data-i18n-attr') || 'text';
      var value = resolvePath(translations, key);
      if (value === null || value === undefined) continue;

      if (attr === 'html') {
        el.innerHTML = value;
      } else if (attr === 'placeholder') {
        el.setAttribute('placeholder', value);
      } else if (attr === 'title') {
        el.setAttribute('title', value);
      } else if (attr === 'text') {
        if (!hasElementChildren(el)) {
          el.textContent = value;
        }
      }
    }

    var titleKey = document.querySelector('meta[name="i18n-title"]');
    if (titleKey) {
      var tv = resolvePath(translations, titleKey.getAttribute('content'));
      if (tv) document.title = tv;
    }
  }

  function loadLang(lang, callback) {
    var url = 'lang/' + lang + '.json';
    try {
      var xhr = new XMLHttpRequest();
      xhr.open('GET', url + '?v=' + Date.now(), true);
      xhr.onload = function () {
        if (xhr.status === 200) {
          try {
            translations = JSON.parse(xhr.responseText);
            currentLang = lang;
            try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
            applyTranslations();
            if (callback) callback();
          } catch (e) {
            if (callback) callback(e);
          }
        } else {
          if (callback) callback(new Error('Failed to load ' + url));
        }
      };
      xhr.onerror = function () {
        if (callback) callback(new Error('Network error loading ' + url));
      };
      xhr.send();
    } catch (e) {
      if (callback) callback(e);
    }
  }

  function injectSwitcher() {
    var switcher = document.createElement('div');
    switcher.id = 'langSwitcher';
    switcher.setAttribute('data-i18n-ignore', '');
    switcher.style.cssText =
      'position:fixed;bottom:80px;right:20px;z-index:9999;display:flex;gap:4px;' +
      'background:var(--card,rgba(17,19,24,0.9));border:1px solid var(--border,rgba(30,34,53,0.5));' +
      'border-radius:10px;padding:4px;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);' +
      'box-shadow:0 4px 16px rgba(0,0,0,0.3)';
    switcher.innerHTML =
      '<button class="lang-btn" data-lang="en" style="' +
      'padding:4px 10px;border-radius:6px;border:none;cursor:pointer;font-size:0.7rem;font-weight:600;' +
      'font-family:inherit;transition:all 0.2s;background:var(--accent-dim,rgba(77,217,246,0.15));color:var(--accent,#4dd9f6)">EN</button>' +
      '<button class="lang-btn" data-lang="ms" style="' +
      'padding:4px 10px;border-radius:6px;border:none;cursor:pointer;font-size:0.7rem;font-weight:600;' +
      'font-family:inherit;transition:all 0.2s;background:transparent;color:var(--text2,#949aae)">MS</button>';

    try { document.body.appendChild(switcher); } catch (e) { return; }

    switcher.addEventListener('click', function (e) {
      var btn = e.target.closest('.lang-btn');
      if (!btn) return;
      var lang = btn.getAttribute('data-lang');
      if (lang === currentLang) return;
      loadLang(lang);
      var btns = switcher.querySelectorAll('.lang-btn');
      for (var i = 0; i < btns.length; i++) {
        var b = btns[i];
        if (b.getAttribute('data-lang') === lang) {
          b.style.background = 'var(--accent-dim,rgba(77,217,246,0.15))';
          b.style.color = 'var(--accent,#4dd9f6)';
        } else {
          b.style.background = 'transparent';
          b.style.color = 'var(--text2,#949aae)';
        }
      }
    });
  }

  function init() {
    try { loadLang(currentLang); } catch (e) {}
    try { injectSwitcher(); } catch (e) {}
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { try { init(); } catch (e) {} });
  } else {
    try { init(); } catch (e) {}
  }

  window.switchLang = loadLang;
})();
