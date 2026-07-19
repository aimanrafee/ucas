# AGENTS.md — UCAS Repository Guide for AI Coding Agents

## Project Overview

UCAS (Universal Canonical Architecture Standard) is a 20-layer repository for architecture standards, governance, quality management, certification, and specification documents. 16 HTML pages, 161+ .md files, 250+ total files.

## Commands

### Conformance Tests
```bash
python tests/conformance/test_conformance_suite.py
```

### CLI Tool
```bash
python ucas.py validate
python ucas.py scaffold layer <name>
python ucas.py scaffold adr <title>
python ucas.py scaffold doc <path>
python ucas.py serve
python ucas.py tree
```

### Preview
Open any `.html` file in a browser. Use `python -m http.server 8080` for local dev.

## Conventions

### HTML Pages
- All pages include anime.js CDN: `<script src="https://cdnjs.cloudflare.com/ajax/libs/animejs/3.2.2/anime.min.js"></script>`
- All pages use `<nav>` with class `nav-bar` and dropdown support
- Navigation logo: `<img src="assets/images/ucas-logo.png">` + `UCAS` text + subtitle
- All pages include `<meta charset="UTF-8">` and `<meta name="viewport">`
- Footer with links to all pages
- Explore dropdown links to all 15 pages
- Script `nav-logo-anime.js` injected before `</body>` for logo animations
- Script `theme-toggle.js` injected before `</body>` for 5-theme switcher
- Script `i18n.js` injected before `</head>` for multi-language (EN/MS)
- All pages include `<meta name="i18n-title" content="page.title_key">` for dynamic `<title>`
- Pages: main, index, docs, governance, architecture, research, adr, spec, quality, risk, lifecycle, profiles, certification, search, templates, graph, login

### i18n (Multi-Language)
- Uses `data-i18n="key.path"` attributes on translatable elements
- `data-i18n-attr="html|text|placeholder|title"` controls how value is applied
- `data-i18n-attr="html"` uses `innerHTML` (for titles with `<span>` styling)
- `data-i18n-attr="text"` uses `textContent` — **only on elements without child elements** (elements with SVGs/spans are skipped silently and stay in English)
- JSON files in `lang/` mirror the `data-i18n` key paths: `lang/en.json`, `lang/ms.json`
- All 810 keys in both JSONs must match exactly
- Language persisted in `localStorage` key `ucas_lang`
- Floating EN/MS switcher button injected at `position:fixed; bottom:80px; right:20px`
- `window.switchLang(lang)` available from browser console
- Always wrap try-catch around `localStorage` access and XHR calls
- Never use MutationObserver for re-applying translations

### Theme Toggle
- `theme-toggle.js` injects a floating neo-morphism button
- 5 themes: Cosmic Void (default), Midnight Sun, Aurora Frost, Terra Carta, Terminal
- Theme key `ucas_theme` persisted in `localStorage`
- Injects CSS variables override into `documentElement.style`
- Button at `position:fixed; bottom:20px; right:20px;`
- Themes defined in `DESIGN.md`

### Markdown Documents
- Structure: layers/ (20 foundation + 6 governance + 4 architecture + 4 research + 3 specification + 3 risk + 3 quality + 3 lifecycle + 1 adr + 1 certification + 1 profiles + 1 templates + 1 references + 1 documentation + 1 domain + 2 common + 1 meeting)
- Each layer contains INDEX.md as entry point
- All cross-references must resolve to existing .md files
- Status headers required on critical documents (Status, Date, Classification)
- ADR files follow pattern: `ADR-NNNN_title.md` in `adr/`
- Links use relative paths with `.md` extension (e.g., `[link](path/to/file.md)`)

### CSS Variables
- Colors use CSS custom properties via `var(--name, fallback)`
- Core variables: `--bg`, `--card`, `--text`, `--text2`, `--text3`, `--accent`, `--accent-dim`, `--border`, `--glow`
- Defined in `:root` in each HTML file's `<style>` block
- Overridden dynamically by `theme-toggle.js`

### Animation
- `nav-logo-anime.js` handles logo glow pulse + hover scale
- `graph.html` uses anime.js for particle system and entry animation
- Main entry animation on `main.html` uses anime.js stagger

### Conformance Suite
- Python 3, pytest, single file at `tests/conformance/test_conformance_suite.py`
- 8 validation categories: layer structure, cross-references, status headers, index files, ADR records, template categories, HTML imports, file presence
- Target: 70 passed, 0 failed

### CI/CD
- `.github/workflows/conformance.yml`: runs on push/PR to main
- Steps: checkout → set up Python 3 → install pytest → run conformance suite

## Key Files
- `main.html` — landing page with sitemap + Explore grid
- `ucas.py` — CLI for validate, scaffold, serve, tree
- `tests/conformance/test_conformance_suite.py` — conformance validator
- `nav-logo-anime.js` — logo animation script
- `theme-toggle.js` — 5-theme switcher with localStorage
- `i18n.js` — multi-language engine (EN/MS), XHR + localStorage
- `lang/en.json` — English translations (810 keys)
- `lang/ms.json` — Malay translations (810 keys)
- `assets/images/ucas-logo.png` — UCAS branding logo
- `DESIGN.md` — design system, themes, typography, colour palette
- `.github/workflows/conformance.yml` — CI pipeline
