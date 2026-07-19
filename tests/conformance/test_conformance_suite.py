#!/usr/bin/env python3
"""
UCAS Conformance Test Suite
Validates repository structure, cross-references, HTML links, ISO alignment.
"""
import os
import re
import sys
import json
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent.parent
EXIT_CODE = 0
PASS = 0
FAIL = 0
WARN = 0

EXPECTED_LAYERS = [
    "foundation", "governance", "specification", "architecture",
    "research", "knowledge", "ai", "references", "adr", "profiles",
    "certification", "tooling", "examples", "templates", "tests",
    "quality", "documentation", "lifecycle", "risk", "assets"
]

EXPECTED_TOPLEVEL = set(EXPECTED_LAYERS) | {".github"}

EXPECTED_LAYER_DOCS = {"foundation", "governance", "architecture", "research",
                        "risk", "quality", "lifecycle", "documentation"}

def ok(msg):
    global PASS
    PASS += 1
    print(f"  \033[32m✓\033[0m {msg}")

def fail(msg):
    global FAIL, EXIT_CODE
    FAIL += 1
    EXIT_CODE = 1
    print(f"  \033[31m✗\033[0m {msg}")

def warn(msg):
    global WARN
    WARN += 1
    print(f"  \033[33m⚠\033[0m {msg}")

def heading(n):
    print(f"\n\033[36m{'='*60}\n  {n}\n{'='*60}\033[0m")

# ---------------------------------------------------------------------------
heading("1. Layer Directory Compliance (20-Layer Structure)")
present_layers = {d.name for d in REPO.iterdir() if d.is_dir()}
missing_layers = [l for l in EXPECTED_LAYERS if l not in present_layers]
unexpected = present_layers - EXPECTED_TOPLEVEL

if not missing_layers:
    ok(f"All {len(EXPECTED_LAYERS)} layers present: {', '.join(EXPECTED_LAYERS)}")
else:
    fail(f"Missing layers: {', '.join(missing_layers)}")

if unexpected:
    warn(f"Unexpected top-level dirs: {', '.join(unexpected)}")

for layer in EXPECTED_LAYERS:
    lp = REPO / layer
    if not lp.exists():
        continue
    req_files = ["INDEX.md"]
    if layer in EXPECTED_LAYER_DOCS:
        req_files.extend(["README.md", "STATUS.md"])
    for rf in req_files:
        if (lp / rf).exists():
            ok(f"  {layer}/{rf}")
        else:
            fail(f"  {layer}/{rf} missing")

# ---------------------------------------------------------------------------
heading("2. HTML Page Integrity")
html_files = sorted(REPO.glob("*.html"))
expected_html = ["main.html", "index.html", "docs.html", "governance.html",
    "architecture.html", "research.html", "adr.html", "spec.html",
    "quality.html", "risk.html", "lifecycle.html", "profiles.html",
    "certification.html", "search.html", "templates.html"]

found_html = {f.name for f in html_files}
missing_html = [h for h in expected_html if h not in found_html]
if not missing_html:
    ok(f"All {len(expected_html)} expected HTML pages present")
else:
    fail(f"Missing HTML pages: {', '.join(missing_html)}")

for hf in html_files:
    content = hf.read_text(encoding="utf-8", errors="replace")
    if "animejs" in content or "anime.js" in content or "cdnjs.cloudflare.com/ajax/libs/animejs" in content:
        ok(f"  anime.js in {hf.name}")
    else:
        warn(f"  anime.js CDN not found in {hf.name}")
    if "navbar" in content.lower() or "nav-links" in content or "<nav>" in content or 'href="main.html"' in content:
        pass
    else:
        warn(f"  No navigation found in {hf.name}")

# ---------------------------------------------------------------------------
heading("3. Cross-Reference Validity (HTML → Markdown)")
all_md_files = set()
for md in REPO.rglob("*.md"):
    if ".git" not in md.parts and "node_modules" not in md.parts:
        all_md_files.add(md.relative_to(REPO).as_posix())

link_pattern = re.compile(r'docs\.html\?file=([^"\')\s]+)')
total_links = 0
valid_links = 0
broken_links = []

for hf in html_files:
    content = hf.read_text(encoding="utf-8", errors="replace")
    for m in link_pattern.finditer(content):
        target = m.group(1)
        # Skip JS template literals (not statically resolvable)
        if "${" in target:
            continue
        total_links += 1
        target_path = REPO / target
        if target_path.exists():
            valid_links += 1
        else:
            broken_links.append((hf.name, target))

if total_links == 0:
    warn("No HTML→MD cross-references found")
