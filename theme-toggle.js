(function () {
  var THEMES = [
    { id: 'night-blue', label: 'Night-Blue', icon: '\u{1F319}',
      hue: 190, sat: 90, light: 55,
      bg: '#06080c', bg2: '#0c0d12', text: '#e8eaed', text2: '#949aae', text3: '#545a72',
      border: 'rgba(30,34,53,0.5)', accent: '#4dd9f6', accent2: '#5b8def' },
    { id: 'day', label: 'Day', icon: '\u{2600}\u{FE0F}',
      hue: 210, sat: 80, light: 55,
      bg: '#f5f0eb', bg2: '#ffffff', text: '#2d2a24', text2: '#6b6560', text3: '#9a8a80',
      border: 'rgba(0,0,0,0.08)', accent: '#3b82f6', accent2: '#6366f1' },
    { id: 'green-turquoise', label: 'Green-Turq', icon: '\u{1F33F}',
      hue: 160, sat: 70, light: 50,
      bg: '#080c0a', bg2: '#0d1210', text: '#dcefe8', text2: '#7a9a8a', text3: '#5a7a6a',
      border: 'rgba(52,211,153,0.2)', accent: '#34d399', accent2: '#2dd4bf' },
    { id: 'sepia-beige', label: 'Sepia-Beige', icon: '\u{1F4DC}',
      hue: 30, sat: 30, light: 55,
      bg: '#1a1612', bg2: '#221e1a', text: '#e8ddd0', text2: '#a89888', text3: '#887868',
      border: 'rgba(200,170,140,0.15)', accent: '#c8a384', accent2: '#d4b896' },
    { id: 'gold-charm', label: 'Gold-Charm', icon: '\u{2728}',
      hue: 45, sat: 85, light: 55,
      bg: '#0c0a06', bg2: '#12100c', text: '#f0ead8', text2: '#a09070', text3: '#807050',
      border: 'rgba(251,191,36,0.2)', accent: '#fbbf24', accent2: '#f59e0b' }
  ];

  var current = localStorage.getItem('ucas-theme') || 'day';
  var popup, btn;

  function applyTheme(id) {
    var t = THEMES.find(function (x) { return x.id === id; });
    if (!t) return;
    current = id;
    localStorage.setItem('ucas-theme', id);
    document.documentElement.setAttribute('data-theme', id);

    var s = document.getElementById('ucas-theme-style');
    if (!s) {
      s = document.createElement('style');
      s.id = 'ucas-theme-style';
      document.head.appendChild(s);
    }
    s.textContent =
      ':root{' +
      '--bg:' + t.bg + ';--bg2:' + t.bg2 +
      ';--card:rgba(' + hexToRgb(t.bg2) + ',0.8)' +
      ';--text:' + t.text + ';--text2:' + t.text2 + ';--text3:' + t.text3 +
      ';--border:' + t.border +
      ';--scrollbar:' + t.border +
      ';--accent:' + t.accent + ';--accent2:' + t.accent2 +
      ';--accent-dim:' + t.accent + '33;--accent-glow:' + t.accent + '40' +
      ';--nav-bg:' + t.bg + 'BF' +
      ';--hover:' + t.border +
      ';--bg-deep:' + t.bg + ';--bg-primary:' + t.bg2 +
      ';--bg-secondary:' + t.bg2 + ';--bg-tertiary:' + t.bg2 +
      ';--bg-card:' + t.bg2 + ';--bg-card-hover:' + t.bg2 +
      ';--bg-elevated:' + t.bg2 +
      ';--border-light:' + t.border + ';--border-active:' + t.border +
      ';--text-primary:' + t.text + ';--text-secondary:' + t.text2 + ';--text-tertiary:' + t.text3 +
      ';--accent-blue:' + t.accent2 + ';--accent-cyan:' + t.accent +
      '}';
  }

  function hexToRgb(h) {
    if (h.indexOf('rgb') === 0) return h.replace(/rgba?\(|\)/g, '');
    var r = parseInt(h.slice(1, 3), 16),
        g = parseInt(h.slice(3, 5), 16),
        b = parseInt(h.slice(5, 7), 16);
    return r + ',' + g + ',' + b;
  }

  function createUI() {
    btn = document.createElement('button');
    btn.id = 'ucas-theme-btn';
    btn.setAttribute('aria-label', 'Switch theme');
    btn.innerHTML =
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<circle cx="12" cy="12" r="3"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>';
    document.body.appendChild(btn);

    popup = document.createElement('div');
    popup.id = 'ucas-theme-popup';
    popup.setAttribute('role', 'dialog');
    popup.setAttribute('aria-label', 'Theme selector');
    popup.innerHTML = '<div class="tp-header">Theme</div><div class="tp-grid"></div>';
    var grid = popup.querySelector('.tp-grid');
    THEMES.forEach(function (t) {
      var el = document.createElement('button');
      el.className = 'tp-item';
      el.setAttribute('data-theme-id', t.id);
      el.innerHTML = '<span class="tp-swatch" style="background:' + t.accent + '"></span><span class="tp-label">' + t.icon + ' ' + t.label + '</span>';
      el.addEventListener('click', function () { applyTheme(t.id); closePopup(); });
      grid.appendChild(el);
    });
    document.body.appendChild(popup);

    btn.addEventListener('click', function (e) { e.stopPropagation(); togglePopup(); });
    document.addEventListener('click', function () { closePopup(); });
    popup.addEventListener('click', function (e) { e.stopPropagation(); });
  }

  function togglePopup() { popup.classList.toggle('open'); }
  function closePopup() { popup.classList.remove('open'); }

  var style = document.createElement('style');
  style.textContent =
    '#ucas-theme-btn{' +
    'position:fixed;bottom:24px;right:24px;z-index:9999;' +
    'width:48px;height:48px;border-radius:16px;border:none;' +
    'background:var(--card);backdrop-filter:blur(12px);' +
    'color:var(--text2);cursor:pointer;display:flex;align-items:center;justify-content:center;' +
    'box-shadow:-4px -4px 8px rgba(255,255,255,0.03),4px 4px 10px rgba(0,0,0,0.4),inset 0 0 0 1px var(--border);' +
    'transition:all 0.3s;font-size:1rem}' +
    '#ucas-theme-btn:hover{' +
    'box-shadow:-4px -4px 10px rgba(255,255,255,0.05),4px 4px 14px rgba(0,0,0,0.5),inset 0 0 0 1px var(--border);' +
    'color:var(--text);transform:translateY(-2px)}' +
    '#ucas-theme-btn:active{transform:translateY(0);box-shadow:inset 2px 2px 6px rgba(0,0,0,0.4),inset -2px -2px 6px rgba(255,255,255,0.02)}' +
    '#ucas-theme-popup{' +
    'position:fixed;bottom:82px;right:24px;z-index:9998;' +
    'background:var(--card);backdrop-filter:blur(16px);' +
    'border:1px solid var(--border);border-radius:16px;' +
    'padding:12px;min-width:170px;' +
    'box-shadow:0 8px 32px rgba(0,0,0,0.5);' +
    'opacity:0;visibility:hidden;transform:translateY(8px) scale(0.95);' +
    'transition:all 0.25s cubic-bezier(0.4,0,0.2,1);' +
    'transform-origin:bottom right}' +
    '#ucas-theme-popup.open{opacity:1;visibility:visible;transform:translateY(0) scale(1)}' +
    '.tp-header{font-size:0.6rem;text-transform:uppercase;letter-spacing:0.1em;color:var(--text3);margin-bottom:8px;padding:0 4px}' +
    '.tp-grid{display:flex;flex-direction:column;gap:4px}' +
    '.tp-item{' +
    'display:flex;align-items:center;gap:8px;padding:7px 10px;border-radius:10px;' +
    'border:none;background:transparent;color:var(--text2);cursor:pointer;' +
    'font-size:0.75rem;font-family:inherit;text-align:left;width:100%;' +
    'transition:all 0.2s}' +
    '.tp-item:hover{background:var(--hover);color:var(--text)}' +
    '.tp-swatch{width:14px;height:14px;border-radius:50%;flex-shrink:0}' +
    '.tp-label{white-space:nowrap}' +
    '.tp-item[data-theme-id="' + current + '"]{color:' + THEMES.find(function(t){return t.id===current}).accent + '}' +
    '.tp-item[data-theme-id="' + current + '"] .tp-swatch{box-shadow:0 0 0 2px var(--border)}';
  document.head.appendChild(style);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { createUI(); applyTheme(current); });
  } else {
    createUI();
    applyTheme(current);
  }
})();
