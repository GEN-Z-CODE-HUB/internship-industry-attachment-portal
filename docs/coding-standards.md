
# Coding Standards and Quality Tooling

| Document Information | Details                                                                                                                                        |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Issue                | #28 — M3-01: Establish Coding Standards and Configure Linters and Formatters                                                                  |
| Milestone            | M3 — Code Quality and Standards                                                                                                               |
| Status               | Draft — Pending Team Review                                                                                                                   |
| Related Documents    | `CONTRIBUTING.md`, `README.md`, `docs/requirements-revised.md`, `docs/architecture/c4-level-2.md`, `docs/architecture/c4-level-3.md` |

## 1. Purpose

This document establishes consistent coding, formatting, linting, naming, file organisation, documentation, error-handling, and pull-request practices for the Internship and Industrial Attachment Portal.

The standards apply to:

- React and TypeScript frontend code.
- FastAPI and Python backend code.
- CSS and supporting configuration files.
- Tests, scripts, configuration, and documentation created for the project.

The repository is currently at the initial implementation stage: `src/frontend` and `src/backend` contain setup placeholders. These standards therefore define the structure teams should use as implementation begins.

## 2. Technology and Tooling Decisions

### 2.1 Frontend

The frontend shall use:

- **ESLint** for TypeScript and React linting.
- **Prettier** for formatting.
- **TypeScript** for static type checking.
- **npm** for package and script management.

ESLint and Prettier are complementary:

- ESLint detects code-quality and framework-related issues.
- Prettier applies consistent formatting.
- The TypeScript compiler detects type and module errors.

### 2.2 Backend

The backend shall use:

- **Ruff** for Python linting and formatting.
- **Mypy** for optional static type checking.
- **Pytest** for automated testing.
- **FastAPI** for the agreed backend framework.

Ruff is a suitable single tool for:

- Syntax and import checks.
- PEP 8-oriented style checks.
- Import sorting.
- Common bug detection.
- Python formatting.

## 3. Repository File Organisation

### 3.1 Frontend Structure

New frontend code should be organised as follows:

```text
src/frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── common/
│   │   └── layout/
│   ├── features/
│   │   ├── applications/
│   │   ├── attachments/
│   │   ├── companies/
│   │   ├── logbooks/
│   │   ├── reports/
│   │   └── users/
│   ├── hooks/
│   ├── services/
│   ├── store/
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   └── main.tsx
├── tests/
├── .eslintrc.cjs
├── .prettierrc.json
├── package.json
└── tsconfig.json
```

A feature should contain the components, hooks, types, API calls, and tests associated with that feature.

### 3.2 Backend Structure

New backend code should be organised as follows:

```text
src/backend/
├── app/
│   ├── api/
│   │   └── routes/
│   ├── core/
│   ├── modules/
│   │   ├── applications/
│   │   ├── companies/
│   │   ├── placements/
│   │   ├── logbooks/
│   │   ├── reports/
│   │   └── users/
│   ├── schemas/
│   ├── services/
│   └── main.py
├── tests/
├── pyproject.toml
└── requirements.txt
```

Organise backend code by responsibility and module. API route files should translate HTTP requests into application operations; business rules should not be implemented only inside route handlers.

## 4. TypeScript and React Standards

### 4.1 Naming

Use the following conventions:

| Item               | Convention                                          | Example                  |
| ------------------ | --------------------------------------------------- | ------------------------ |
| React component    | PascalCase                                          | `ApplicationTable`     |
| Component file     | PascalCase or kebab-case                            | `ApplicationTable.tsx` |
| Hook               | camelCase beginning with `use`                    | `useApplications`      |
| Function           | camelCase                                           | `fetchApplications`    |
| Variable           | camelCase                                           | `applicationStatus`    |
| Constant           | UPPER_SNAKE_CASE                                    | `MAX_FILE_SIZE`        |
| Type or interface  | PascalCase                                          | `ApplicationStatus`    |
| Enum               | PascalCase                                          | `PlacementStatus`      |
| Boolean            | Starts with `is`, `has`, `can`, or `should` | `isSubmitting`         |
| API route/function | Descriptive verb                                    | `getApplicationById`   |

