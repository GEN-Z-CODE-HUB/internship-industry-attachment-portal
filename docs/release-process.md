# Release and Versioning Process

**Status:** Proposed; project lead review is required before this process is
adopted for a production release.

## Version and tag convention

The repository release version follows Semantic Versioning 2.0.0. Stable
versions use `MAJOR.MINOR.PATCH`, and Git tags add a `v` prefix, for example
`v1.2.3`. Before `1.0.0`, use `0.MINOR.PATCH`; increment the minor version for a
new feature or a breaking change and the patch version for a
backward-compatible fix. After `1.0.0`, increment the major version for
incompatible changes, minor for backward-compatible functionality, and patch
for backward-compatible fixes.

Release candidates use `vMAJOR.MINOR.PATCH-rc.N`, such as `v1.2.0-rc.1`. A
test-only tag uses `vMAJOR.MINOR.PATCH-test.N`; it is not a release candidate
or production release. Use annotated tags, never move or reuse a published
tag, and create a new version if a tagged commit must be corrected.

The Git tag is the canonical version of the whole repository. The root
`package.json` is a private frontend package manifest, not the version source
for a full-stack release. If a release requires a frontend package version,
update `package.json` and `package-lock.json` together to match the release
version without the `v` prefix.

## Release branches and candidates

Use `release/<MAJOR>.<MINOR>.<PATCH>` for release candidates, for example
`release/1.2.0`. Create the branch from `develop` after feature freeze and
successful CI. Keep it limited to release-blocking fixes and release
documentation; merge fixes through reviewed pull requests. For an urgent
patch to an already released version, branch from `main` instead and merge the
fix back into `develop`.

Create each `-rc.N` annotated tag on the exact commit on the release branch
that passed CI and received project lead approval. Increase `N` for each new
candidate; do not overwrite an earlier candidate tag.

## Preparing and publishing a release

1. Confirm the release scope and merged pull requests on `develop`; ensure
   required CI checks pass.
2. Agree the SemVer version and create `release/<version>` from `develop` (or
   from `main` for an urgent patch).
3. Update `CHANGELOG.md` with user-facing changes, relevant issue or pull
   request references, and migration or configuration notes. Update any
   shipped package versions and lockfiles together when applicable.
4. Open a pull request from the release branch to `main`. Candidate-fix pull
   requests target the release branch. A project lead who did not author the
   release must review and approve the release pull request. Resolve feedback
   and rerun the required checks.
5. Create and validate one or more annotated release-candidate tags on the
   approved release-branch commits. Confirm the tag-triggered checks pass.
6. After approval of the final candidate, merge the release branch into
   `main`. Create the stable `vMAJOR.MINOR.PATCH` tag on the resulting `main`
   commit only after its required checks pass.
7. Create a GitHub Release associated with that exact stable tag. Use the
   matching `CHANGELOG.md` section as the release notes, and include any
   operational or upgrade instructions.
8. Merge `main` back into `develop` so the released changes are present in the
   integration branch.

Do not publish a production release from an unreviewed branch or tag. Check
the repository's tag-triggered automation before pushing a tag; the current
CI workflow runs on pushes, and a tag is not authorization to deploy.

## Preparing release notes

Maintain `CHANGELOG.md` with an `Unreleased` section and versioned sections in
reverse chronological order. Group concise, user-visible changes under
headings such as `Added`, `Changed`, `Fixed`, `Security`, and `Removed`. Prefer
merged pull requests and issue references as the source; omit internal
implementation details unless they affect users or operators. For a release,
move the relevant entries from `Unreleased` into a dated version section and
use that section for the GitHub Release notes.

## Test-only tagging

The `v0.1.0-test.1` tag created for Issue #67 tests annotated tag creation and
tag-triggered CI only. It is not a release candidate, does not represent a
production release, and must not be used for deployment or distribution. Its
matching `CHANGELOG.md` entry records the test version. Do not create a
production GitHub Release for this test tag.

The test tag is created on the validated Issue #67 commit with:

```bash
git tag -a v0.1.0-test.1 -m "Test-only tag for Issue #67; not a release"
git show --no-patch --format=fuller v0.1.0-test.1
git push origin v0.1.0-test.1
```

Confirm that tag-triggered CI passes. Do not create a GitHub Release or deploy
from this test tag.

The project lead must review this proposed process before it is used for the
first production release. The test tag does not constitute that review.
