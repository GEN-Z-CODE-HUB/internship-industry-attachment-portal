# Team Contribution and GitHub Workflow Guide

**Project:** UG Internship & Industrial Attachment Portal  
**Repository:** `GEN-Z-CODE-HUB/internship-industry-attachment-portal`  
**Team:** GEN-Z-CODE-HUB  
**Purpose:** Establish a consistent process for assigning, implementing, reviewing, and submitting project work.

---

## 1. Purpose of This Document

This document defines how every team member is expected to contribute to the project repository.

The goal is to ensure that:

- Every task is properly documented and tracked.
- Team members work independently without overwriting one another's work.
- All contributions are reviewed before integration.
- The `main` branch remains stable.
- Changes are traceable to GitHub issues.
- Code and documentation maintain consistent quality.
- Every team member understands the work they submit.

**Every team member is expected to read and follow this guide before contributing to the repository.**

## 2. Our Git Branching Strategy

We will use a feature-branch workflow.

### 2.1 Main branches

| Branch | Purpose |
|---|---|
| `main` | Stable project version. Integration and release pull requests from `develop` target this branch. |
| `develop` | Shared integration branch. Issue branches target this branch first. |

Repository branch protection is not part of this contributor workflow. Contributors must use pull requests and peer review as described here. GitHub settings are not claimed to enforce these rules.

### 2.2 Working branches

Every team member must create a separate branch for each assigned issue.

Do not work directly on `main` or `develop`.

Use these naming conventions:

| Work type | Branch naming convention | Example |
|---|---|---|
| New feature | `feat/issue-number-description` | `feat/12-student-registration` |
| Documentation | `docs/issue-number-description` | `docs/15-stakeholder-analysis` |
| Bug fix | `fix/issue-number-description` | `fix/18-login-validation` |
| Refactoring | `refactor/issue-number-description` | `refactor/21-auth-service` |
| Testing | `test/issue-number-description` | `test/24-application-tests` |
| Maintenance | `chore/issue-number-description` | `chore/26-update-dependencies` |

Replace `issue-number` with the actual GitHub issue number.

**Important:** One issue should normally have one working branch. If you are assigned multiple independent issues, create separate branches for them.

Release preparation, candidate branches, version tags, and release notes
follow the [release process](docs/release-process.md).

## 3. Before Starting Any Task

Before writing code or documentation:

1. Open the GitHub repository.
2. Navigate to the **Issues** section.
3. Find the issue assigned to you.
4. Read the complete issue description.
5. Understand the task, requirements and acceptance criteria.
6. Check the deadline and any dependencies.
7. Confirm that you are assigned to the issue.
8. Ask questions in the team communication channel if anything is unclear.

Do not begin work based on assumptions when the issue description is unclear.

### Issue ownership

- Every task should have an assigned owner.
- The assigned owner is responsible for completing the task and submitting the PR.
- Supporting contributors may assist, but ownership must remain clear.
- If you cannot complete a task by its deadline, notify the Product Owner or Team Lead early.

## 4. Setting Up the Repository

Each team member should clone the repository once.

```bash
git clone https://github.com/GEN-Z-CODE-HUB/internship-industry-attachment-portal.git

cd internship-industry-attachment-portal
```

Configure your Git identity if you have not already done so:

```bash
git config --global user.name "Your Name"
git config --global user.email "your-github-email@example.com"
```

Use the email associated with your GitHub account where possible.

## 5. Creating Your Working Branch

Before starting a new issue, ensure your local repository has the latest integration branch.

```bash
git checkout develop

git pull origin develop
```

Create a new branch for your assigned issue.

Example:

```bash
git checkout -b docs/15-stakeholder-analysis
```

Check that you are working on the correct branch:

```bash
git branch
```

The active branch will have an asterisk (`*`) beside its name.

**Never create your working branch from an outdated local copy of `develop`.**

If the team has not yet created `develop`, coordinate with the Team Lead before establishing the branch. Do not independently change the team's branch structure.

## 6. Working on Your Assigned Issue

While working:

- Stay within the scope of your assigned issue.
- Follow the project's agreed technology stack and coding standards.
- Follow the existing folder structure.
- Avoid modifying files unrelated to your task.
- Do not overwrite another member's work.
- Keep your changes focused and understandable.
- Update the issue if progress, blockers or scope changes need to be communicated.

For documentation tasks:

- Use clear Markdown formatting.
- Use meaningful headings and subheadings.
- Maintain consistent terminology.
- Reference relevant requirements and issue IDs.
- Check relative Markdown links and heading fragments when adding or moving documentation.
- Run `npm run docs:lint`; the Documentation checks workflow also validates internal links offline on pushes and pull requests to `main` and `develop`.
- Do not submit incomplete or unverified information as fact.

For development tasks:

- Write readable, maintainable code.
- Follow the established architecture.
- Add or update relevant tests.
- Handle errors appropriately.
- Avoid committing secrets, credentials, API keys or environment files.

## 7. Committing Your Work

Commit regularly rather than waiting until the entire task is complete.

