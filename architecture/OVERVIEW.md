# Architecture Overview

**Status:** Draft · **Stability:** ⭐⭐

---

High-level architectural description of the Universal Cognitive Architecture.

## Architectural Vision

UCAS defines a layered, modular architecture that separates concerns across 20 knowledge layers, from foundational principles through governance, specification, implementation profiles, and lifecycle management.

## Key Architectural Properties

| Property | Description |
|----------|-------------|
| **Layered** | 20 vertical layers with clear responsibility boundaries |
| **Modular** | Each layer contains independent, replaceable components |
| **Traceable** | Every artefact links back to its governing principles |
| **ISO-Aligned** | Structure informed by ISO/IEC 12207, 42010, 26514 |
| **Vendor-Neutral** | No dependency on any specific technology or platform |
| **Longevity-First** | Designed to outlive any single implementation |

## Layer Groups

The 20 layers are organised into four groups:

1. **Core** (Layers 1-8): Foundation, Governance, Specification, Architecture, Research, Knowledge, AI, References
2. **Records** (Layers 9-11): ADR, Profiles, Certification
3. **Support** (Layers 12-15): Tooling, Examples, Templates, Tests
4. **Quality & Lifecycle** (Layers 16-20): Quality, Documentation, Lifecycle, Risk, Assets

## Architectural Decisions

All significant architectural decisions are recorded as ADRs in the [adr/](../adr/) directory, following the template at [templates/adr/](../templates/adr/).

## Related Documents

- [LAYERS.md](LAYERS.md)
- [MODULES.md](MODULES.md)
- [COMPONENTS.md](COMPONENTS.md)
- [INTERFACES.md](INTERFACES.md)
- [../foundation/13_PRINCIPLES.md](../foundation/13_PRINCIPLES.md)
