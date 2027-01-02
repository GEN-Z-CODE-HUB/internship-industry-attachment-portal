# Security Policy

## Reporting a vulnerability

Do not report a suspected vulnerability, exposed credential, or private student
data in a public issue or pull request. Use GitHub's private vulnerability
reporting feature for this repository when it is available. If it is not
available, contact a repository owner or maintainer privately through the
organization's approved channel and include only the details needed to
reproduce the problem.

If a credential may have been exposed, notify a maintainer immediately so the
credential can be revoked or rotated. Removing it from the current files does
not make an exposed credential safe.

## Maintainer response

Maintainers should acknowledge reports privately, confirm the affected branch
and component, assess impact, and assign an owner. Keep reproduction details,
student data, and credentials private. Track remediation in a private advisory
or another restricted channel until a fix is ready. After the fix is released,
publish only the details needed to explain the impact and resolution.

For alert triage and routine security scans, follow
[`docs/security-scanning.md`](docs/security-scanning.md).
