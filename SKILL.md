---
name: ucas
description: "Universal Composable Architecture Standard — open, vendor-neutral foundation for designing long-lived systems, specifications, and architectures. 20-layer knowledge repository with 16 HTML pages, 161+ markdown documents, CLI tooling, conformance testing, and a 5-theme design system."
version: "1.0.0"
author: "UCAS Contributors"
---

# UCAS — Universal Composable Architecture Standard

## 1. Architecture Overview

UCAS is a **20-layer knowledge repository** organized into a foundation-first hierarchy. Each layer represents a distinct architectural concern, from foundational principles to implementation profiles.

```
UCAS/
├── foundation/          (20 layers)  — Axioms, principles, manifesto
├── governance/          (6 layers)   — Charter, policies, roles
├── architecture/        (4 layers)   — Components, interfaces, modules
├── specification/       (3 layers)   — Data model, process, security
├── profiles/            (1 layer)    — Application profiles, personas
├── research/            (4 layers)   — Papers, experiments, benchmarks
├── adr/                 (1 layer)    — Architecture Decision Records
├── templates/           (1 layer)    — Document templates
├── quality/             (3 layers)   — ISO 9001 quality management
├── risk/                (3 layers)   — ISO 31000 risk framework
├── lifecycle/           (3 layers)   — ISO/IEC 12207 lifecycle
├── certification/       (1 layer)    — Conformance certification
├── documentation/       (1 layer)    — Documentation standards
├── references/          (1 layer)    — External standards references
├── tests/               (1 layer)    — Conformance test suite
├── tooling/             (1 layer)    — CLI and tooling
└── assets/              (1 layer)    — Images, diagrams
```

**HTML Frontend (16 pages):**
```
main → index → docs → governance → architecture → research
  → adr → spec → quality → risk → lifecycle → profiles
  → certification → search → templates → graph
```

---

## 2. Quick Start

### Prerequisites
- Python 3.12+
- Node.js (for local preview, optional)

### Local Preview
```bash
cd UCAS
python -m http.server 8080
# Open http://localhost:8080
```

### CLI Tool (`ucas.py`)
```bash
python ucas.py validate        # Run all conformance checks
python ucas.py scaffold layer <name>    # Create new layer
python ucas.py scaffold adr <title>     # Create new ADR
python ucas.py scaffold doc <path>      # Create new document
python ucas.py serve           # Start dev server
python ucas.py tree            # Print layer tree
```

### Conformance Tests
```bash
python tests/conformance/test_conformance_suite.py
# Target: 70 passed, 0 failed
```

---

## 3. Design System

### 3.1 Theme System (`theme-toggle.js`)

5 themes with neo-morphism floating button (bottom-right):

| Theme | ID | Background | Text | Accent |
|-------|----|-----------|------|--------|
| Night-Blue | `night-blue` | `#06080c` | `#e8eaed` | `#4dd9f6` |
| Day | `day` | `#f5f0eb` | `#2d2a24` | `#3b82f6` |
| Green-Turquoise | `green-turquoise` | `#080c0a` | `#dcefe8` | `#34d399` |
| Sepia-Beige | `sepia-beige` | `#1a1612` | `#e8ddd0` | `#c8a384` |
| Gold-Charm | `gold-charm` | `#0c0a06` | `#f0ead8` | `#fbbf24` |

**Mechanism:** Injects `<style id="ucas-theme-style">` overriding `:root` CSS variables. Persists to `localStorage('ucas-theme')`.

### 3.2 CSS Variable Architecture

```css
:root {
  --bg: #06080c;           --bg2: #0c0d12;
  --card: rgba(17,19,24,0.8);
  --text: #e8eaed;         --text2: #949aae;      --text3: #545a72;
  --border: rgba(30,34,53,0.5);
  --accent: #4dd9f6;       --accent2: #5b8def;
  --accent-dim: rgba(77,217,246,0.2);
  --nav-bg: rgba(6,8,12,0.75);
  --hover: rgba(30,34,53,0.4);
}
```

### 3.3 Semantic Colors (static)