Avoid abbreviations unless the abbreviation is well established.

### 4.2 Components

- One primary component should normally be declared in each component file.
- Components should be small and have one clear responsibility.
- Reusable components should remain independent of one feature's business rules.
- Prefer composition over large conditional components.
- Extract complex expressions and repeated logic into named functions or hooks.
- Keep JSX readable and split large return blocks into focused subcomponents.
- Use props rather than global state for local component state.
- Do not mutate props or shared state directly.

Recommended component structure:

```tsx
import type { Application } from "@/types/application";

interface ApplicationCardProps {
  application: Application;
  onOpen: (applicationId: string) => void;
}

export function ApplicationCard({
  application,
  onOpen,
}: ApplicationCardProps) {
  return (
    <article>
      <h2>{application.opportunityTitle}</h2>
      <button type="button" onClick={() => onOpen(application.id)}>
        View application
      </button>
    </article>
  );
}
```

### 4.3 Types

- Define explicit types for component props and API responses.
- Prefer `unknown` over `any`.
- Avoid casting a value unless the source has been validated.
- Do not disable the type checker with `@ts-ignore`; explain and resolve the issue instead.
- Prefer union types for known states:

```ts
type ApplicationStatus =
  | "draft"
  | "submitted"
  | "accepted"
  | "rejected";
```

### 4.4 Hooks

- Call hooks only at the top level of React functions or custom hooks.
- Put asynchronous loading and side-effect logic in an appropriate hook or service.
- Include every necessary dependency in `useEffect`.
- Cancel or ignore outdated requests where practical.
- Do not use hooks to hide business-rule violations.

### 4.5 API Calls

- Keep API calls in `src/frontend/src/services/` or feature-specific API modules.
- Do not place raw network configuration throughout components.
- Validate or type API responses where appropriate.
- Provide user-readable loading, success, empty, and error states.
- Do not expose credentials, tokens, or private response details in logs.

### 4.6 JSX and Accessibility

- Use semantic HTML.
- Associate labels with form controls.
- Use visible keyboard focus.
- Provide keyboard access for custom controls.
- Give icon-only buttons accessible names.
- Use meaningful status messages.
- Keep loading and error feedback visible and understandable.

## 5. Python and FastAPI Standards

### 5.1 Naming

Use the following conventions:

| Item           | Convention                          | Example                     |
| -------------- | ----------------------------------- | --------------------------- |
| Module/file    | snake_case                          | `application_service.py`  |
| Package        | snake_case                          | `applications`            |
| Function       | snake_case                          | `submit_application`      |
| Variable       | snake_case                          | `application_status`      |
| Constant       | UPPER_SNAKE_CASE                    | `MAX_FILE_SIZE`           |
| Class          | PascalCase                          | `ApplicationService`      |
| Method         | snake_case                          | `get_application`         |
| Test           | snake_case beginning with `test_` | `test_submit_application` |
| Pydantic model | PascalCase                          | `ApplicationCreate`       |

Avoid Python reserved words and names that obscure a value's purpose.

### 5.2 Modules and Classes

- Prefer focused modules and classes with clear responsibilities.
- Keep route handlers thin.
- Put validation and business rules in schemas or service modules.
- Use dependency injection for database sessions, repositories, and external services.
- Separate database models, API schemas, service logic, and route definitions.
- Avoid circular imports.
- Keep modules small enough to test independently.

### 5.3 FastAPI Routes

Example:

```python
from fastapi import APIRouter, Depends, HTTPException, status

router = APIRouter(prefix="/applications", tags=["applications"])


@router.get("/{application_id}")
async def get_application(application_id: str):
    application = None

    if application is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Application not found",
        )

    return application
```

