# ADR-0005: Semantic Versioning Strategy

**Status:** Proposed · **Date:** 2026-07-19

---

## Context

As the specification matures, a formal versioning strategy is needed to communicate the impact of changes to adopters.

## Decision

Apply semantic versioning (MAJOR.MINOR.PATCH) to the specification and all core artefacts. MAJOR for breaking changes, MINOR for additions, PATCH for corrections.

## Alternatives Considered

- **Calendar versioning**: Less informative about change impact
- **No versioning**: Impossible to manage compatibility

## Consequences

**Positive:** Clear communication of change impact, dependency management.  
**Negative:** Requires formal release process and changelog discipline.