| Token | Hex | Usage |
|-------|-----|-------|
| `--accent-blue` | `#5b8def` | Core classification |
| `--accent-green` | `#34d399` | Success, accepted, quality |
| `--accent-amber` | `#fbbf24` | Planned, proposed, warning |
| `--accent-red` | `#f87171` | Rejected, critical risk |
| `--accent-purple` | `#a78bfa` | Future classification |

### 3.4 Typography

- **Sans:** `'Inter', -apple-system, BlinkMacSystemFont, system-ui, sans-serif`
- **Mono:** `'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace`
- Base size: 14.5–16px, loaded from Google Fonts CDN

---

## 4. File Structure Reference

### 4.1 HTML Pages

| File | Lines | Purpose | Nav Links | Key Sections |
|------|-------|---------|-----------|--------------|
| `main.html` | 776 | Landing page | Home, Philosophy, Layers, Pages, Principles, Explore ▾ | Hero, 6 sections, canvas particles, animated counters, sitemap |
| `index.html` | 269 | Repository Explorer SPA | Home, Docs, Explorer | Sidebar, search, filter chips, layer grid, tree view, stats dashboard, detail panel |
| `search.html` | 216 | Full-text search | Home, Certification, Search | Search input, 9 filter chips, 38-indexed documents, highlight |
| `graph.html` | 214 | Dependency graph | Home, Architecture, Graph | Full-viewport canvas, 20 nodes, 20 edges, 80 particles, tooltip |
| `docs.html` | 171 | Documentation viewer | Home, Explorer, Docs | Sidebar tree (53 docs), markdown preview, fetch |
| `architecture.html` | 165 | Layer visualizer | Home, Governance, Architecture | 20 progress bars, 14 doc cards, canvas orbs |
| `governance.html` | 155 | Governance dashboard | Home, Docs, Governance | 4 stat counters, 7 cards, 10 policy links |
| `certification.html` | 145 | Certification framework | Home, Profiles, Certification | 6 cert cards, 10 checklist items |
| `adr.html` | 142 | ADR log | Home, Research, ADR | Search + filter toolbar, 15 ADR items, 5 status colors |
| `templates.html` | 142 | Template library | Home, Search, Templates | 6 categories, 19 templates |
| `risk.html` | 134 | Risk register | Home, Quality, Risk | Impact + status filters, table, 12 risks, color-coded scores |
| `lifecycle.html` | 130 | Lifecycle processes | Home, Risk, Lifecycle | 6 phase progress bars, 6 doc cards |
| `profiles.html` | 128 | Profiles & personas | Home, Lifecycle, Profiles | 10 persona cards, stat counters |
| `spec.html` | 128 | Specification browser | Home, ADR, Spec | 5 tabs, 10 spec items |
| `quality.html` | 125 | Quality dashboard | Home, Spec, Quality | 4 metric counters (65%, 30%, 45%, 2), 8 doc cards |
| `research.html` | 120 | Research hub | Home, Architecture, Research | 11 directory cards, 12 research areas |

### 4.2 JavaScript Files

| File | Lines | Used By | Purpose |
|------|-------|---------|---------|
| `nav-logo-anime.js` | 22 | All pages | Logo glow pulse + hover scale animation via anime.js |
| `theme-toggle.js` | 146 | All pages | 5-theme switcher, neo-morphism button, localStorage persistence |
| `script.js` | 753 | `index.html` only | SPA logic: data (LAYERS[20], FILES[198]), rendering, search, canvas, donut chart, keyboard shortcuts |

### 4.3 CSS Files

| File | Lines | Used By | Purpose |
|------|-------|---------|---------|
| `style.css` | 844 | `index.html` only | Full design system: CSS variables, layout (sidebar + main + detail), components (tree, cards, stats, modal), responsive (900px, 480px) |

### 4.4 Supporting Files

| File | Purpose |
|------|---------|
| `ucas.py` | CLI: validate, scaffold (layer/adr/doc), serve, tree |
| `tests/conformance/test_conformance_suite.py` | Pytest conformance suite (8 categories, 70 tests) |
| `AGENTS.md` | AI coding agent guide |
| `DESIGN.md` | Complete design system documentation |
| `CHANGELOG.md` | Version history |
| `README.md` | Project overview |
| `.github/workflows/conformance.yml` | CI pipeline (push/PR to main) |
| `.gitignore` | Git ignore rules |