Route functions should:

- Return a validated response model.
- Raise documented HTTP exceptions for expected failures.
- Avoid exposing database implementation details.
- Use server-side role and resource authorisation.
- Use dependency injection for services and database access.
- Keep route logic readable and auditable.

### 5.4 Type Hints

- Add type hints to public functions and route handlers.
- Use Pydantic models for request and response boundaries.
- Use Python 3.11 or later.
- Use `list[str]`, `dict[str, str]`, and `| None` syntax.
- Avoid `Any` unless external or dynamic data requires it.
- Validate external input rather than assuming it has the required shape.

### 5.5 Async Code

- Use `async def` consistently for async database or network operations.
- Do not perform blocking operations inside async route handlers.
- Use the project's approved async database library and configuration.
- Use a worker or background-task mechanism for long-running operations.
- Keep Celery tasks focused and idempotent.
- Prevent a retry from creating duplicate business records or notifications.

## 6. Imports and Formatting

### 6.1 TypeScript

- Use a consistent import style.
- Group external imports before project imports.
- Remove unused imports.
- Use absolute aliases where the project config defines them.
- Let Prettier control indentation, line breaks, quotes, and spacing.
- Do not commit generated files or build output.

### 6.2 Python

- Group imports into standard-library, third-party, and local sections.
- Use Ruff's import sorting.
- Use four-space indentation.
- Use double quotes for Python strings unless a project convention explicitly requires otherwise.
- Wrap long expressions rather than relying on line-length exceptions.
- Remove unused imports and variables.

## 7. Error Handling

### 7.1 Frontend

- Display user-readable messages for validation and operational failures.
- Preserve useful form values after validation errors.
- Prevent repeated submissions while an operation is in progress.
- Show loading and error states in an accessible manner.
- Do not expose raw server traces or secrets.
- Distinguish authentication, permission, validation, not-found, network, and server failures.
- Log debugging information only in a way that avoids sensitive user data.

### 7.2 Backend

- Return stable HTTP status codes.
- Validate request bodies and parameters.
- Use HTTP 400 or 422 for invalid input.
- Use HTTP 401 for unauthenticated requests.
- Use HTTP 403 for authenticated users without permission.
- Use HTTP 404 for unavailable or inaccessible resources when resource disclosure is not a concern.
- Use HTTP 500 only for unexpected server failures.
- Do not return database exceptions or internal stack traces to clients.
- Use structured logging for operational diagnosis.
- Never log passwords, tokens, secrets, or unnecessary personal data.
- Map expected exceptions to a clear response.

Example:

```python
from fastapi import HTTPException, status


def require_application(application_id: str):
    application = None

    if application is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Application not found",
        )

    return application
```

## 8. Documentation and Comments

- Write code that communicates intent without unnecessary comments.
- Add comments only for non-obvious decisions, constraints, or safety requirements.
- Document public API routes and Pydantic schemas.
- Keep README setup instructions accurate.
- Update relevant architecture and requirements documents when implementation changes a major decision.
- Record unresolved technical decisions instead of presenting them as approved.
- Do not write secrets or real personal data in comments or documentation.
- Keep Mermaid diagrams and Markdown formatting readable in GitHub.

Useful documentation includes:

- Module responsibility.
- Request and response formats.
- Permission boundaries.
- External dependencies.
- Configuration requirements.
- Known limitations.
- Recovery and operational considerations.

## 9. Security and Privacy Practices

- Enforce role-based authorisation on the backend.
- Never use frontend restrictions as the only security control.
- Validate resource ownership for user-specific records.
- Hash passwords with an approved adaptive algorithm.
- Keep credentials and API keys in environment variables.
- Never commit `.env`, credentials, personal CVs, or production records.
- Validate file types and sizes.
- Store document metadata separately from document contents where practical.
- Return no protected data in an error or unauthorised response.
- Use parameterised database operations through approved ORM or query libraries.
- Record only the audit information required for authorised operations.

