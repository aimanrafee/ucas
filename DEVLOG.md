# DEVLOG — Log Pembangunan

## 2026-07-19

### Sesi 1: Git Push & Deploy
- **10:00** — Init git repo untuk UCAS
- **10:15** — Push ke GitHub (aimanrafee/ucas)
- **10:30** — Resolve merge conflict README.md
- **11:00** — Selesai push, repo siap

### Sesi 2: Logo Replacement
- **11:30** — Cari logo file (UCAS-LOGO.PNG)
- **11:35** — Copy ke `assets/images/ucas-logo.png`
- **11:40** — Replace `⟨/⟩` dengan img tag di semua 16 HTML
- **12:00** — Fix `nav-logo-anime.js` (buang rotate, kekal scale)
- **12:15** — Fix `style.css` logo-icon
- **12:30** — Verify semua HTML dah update

### Sesi 3: Theme System
- **13:00** — Mula build theme-toggle.js
- **13:30** — 5 themes defined (Night-Blue, Day, Green-Turq, Sepia-Beige, Gold-Charm)
- **14:00** — Neo-morphism button + popup siap
- **14:30** — Include script di semua 16 HTML

### Sesi 4: CSS Variables Replacement
- **15:00** — Tukar hardcoded colors ke `var(--...)` di template pages (13 files)
- **15:30** — Fix self-referencing :root variables
- **16:00** — Fix main.html (multiline CSS)
- **16:15** — Fix graph.html
- **16:30** — Update theme-toggle.js guna CSS variables instead of !important
- **17:00** — Verify adr.html & architecture.html

### Sesi 5: Dokumentasi
- **17:30** — `DESIGN.md` — complete design documentation (350+ lines)
- **18:00** — `SKILL.md` — complete skill definition for AI agents (350+ lines)
- **18:30** — `CHANGES.md` — log perubahan
- **18:45** — `FEEDBACK.md` — kritikan & penilaian
- **19:00** — `ROADMAP.md` — pelan pembangunan
- **19:15** — `DEVLOG.md` — log sesi
- **19:30** — `NOTES.md` — pending

### Isu & Blocker
- Token PAT takde `workflow` scope — kena generate baru
- PowerShell -replace operator tak support string concatenation — guna .Replace()
- :root variables kena self-reference bila replace order tak betul
- main.html multiline CSS lambat sikit nak process