---

## 5. Navigation Bar Pattern

All 16 pages share a fixed top nav:

```html
<nav>
  <a class="nav-logo" href="main.html">
    <img class="nav-logo-icon" src="assets/images/ucas-logo.png" alt="UCAS">
    <div>
      <span class="nav-logo-text">UCAS</span>
      <span class="nav-logo-sub">{PageName}</span>
    </div>
  </a>
  <ul class="nav-links">
    <li><a href="main.html">Home</a></li>
    <li><a href="{prev}.html">{PrevPage}</a></li>
    <li><a href="{current}.html" class="active">{CurrentPage}</a></li>
    <li><a href="index.html" class="nav-cta">Explorer →</a></li>
  </ul>
</nav>
```

**Nav chain order:** main → index → docs → governance → architecture → research → adr → spec → quality → risk → lifecycle → profiles → certification → search → templates

**Variations:**
- `index.html`: 44px height, inline styles, no CTA button
- `graph.html`: 48px height, minimal links
- `main.html`: 60px height, Explore dropdown (2-column grid), hamburger menu, scroll shadow

---

## 6. Hero Section Pattern

```html
<div class="hero">
  <div class="hero-badge">{ISO Standard / Category}</div>
  <h1>{Title}<br><span>{Gradient Text}</span></h1>
  <p>{Description}</p>
  <!-- Optional: .stats-row, .metrics, .toolbar -->
</div>
```

**Gradient per page:**
| Page | Gradient | Colors |
|------|----------|--------|
| main | cyan-blue + gold | `#4dd9f6→#5b8def` / `#fbbf24→#f59e0b` |
| adr | amber | `#fbbf24→#f59e0b` |
| architecture | cyan-purple | `#4dd9f6→#a78bfa` |
| certification | green-blue | `#34d399→#5b8def` |
| governance | blue-purple | `#5b8def→#a78bfa` |
| quality | green-cyan | `#34d399→#4dd9f6` |
| risk | red-amber | `#ef4444→#fbbf24` |
| lifecycle | cyan-blue | `#4dd9f6→#5b8def` |
| profiles | purple-pink | `#a78bfa→#f472b6` |
| research | purple-blue | `#a78bfa→#5b8def` |

---

## 7. Conformance Suite

**Location:** `tests/conformance/test_conformance_suite.py`
**Framework:** pytest (Python 3)
**Target:** 70 tests, 0 failures

**Validation categories (8):**
1. Layer structure — 20 layers with INDEX.md
2. Cross-references — all `.md` links resolve
3. Status headers — Status, Date, Classification on critical docs
4. Index files — every directory has INDEX.md
5. ADR records — proper naming `ADR-NNNN_title.md`
6. Template categories — 6 template types
7. HTML imports — anime.js, nav-logo-anime.js, theme-toggle.js
8. File presence — key files exist

**Run:**
```bash
cd UCAS
python tests/conformance/test_conformance_suite.py
```

---

## 8. CLI Tool (`ucas.py`)

| Command | Description |
|---------|-------------|
| `python ucas.py validate` | Run all conformance checks |
| `python ucas.py scaffold layer <name>` | Create new layer directory + INDEX.md |
| `python ucas.py scaffold adr <title>` | Create new ADR document |
| `python ucas.py scaffold doc <path>` | Create new document at path |
| `python ucas.py serve` | Start HTTP dev server |
| `python ucas.py tree` | Print repository tree structure |

---

## 9. Common Development Tasks

### Adding a New HTML Page
1. Copy template from existing page (e.g., `research.html`)
2. Update `<title>`, nav links (breadcrumb chain)
3. Update hero badge + gradient colors
4. Replace inline data array with page-specific content
5. Add link in `main.html` sitemap array (`PAGES`)

### Adding a New Theme
1. Add theme object to `theme-toggle.js` `THEMES` array
2. Define: `id`, `label`, `icon`, `bg`, `bg2`, `text`, `text2`, `text3`, `border`, `accent`, `accent2`

