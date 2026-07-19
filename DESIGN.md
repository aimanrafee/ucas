# UCAS — Design System & Architecture

## Contents
1. [File Inventory](#1-file-inventory)
2. [CSS Architecture](#2-css-architecture)
3. [Theme System](#3-theme-system)
4. [HTML Structure Patterns](#4-html-structure-patterns)
5. [Per-File Structure](#5-per-file-structure)
6. [JavaScript Architecture](#6-javascript-architecture)
7. [Navigation Bar Pattern](#7-navigation-bar-pattern)
8. [Hero Section Pattern](#8-hero-section-pattern)
9. [Color Classification System](#9-color-classification-system)

---

## 1. File Inventory

| # | File | Lines | Purpose |
|---|------|-------|---------|
| 1 | `main.html` | 776 | Landing page, philosophy, sitemap |
| 2 | `index.html` | 269 | SPA-style Repository Explorer |
| 3 | `search.html` | 216 | Full-text document search |
| 4 | `graph.html` | 214 | Interactive layer dependency graph |
| 5 | `docs.html` | 171 | Sidebar-driven documentation viewer |
| 6 | `architecture.html` | 165 | Layer visualizer with progress bars |
| 7 | `governance.html` | 155 | Governance dashboard & policies |
| 8 | `certification.html` | 145 | Certification framework & checklist |
| 9 | `adr.html` | 142 | Architecture Decision Record log |
| 10 | `templates.html` | 142 | Categorized template library |
| 11 | `risk.html` | 134 | Risk register with filtering |
| 12 | `lifecycle.html` | 130 | Lifecycle phase visualization |
| 13 | `profiles.html` | 128 | User personas & application profiles |
| 14 | `spec.html` | 128 | Tabbed specification browser |
| 15 | `quality.html` | 125 | Quality management dashboard |
| 16 | `research.html` | 120 | Research hub & areas |

**Supporting files:**
- `style.css` (844 lines) — Theme for `index.html` (CSS variables, layout, components)
- `script.js` (753 lines) — App logic for `index.html` (data, rendering, search, canvas)
- `theme-toggle.js` (146 lines) — 5-theme switcher (floating neo-morphism button)
- `nav-logo-anime.js` (22 lines) — Logo glow pulse + hover scale animation

---

## 2. CSS Architecture

### 2.1 Variable System (`:root`)

Every HTML file defines identical `:root` variables for theme independence. These are overridden at runtime by `theme-toggle.js`.

```css
:root {
  --bg: #06080c;           /* page background */
  --bg2: #0c0d12;          /* secondary background */
  --card: rgba(17,19,24,0.8); /* card/surface background */
  --text: #e8eaed;         /* primary text */
  --text2: #949aae;        /* secondary text */
  --text3: #545a72;        /* tertiary/muted text */
  --border: rgba(30,34,53,0.5); /* borders */
  --scrollbar: #1e2235;    /* scrollbar thumb */
  --accent: #4dd9f6;       /* primary accent (cyan) */
  --accent2: #5b8def;      /* secondary accent (blue) */
  --accent-dim: rgba(77,217,246,0.2);  /* accent at 20% */
  --accent-glow: rgba(77,217,246,0.25); /* accent glow */
  --nav-bg: rgba(6,8,12,0.75);  /* navbar background */
  --hover: rgba(30,34,53,0.4);  /* hover state */
}
```

### 2.2 Semantic Colors (not theme-dependent)

These carry specific meaning and stay fixed:

| Token | Value | Usage |
|-------|-------|-------|
| `--accent-blue` | `#5b8def` | Core classification, blue badges |
| `--accent-green` | `#34d399` | Success, accepted status, quality |
| `--accent-amber` | `#fbbf24` | Planned, proposed, warning |
| `--accent-red` | `#f87171` | Errors, rejected, critical risk |
| `--accent-purple` | `#a78bfa` | Future classification |
| `--accent-pink` | `#f472b6` | Special highlights |

### 2.3 Typography

```css
--font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
--font-mono: 'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace;
```

All pages load from Google Fonts CDN. Base font-size: 14.5–16px depending on page.

### 2.4 Common CSS Properties

```css
/* Base */
body { font-family: var(--font-sans); background: var(--bg); color: var(--text); }

/* Navbar */
nav { position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
      height: 54px; display: flex; align-items: center; justify-content: space-between;
      padding: 0 24px; background: var(--nav-bg);
      backdrop-filter: blur(20px); border-bottom: 1px solid var(--border); }

/* Cards */
.card { background: var(--card); border: 1px solid var(--border); border-radius: 10px; }

/* Text hierarchy */
.primary   { color: var(--text); }
.secondary { color: var(--text2); }
.tertiary  { color: var(--text3); }

/* Links */
a { color: var(--accent); text-decoration: none; }
a:hover { color: var(--text); }

/* Scrollbar */
::-webkit-scrollbar-thumb { background: var(--scrollbar); border-radius: 10px; }

/* Selection */
::selection { background: var(--accent-dim); color: #fff; }
```

---

## 3. Theme System

Implemented in `theme-toggle.js` (146 lines).

### 3.1 Architecture

```
theme-toggle.js
  ├── THEMES[5]       — 5 theme definitions with colors
  ├── applyTheme(id)  — injects <style id="ucas-theme-style"> overriding :root variables
  ├── createUI()      — creates floating button + popup panel
  ├── hexToRgb(h)     — helper: hex -> "r,g,b" string
  └── localStorage    — persists 'ucas-theme' key
```

### 3.2 Theme Table

| ID | Label | Icon | Background | Text | Accent |
|----|-------|------|------------|------|--------|
| `night-blue` | Night-Blue | 🌙 | `#06080c` | `#e8eaed` | `#4dd9f6` |
| `day` | Day | ☀️ | `#f5f0eb` | `#2d2a24` | `#3b82f6` |
| `green-turquoise` | Green-Turq | 🌿 | `#080c0a` | `#dcefe8` | `#34d399` |
| `sepia-beige` | Sepia-Beige | 📜 | `#1a1612` | `#e8ddd0` | `#c8a384` |
| `gold-charm` | Gold-Charm | ✨ | `#0c0a06` | `#f0ead8` | `#fbbf24` |

### 3.3 UI Components

- **Button**: Fixed bottom-right (24px), 48x48px, border-radius 16px, `backdrop-filter: blur(12px)`, neo-morphism shadow
- **Popup**: Bottom-aligned above button, `backdrop-filter: blur(16px)`, 5 theme swatches with accent color circles
- **Active state**: Current theme highlighted with accent color + glow ring on swatch

### 3.4 Mechanism

```javascript
// Injects into <head>:
<style id="ucas-theme-style">
  :root {
    --bg: <theme.bg>;
    --bg2: <theme.bg2>;
    --text: <theme.text>;
    --text2: <theme.text2>;
    --text3: <theme.text3>;
    --border: <theme.border>;
    --accent: <theme.accent>;
    --accent2: <theme.accent2>;
    /* ... plus style.css mappings */
  }
</style>
```

---

## 4. HTML Structure Patterns

### 4.1 Template (All Content Pages)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width">
  <title>UCAS — {Page Title}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter...&family=JetBrains+Mono..." rel="stylesheet">
  <script src="https://cdnjs.cloudflare.com/ajax/libs/animejs/3.2.1/anime.min.js"></script>
  <style>
    :root{/* CSS variables */}
    /* Page-specific CSS (minified, single-line per rule) */
  </style>
</head>
<body>
  <nav>
    <a class="nav-logo" href="main.html">
      <img class="nav-logo-icon" src="assets/images/ucas-logo.png" alt="UCAS">
      <div><span class="nav-logo-text">UCAS</span><span class="nav-logo-sub">{Page}</span></div>
    </a>
    <ul class="nav-links">
      <li><a href="main.html">Home</a></li>
      <li><a href="{prev-page}.html">{Prev}</a></li>
      <li><a href="{current}.html" class="active">{Current}</a></li>
      <li><a href="index.html" class="nav-cta">Explorer →</a></li>
    </ul>
  </nav>

  <div class="hero">
    <div class="hero-badge">{Standard / Category Badge}</div>
    <h1>{Title} <span>{Gradient Span}</span></h1>
    <p>{Description}</p>
  </div>

  <div class="content">
    <!-- Page-specific content -->
  </div>

  <script src="nav-logo-anime.js"></script>
  <script src="theme-toggle.js"></script>
</body>
</html>
```

### 4.2 CSS Architecture Per File Type

**Template pages** (adr, architecture, certification, docs, governance, lifecycle, profiles, quality, research, risk, search, spec, templates):
- Minified inline CSS (all rules on single lines)
- No external CSS dependency
- `:root{...}` as first rule after `<style>`
- All color values reference `var(--...)`

**Main page** (`main.html`):
- Expanded/multi-line inline CSS (~320 lines)
- Defines its own `:root` variables
- Comprehensive: navigation, hero, philosophy grid, objectives, layers, sitemap, principles, motto, footer, animations, responsive

**Explorer page** (`index.html`):
- Uses external `style.css` (844 lines) + `script.js` (753 lines)
- SPA architecture with sidebar + main content + detail panel
- CSS variables in `style.css` overridden by theme-toggle

**Graph page** (`graph.html`):
- Full-viewport canvas layout (`overflow:hidden`)
- Minimal inline CSS for nav + tooltip + legend
- Canvas rendering in inline JS

---

## 5. Per-File Structure

### 5.1 `main.html` (776 lines)

**Title:** UCAS — Universal Composable Architecture Standard
**Nav:** Home | Philosophy | Layers | Pages | Principles | Explore ▾ | Explorer CTA
**Sections (6):**
1. **Hero** — Full-screen, canvas animation, gradient title, 2 CTAs, metric counters
2. **Philosophy** — 8 belief cards in `auto-fill, minmax(260px, 1fr)` grid
3. **Objectives** — 13 design goal chips in `auto-fill, minmax(150px, 1fr)` grid
4. **Layers** — 20 layer cards dynamically rendered, 3-class progression pills
5. **Pages/Sitemap** — 15-page grid with color-coded groups (explorer, governance, quality, spec, tools, visual)
6. **Principles/Motto** — 10 principle items, Playfair Display quote, footer
**Scripts:** nav-logo-anime.js, theme-toggle.js
**JS:** 277 lines IIFE — LAYERS[20], PRINCIPLES[10], PROGRESSION[9], PAGES[15], canvas particles, anime.js stagger, scroll reveal, nav scroll shadow

### 5.2 `index.html` (269 lines)

**Purpose:** SPA Repository Explorer
**Nav:** Home | Docs | Explorer (active)
**Depends on:** style.css, script.js
**Layout:**
- Sidebar (320px, collapsible): search, filter chips (All/Core/Planned/Future), stats, file tree
- Main content: view tabs (Layers/Tree/Stats), hero section, layer grid, full tree, stats dashboard
- Detail panel: modal overlay with file preview
**Key features:** Debounced search (150ms), classification filter, tree expand/collapse, donut chart, hero canvas particles, keyboard shortcuts (`/` focus search, `Esc` close), ISO clock

### 5.3 `search.html` (216 lines)

**Title:** UCAS — Search
**Purpose:** Client-side full-text search across 38 indexed documents
**Nav:** Home | Certification | Search (active) | Explorer CTA
**Features:**
- Autofocus input with debounce (150ms)
- 9 filter chips: All, Governance, Architecture, Quality, Risk, Lifecycle, Certification, ADR, Spec
- Multi-term AND matching across title + description + keywords
- Text highlighting with `color:var(--accent)`
- Snippet extraction (40 chars context)
- `INDEX[38]` with title, path, desc, keywords

### 5.4 `graph.html` (214 lines)

**Purpose:** Interactive force-directed dependency graph
**Nav:** Home | Architecture | Graph (active) | Explorer CTA
**Layout:** Full-viewport canvas (`100vw x 100vh`), overflow hidden
**Data:** ND[20] nodes (circular layout), ED[20] directed edges, fp[80] floating particles
**Features:**
- Drag to pan (updates orbital offset)
- Hover tooltip (name, status, edge count)
- Double-click navigates to `{id}.html`
- 15 background noise particles
- Anime.js entrance animation (nodes fly from center)
- Legend: Core (blue), Planned (amber), Future (purple), Dependency (grey)

### 5.5 `docs.html` (171 lines)

**Purpose:** Sidebar-driven Markdown document browser
**Nav:** Home | Explorer | Docs (active) | Explorer CTA
**Layout:** Fixed sidebar (300px) + main content area
**Data:** DOCS[53] across 12 layer groups (root, Foundation, Governance, ...)
**Features:** Auto-load first document, tree stagger animation, fetch-based preview, error fallback

### 5.6 `architecture.html` (165 lines)

**Purpose:** 20-layer architecture visualizer
**Nav:** Home | Governance | Architecture (active) | Explorer CTA
**Body:**
- Layer visualization: 20 horizontal progress bars (name + classification + fill %)
- Architecture cards: 14 documents (Overview, Layers, Modules, ...)
**Data:** LAYERS[20] with `pct`, DOCS[14]
**Features:** Canvas with 8 drifting glow orbs, anime.js staggered bar animation

### 5.7 `governance.html` (155 lines)

**Purpose:** Governance dashboard
**Nav:** Home | Docs | Governance (active) | Explorer CTA
**Hero:** ISO badge + gradient title
**Body:**
- Stats row: 4 counter cards (Policies, Documents, Ratified, In Draft)
- Card grid: 7 governance cards (Charter, Roles, Membership, ...)
- Policy list: 10 policies (Change, Version, Release, ...)
**Data:** CARDS[7], POLICIES[10]

### 5.8 `certification.html` (145 lines)

**Purpose:** Certification framework
**Nav:** Home | Profiles | Certification (active) | Explorer CTA
**Body:**
- Cert cards: 6 items with progress bars (all 100%)
- Checklist: 10 items with check/empty states (all "done")
**Data:** CERTS[6], CHECKS[10]

### 5.9 `adr.html` (142 lines)

**Purpose:** ADR log
**Nav:** Home | Research | ADR (active) | Explorer CTA
**Toolbar:** Search input + status dropdown (All/Accepted/Proposed/Draft/Superseded/Rejected) + X of Y counter
**Body:** 15 ADR items with left border color by status
**Status colors:** accepted (green), proposed (amber), draft (blue), superseded (grey), rejected (red)
**Data:** ADRS[15] (ADR-0001 through ADR-0015)

### 5.10 `templates.html` (142 lines)

**Purpose:** Template library
**Nav:** Home | Search | Templates (active) | Explorer CTA
**Body:** 6 categories with 19 total items:
- Governance (blue): Charter, Policy, Decision, Meeting Minutes
- Specification (green): Spec, Interface, Data Model
- Quality (cyan): Quality Record, Audit Report, Non-Conformance
- Risk (amber): Risk Register Entry, Risk Assessment, Treatment Plan
- Architecture (purple): ADR, Component Spec, Interface Contract
- General (grey): Document Header, README, Index

### 5.11 `risk.html` (134 lines)

**Purpose:** Risk register
**Nav:** Home | Quality | Risk (active) | Explorer CTA
**Toolbar:** Impact filter (All/Critical/High/Medium/Low) + Status filter (All/Open/Mitigated/Monitoring/Accepted)
**Body:** Table with ID, Risk, Impact, Probability, Score, Treatment, Status
**Data:** RISKS[12] (RISK-001 through RISK-012)
**Color coding:** Impact (red/orange/amber/green), Status (green/red/amber/grey), Score (>=15 red, >=10 orange)

### 5.12 `lifecycle.html` (130 lines)

**Purpose:** Lifecycle processes
**Nav:** Home | Risk | Lifecycle (active) | Explorer CTA
**Body:**
- Phase bars: 6 phases with progress (Concept 60%, Development 25%, ...)
- Doc cards: 6 documents (Lifecycle Model, Agreement Processes, ...)

### 5.13 `profiles.html` (128 lines)

**Purpose:** Profiles & personas
**Nav:** Home | Lifecycle | Profiles (active) | Explorer CTA
**Stats:** Profiles (10), Personas (8), Domains (4)
**Body:** 10 profile cards (Spec Author, Architecture Reviewer, Quality Auditor, Risk Analyst, Lifecycle Manager, Certification Candidate, Contributor, Governance Lead, Tooling Developer, Researcher)

### 5.14 `spec.html` (128 lines)

**Purpose:** Specification browser
**Nav:** Home | ADR | Spec (active) | Explorer CTA
**Tabs (5):** All, Core Specs, Interfaces, Processes, References
**Body:** Grid of 10 spec items (Architecture, Governance, Interface, Data Model, Process, Conformance, Quality, Risk, Lifecycle, Security — all "draft" status)

### 5.15 `quality.html` (125 lines)

**Purpose:** Quality dashboard
**Nav:** Home | Spec | Quality (active) | Explorer CTA
**Metrics (4):** Doc Compliance 65%, Spec Coverage 30%, ADR Coverage 45%, Maturity Score 2
**Body:** 8 quality documents (Manual, Policy, QA Plan, QC Procedures, Metrics, Audits, Improvement, Training)

### 5.16 `research.html` (120 lines)

**Purpose:** Research hub
**Nav:** Home | Architecture | Research (active) | Explorer CTA
**Body:**
- Research directories: 11 cards (Literature, Papers, Experiments, ...)
- Active research areas: 12 items (Foundational Architecture, Specification Engineering, ...)

---

## 6. JavaScript Architecture

### 6.1 File Overview

| File | Lines | Used By | Purpose |
|------|-------|---------|---------|
| `nav-logo-anime.js` | 22 | All pages | Logo glow + hover animation |
| `theme-toggle.js` | 146 | All pages | 5-theme switcher UI |
| `script.js` | 753 | `index.html` only | SPA app logic |

### 6.2 `nav-logo-anime.js`

```javascript
// Effects applied to .nav-logo-icon:
// 1. boxShadow glow pulse keyframe (2400ms loop, 600ms delay)
// 2. scale: [1, 1.12, 1] (2400ms loop)
// 3. mouseenter: scale to 1.12 (400ms, easeOutExpo)
// 4. mouseleave: scale to 1 (400ms, easeOutExpo)
```

### 6.3 `theme-toggle.js`

See [Theme System](#3-theme-system).

### 6.4 `script.js` (index.html)

**Data Structures:**
```javascript
LAYERS[20]  — { id, num, name, classification, path, desc }
FILES[198]  — { n (name), s (size), p (path), d (directory) }
```

**State:**
```javascript
{ filter: 'all', query: '', view: 'layers', expandedDirs: Set(), animCounters: false }
```

**Rendering:**
- `renderLayerGrid()` → 20 card grid
- `renderTree()` → sidebar file tree
- `renderFullTree()` → Tree tab view
- `renderStatsTable()` + `renderDonut()` → Stats tab

**Canvas:**
- `initHeroCanvas()` — orbiting particle ring with radial glow
- `renderDonut()` — doughnut chart for Core/Planned/Future

**Events:** Debounced search, filter chips, view tabs, sidebar toggle, keyboard shortcuts (`/` search, `Esc` close), footer clock.

---

## 7. Navigation Bar Pattern

All 16 pages share a fixed top nav with consistent structure:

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

**Variations:**
- `index.html`: 44px height, inline styles, no .nav-cta
- `graph.html`: 48px height, minimal links (no CTA)
- `main.html`: 60px height, has styled Explore dropdown, mobile menu
- `main.html` nav has `.nav-drp` (2-column grid dropdown) and `.nav-mobile` hamburger

**Navigation order** (breadcrumb chain):
```
main → index → docs → governance → architecture → research → adr → spec
  → quality → risk → lifecycle → profiles → certification → search → templates
```

---

## 8. Hero Section Pattern

All content pages follow:

```html
<div class="hero">
  <div class="hero-badge">{Standard / Category}</div>
  <h1>{Title}<br><span>{Gradient Text}</span></h1>
  <p>{Description}</p>
  <!-- Optional: .stats-row, .metrics, .toolbar -->
</div>
```

**Gradient patterns** (page-specific):
| Page | Gradient |
|------|----------|
| main.html | `#4dd9f6 → #5b8def` (cyan-blue) and `#fbbf24 → #f59e0b` (gold) |
| adr.html | `#fbbf24 → #f59e0b` (amber) |
| architecture.html | `#4dd9f6 → #a78bfa` (cyan-purple) |
| certification.html | `#34d399 → #5b8def` (green-blue) |
| governance.html | `#5b8def → #a78bfa` (blue-purple) |
| quality.html | `#34d399 → #4dd9f6` (green-cyan) |
| risk.html | `#ef4444 → #fbbf24` (red-amber) |
| lifecycle.html | `#4dd9f6 → #5b8def` (cyan-blue) |
| profiles.html | `#a78bfa → #f472b6` (purple-pink) |
| research.html | `#a78bfa → #5b8def` (purple-blue) |

---

## 9. Color Classification System

Used consistently across all pages for status/classification:

| Classification | Color | Hex | Usage |
|---------------|-------|-----|-------|
| **Core** | Blue | `#5b8def` | Layer cards, filter chips, graph nodes, donut chart |
| **Planned** | Amber | `#fbbf24` | Layer cards, filter chips, graph nodes, donut chart |
| **Future** | Purple | `#a78bfa` | Layer cards, filter chips, graph nodes, donut chart |
| **Accepted** | Green | `#34d399` | ADR status, certification |
| **Proposed** | Amber | `#fbbf24` | ADR status |
| **Draft** | Blue | `#5b8def` | ADR status |
| **Superseded** | Grey | `#545a72` | ADR status |
| **Rejected** | Red | `#ef4444` | ADR status, risk |
| **Critical** | Red | `#ef4444` | Risk impact |
| **High** | Orange | `#f97316` | Risk impact |
| **Medium** | Amber | `#fbbf24` | Risk impact |
| **Low** | Green | `#34d399` | Risk impact |

---

## Appendix: CSS Variable Reference

### Theme Variables (overridden by theme-toggle.js)

```
--bg          --bg2          --card
--text        --text2        --text3
--border      --scrollbar
--accent      --accent2      --accent-dim    --accent-glow
--nav-bg      --hover
```

### style.css Variables (mapped to theme vars)

```
--bg-deep           → --bg
--bg-primary        → --bg2
--text-primary      → --text
--text-secondary    → --text2
--text-tertiary     → --text3
--border            → --border
--border-light      → --border
--accent-cyan       → --accent
--accent-blue       → --accent2
```

### Static Semantic Variables (never change)

```
--accent-green   #34d399   --accent-amber   #fbbf24
--accent-red     #f87171   --accent-purple  #a78bfa
--accent-pink    #f472b6
```