else:
    ok(f"{valid_links}/{total_links} HTML → markdown links valid")
    for src, tgt in broken_links:
        fail(f"  Broken link in {src}: docs.html?file={tgt}")

# ---------------------------------------------------------------------------
heading("4. Markdown Cross-Reference Integrity (MD → MD)")
md_link_pattern = re.compile(r'\]\(([^)]+\.md)\)')
total_md_links = 0
valid_md_links = 0
broken_md_links = []

for md_file in all_md_files:
    md_path = REPO / md_file
    content = md_path.read_text(encoding="utf-8", errors="replace")
    for m in md_link_pattern.finditer(content):
        target = m.group(1)
        # Skip absolute URLs or external links
        if target.startswith("http") or target.startswith("#") or target.startswith("mailto:"):
            continue
        total_md_links += 1
        # Resolve relative to the md file's directory
        base_dir = md_path.parent
        resolved = (base_dir / target).resolve()
        if resolved.exists():
            valid_md_links += 1
        else:
            broken_md_links.append((md_file, target))

if total_md_links == 0:
    ok("No MD→MD cross-references found (all good)")
else:
    ok(f"{valid_md_links}/{total_md_links} markdown→markdown links valid")
    for src, tgt in broken_md_links[:10]:
        fail(f"  Broken MD link in {src}: → {tgt}")
    if len(broken_md_links) > 10:
        warn(f"  ... and {len(broken_md_links)-10} more broken MD links")

# ---------------------------------------------------------------------------
heading("5. ADR Compliance Check")
adr_dir = REPO / "adr"
adr_files = sorted(adr_dir.rglob("*.md")) if adr_dir.exists() else []
adr_index = adr_dir / "INDEX.md"
if adr_index.exists():
    ok("ADR INDEX.md present")
else:
    fail("ADR INDEX.md missing")

if adr_files:
    ok(f"{len(adr_files)} ADR files found")
    # Check for numbered ADR pattern
    numbered = [f for f in adr_files if re.search(r'\d{4}', f.name)]
    if numbered:
        ok(f"{len(numbered)} ADR files follow numbered naming")
    else:
        warn("No ADR files with numbered pattern (ADR-XXXX)")
else:
    warn("No ADR files yet (populate with ADRs)")

# ---------------------------------------------------------------------------
heading("6. ISO Standard References")
iso_map = {
    "9001": ["quality"],
    "26514": ["documentation", "templates"],
    "12207": ["lifecycle"],
    "31000": ["risk"],
    "42010": ["architecture"],
    "25010": ["quality"],
}
for iso, layers in iso_map.items():
    for layer in layers:
        layer_dir = REPO / layer
        if layer_dir.exists():
            ok(f"ISO/IEC {iso} → {layer}/ exists")
        else:
            fail(f"ISO/IEC {iso} → {layer}/ missing")

# Check HTML pages reference ISO standards
iso_citations = 0
for hf in html_files:
    content = hf.read_text(encoding="utf-8", errors="replace")
    if re.search(r'ISO\s*\d+', content):
        iso_citations += 1
ok(f"{iso_citations}/{len(html_files)} HTML pages cite ISO standards")

# ---------------------------------------------------------------------------
heading("7. Repository Metadata")
readme = REPO / "README.md"
if readme.exists():
    content = readme.read_text(encoding="utf-8", errors="replace")
    if len(content) > 100:
        ok("README.md substantial (>100 chars)")
    else:
        warn("README.md seems minimal")
else:
    fail("README.md missing")

license_file = REPO / "LICENSE"
if license_file.exists():
    ok("LICENSE file present")
else:
    fail("LICENSE file missing")

changelog = REPO / "CHANGELOG.md"
if changelog.exists():
    ok("CHANGELOG.md present")
else:
    warn("CHANGELOG.md missing")

# ---------------------------------------------------------------------------
heading("8. Template Completeness")
tpl_dir = REPO / "templates"
if tpl_dir.exists():
    tpl_mds = list(tpl_dir.rglob("*.md"))
    tpl_categories = sorted({p.parent.name for p in tpl_mds if p.parent != tpl_dir})
    ok(f"{len(tpl_mds)} templates across {len(tpl_categories)} categories: {', '.join(tpl_categories)}")
else:
    fail("templates/ directory missing")

# ---------------------------------------------------------------------------
heading("SUMMARY")
print(f"  \033[32mPassed: {PASS}\033[0m")
print(f"  \033[31mFailed: {FAIL}\033[0m")
print(f"  \033[33mWarnings: {WARN}\033[0m")
print(f"  Overall: \033[{'32mPASS' if EXIT_CODE == 0 else '31mFAIL'}\033[0m")

sys.exit(EXIT_CODE)