### Adding a New Layer (Markdown)
```bash
python ucas.py scaffold layer "Layer Name"
```
Then update `foundation/INDEX.md` and add architecture layer bar in `architecture.html`.

### Creating an ADR
```bash
python ucas.py scaffold adr "Title of Decision"
```

### Running Tests
```bash
python tests/conformance/test_conformance_suite.py
```

---

## 10. Key Conventions

### HTML
- anime.js CDN before `</head>`
- All colors use `var(--...)` CSS variables
- `<meta charset="UTF-8">` and `<meta name="viewport">` required
- `nav-logo-anime.js` + `theme-toggle.js` before `</body>`
- Nav: fixed top, backdrop-filter blur, logo + breadcrumb + CTA
- Hero: badge + gradient title + description

### Markdown
- Each directory has `INDEX.md` as entry point
- Cross-references use relative paths with `.md` extension
- Status headers on critical docs: Status, Date, Classification
- ADR files: `ADR-NNNN_title.md`

### Design Tokens
- All theme colors via `:root` CSS variables
- Semantic colors (green/amber/red/purple) are static
- Font: Inter (sans) + JetBrains Mono (mono)
- Animations via anime.js CDN

---

## 11. File Tree

```
UCAS/
├── .github/workflows/conformance.yml
├── foundation/            (20 files: 00_INDEX.md through 20_READING_ORDER.md)
├── governance/            (20 files: CHARTER.md, POLICIES.md, ...)
├── architecture/          (17 files: OVERVIEW.md, LAYERS.md, ...)
├── specification/         (7 files: ARCHITECTURE.md, DATA_MODEL.md, ...)
├── profiles/              (1 file: INDEX.md)
├── research/              (12 directories: accepted/, experiments/, papers/, ...)
├── adr/                   (11 files: ADR-0001 through ADR-0010 + INDEX.md + TEMPLATE.md)
├── templates/             (8 templates: adr/, checklist/, governance/, ...)
├── quality/               (11 files: QUALITY_MANUAL.md, CAPA_PROCEDURE.md, ...)
├── risk/                  (11 files: RISK_FRAMEWORK.md, RISK_ASSESSMENT.md, ...)
├── lifecycle/             (14 files: LIFECYCLE_MODEL.md, VERIFICATION_PROCESS.md, ...)
├── certification/         (7 files: CONFORMANCE.md, LEVELS.md, ...)
├── documentation/         (10 files: DOCUMENTATION_PLAN.md, STYLE_GUIDE.md, ...)
├── references/            (12 reference directories: iso/, ieee/, w3c/, ...)
├── tests/conformance/     (1 file: test_conformance_suite.py)
├── tooling/               (1 file: INDEX.md)
├── assets/                (images/ + diagrams/ directories)
├── main.html              (776 lines — Landing page)
├── index.html             (269 lines — Repository Explorer SPA)
├── search.html            (216 lines — Full-text search)
├── graph.html             (214 lines — Dependency graph)
├── docs.html              (171 lines — Documentation viewer)
├── architecture.html      (165 lines — Architecture visualizer)
├── governance.html        (155 lines — Governance dashboard)
├── certification.html     (145 lines — Certification framework)
├── adr.html               (142 lines — ADR log)
├── templates.html         (142 lines — Template library)
├── risk.html              (134 lines — Risk register)
├── lifecycle.html         (130 lines — Lifecycle processes)
├── profiles.html          (128 lines — Profiles & personas)
├── spec.html              (128 lines — Specification browser)
├── quality.html           (125 lines — Quality dashboard)
├── research.html          (120 lines — Research hub)
├── style.css              (844 lines — Design system for index.html)
├── script.js              (753 lines — SPA app logic for index.html)
├── theme-toggle.js        (146 lines — 5-theme switcher)
├── nav-logo-anime.js      (22 lines — Logo animation)
├── ucas.py                (CLI tool)
├── ucas.cmd               (Windows launcher)
├── AGENTS.md              (AI agent guide)
├── DESIGN.md              (Design system docs)
├── CHANGELOG.md           (Version history)
├── README.md              (Project overview)
├── LICENSE                (Apache 2.0)
└── .gitignore
```
