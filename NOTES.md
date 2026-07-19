# NOTES — Catatan Umum

## Project Info
- **Repo:** https://github.com/aimanrafee/ucas
- **Local:** `C:\Users\rafee\OneDrive\Desktop\UCAS\UCAS`
- **Status:** Research & Development (Pre-Foundation)
- **License:** Apache 2.0

## Setup
```bash
cd C:\Users\rafee\OneDrive\Desktop\UCAS\UCAS
python -m http.server 8080
# → http://localhost:8080
```

## Git Notes
```bash
# Push
git add .
git commit -m "message"
git push

# PAT token (expired: nanti check)
# Scope: repo, workflow
```

## Theme System
- 5 themes in `theme-toggle.js`
- Simpan dekat `localStorage('ucas-theme')`
- Default: night-blue
- Button bottom-right, neo-morphism style

## File Map
```
HTML (16):
  main.html          — Landing page (776 lines)
  index.html         — Explorer SPA (269 lines)
  search.html        — Search (216 lines)
  graph.html         — Dependency graph (214 lines)
  docs.html          — Doc viewer (171 lines)
  architecture.html  — Layer viz (165 lines)
  governance.html    — Dashboard (155 lines)
  certification.html — Cert framework (145 lines)
  adr.html           — ADR log (142 lines)
  templates.html     — Templates (142 lines)
  risk.html          — Risk register (134 lines)
  lifecycle.html     — Lifecycle (130 lines)
  profiles.html      — Profiles (128 lines)
  spec.html          — Spec browser (128 lines)
  quality.html       — Quality (125 lines)
  research.html      — Research (120 lines)

CSS:
  style.css          — 844 lines (index.html only)
  Inline in each HTML

JS:
  script.js          — 753 lines (index.html only)
  theme-toggle.js    — 146 lines (all pages)
  nav-logo-anime.js  — 22 lines (all pages)

Docs:
  AGENTS.md          — AI agent guide
  DESIGN.md          — Design system docs
  SKILL.md           — Skill definition
  CHANGES.md         — Perubahan log
  FEEDBACK.md        — Kritikan
  ROADMAP.md         — Pelan
  DEVLOG.md          — Dev log
  NOTES.md           — Ni dia
```

## CLI
```bash
python ucas.py validate     # Conformance tests
python ucas.py serve        # Dev server
python ucas.py tree         # File tree
python ucas.py scaffold layer <name>
python ucas.py scaffold adr <title>
python ucas.py scaffold doc <path>
```

## Nav Chain Order
```
main → index → docs → governance → architecture → research
  → adr → spec → quality → risk → lifecycle → profiles
  → certification → search → templates → graph
```

## Colour Tokens
```css
/* Theme variables (boleh tukar) */
--bg: #06080c      --bg2: #0c0d12
--text: #e8eaed    --text2: #949aae    --text3: #545a72
--accent: #4dd9f6  --accent2: #5b8def

/* Semantic (jangan tukar) */
--accent-blue:   #5b8def   /* Core */
--accent-green:  #34d399   /* Accepted, Quality */
--accent-amber:  #fbbf24   /* Planned, Proposed */
--accent-red:    #f87171   /* Rejected, Risk */
--accent-purple: #a78bfa   /* Future */
```

## To Do (Next)
- [ ] CSS unification — satu shared themes.css
- [ ] Data externalization — JSON files instead of inline
- [ ] Accessibility fixes — aria, contrast, focus
- [ ] Logo optimization — PNG <100KB
- [ ] Theme transition animation
- [ ] Service worker — offline access
