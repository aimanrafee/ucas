# ADR-0010: Specification Separation Strategy

**Status:** Proposed · **Date:** 2026-07-19

---

## Context

Specification documents were intermixed with supporting documentation, creating confusion about which documents carry normative weight.

## Decision

Separate normative specification documents into the specification/ layer. Supporting documentation (guides, explanations, examples) remains in their respective layers. Mark specification documents with a clear normative/disclaimer header.

## Alternatives Considered

- **All-in-one**: Simple but unclear authority
- **Dual-repo**: Unnecessary complexity

## Consequences

**Positive:** Clear normative boundaries, certification readiness.  
**Negative:** Duplication of cross-references between spec and docs.
