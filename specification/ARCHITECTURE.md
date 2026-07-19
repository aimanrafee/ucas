# Architecture Specification

**Status:** Draft · **Normative:** Yes

---

## Scope

This document specifies the architectural structure, components, interfaces, and quality attributes of the Universal Composable Architecture Standard (UCAS).

## Architecture Overview

UCAS defines a 20-layer architecture organised into four groups:

- **Core** (Layers 1–8): Foundation, Governance, Specification, Architecture, Research, Knowledge, AI, References
- **Records** (Layers 9–11): ADR, Profiles, Certification  
- **Support** (Layers 12–15): Tooling, Examples, Templates, Tests
- **Quality & Lifecycle** (Layers 16–20): Quality, Documentation, Lifecycle, Risk, Assets

## Layer Responsibilities

Each layer SHALL:
- Define its scope and boundaries in an INDEX.md
- Maintain a STATUS.md indicating maturity
- Cross-reference related layers using relative paths

## Conformance

An implementation claiming conformance to UCAS Architecture SHALL demonstrate:
1. All 20 layers present with INDEX.md
2. Cross-references between layers are valid
3. Each layer follows the naming conventions defined in governance/NAMING.md

## Related Documents

- [Architecture Overview](../architecture/OVERVIEW.md)
- [Governance Policy](../governance/)
- [Quality Manual](../quality/QUALITY_MANUAL.md)
