# Data Model Specification

**Status:** Draft · **Normative:** Yes

---

## Scope

This document specifies the core data model, entity definitions, relationships, and constraints that underpin UCAS artefacts.

## Core Entities

| Entity | Description | Mandatory Fields |
|--------|-------------|-----------------|
| Layer | Knowledge layer directory | INDEX.md, STATUS.md |
| Document | Individual artefact | Title, Status, Date |
| ADR | Architecture Decision Record | Context, Decision, Consequences |
| Policy | Governance policy | Purpose, Scope, Policy Statement |

## Relationships

- A Layer CONTAINS zero or more Documents
- A Document MAY reference other Documents
- An ADR MAY supersede another ADR

## Related Documents

- [Foundation Ontology](../foundation/17_ONTOLOGY.md)
- [Taxonomy](../foundation/18_TAXONOMY.md)