Use meaningful commit messages that describe the change.

Recommended format:

```text
type(scope): short description
```

Examples:

```bash
git add .

git commit -m "docs(requirements): add stakeholder analysis"

git commit -m "feat(auth): implement student registration"

git commit -m "test(auth): add login integration tests"

git commit -m "fix(applications): validate application status"
```

Recommended commit types:

| Type | Purpose |
|---|---|
| `feat` | New functionality |
| `fix` | Bug fixes |
| `docs` | Documentation changes |
| `test` | Adding or updating tests |
| `refactor` | Code restructuring without changing intended behaviour |
| `chore` | Maintenance and configuration |
| `style` | Formatting and style-only changes |

Avoid vague messages such as:

- `update`
- `changes`
- `fixed`
- `my work`
- `final version`

A commit message should help another developer understand what changed without opening every file.

## 8. Pushing Your Branch to GitHub

When your work is ready for review, push your branch.

For a new branch:

```bash
git push -u origin docs/15-stakeholder-analysis
```

For subsequent updates:

```bash
git push
```

Your branch will now be available on GitHub.

**Pushing a branch does not mean your work has been merged into the project. You must still create a Pull Request.**

## 9. Creating a Pull Request (PR)

A Pull Request is the formal process for proposing that your work be integrated into the project.

On GitHub:

1. Open the repository.
2. Navigate to the **Pull Requests** section.
3. Select **New Pull Request**.
4. Select your working branch as the compare branch.
5. Select `develop` as the base branch for issue work. Pull requests to `main` are for integrating reviewed work from `develop`.
6. Review the changes displayed by GitHub.
7. Create the Pull Request.
8. Add the appropriate reviewer.
9. Link the original GitHub issue.

### Required PR information

Every PR must include:

- A descriptive title.
- The issue number being addressed.
- A summary of the changes.
- Files or components affected.
- Tests or validation performed.
- Any known limitations or outstanding work.

### PR title examples

```text
docs: add stakeholder analysis

feat: implement student registration

test: add application workflow tests
```

### PR description template

```markdown
## Related Issue
Closes #15

## Summary
Briefly explain what you implemented or changed.

## Changes Made
- Change 1
- Change 2
- Change 3

## Testing / Validation
- [ ] Relevant tests passed
- [ ] Documentation reviewed
- [ ] No unrelated files modified
- [ ] Changes manually verified

## Screenshots (if applicable)
Attach screenshots where relevant.

## Notes
Mention limitations, dependencies or anything reviewers should know.
```

Replace the example issue number and content with the actual details.

## 10. Pull Request Review and Approval

Every PR must receive at least one approval from another team member before merging.

The author should not approve their own PR.

Reviewers should check:

- Does the contribution satisfy the issue requirements?
- Does it meet the acceptance criteria?
- Is the implementation understandable and maintainable?
- Does it introduce unnecessary changes?
- Are tests or validation included where required?
- Does the contribution follow the project's architecture and standards?
- Does the documentation accurately describe the work?

### Possible review outcomes

**Approved:** The contribution meets the requirements and can be merged once all other checks pass.

**Changes requested:** The author must address the review comments and push the corrections to the same branch.

**Commented:** The reviewer has questions or suggestions that should be discussed before approval.

Do not create a new PR for every correction. Push the corrections to the original working branch. GitHub will automatically update the existing PR.

## 11. Continuous Integration and Quality Checks

Before merging, wait for the checks that run on the target branch and report their result in the PR. On this `develop` branch, the current `CI` workflow reports `Static analysis` and `Radon Python complexity`. Application lint, type, build, and backend test checks are not present on this branch's workflow configuration; do not describe them as required here.

A PR should not be merged when required checks fail.

If a check fails:

1. Open the PR's checks section.
2. Identify the failing workflow or test.
3. Fix the issue on your working branch.
4. Commit and push the correction.
5. Wait for the checks to run again.

Do not bypass quality gates simply to merge work faster.

## 12. Merging a Pull Request

A PR can be merged only when:

- It targets `develop` for issue work, or `main` for an integration PR from `develop`.
- It has at least one peer approval.
- Required CI checks pass.
- Review comments have been resolved.
- The linked issue's acceptance criteria have been satisfied.

The PR author should not merge their own contribution unless the team explicitly authorises an exception.

Use the repository's agreed merge strategy. Prefer a clean, traceable history and avoid unnecessary merge commits.

After a successful merge, GitHub can automatically close the linked issue when the PR description includes:

```text
Closes #15
```

## 13. Keeping Your Branch Updated

If other team members have merged changes into `develop` while you are working, update your branch before completing your PR.

```bash
git checkout develop

git pull origin develop

git checkout docs/15-stakeholder-analysis

git merge develop
```

If merge conflicts occur:

1. Open the affected files.
2. Identify conflicting changes.
3. Resolve the conflicts carefully.
4. Test or validate the result.
5. Commit the resolution.
6. Push the updated branch.

Do not blindly overwrite another team member's changes.

