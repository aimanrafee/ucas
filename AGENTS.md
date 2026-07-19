# AGENTS.md — UCAS Repository Guide for AI Coding Agents

## Project Overview

UCAS (Universal Canonical Architecture Standard) is a 20-layer repository for architecture standards, governance, quality management, certification, and specification documents. 16 HTML pages, 161+ .md files, 250+ total files.

## Commands

### Conformance Tests
```bash
python3 tests/conformance/test_conformance_suite.py
```

### CLI Tool
```bash
python3 ucas.py validate
python3 ucas.py scaffold layer <name>
python3 ucas.py scaffold adr <title>
python3 ucas.py scaffold doc <path>
python3 ucas.py serve
python3 ucas.py tree
```

### Preview
Open any `.html` file in a browser. Use `python3 -m http.server 8080` for local dev.

## Conventions

### HTML Pages
- All pages include anime.js CDN: `<script src="https://cdnjs.cloudflare.com/ajax/libs/animejs/3.2.2/anime.min.js"></script>`
- All pages use `<nav>` with class `nav-bar` and dropdown support
- Navigation logo: `<span class="nav-logo-icon">⟨/⟩</span>` + `UCAS` text + subtitle
- All pages include `<meta charset="UTF-8">` and `<meta name="viewport">`
- Footer with links to all pages
- Explore dropdown links to all 15 pages
- Script `nav-logo-anime.js` injected before `</body>` for logo animations
- Pages: main, index, docs, governance, architecture, research, adr, spec, quality, risk, lifecycle, profiles, certification, search, templates, graph, login

### Markdown Documents
- Structure: layers/ (20 foundation + 6 governance + 4 architecture + 4 research + 3 specification + 3 risk + 3 quality + 3 lifecycle + 1 adr + 1 certification + 1 profiles + 1 templates + 1 references + 1 documentation + 1 domain + 2 common + 1 meeting)
- Each layer contains INDEX.md as entry point
- All cross-references must resolve to existing .md files
- Status headers required on critical documents (Status, Date, Classification)
- ADR files follow pattern: `ADR-NNNN_title.md` in `adr/`
- Links use relative paths with `.md` extension (e.g., `[link](path/to/file.md)`)

### Animation
- `nav-logo-anime.js` handles logo glow pulse + hover spin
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
- `.github/workflows/conformance.yml` — CI pipeline
