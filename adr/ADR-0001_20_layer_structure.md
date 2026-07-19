# ADR-0001: 20-Layer Repository Structure

**Status:** Accepted · **Date:** 2026-07-19

---

## Context

The UCAS repository needed a scalable, navigable structure to organise artefacts across the full lifecycle of architectural knowledge. A flat structure would not scale; a deep hierarchy would hinder discoverability.

## Decision

Adopt a 20-layer vertical decomposition with clear responsibility boundaries, grouped into Core, Planned, and Future classifications. Each layer has a standard set of files (INDEX.md, README.md, STATUS.md).

## Alternatives Considered

- **Flat structure**: Unmanageable at scale
- **Tag-based organisation**: Too flexible, no enforced structure
- **Single mega-document**: Impossible to maintain and review

## Consequences

**Positive:** Clear separation of concerns, easy navigation, scalable.  
**Negative:** 20 layers requires discipline to maintain; some layers may overlap.