Ask for assistance if you are unsure how to resolve a conflict.

## 14. After Your PR Is Merged

Once your PR has been merged:

1. Confirm that GitHub shows the PR as merged.
2. Confirm that the associated issue is closed or close it if appropriate.
3. Delete the remote working branch if it is no longer needed.
4. Update your local integration branch.

```bash
git checkout develop

git pull origin develop
```

When starting another issue, create a new working branch from the latest `develop`.

Do not continue using an old branch for an unrelated issue.

## 15. Important Rules Every Team Member Must Follow

| Rule | Requirement |
|---|---|
| Direct pushes to `main` | Avoid; use an integration PR from `develop` |
| Direct pushes to `develop` | Avoid; use an issue PR |
| Working on `main` | Not allowed |
| Working on `develop` | Not allowed |
| Working branches | Required for every issue |
| PR before integration | Mandatory |
| Peer approval | At least one peer approval before merge |
| CI checks | Checks that run on the target branch must pass |
| Issue reference | Every PR must link its issue |
| Commit messages | Must be meaningful |
| Secrets and credentials | Must never be committed |
| Unrelated changes | Avoid |
| AI-assisted contributions | Must be disclosed in `docs/ai-use.md` |
| Individual accountability | Every member must understand and explain their contribution |

## 16. AI-Assisted Contributions

AI tools may be used to support development, research, documentation and problem-solving.

However, AI-generated work must not be submitted blindly.

Every team member must:

1. Review and understand AI-generated content or code.
2. Verify technical accuracy.
3. Test generated code where applicable.
4. Make necessary corrections.
5. Record AI assistance in `docs/ai-use.md`.

The AI-use record should include:

- The task or file involved.
- The AI tool used.
- The prompt or a meaningful summary of it.
- The generated output or contribution.
- How the work was verified.
- Manual modifications made by the team member.

Every member remains responsible for the quality and correctness of their contribution.

## 17. Security Scanning and Vulnerability Reports

- Do not commit real credentials, tokens, private keys, or production data.
- Keep local environment files out of Git and use only fake placeholders in `.env.example`.
- Review CodeQL, Dependabot, and secret-scanning alerts using the process in [`docs/security-scanning.md`](docs/security-scanning.md).
- Report suspected vulnerabilities privately using [`SECURITY.md`](SECURITY.md); do not post exploit details, credentials, or private data in public issues or pull requests.

## 18. Example: Complete Contribution Workflow

Suppose Matthew is assigned GitHub issue `#15` to prepare the stakeholder analysis.

His workflow should be:

**Step 1 — Get the latest project version**

```bash
git checkout develop
git pull origin develop
```

**Step 2 — Create a working branch**

```bash
git checkout -b docs/15-stakeholder-analysis
```

**Step 3 — Complete the assigned work**

Create or update the appropriate documentation file.

**Step 4 — Commit the changes**

```bash
git add .
git commit -m "docs(requirements): add stakeholder analysis"
```

**Step 5 — Push the branch**

```bash
git push -u origin docs/15-stakeholder-analysis
```

**Step 6 — Open a Pull Request**

- Base: `develop`
- Compare: `docs/15-stakeholder-analysis`
- Title: `docs: add stakeholder analysis`
- Link: `Closes #15`
- Assign a reviewer.

**Step 7 — Respond to review comments**

Make corrections on the same branch and push again.

**Step 8 — Get approval and merge**

Once the reviewer approves and all required checks pass, the PR can be merged.

**Step 9 — Update the local repository**

```bash
git checkout develop
git pull origin develop
```

Matthew can now move on to his next assigned issue.

## 19. Team Responsibilities

| Role | Contribution to the workflow |
|---|---|
| Team Lead / Technical Lead | Oversees technical standards, architecture and repository discipline |
| Product Owner / Co-Team Lead | Coordinates the backlog, assignments and task progress |
| DevOps & Platform Lead | Maintains repository automation, CI/CD and deployment checks |
| QA & Testing Lead | Reviews testing quality and validates testing requirements |
| Security & Privacy Lead | Reviews security, privacy and access-control considerations |
| UX & Documentation Leads | Maintain documentation quality and design-related deliverables |
| All team members | Follow the contribution workflow and review assigned work |

## 20. Final Reminder

**No task is considered properly submitted simply because it has been completed on a personal computer or pushed to GitHub.**

A task is considered formally submitted for integration when:

1. Its work has been committed to a dedicated working branch.
2. The branch has been pushed to the repository.
3. A Pull Request has been opened against the correct base branch.
4. The PR references the relevant GitHub issue.
5. A peer has reviewed and approved the work.
6. All required quality checks have passed.
7. The PR has been merged.

**Our standard is simple: Every task must be traceable, every contribution must be reviewable, and every merged change must meet the project's quality expectations.**

---

**Document status:** Team workflow policy — proposed for adoption  
**Applies to:** All project contributors  
**Repository location:** `CONTRIBUTING.md`  
**Review:** Update this document when the team formally changes its branching, review or submission policies.
