# CHANGES — Log Perubahan & Improvement

## [2026-07-19] — Initial Git Push & Deploy

### Git Setup
- Init repository & push ke GitHub (aimanrafee/ucas)
- Resolve merge conflict README.md (remote vs local tree structure)
- Branch: `main`, remote: `origin`

### Logo — Text ke Gambar
- Gantikan `⟨/⟩` text logo dengan `UCAS-LOGO.PNG` di **semua 16 HTML**
- Copy logo ke `assets/images/ucas-logo.png`
- Update CSS `.logo-icon` di `style.css` (hilangkan font properties, guna object-fit)
- Update `nav-logo-anime.js` — buang rotate animation, tukar ke scale sahaja

### Theme Switcher — 5 Tema
- **Baru:** `theme-toggle.js` — floating button neo-morphism (bottom-right)
- 5 tema: Night-Blue (default), Day, Green-Turq, Sepia-Beige, Gold-Charm
- Setiap HTML guna CSS variables (`var(--bg)`, `var(--text)`, dll) bukan hardcoded colors
- Persist ke `localStorage('ucas-theme')`
- `:root{...}` variables ditambah sebagai default di setiap HTML

### Warna Fix — CSS Variables
- Gantikan hardcoded `#06080c`, `#e8eaed`, `#949aae`, `#545a72`, dll dengan `var(--...)`
- Dilakukan: adr, architecture, certification, docs, governance, graph, lifecycle, profiles, quality, research, risk, search, spec, templates, main

### Dokumentasi
- **Baru:** `DESIGN.md` — lengkap: file inventory, CSS architecture, theme system, HTML patterns per page, nav/hero patterns, classification system
- **Baru:** `SKILL.md` — format skill untuk AI agent

### Fixes
- Nav bar logo image path guna `assets/images/ucas-logo.png`
- `.nav-links a:hover`, `.nav-links a.active` warna guna `var(--accent)`
- Theme button popup scroll & interaction
