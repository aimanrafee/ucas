# Interface Specification

**Status:** Draft · **Normative:** Yes

---

## Scope

This document specifies the contractual interfaces between UCAS layers and between UCAS and external systems.

## Layer-to-Layer Interfaces

Each layer SHALL expose:
- A well-defined interface documented in its INTERFACES.md (where applicable)
- Cross-references to layers it depends on
- Version compatibility information

## External Interfaces

UCAS SHALL remain toolchain-independent. The only format requirement is Markdown (GFM) for all text artefacts.

## Conformance

An implementation claiming interface conformance SHALL demonstrate:
1. Cross-reference validity between layers
2. No circular dependencies between layers
3. All external references resolve to published standards

## Related Documents

- [Architecture Interfaces](../architecture/INTERFACES.md)
- [Dependency Model](../architecture/DEPENDENCIES.md)