## 10. Testing Standards

### 10.1 Test Naming

- Frontend test files should use `.test.ts` or `.test.tsx`.
- Backend test files should use `test_*.py`.
- Test names should describe observable behaviour.
- Tests should cover success, validation, permission, and failure scenarios.

### 10.2 Test Scope

Frontend tests should cover:

- Component rendering.
- User interactions.
- Form validation.
- Loading and error states.
- Role-specific interface behaviour.

Backend tests should cover:

- Route status codes.
- Request validation.
- Response models.
- Role and resource permissions.
- Database operations.
- External-service failure handling.
- Background-task retry behaviour where relevant.

The project should work towards at least 70% branch coverage for domain code.

## 11. Frontend Configuration

### 11.1 Prettier Configuration

Add `.prettierrc.json` in `src/frontend/`:

```json
{
  "semi": true,
  "singleQuote": false,
  "tabWidth": 2,
  "trailingComma": "all",
  "printWidth": 100
}
```

Add `.prettierignore`:

```text
node_modules
dist
coverage
```

### 11.2 ESLint Configuration

For ESLint 9 with flat configuration, create `eslint.config.js` in `src/frontend/`.

```js
import eslint from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["dist", "coverage", "node_modules"] },
  {
    extends: [
      eslint.configs.recommended,
      ...tseslint.configs.recommended,
    ],
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      ecmaVersion: 2022,
      globals: globals.browser,
    },
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],
    },
  },
);
```

If ESLint 8 is used, equivalent configuration should be placed in `.eslintrc.cjs`. Teams must not keep both configurations active.

### 11.3 TypeScript Scripts

Use the following scripts in `src/frontend/package.json`:

```json
{
  "scripts": {
    "lint": "eslint .",
    "lint:fix": "eslint . --fix",
    "format": "prettier --write .",
    "format:check": "prettier --check .",
    "typecheck": "tsc --noEmit",
    "check": "npm run lint && npm run format:check && npm run typecheck"
  }
}
```

The exact implementation may include test and build scripts, but `lint`, `format`, `format:check`, `typecheck`, and `check` should remain available.

### 11.4 ESLint Packages

Install the required packages in `src/frontend/`:

```bash
npm install --save-dev \
  eslint \
  @eslint/js \
  globals \
  typescript-eslint \
  eslint-plugin-react-hooks \
  eslint-plugin-react-refresh \
  prettier
```

## 12. Backend Configuration

Create `src/backend/pyproject.toml`:

```toml
[project]
name = "internship-attachment-backend"
version = "0.1.0"
description = "Backend API for the UG Internship and Industrial Attachment Portal"
requires-python = ">=3.11"
dependencies = []

[tool.ruff]
target-version = "py311"
line-length = 88
src = ["app"]

[tool.ruff.lint]
select = [
  "E",
  "F",
  "I",
  "UP",
  "B",
  "SIM",
]
ignore = []

[tool.ruff.format]
quote-style = "double"
indent-style = "space"
line-ending = "auto"

[tool.mypy]
python_version = "3.11"
mypy_path = ["app"]
check_untyped_defs = true
ignore_missing_imports = true
exclude = ["tests"]

[tool.pytest.ini_options]
testpaths = ["tests"]
pythonpath = ["."]
addopts = "-q"
```

A larger strictness level may be introduced for new modules, but changing the lint rules for the whole project should require team review.

### 12.1 Backend Development Dependencies

Example requirements file:

```text
ruff>=0.8
mypy>=1.13
pytest>=8.0
httpx>=0.27
```

Install with:

```bash
python -m pip install -r requirements.txt
```

## 13. Formatting and Lint Commands

### 13.1 Frontend Commands

From `src/frontend/`:

```bash
npm run format
npm run format:check
npm run lint
npm run lint:fix
npm run typecheck
npm run check
```

Recommended purpose:

