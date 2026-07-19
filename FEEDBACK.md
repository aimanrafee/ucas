# FEEDBACK — Kritikan & Penilaian

## CSS Architecture

### Positif
- CSS variables memudahkan theming secara global
- Setiap HTML independen dengan `:root` masing-masing
- Semantic colors kekal statik (green/amber/red/purple)

### Kritikan
- Banyak duplikasi CSS variables — setiap HTML ada `:root` block sendiri yang serupa
- Tiada CSS preprocessor (SASS/LESS) — pengulangan kerap berlaku
- `main.html` ada 320 lines inline CSS — susah maintain
- Responsive breakpoints tak konsisten: ada guna 768px, ada 900px, ada 480px
- Font-size tak uniform — ada 14.5px, 15px, 16px ikut page

## HTML Structure

### Positif
- Template pattern konsisten — nav, hero, content, scripts
- Breadcrumb nav chain memudahkan navigasi
- IIFE pattern untuk inline JS kemas

### Kritikan
- Semua data inline (LAYERS, DOCS, ADRS, RISKS, etc.) — tak shared antara pages
- Banyak HTML + JS dalam satu file — susah maintain bila besar
- Tiada templating engine — setiap page perlu edit manual
- `index.html` guna `style.css` external tapi page lain guna inline — inconsistent

## Theme System

### Positif
- 5 tema dengan warna seimbang
- localStorage persistence
- Neo-morphism button design menarik

### Kritikan
- Theme button popup guna `!important` pada selected theme — fungsi tapi tak clean
- Warna `#545a72` (--text3) untuk day theme mungkin terlalu gelap
- Tiada animation transition bila tukar theme
- Button tak auto-update icon ikut current theme

## Accessibility

### Kritikan
- Tiada aria labels pada navigation links
- Color contrast untuk secondary text (`#949aae` on dark) mungkin rendah
- Tiada skip-to-content link
- Keyboard navigation limited
- Font size terlalu kecil untuk readability (0.6rem, 0.65rem)
- Tiada focus indicators pada interactive elements

## Performance

### Kritikan
- Anime.js CDN (3.2.1) dimuatkan di setiap page — boleh guna satu shared load
- Inline JS blocks rendering
- Imej UCAS-LOGO.PNG (747KB) tak dioptimize
- Tiada lazy loading untuk content

## Code Quality

### Kritikan
- Minified inline CSS dalam template pages susah dibaca
- Tiada error handling dalam fetch calls (docs viewer)
- Tiada input sanitization dalam search
- Hardcoded paths di nav links — kalau rename file kena update semua
