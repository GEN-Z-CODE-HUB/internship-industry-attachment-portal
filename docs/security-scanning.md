# Repository security scanning

This document describes the automated checks and maintainer response process
for the public repository.

## Automated checks

| Area | Check | Where maintainers review results |
| --- | --- | --- |
| Source code | The CodeQL workflow scans JavaScript/TypeScript and Python on pushes and pull requests targeting `main` or `develop`, and weekly. | **Security → Code scanning** and the workflow run. |
| Dependency updates | Dependabot creates scheduled update pull requests for npm, Python, and GitHub Actions. | **Pull requests** and, when enabled, **Security → Dependabot alerts**. |
| Exposed secrets | GitHub secret scanning is available for public repositories. Push protection is a separate repository setting. | **Security → Secret scanning** and repository **Settings → Advanced Security**. |

Dependabot version update pull requests do not by themselves confirm that
Dependabot alerts are enabled. The dependency graph must be enabled before
Dependabot alerts can be enabled. Repository administrators should verify the
dependency graph, Dependabot alerts, secret scanning, and push protection in
**Settings → Advanced Security**. GitHub requires repository administrator
permissions to manage these controls.

The repository is public. GitHub documents Secret Protection and Code Security
features, including secret scanning, push protection, and CodeQL, as available
for public repositories. Some settings are not enabled by default, so
maintainers must verify each toggle and alert visibility in repository
settings. If GitHub makes a feature unavailable for the organization or
repository, record the limitation and the alternative control used.

The dependency graph, Dependabot alerts, and push protection can be off by
default even for a public repository. Security alerts are visible to people
with repository write, maintain, or admin access and organization owners.
Maintainers should verify those settings before treating the alert dashboard
as an active control.

The CodeQL workflow skips pull requests from forks because GitHub does not give
those runs write access to upload code-scanning results. The workflow still
scans pushes to `main` and `develop`, same-repository pull requests, and the
weekly schedule.

## Alert response

1. A maintainer reviews each new Dependabot, secret-scanning, or CodeQL alert
   and confirms whether it affects code or dependencies used by this project.
2. For a confirmed issue, assign an owner and track remediation through a
   focused issue or private security advisory, depending on whether the
   details are safe to disclose publicly.
3. For dependency alerts, review the affected package and release notes, update
   the relevant manifest and lockfiles, and run the applicable CI checks before
   merging.
4. For a suspected secret exposure, revoke or rotate the credential first,
   then remove it from the repository and assess whether history cleanup is
   needed. Never paste the credential into an issue, PR, log, or this document.
5. For CodeQL findings, verify the data flow and affected code, fix confirmed
   vulnerabilities, and document the reason when a finding is dismissed as a
   false positive or accepted risk.
6. Review the affected workflow and security settings after remediation to
   make sure the alert does not reappear and the scanner remains active.

## Contributor requirements

- Do not commit real credentials, tokens, private keys, or production data.
- Keep local environment files out of Git; `.env.example` must contain only
  clearly fake development placeholders.
- Report suspected vulnerabilities privately using the process in
  [`SECURITY.md`](../SECURITY.md).
- Do not include secret values in examples, tests, screenshots, or logs.
