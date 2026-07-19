# ADR-0002: Markdown as Primary Format

**Status:** Accepted · **Date:** 2026-07-19

---

## Context

All repository artefacts needed a format that is human-readable, machine-parseable, version-control friendly, and toolchain-independent.

## Decision

Use Markdown (GFM) for all text artefacts. No build-time dependencies beyond standard Markdown rendering.

## Alternatives Considered

- **AsciiDoc**: More powerful but less ubiquitous
- **reStructuredText**: Python ecosystem bias
- **LaTeX**: Overkill for structured documentation

## Consequences

**Positive:** Maximum portability, excellent diffing, universal tool support.  
**Negative:** Limited native diagram support; must rely on ASCII art or external tools.
