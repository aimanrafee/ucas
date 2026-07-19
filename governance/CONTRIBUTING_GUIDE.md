# Contributing Guide

**Status:** Draft · **Stability:** ⭐⭐

---

## Purpose

Practical guide for contributing to UCAS — workflows, standards, and expectations.

## How to Contribute

### 1. Understand the Structure

Read the [Foundation layer](../foundation/20_READING_ORDER.md) to understand UCAS principles, axioms, and terminology before contributing.

### 2. Choose Your Contribution Type

| Type | Description | Process |
|------|-------------|---------|
| **RFC** | Propose a change or addition | Follow [RFC_PROCESS.md](RFC_PROCESS.md) |
| **ADR** | Record an architectural decision | Use the [ADR template](../templates/adr/TEMPLATE.md) |
| **Document** | Write or improve documentation | Use [templates](../templates/) and follow [ISO/IEC 26514](../documentation/) |
| **Review** | Comment on open RFCs/ADRs | See [REVIEW_PROCESS.md](REVIEW_PROCESS.md) |
| **Quality** | Report non-conformance or suggest improvement | See [quality procedures](../quality/) |

### 3. Workflow

1. **Fork** the repository (if external) or create a **feature branch**
2. **Draft** your contribution using the appropriate template
3. **Submit** a pull request or RFC for review
4. **Address** feedback during the review period
5. **Merge** once the change receives consensus per [DECISION_PROCESS.md](DECISION_PROCESS.md)

### 4. Standards

- Write in **Markdown** following the repository conventions
- Adhere to the [documentation style guide](../documentation/DOCUMENTATION_STYLE_GUIDE.md)
- Cross-reference related documents using relative paths
- Include status headers as shown in existing documents
- Run `python3 tests/conformance/test_conformance_suite.py` before submitting

### 5. Code of Conduct

All contributors must adhere to the [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Related Documents

- [CHARTER.md](CHARTER.md)
- [RFC_PROCESS.md](RFC_PROCESS.md)
- [REVIEW_PROCESS.md](REVIEW_PROCESS.md)
- [../foundation/20_READING_ORDER.md](../foundation/20_READING_ORDER.md)
