# Security Specification

**Status:** Draft · **Normative:** Yes

---

## Scope

This document specifies the security architecture, threat model, and security controls for UCAS.

## Security Principles

1. **Open by default**: Transparency in security decisions
2. **Defence in depth**: Multiple layers of security control
3. **Least privilege**: Access limited to minimum necessary
4. **Audit trail**: All security-relevant events recorded

## Security Controls

| Control | Description | Status |
|---------|-------------|--------|
| Access Control | Repository access via standard VCS permissions | Implemented |
| Sign-off Policy | ADR and RFC sign-off requirements | Defined |
| Vulnerability Reporting | Security policy in governance/ | Published |

## Related Documents

- [Security Policy](../governance/SECURITY_POLICY.md)
- [Architecture Security](../architecture/SECURITY.md)