| Command                  | Purpose                                   |
| ------------------------ | ----------------------------------------- |
| `npm run format`       | Apply Prettier formatting                 |
| `npm run format:check` | Verify formatting without modifying files |
| `npm run lint`         | Check ESLint rules                        |
| `npm run lint:fix`     | Fix safe ESLint issues                    |
| `npm run typecheck`    | Check TypeScript types                    |
| `npm run check`        | Run all required frontend checks          |

### 13.2 Backend Commands

From `src/backend/`:

```bash
ruff format .
ruff format --check .
ruff check .
ruff check --fix .
mypy app
pytest
```

Recommended purpose:

| Command                   | Purpose                |
| ------------------------- | ---------------------- |
| `ruff format .`         | Format Python code     |
| `ruff format --check .` | Verify formatting      |
| `ruff check .`          | Run lint checks        |
| `ruff check --fix .`    | Apply safe lint fixes  |
| `mypy app`              | Check type annotations |
| `pytest`                | Run backend tests      |

A backend module should not be merged if `ruff format --check .` or `ruff check .` fails.

## 14. CI Integration

The project should add a CI job that:

1. Checks out the branch.
2. Sets up Node.js.
3. Installs frontend dependencies.
4. Runs frontend formatting, linting, and type checks.
5. Sets up Python 3.11.
6. Installs backend dependencies.
7. Runs Ruff formatting and lint checks.
8. Runs backend tests.
9. Reports failures as pull-request checks.

The CI configuration should remain aligned with the commands documented in this file. If a command is renamed, both documentation and CI must be updated.

## 15. Pull-Request Workflow

Before opening or updating a pull request:

```bash
git switch <working-branch>
npm --prefix src/frontend run check
cd src/backend
ruff format --check .
ruff check .
mypy app
pytest
```

If the repository gains implementation-specific test scripts, run those in addition to the standard checks.

Before a pull request can be merged:

- The working branch must contain only issue-related changes.
- The coding standards must be followed.
- Frontend linting and formatting must pass.
- Backend linting and formatting must pass.
- Relevant tests must pass.
- Sensitive data and generated output must not be committed.
- AI assistance must be disclosed in `docs/ai-use.md`.
- A team member must review and approve the pull request.

## 16. Handling Existing and Generated Code

The project has not yet implemented the frontend or backend source code. Until implementation exists:

- Tool configurations may check only files that match their configured patterns.
- No source file should be counted as a failure merely because a directory is empty.
- Generated dependencies and build output must remain ignored.
- Existing placeholders should be removed or replaced rather than excluded indefinitely.
- Tool configurations should not use broad ignore rules to hide project code.

## 17. Exceptions

Exceptions to a lint or formatting rule should be rare and documented in code.

Do not use exceptions to suppress an entire file unless:

- The file is generated.
- The rule is incompatible with a framework constraint.
- The team has approved an explanation.

An exception should include a specific rule and reason:

```python
# noqa: B008 - FastAPI uses this dependency pattern in route signatures.
```

Frontend exceptions should use a line or file comment sparingly and should include a reason.

## 18. Acceptance Criteria

- [ ] Coding standards are documented.
- [ ] Frontend ESLint and Prettier configuration is included.
- [ ] Frontend npm scripts are included.
- [ ] Backend Ruff and formatting configuration is included.
- [ ] Backend typing and test commands are documented.
- [ ] Team workflow commands are documented.
- [ ] Existing configuration is compatible with the repository structure.
- [ ] The configuration is committed to the repository.
- [ ] AI assistance is recorded in `docs/ai-use.md`.
- [ ] The document is reviewed by at least one team member.

## 19. AI-Assisted Contributions

Every contribution using AI tools must record:

- The task and affected files.
- The AI tool used.
- A meaningful prompt or prompt summary.
- The generated contribution.
- Manual verification and modifications.
- Any unresolved limitations.

This information shall be maintained in `docs/ai-use.md` according to `CONTRIBUTING.md`.
