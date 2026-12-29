# UG Internship & Industrial Attachment Portal

**A Centralised Platform for Managing Internship and Industrial Attachment Programmes**

[![Project Status](https://img.shields.io/badge/Status-In%20Development-orange)]()
[![Course](https://img.shields.io/badge/Course-DCIT%20415-blue)]()
[![Academic Year](https://img.shields.io/badge/Academic%20Year-2026%2F2027-informational)]()
[![Development](https://img.shields.io/badge/Development-Agile%20%2B%20XP-success)]()

---

## 1. Project Overview

The **UG Internship & Industrial Attachment Portal** is a web-based platform designed to streamline and centralise the management of internship and industrial attachment programmes within the University of Ghana and potentially other higher educational institutions.

The platform aims to bridge the gap between students seeking internship opportunities, companies offering placements, academic supervisors monitoring students, and university departments responsible for coordinating and evaluating industrial attachment programmes.

Currently, internship coordination can involve fragmented communication channels, manual documentation, disconnected application processes, and difficulties monitoring students' progress during their attachment periods.

This project proposes a centralised digital solution that facilitates internship opportunities, application management, placement tracking, supervision, student logbooks, evaluations, and departmental reporting.

The system will be developed as part of **DCIT 415 – Advanced Software Engineering**, Department of Computer Science, University of Ghana, First Semester, 2026/2027.

## 2. Problem Statement

Internship and industrial attachment programmes are important components of higher education because they provide students with practical industry experience.

However, coordinating these programmes involves multiple stakeholders and processes:

- Students need to discover relevant internship opportunities and apply to companies.
- Companies need an organised way to publish opportunities and manage applications.
- Academic supervisors need to monitor students' industrial attachment activities.
- Students need a structured way to document their daily activities and learning experiences.
- Departments need visibility into student placements, supervision activities, evaluations, and programme outcomes.

When these activities are handled through disconnected processes, tracking progress, maintaining records, communicating updates, and generating reports can become difficult.

The proposed platform seeks to address these challenges through a unified internship management system.

## 3. Product Vision

To provide a centralised, accessible, and reliable digital platform that connects students, employers, academic supervisors, and university departments throughout the internship and industrial attachment lifecycle.

### Product Goals

1. Simplify the discovery and application of internship opportunities.
2. Enable companies to publish and manage internship vacancies.
3. Centralise student internship applications and placement records.
4. Digitise student logbooks and supervision activities.
5. Facilitate structured supervisor evaluations.
6. Provide departments with actionable monitoring and reporting capabilities.
7. Improve transparency, accountability, and communication among stakeholders.

## 4. Target Users and Stakeholders

The platform will support four primary user groups.

| Stakeholder | Responsibilities |
|---|---|
| Students | Discover opportunities, submit applications, manage placements and maintain logbooks. |
| Companies | Publish internship opportunities and manage student applications. |
| Academic Supervisors | Monitor assigned students, review logbooks and submit evaluations. |
| Department Administrators | Coordinate attachment programmes, monitor placements and generate reports. |

### Stakeholder Benefits

**Students**
- Access internship opportunities from a centralised platform.
- Apply for available placements.
- Track application and placement progress.
- Maintain digital industrial attachment logbooks.
- Receive feedback and evaluations.

**Companies**
- Publish internship opportunities.
- Review student applications.
- Manage recruitment and placement activities.

**Academic Supervisors**
- Access assigned students' attachment records.
- Review submitted logbook entries.
- Monitor student progress.
- Complete student evaluations.

**Departments**
- Monitor internship participation.
- Track student placement status.
- Access supervision and evaluation records.
- Generate departmental reports.

## 5. Core Functional Scope

The initial release will focus on the following functional modules.

### 5.1 Authentication and Role Management

- User registration and authentication.
- Secure login and logout.
- Role-based access control.
- Role-specific dashboards.
- User profile management.
- Protected application resources.

### 5.2 Company and Internship Management

- Company profile management.
- Company internship opportunity creation.
- Internship opportunity editing and management.
- Internship opportunity publication.
- Viewing available internship opportunities.
- Internship opportunity details.

### 5.3 Student Application Management

- Student profile management.
- Viewing internship opportunities.
- Submitting internship applications.
- Uploading relevant application documents.
- Tracking application status.
- Reviewing applications by companies.
- Managing application outcomes.

### 5.4 Placement Management

- Recording confirmed internship placements.
- Linking students to companies.
- Assigning academic supervisors.
- Tracking attachment periods.
- Monitoring placement progress.

### 5.5 Digital Logbook Management

- Creating daily logbook entries.
- Recording activities performed during attachment.
- Documenting skills acquired and experiences.
- Submitting logbook entries for review.
- Supervisor feedback on submissions.
- Tracking logbook submission history.

### 5.6 Supervision and Evaluation

- Viewing assigned students.
- Reviewing student logbooks.
- Providing supervisor feedback.
- Recording supervision activities.
- Completing student evaluations.
- Maintaining evaluation records.

### 5.7 Departmental Dashboard and Reporting

- Overview of registered students.
- Overview of companies.
- Internship opportunity statistics.
- Student application statistics.
- Placement monitoring.
- Supervision progress.
- Evaluation summaries.
- Departmental reports.

## 6. Optional AI Enhancement

An optional AI-powered feature is proposed for the platform.

### CV-to-Internship Matching

The feature will explore how student CVs can be analysed and matched against internship opportunity requirements.

Potential capabilities include:

- Extracting relevant skills and qualifications from CVs.
- Analysing internship descriptions.
- Identifying similarities between student profiles and internship requirements.
- Recommending potentially relevant opportunities.
- Explaining matching results.

**Fairness and responsible AI considerations:**

- Matching should not automatically reject applicants.
- Recommendations should be explainable.
- The system should be evaluated for potential bias.
- Students should retain control over their application decisions.
- Personal information must be handled responsibly.

This feature is optional and will only be considered after the core platform requirements have been addressed.

## 7. Project Scope

### In Scope

- Multi-role authentication and access management.
- Company internship postings.
- Student internship applications.
- Application management.
- Internship placement records.
- Digital student logbooks.
- Supervisor monitoring and evaluations.
- Departmental dashboards.
- Reporting and analytics.
- Document management.
- Notifications.
- Optional AI-assisted CV matching.

### Out of Scope for the Initial Release

The following capabilities are not part of the confirmed initial scope:

- Automated employment recruitment.
- Payroll and salary management.
- Full enterprise human resource management.
- Automated contract generation and electronic signatures.
- Integration with external university student information systems.
- Automated internship placement without human approval.

Additional capabilities may be considered through formal requirements review and scope approval.

## 8. System Architecture

The project will follow a modular application architecture.

The architecture will be finalised through the architecture milestone and documented using the C4 model and Architecture Decision Records (ADRs).

### Proposed High-Level Components

| Component | Responsibility |
|---|---|
| Web Application | User interfaces and interaction. |
| API Layer | Application endpoints and request handling. |
| Authentication Module | Authentication and access control. |
| Internship Module | Company profiles and internship postings. |
| Application Module | Student applications and application workflows. |
| Placement Module | Placement records and tracking. |
| Logbook Module | Daily activity records and submissions. |
| Supervision Module | Supervisor feedback and evaluations. |
| Reporting Module | Departmental statistics and reports. |
| Notification Module | System notifications. |
| Database | Persistent application data. |
| Document Storage | CVs and supporting documents. |

### Architecture Principles

The following principles will guide architectural decisions:

- Separation of concerns.
- Modular design.
- High cohesion and low coupling.
- Secure-by-design development.
- Maintainability and testability.
- Appropriate abstraction.
- Consistent API contracts.
- Reliable data management.
- Scalability where justified by requirements.

### Architecture Documentation

Architecture diagrams and technical decisions will be maintained in:

```text
docs/
└── architecture/
    ├── c4-context.md
    ├── c4-container.md
    └── diagrams/
```

Architecture Decision Records will be maintained in:

```text
docs/adr/
```

## 9. Technology Stack

The final technology stack will be selected and documented during the architecture and technology evaluation process.

The following is the proposed starting direction, not a declaration of already-finalised decisions.

| Layer | Proposed Technology |
|---|---|
| Frontend | React + TypeScript |
| Backend | Node.js + Express |
| Database | PostgreSQL |
| API Design | REST API |
| API Documentation | OpenAPI / Swagger |
| Version Control | Git + GitHub |
| Containerisation | Docker |
| CI/CD | GitHub Actions |
| Testing | Vitest / Jest, Supertest and Playwright |
| Code Quality | ESLint, Prettier and static analysis |
| Documentation | Markdown and Mermaid |
| Project Management | GitHub Projects |

Technology decisions will be supported by Architecture Decision Records.

## 10. Repository Structure

The repository will use a monorepo structure to centralise application code, documentation, infrastructure, and tests.

```text
internship-attachment-portal/
│
├── .github/
│   ├── ISSUE_TEMPLATE/
│   ├── workflows/
│   ├── CODEOWNERS
│   └── pull_request_template.md
│
├── apps/
│   ├── web/
│   └── api/
│
├── packages/
│   └── shared/
│
├── docs/
│   ├── product/
│   ├── requirements/
│   ├── architecture/
│   ├── adr/
│   ├── testing/
│   ├── security/
│   ├── project-management/
│   └── ai-use.md
│
├── tests/
│   ├── unit/
│   ├── integration/
│   ├── features/
│   └── e2e/
│
├── infrastructure/
├── scripts/
│
├── Dockerfile
├── docker-compose.yml
├── .env.example
├── .gitignore
├── README.md
└── LICENSE
```

The structure may evolve as the architecture is finalised.

## 11. Software Engineering Methodology

The project will adopt an iterative and incremental development approach informed by Agile principles and Extreme Programming (XP) practices.

The objective is to deliver working software progressively while maintaining engineering quality throughout development.

### Engineering Practices

**1. Iterative Development**

Development will be organised into short iterations with clearly defined objectives and deliverables.

**2. User Stories**

Functional requirements will be expressed as user stories with measurable acceptance criteria.

**3. Test-Driven Development**

Where appropriate, tests will be written before implementation to establish expected behaviour.

**4. Continuous Integration**

Code changes will be automatically checked through the CI pipeline.

**5. Code Reviews**

Changes will be reviewed through pull requests before merging.

**6. Refactoring**

Code quality and maintainability will be improved continuously without intentionally changing existing behaviour.

**7. Collective Code Ownership**

Team members will collaborate across the codebase while respecting agreed module ownership and review responsibilities.

**8. Documentation**

Requirements, architectural decisions, technical debt, testing strategies, and project decisions will be maintained alongside the source code.

## 12. Git and Collaboration Workflow

The project will use GitHub for source control and collaborative development.

### Branching Strategy

```text
main
  |
  └── develop
        |
        ├── feat/student-registration
        ├── feat/company-management
        ├── feat/internship-postings
        ├── feat/application-management
        ├── feat/digital-logbook
        └── fix/application-validation
```

### Branch Naming Convention

| Prefix | Purpose | Example |
|---|---|---|
| `feat/` | New functionality | `feat/student-registration` |
| `fix/` | Bug fixes | `fix/login-validation` |
| `refactor/` | Code restructuring | `refactor/auth-service` |
| `test/` | Test additions | `test/application-service` |
| `docs/` | Documentation | `docs/architecture-overview` |
| `chore/` | Maintenance | `chore/update-dependencies` |

### Contribution Rules

1. All work must be associated with a GitHub Issue.
2. Developers must work on dedicated feature or fix branches.
3. Direct commits to `main` are prohibited.
4. Pull requests are required for merging changes.
5. Pull requests must include a clear description.
6. At least one team member must review each pull request.
7. Required automated checks must pass before merging.
8. Merged branches should be deleted.
9. Significant technical decisions must be documented.

### Commit Convention

The team will follow Conventional Commits.

Examples:

```text
feat: add student registration
fix: correct application status validation
docs: update architecture documentation
test: add application service tests
refactor: separate authentication logic
chore: configure github actions
```

## 13. Quality Assurance and Testing

Software quality will be treated as a continuous responsibility rather than a final development activity.

### Testing Levels

| Testing Type | Purpose |
|---|---|
| Unit Testing | Verify individual functions and modules. |
| Integration Testing | Verify interactions between components. |
| Behaviour-Driven Testing | Validate business requirements through scenarios. |
| End-to-End Testing | Verify complete user journeys. |
| Security Testing | Identify security weaknesses. |
| Performance Testing | Evaluate system performance under defined workloads. |

### Quality Objectives

The project will work towards:

- At least 70% branch coverage on domain code, as required by the capstone handbook.
- Automated linting and formatting.
- Successful build verification.
- Automated dependency auditing.
- Integration and end-to-end test coverage.
- Documented technical debt.
- Security scanning through the development pipeline.

Quality targets will be measured and reported rather than assumed.

## 14. Security and Privacy

The platform will handle sensitive information, including student profiles, CVs, application documents, and evaluation records.

Security and privacy will therefore be incorporated throughout the development lifecycle.

### Security Considerations

- Role-based access control.
- Authentication and session security.
- Password hashing.
- Input validation and sanitisation.
- Secure document uploads.
- Protection against unauthorised access.
- Secure handling of application secrets.
- Audit logging for sensitive operations.
- Appropriate data retention and access policies.
- Protection against common web application vulnerabilities.

### Data Protection

The project will consider Ghana's Data Protection Act, 2012 (Act 843), particularly when handling personal information.

Development and demonstration environments will use synthetic data.

Real student records, personal CVs, and actual credentials must not be committed to the repository.

A formal threat model and data protection mapping will be maintained in:

```text
docs/security/THREAT_MODEL.md
```

## 15. CI/CD and Deployment

### Application CI

The `Application CI` GitHub Actions workflow runs on pushes to `main` and
`develop` and on pull requests targeting either branch. It lints the frontend,
checks TypeScript, builds the frontend for production, lints the backend, and
runs backend tests with branch coverage. The coverage summary appears in the
job log and the XML report is uploaded as a downloadable artifact. Any failed
check fails its job. See [CI documentation](docs/CI.md) for local commands and
workflow details.

Staging deployment remains a future step and will be used to demonstrate the
working application.

Deployment configuration, environment variables, health checks, and operational procedures will be documented.

## 16. Project Management

GitHub Projects will serve as the central project management workspace.

### Project Management Activities

- Product backlog management.
- Issue tracking.
- Sprint planning.
- Task assignment.
- Progress monitoring.
- Pull request tracking.
- Milestone tracking.
- Risk management.
- Technical debt management.

### Proposed Board Columns

1. Backlog
2. Ready
3. In Progress
4. In Review
5. Testing
6. Done

### DCIT 415 Capstone Milestones

| Milestone | Deliverable | Due |
|---|---|---|
| M1 | Requirements | Week 4 |
| M2 | Architecture | Week 6 |
| M3 | Code Quality | Week 7 |
| M4 | Containerised Prototype | Week 8 |
| M5 | CI/CD | Week 9 |
| M6 | Testing | Week 10 |
| M7 | Security & Privacy | Week 11 |
| M8 | Project Plan & Risk | Week 11 |
| Final | Product, Report & Demonstration | Week 12 |

All milestone artefacts will be committed to the repository.

## 17. Getting Started

### Prerequisites

- Git
- Docker with the Docker Compose v2 plugin
- Python 3.11 or newer for backend tests and the integration smoke test
- Node.js and npm for the frontend

Clone the repository, then create a local environment file and start the backend stack from the repository root:

```bash
git clone https://github.com/GEN-Z-CODE-HUB/internship-industry-attachment-portal.git
cd internship-industry-attachment-portal
cp .env.example .env
docker compose up --build --detach
docker compose ps
```

In PowerShell, use `Copy-Item .env.example .env`. The example credentials are for local development only. Keep the `.env` file private and uncommitted; never use the example password outside a local environment.

Install frontend dependencies:

```bash
npm ci
```

### Environment Configuration

Create a local environment file and start the API and PostgreSQL:

```bash
cp .env.example .env
docker compose up --build
```

In another terminal, start the frontend:

```bash
npm run dev
```

The frontend reads `VITE_API_BASE_URL` from `.env` and displays backend health on the sign-in page. The API endpoint is `http://localhost:8000/health`.

Never commit `.env` files containing credentials or secrets.
The backend stack contains FastAPI, PostgreSQL, Redis, and a Celery worker. The API is available at `http://localhost:8000`, and its database health endpoint is `http://localhost:8000/health`. Install backend test dependencies and run the tests from the backend directory:

```bash
cd src/backend
python -m pip install -r requirements-dev.txt
python -m pytest tests
```

From the repository root, validate service integration, background-task execution, broker failure handling, PostgreSQL persistence across container recreation, and cleanup with:

```bash
python scripts/smoke_test.py
```

The smoke test starts and stops its own isolated Compose project and preserves its named volumes. For service details, manual task submission, and shutdown instructions, see [Backend Development Environment](./src/backend/README.md) and [M4 container demonstration notes](./docs/architecture/m4-containerised-prototype-demo.md).

## 18. Environment Variables

The local Compose variables for database, Redis, and API ports are listed in `.env.example`. The example contains development-only values, not production credentials. Additional application secrets must be supplied through an appropriate local or deployment secret mechanism, never committed to the repository.

## 19. Documentation

Project documentation will be maintained in the `docs/` directory.

| Document | Description |
|---|---|
| Product Vision | Product direction and objectives. |
| Project Scope | Boundaries and deliverables. |
| PRD | Product requirements. |
| Requirements Specification | Functional and non-functional requirements. |
| C4 Diagrams | System architecture. |
| ADRs | Architectural decisions. |
| Test Strategy | Testing approach. |
| Threat Model | Security and privacy risks. |
| Project Plan | Schedule, estimates and risks. |
| AI Use Statement | Disclosure of AI assistance. |

## 20. Responsible Use of AI

AI tools may be used to support development activities, including:

- Requirements analysis.
- Technical research.
- Documentation assistance.
- Code explanation.
- Test-case generation.
- Debugging assistance.
- Code review support.

AI-generated content must be reviewed, verified, and understood by the team before adoption.

Every milestone submission will include the required AI-use statement in accordance with the DCIT 415 handbook.

Team members must be able to explain the code and technical decisions they submit.

## 21. Team and Responsibilities

The project will be managed collaboratively using defined responsibilities.

| Role | Responsibilities |
|---|---|
| Product Owner / Team Lead | Product priorities, backlog and stakeholder coordination. |
| Architect / Tech Lead | Architecture, technical decisions and standards. |
| QA Lead | Test strategy and release quality. |
| DevOps / Platform Lead | CI/CD, containers and deployment. |
| Security & Privacy Lead | Threat modelling and security controls. |
| UX & Documentation Lead | Prototypes, usability and documentation. |

Team member names and assigned responsibilities will be added after the team is formally established.

## 22. Project Status

**Current status:** Backend containerisation and integration smoke testing are available; wider product implementation remains in progress.

The project is being established with an emphasis on requirements quality, architectural discipline, collaborative development, security, and continuous quality assurance.

Features described in this README represent the intended scope; most product workflows are not yet implemented. The current frontend uses demonstration data and preview accounts. The backend currently exposes a database-aware `/health` endpoint.

Progress will be tracked through GitHub Issues, Pull Requests, Projects, and Milestones.

## 23. Contributing

Contributions from authorised project team members are welcome.

Before contributing:

1. Read the project documentation.
2. Review the existing issues and backlog.
3. Confirm task assignment.
4. Create an appropriate feature branch.
5. Implement and test the changes.
6. Submit a pull request.
7. Address review feedback.

All contributions must follow the agreed engineering standards and development workflow.

## 24. Academic Context

**Course:** DCIT 415 – Advanced Software Engineering  
**Institution:** University of Ghana  
**Department:** Department of Computer Science  
**Academic Year:** First Semester, 2026/2027  
**Capstone Component:** Group Software Engineering Project

This project is developed in accordance with the DCIT 415 Capstone Projects & Assignments Handbook.

## 25. Licence

The project's licensing terms will be determined and approved by the project team.

Until then, all rights are reserved by the project contributors.

---

## A Platform for Better Internship Experiences

**Connecting students, industry, and academia through better digital coordination.**

*Built collaboratively as an Advanced Software Engineering capstone project at the University of Ghana.*
