#!/usr/bin/env python3
"""
UCAS CLI — validate, scaffold, and serve the UCAS repository.

Usage:
  python3 ucas.py validate       Run conformance tests
  python3 ucas.py scaffold      Create a new artefact (layer/doc/adr)
  python3 ucas.py serve          Start local HTTP server
  python3 ucas.py tree           Show repository tree summary
"""
import sys, os, re, argparse, subprocess, json
from pathlib import Path

REPO = Path(__file__).resolve().parent

def cmd_validate(args):
    """Run the conformance test suite."""
    test_script = REPO / "tests" / "conformance" / "test_conformance_suite.py"
    if not test_script.exists():
        print("✗ Test suite not found at tests/conformance/test_conformance_suite.py")
        sys.exit(1)
    result = subprocess.run([sys.executable, str(test_script)], cwd=REPO)
    sys.exit(result.returncode)

def cmd_scaffold(args):
    """Scaffold a new artefact (layer, adr, or document)."""
    kind = args.kind
    name = args.name
    target = args.target or "."

    if kind == "layer":
        _scaffold_layer(name, target)
    elif kind == "adr":
        _scaffold_adr(name)
    elif kind == "doc":
        _scaffold_doc(name, target)
    else:
        print(f"✗ Unknown scaffold kind: {kind}. Use: layer, adr, doc")

def _scaffold_layer(name, parent):
    """Create a new layer directory with standard files."""
    layer_path = Path(parent) / name
    if layer_path.exists():
        print(f"✗ Layer '{name}' already exists at {layer_path}")
        return
    layer_path.mkdir(parents=True)
    for fname in ["INDEX.md", "README.md", "STATUS.md"]:
        (layer_path / fname).write_text(f"# {name.title()}\n\n**Status:** Draft\n")
    print(f"✓ Layer '{name}' created at {layer_path}")

def _scaffold_adr(title):
    """Create a new ADR file with template content."""
    adr_dir = REPO / "adr"
    adr_dir.mkdir(exist_ok=True)
    existing = list(adr_dir.glob("*.md"))
    adr_num = len([f for f in existing if f.name.startswith("ADR-")]) + 1
    safe_title = re.sub(r'[^a-z0-9]+', '_', title.lower()).strip('_')
    fname = f"ADR-{adr_num:04d}_{safe_title}.md"
    fpath = adr_dir / fname
    if fpath.exists():
        print(f"✗ ADR file {fname} already exists")
        return
    template = f"""# ADR-{adr_num:04d}: {title}

**Status:** Proposed · **Date:** {__import__('datetime').date.today()}

---

## Context

*— Describe the architectural context, problem, and forces at play. —*

## Decision

*— State the decision clearly. —*

## Alternatives Considered

*— List and evaluate alternatives. —*

## Consequences

*— Document positive and negative consequences. —*

## Related

- *— Links to related ADRs, specs, or documents —*
"""
    fpath.write_text(template)
    print(f"✓ ADR created: {fname}")

def _scaffold_doc(name, layer):
    """Create a new document in a layer."""
    layer_path = REPO / layer
    if not layer_path.exists():
        print(f"✗ Layer '{layer}' does not exist")
        return
    safe_name = name.upper().replace(" ", "_") + ".md"
    fpath = layer_path / safe_name
    if fpath.exists():
        print(f"✗ Document {safe_name} already exists in {layer}/")
        return
    fpath.write_text(f"# {name}\n\n**Status:** Draft\n\n---\n\n*— Content —*\n")
    print(f"✓ Document created: {layer}/{safe_name}")

def cmd_serve(args):
    """Start a local HTTP server."""
    port = args.port or 8000
    print(f"→ Starting UCAS server at http://localhost:{port}")
    print("→ Press Ctrl+C to stop")
    os.chdir(str(REPO))
    subprocess.run([sys.executable, "-m", "http.server", str(port)])

def cmd_tree(args):
    """Print a summary tree of the repository."""
    stats = {"layers": 0, "dirs": 0, "files": 0, "md_files": 0, "html_files": 0}
    for child in sorted(REPO.iterdir()):
        if child.is_dir() and not child.name.startswith("."):
            stats["layers"] += 1
            md_count = len(list(child.rglob("*.md")))
            total_files = len(list(child.rglob("*")))
            stats["md_files"] += md_count
            stats["files"] += total_files
            dirs = len(list(child.rglob("*"))) - len(list(child.rglob("*.*")))
            stats["dirs"] += dirs
            print(f"  📁 {child.name:20s} {total_files:4d} files, {md_count:3d} .md")

    print(f"\n  ─────────────────────────────")
    print(f"  Layers: {stats['layers']}")
    print(f"  Total .md files: {stats['md_files']}")
    print(f"  Total files: {stats['files']}")
    print(f"  HTML pages: {len(list(REPO.glob('*.html')))}")

def main():
    parser = argparse.ArgumentParser(description="UCAS Repository CLI")
    sub = parser.add_subparsers(dest="command", help="Available commands")

    p_validate = sub.add_parser("validate", help="Run conformance tests")

    p_scaffold = sub.add_parser("scaffold", help="Scaffold new artefacts")
    p_scaffold.add_argument("kind", choices=["layer", "adr", "doc"], help="Type of artefact")
    p_scaffold.add_argument("name", help="Name of the artefact")
    p_scaffold.add_argument("target", nargs="?", default=".", help="Target directory or layer name (for layer/doc)")

    p_serve = sub.add_parser("serve", help="Start HTTP server")
    p_serve.add_argument("-p", "--port", type=int, default=8000, help="Port number")

    p_tree = sub.add_parser("tree", help="Show repository tree summary")

    args = parser.parse_args()

    if args.command == "validate":
        cmd_validate(args)
    elif args.command == "scaffold":
        cmd_scaffold(args)
    elif args.command == "serve":
        cmd_serve(args)
    elif args.command == "tree":
        cmd_tree(args)
    else:
        parser.print_help()

if __name__ == "__main__":
    main()
